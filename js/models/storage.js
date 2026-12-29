/**
 * HSK Lexis – Storage Model (js/models/storage.js)
 * - Đọc/ghi localStorage an toàn tuyệt đối (try/catch + fallback bộ nhớ RAM khi bị chặn quota/incognito)
 * - Lưu trữ tiến độ độc lập theo từng cấp độ: progress_hsk_{level}
 * - Tương thích ngược với khóa cũ (hsk-progress-v1/v2, progress_hsk_3_sach) và dữ liệu mở rộng custom_hsk4_data
 * - Hỗ trợ exportProgress() xuất file hsk_progress_backup.json và importProgress(jsonData)
 */

import { HSK4_CUSTOM_STORAGE_KEY } from "../data/hsk4.js";

const EDGE_PUNCTUATION_RE =
  /^[。，！？、；：…—–～~.,!?;:"'“”‘’()（）\[\]【】《》〈〉{}<>\/\\|\-+\s]+|[。，！？、；：…—–～~.,!?;:"'“”‘’()（）\[\]【】《》〈〉{}<>\/\\|\-+\s]+$/g;

/**
 * Hàm chuẩn hóa từ khóa duy nhất cho toàn bộ ứng dụng:
 * áp dụng cho ô tìm kiếm chính, lịch sử "Tra cứu gần đây", nhận diện giọng nói (Voice) và bảng vẽ viết tay (Handwriting).
 */
export function normalizeSearchKeyword(raw) {
  if (raw == null || typeof raw !== "string") return "";
  return raw
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .replace(EDGE_PUNCTUATION_RE, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const cleanSearchQuery = normalizeSearchKeyword;

export function normalizeVietnamese(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u0111\u0110dđĐ]/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizePinyinRaw(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u00fc\u01d6\u01d8\u01da\u01dcüv]/g, "v")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

const LEVEL_KEY_PREFIX = "progress_hsk_";
const META_KEY = "hsk_progress_meta";
const SEARCH_HISTORY_KEY = "hsk-search-history";
const LEGACY_HISTORY_KEYS = ["hsk_search_history", "dict_search_history"];
const LEGACY_BLOB_V2_KEY = "hsk-progress-v2";
const LEGACY_BLOB_V1_KEY = "hsk-progress-v1";
const LEGACY_HSK3_SACH_KEY = "progress_hsk_3_sach";

const MAX_SEARCH_HISTORY = 15;
const DEFAULT_SEARCH_HISTORY = ["打", "起", "话", "工作", "朋友", "喜欢"];

export class StorageModel {
  constructor({ defaultLevelIds = [1, 2, 3, 4] } = {}) {
    this._memoryFallback = new Map();
    this._metaCache = null;
    this._levelCache = new Map();
    this._listeners = new Set();
    this._defaultLevelIds = defaultLevelIds.map((id) => this.normalizeLevelId(id));
    this._migrated = false;

    this._ensureMigrated();
    this.sanitizeSearchHistory();
    this._bindCrossTabSync();
  }

  // ================= SAFE LOCALSTORAGE ADAPTER =================
  _hasLocalStorage() {
    try {
      return typeof window !== "undefined" && Boolean(window.localStorage);
    } catch {
      return false;
    }
  }

  _safeGetItem(key) {
    if (this._hasLocalStorage()) {
      try {
        return window.localStorage.getItem(key);
      } catch (err) {
        console.warn(`[StorageModel] Không thể đọc khóa "${key}" từ localStorage:`, err);
      }
    }
    return this._memoryFallback.has(key) ? this._memoryFallback.get(key) : null;
  }

  _safeSetItem(key, value) {
    const strValue = String(value);
    this._memoryFallback.set(key, strValue);
    if (this._hasLocalStorage()) {
      try {
        window.localStorage.setItem(key, strValue);
        return true;
      } catch (err) {
        console.error(`[StorageModel] Không thể ghi khóa "${key}" vào localStorage:`, err);
        return false;
      }
    }
    return false;
  }

  _safeRemoveItem(key) {
    this._memoryFallback.delete(key);
    if (this._hasLocalStorage()) {
      try {
        window.localStorage.removeItem(key);
        return true;
      } catch (err) {
        console.warn(`[StorageModel] Không thể xóa khóa "${key}":`, err);
        return false;
      }
    }
    return false;
  }

  _safeListKeys() {
    const keys = new Set(this._memoryFallback.keys());
    if (this._hasLocalStorage()) {
      try {
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k) keys.add(k);
        }
      } catch {
        // Bỏ qua nếu trình duyệt chặn duyệt localStorage
      }
    }
    return Array.from(keys);
  }

  _safeParseJson(raw, fallback = null) {
    if (!raw || typeof raw !== "string") return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  // ================= NORMALIZATION & MIGRATION =================
  normalizeLevelId(levelId) {
    if (String(levelId) === "hsk3_sach") return 3;
    const match = String(levelId ?? "").match(/(\d+)/);
    const num = match ? Number(match[1]) : Number(levelId);
    return Number.isInteger(num) && num > 0 ? num : 1;
  }

  getLevelStorageKey(levelId) {
    return `${LEVEL_KEY_PREFIX}${this.normalizeLevelId(levelId)}`;
  }

  _emptyLevel() {
    return {
      mastered: {},
      favorites: {},
      quiz: { correct: 0, total: 0, lastScore: null },
      sentence: { correct: 0, total: 0, lastScore: null },
      listening: { correct: 0, total: 0, lastScore: null },
      reading: { completed: {}, count: 0 },
      typing: { correct: 0, total: 0, lastScore: null },
    };
  }

  _normalizeStat(stat) {
    if (!stat || typeof stat !== "object") {
      return { correct: 0, total: 0, lastScore: null };
    }
    const correct = Math.max(0, Number(stat.correct) || 0);
    const total = Math.max(0, Number(stat.total) || 0);
    const lastScore =
      typeof stat.lastScore === "number" && Number.isFinite(stat.lastScore) ? stat.lastScore : null;
    return { correct, total, lastScore };
  }

  _normalizeBoolMap(mapObj) {
    const clean = {};
    if (!mapObj || typeof mapObj !== "object") return clean;
    for (const [k, v] of Object.entries(mapObj)) {
      if (v && k !== "" && k !== "undefined" && k !== "null") {
        clean[String(k)] = true;
      }
    }
    return clean;
  }

  _normalizeLevelData(lvl) {
    const base = this._emptyLevel();
    if (!lvl || typeof lvl !== "object") return base;

    base.mastered = this._normalizeBoolMap(lvl.mastered);
    base.favorites = this._normalizeBoolMap(lvl.favorites);
    base.quiz = this._normalizeStat(lvl.quiz);
    base.sentence = this._normalizeStat(lvl.sentence);
    base.listening = this._normalizeStat(lvl.listening);
    base.typing = this._normalizeStat(lvl.typing);

    if (lvl.reading && typeof lvl.reading === "object") {
      const completed = this._normalizeBoolMap(lvl.reading.completed);
      base.reading = {
        completed,
        count: Object.keys(completed).length,
      };
    }

    return base;
  }

  _mergeStat(primary, secondary) {
    const a = this._normalizeStat(primary);
    const b = this._normalizeStat(secondary);
    if (b.total > a.total) {
      return {
        correct: Math.max(a.correct, b.correct),
        total: Math.max(a.total, b.total),
        lastScore: a.lastScore != null ? a.lastScore : b.lastScore,
      };
    }
    return {
      correct: a.correct || b.correct,
      total: a.total || b.total,
      lastScore: a.lastScore != null ? a.lastScore : b.lastScore,
    };
  }

  _mergeLevelData(targetData, incomingData) {
    const a = this._normalizeLevelData(targetData);
    const b = this._normalizeLevelData(incomingData);
    const completed = { ...b.reading.completed, ...a.reading.completed };
    return {
      mastered: { ...b.mastered, ...a.mastered },
      favorites: { ...b.favorites, ...a.favorites },
      quiz: this._mergeStat(a.quiz, b.quiz),
      sentence: this._mergeStat(a.sentence, b.sentence),
      listening: this._mergeStat(a.listening, b.listening),
      typing: this._mergeStat(a.typing, b.typing),
      reading: {
        completed,
        count: Object.keys(completed).length,
      },
    };
  }

  _ensureMigrated() {
    if (this._migrated) return;
    this._migrated = true;

    try {
      let legacyCurrentLevel = null;
      const legacyByLevel = new Map();

      const collectLegacyLevel = (lvlId, data) => {
        if (!data || typeof data !== "object") return;
        const normId = this.normalizeLevelId(lvlId);
        const prev = legacyByLevel.get(normId);
        legacyByLevel.set(
          normId,
          prev ? this._mergeLevelData(data, prev) : this._normalizeLevelData(data)
        );
      };

      const rawV1 = this._safeGetItem(LEGACY_BLOB_V1_KEY);
      if (rawV1) {
        const v1 = this._safeParseJson(rawV1, null);
        if (v1 && typeof v1 === "object") {
          if (v1.currentLevel != null) legacyCurrentLevel = this.normalizeLevelId(v1.currentLevel);
          if (v1.levels && typeof v1.levels === "object") {
            for (const [k, v] of Object.entries(v1.levels)) collectLegacyLevel(k, v);
          }
        }
      }

      const rawV2 = this._safeGetItem(LEGACY_BLOB_V2_KEY);
      if (rawV2) {
        const v2 = this._safeParseJson(rawV2, null);
        if (v2 && typeof v2 === "object") {
          if (v2.currentLevel != null) legacyCurrentLevel = this.normalizeLevelId(v2.currentLevel);
          if (v2.levels && typeof v2.levels === "object") {
            for (const [k, v] of Object.entries(v2.levels)) collectLegacyLevel(k, v);
          }
        }
      }

      const rawSach3 = this._safeGetItem(LEGACY_HSK3_SACH_KEY);
      if (rawSach3) {
        const sach3 = this._safeParseJson(rawSach3, null);
        if (sach3) collectLegacyLevel(3, sach3);
      }

      let allWritesSucceeded = true;
      for (const [normId, legacyData] of legacyByLevel.entries()) {
        const key = this.getLevelStorageKey(normId);
        const existing = this._safeParseJson(this._safeGetItem(key), null);
        const merged = existing ? this._mergeLevelData(existing, legacyData) : legacyData;
        if (this._safeSetItem(key, JSON.stringify(merged))) {
          this._levelCache.set(normId, merged);
        } else {
          allWritesSucceeded = false;
        }
      }

      const existingMeta = this._safeParseJson(this._safeGetItem(META_KEY), null);
      if (!existingMeta && legacyCurrentLevel != null) {
        this._writeMeta({ currentLevel: legacyCurrentLevel });
      }

      if (allWritesSucceeded) {
        if (rawV1) this._safeRemoveItem(LEGACY_BLOB_V1_KEY);
        if (rawV2) this._safeRemoveItem(LEGACY_BLOB_V2_KEY);
        if (rawSach3) this._safeRemoveItem(LEGACY_HSK3_SACH_KEY);
      }
    } catch (err) {
      console.warn("[StorageModel] Lỗi migrate dữ liệu cũ:", err);
    }
  }

  _readMeta() {
    if (this._metaCache) return this._metaCache;
    this._ensureMigrated();
    const parsed = this._safeParseJson(this._safeGetItem(META_KEY), null);
    this._metaCache = {
      version: 3,
      currentLevel: this.normalizeLevelId(parsed?.currentLevel ?? 1),
    };
    return this._metaCache;
  }

  _writeMeta(nextMeta) {
    this._metaCache = {
      version: 3,
      currentLevel: this.normalizeLevelId(nextMeta?.currentLevel ?? 1),
    };
    return this._safeSetItem(META_KEY, JSON.stringify(this._metaCache));
  }

  _readLevel(levelId) {
    this._ensureMigrated();
    const normId = this.normalizeLevelId(levelId);
    if (this._levelCache.has(normId)) {
      return this._levelCache.get(normId);
    }
    const parsed = this._safeParseJson(this._safeGetItem(this.getLevelStorageKey(normId)), null);
    const normalized = this._normalizeLevelData(parsed);
    this._levelCache.set(normId, normalized);
    return normalized;
  }

  _writeLevel(levelId, levelData) {
    const normId = this.normalizeLevelId(levelId);
    const normalized = this._normalizeLevelData(levelData);
    this._levelCache.set(normId, normalized);
    return this._safeSetItem(this.getLevelStorageKey(normId), JSON.stringify(normalized));
  }

  _emitChange(type, detail = {}) {
    const payload = { type, ...detail, timestamp: Date.now() };
    this._listeners.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        console.warn("[StorageModel] Listener error:", err);
      }
    });

    try {
      if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new CustomEvent("hsk:progress-updated", { detail: payload }));
      }
    } catch {
      // ignore
    }
  }

  _bindCrossTabSync() {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    window.addEventListener("storage", (e) => {
      if (!e.key) {
        this._metaCache = null;
        this._levelCache.clear();
        this._emitChange("external-sync");
        return;
      }
      if (e.key === META_KEY) {
        this._metaCache = null;
        this._emitChange("external-sync");
      } else if (e.key.startsWith(LEVEL_KEY_PREFIX)) {
        const suffix = e.key.slice(LEVEL_KEY_PREFIX.length);
        if (/^\d+$/.test(suffix)) {
          this._levelCache.delete(Number(suffix));
        } else {
          this._levelCache.clear();
        }
        this._emitChange("external-sync");
      } else if (e.key === SEARCH_HISTORY_KEY) {
        this.sanitizeSearchHistory();
        this._emitChange("history-sync");
      } else if (e.key === HSK4_CUSTOM_STORAGE_KEY) {
        this._emitChange("custom-hsk4-sync");
      }
    });
  }

  subscribe(listener) {
    if (typeof listener !== "function") return () => {};
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  // ================= PER-LEVEL PROGRESS API =================
  getKnownLevelIds(extraLevelIds = []) {
    this._ensureMigrated();
    const ids = new Set(this._defaultLevelIds);

    for (const extra of extraLevelIds) {
      ids.add(this.normalizeLevelId(extra));
    }
    for (const cachedId of this._levelCache.keys()) {
      ids.add(this.normalizeLevelId(cachedId));
    }
    for (const key of this._safeListKeys()) {
      if (key.startsWith(LEVEL_KEY_PREFIX)) {
        const suffix = key.slice(LEVEL_KEY_PREFIX.length);
        if (/^\d+$/.test(suffix)) ids.add(Number(suffix));
      }
    }
    if (ids.size === 0) ids.add(1);
    return Array.from(ids).sort((a, b) => a - b);
  }

  getCurrentLevel() {
    return this._readMeta().currentLevel;
  }

  setCurrentLevel(levelId) {
    const normId = this.normalizeLevelId(levelId);
    this._writeMeta({ currentLevel: normId });
    this._readLevel(normId);
    this._emitChange("level-change", { levelId: normId });
  }

  getLevelProgress(levelId) {
    return this._normalizeLevelData(this._readLevel(levelId));
  }

  isMastered(levelId, wordId) {
    const level = this._readLevel(levelId);
    return Boolean(level.mastered[String(wordId)]);
  }

  setMastered(levelId, wordId, mastered) {
    const normId = this.normalizeLevelId(levelId);
    const level = this._readLevel(normId);
    const key = String(wordId);
    if (mastered) {
      level.mastered[key] = true;
    } else {
      delete level.mastered[key];
    }
    this._writeLevel(normId, level);
    this._emitChange("mastered", {
      levelId: normId,
      wordId: Number(wordId),
      mastered: Boolean(mastered),
    });
  }

  toggleMastered(levelId, wordId) {
    const next = !this.isMastered(levelId, wordId);
    this.setMastered(levelId, wordId, next);
    return next;
  }

  getMasteredIds(levelId) {
    const level = this._readLevel(levelId);
    return Object.keys(level.mastered).map(Number);
  }

  countMastered(levelId, words) {
    if (!Array.isArray(words) || words.length === 0) return 0;
    const mastered = this._readLevel(levelId).mastered;
    let count = 0;
    for (let i = 0; i < words.length; i++) {
      if (mastered[String(words[i].id)]) count++;
    }
    return count;
  }

  isFavorite(levelId, wordId) {
    const level = this._readLevel(levelId);
    return Boolean(level.favorites[String(wordId)]);
  }

  toggleFavorite(levelId, wordId) {
    const normId = this.normalizeLevelId(levelId);
    const level = this._readLevel(normId);
    const key = String(wordId);
    const next = !level.favorites[key];
    if (next) {
      level.favorites[key] = true;
    } else {
      delete level.favorites[key];
    }
    this._writeLevel(normId, level);
    this._emitChange("favorite", { levelId: normId, wordId: Number(wordId), favorite: next });
    return next;
  }

  getAllFavoriteWordIds() {
    const ids = new Set();
    for (const lvlId of this.getKnownLevelIds()) {
      const lvlData = this._readLevel(lvlId);
      for (const [wordId, active] of Object.entries(lvlData.favorites || {})) {
        if (active) ids.add(Number(wordId));
      }
    }
    return Array.from(ids);
  }

  _recordPracticeStat(levelId, key, correct, total) {
    const normId = this.normalizeLevelId(levelId);
    const level = this._readLevel(normId);
    const stat = this._normalizeStat(level[key]);
    const c = Math.max(0, Number(correct) || 0);
    const t = Math.max(0, Number(total) || 0);
    stat.correct += c;
    stat.total += t;
    stat.lastScore = t ? Math.round((c / t) * 100) : 0;
    level[key] = stat;
    this._writeLevel(normId, level);
    this._emitChange(key, { levelId: normId, ...stat });
    return { ...stat };
  }

  _getPracticeStat(levelId, key) {
    const level = this._readLevel(levelId);
    return { ...(level[key] || { correct: 0, total: 0, lastScore: null }) };
  }

  recordQuiz(levelId, correct, total) {
    return this._recordPracticeStat(levelId, "quiz", correct, total);
  }
  getQuizStats(levelId) {
    return this._getPracticeStat(levelId, "quiz");
  }

  recordSentence(levelId, correct, total) {
    return this._recordPracticeStat(levelId, "sentence", correct, total);
  }
  getSentenceStats(levelId) {
    return this._getPracticeStat(levelId, "sentence");
  }

  recordListening(levelId, correct, total) {
    return this._recordPracticeStat(levelId, "listening", correct, total);
  }
  getListeningStats(levelId) {
    return this._getPracticeStat(levelId, "listening");
  }

  recordTyping(levelId, correct, total) {
    return this._recordPracticeStat(levelId, "typing", correct, total);
  }
  getTypingStats(levelId) {
    return this._getPracticeStat(levelId, "typing");
  }

  recordReading(levelId, readingId) {
    const normId = this.normalizeLevelId(levelId);
    const level = this._readLevel(normId);
    const key = String(readingId);
    if (!level.reading.completed[key]) {
      level.reading.completed[key] = true;
      level.reading.count = Object.keys(level.reading.completed).length;
      this._writeLevel(normId, level);
      this._emitChange("reading", { levelId: normId, ...level.reading });
    }
    return {
      completed: { ...level.reading.completed },
      count: level.reading.count,
    };
  }

  isReadingDone(levelId, readingId) {
    const level = this._readLevel(levelId);
    return Boolean(level.reading?.completed?.[String(readingId)]);
  }

  getReadingStats(levelId) {
    const level = this._readLevel(levelId);
    return {
      completed: { ...(level.reading?.completed || {}) },
      count: level.reading?.count || 0,
    };
  }

  resetLevel(levelId) {
    const normId = this.normalizeLevelId(levelId);
    this._writeLevel(normId, this._emptyLevel());
    this._emitChange("reset", { levelId: normId });
  }

  // ================= CUSTOM HSK 4 USER DATA =================
  readCustomHsk4Data() {
    const parsed = this._safeParseJson(this._safeGetItem(HSK4_CUSTOM_STORAGE_KEY), null);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.lessons)) {
      return { lessons: [] };
    }
    return { lessons: parsed.lessons };
  }

  writeCustomHsk4Data(data) {
    const payload = {
      lessons: Array.isArray(data?.lessons) ? data.lessons : [],
    };
    const ok = this._safeSetItem(HSK4_CUSTOM_STORAGE_KEY, JSON.stringify(payload));
    this._emitChange("custom-hsk4-updated");
    return ok;
  }

  clearCustomHsk4Data() {
    this._safeRemoveItem(HSK4_CUSTOM_STORAGE_KEY);
    this._emitChange("custom-hsk4-cleared");
    return true;
  }

  // ================= CLEAN SEARCH HISTORY =================
  sanitizeSearchHistory() {
    try {
      let mergedRawList = null;
      const currentRaw = this._safeGetItem(SEARCH_HISTORY_KEY);
      if (currentRaw !== null) {
        const parsed = this._safeParseJson(currentRaw, null);
        mergedRawList = Array.isArray(parsed) ? [...parsed] : [];
      }

      for (const legacyKey of LEGACY_HISTORY_KEYS) {
        const lRaw = this._safeGetItem(legacyKey);
        if (lRaw !== null) {
          const lParsed = this._safeParseJson(lRaw, null);
          if (Array.isArray(lParsed)) {
            mergedRawList = [...(mergedRawList || []), ...lParsed];
          }
          this._safeRemoveItem(legacyKey);
        }
      }

      if (mergedRawList === null) return;

      const cleaned = [];
      const seen = new Set();
      for (const entry of mergedRawList) {
        const norm = normalizeSearchKeyword(typeof entry === "string" ? entry : "");
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        cleaned.push(norm);
        if (cleaned.length >= MAX_SEARCH_HISTORY) break;
      }

      const serialized = JSON.stringify(cleaned);
      if (serialized !== currentRaw) {
        this._safeSetItem(SEARCH_HISTORY_KEY, serialized);
      }
    } catch (err) {
      console.warn("[StorageModel] Không thể dọn lịch sử tìm kiếm:", err);
    }
  }

  getSearchHistory() {
    try {
      const raw = this._safeGetItem(SEARCH_HISTORY_KEY);
      if (raw === null) return [...DEFAULT_SEARCH_HISTORY];

      const parsed = this._safeParseJson(raw, null);
      if (!Array.isArray(parsed)) {
        this._safeSetItem(SEARCH_HISTORY_KEY, JSON.stringify(DEFAULT_SEARCH_HISTORY));
        return [...DEFAULT_SEARCH_HISTORY];
      }

      const cleaned = [];
      const seen = new Set();
      let modified = false;

      for (const item of parsed) {
        const norm = normalizeSearchKeyword(typeof item === "string" ? item : "");
        if (norm !== item) modified = true;
        if (!norm) continue;
        if (seen.has(norm)) {
          modified = true;
          continue;
        }
        seen.add(norm);
        cleaned.push(norm);
        if (cleaned.length >= MAX_SEARCH_HISTORY) {
          if (parsed.length > MAX_SEARCH_HISTORY) modified = true;
          break;
        }
      }

      if (modified || cleaned.length !== parsed.length) {
        this._safeSetItem(SEARCH_HISTORY_KEY, JSON.stringify(cleaned));
      }

      return cleaned;
    } catch {
      return [...DEFAULT_SEARCH_HISTORY];
    }
  }

  addSearchHistory(term) {
    const clean = normalizeSearchKeyword(term);
    if (!clean) return [];
    const current = this.getSearchHistory();
    const next = [clean, ...current.filter((item) => item !== clean)].slice(0, MAX_SEARCH_HISTORY);
    this._safeSetItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
    return next;
  }

  removeSearchHistory(term) {
    const clean = normalizeSearchKeyword(term);
    const history = this.getSearchHistory().filter((x) => x !== clean && x !== term);
    this._safeSetItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    return history;
  }

  clearSearchHistory() {
    this._safeSetItem(SEARCH_HISTORY_KEY, JSON.stringify([]));
    return [];
  }

  // ================= EXPORT / IMPORT PROGRESS (hsk_progress_backup.json) =================
  buildExportPayload() {
    const levelsSnapshot = {};
    for (const lvlId of this.getKnownLevelIds()) {
      levelsSnapshot[String(lvlId)] = this._readLevel(lvlId);
    }
    const customHsk4 = this.readCustomHsk4Data();
    return {
      version: "3.0",
      storageScheme: "progress_hsk_{level}",
      appName: "HSK Lexis",
      exportedAt: new Date().toISOString(),
      data: {
        currentLevel: this._readMeta().currentLevel,
        levels: levelsSnapshot,
        ...(customHsk4.lessons.length > 0 ? { customHsk4 } : {}),
      },
    };
  }

  exportProgress({ triggerDownload = true, filename = "hsk_progress_backup.json" } = {}) {
    const exportData = this.buildExportPayload();
    if (triggerDownload && typeof document !== "undefined") {
      const jsonStr = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    return exportData;
  }

  importProgress(jsonData) {
    try {
      const parsed = typeof jsonData === "string" ? JSON.parse(jsonData) : jsonData;
      if (!parsed || typeof parsed !== "object") {
        return { success: false, error: "Dữ liệu JSON không hợp lệ." };
      }

      const stateData = parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
      if (!stateData.levels || typeof stateData.levels !== "object") {
        return {
          success: false,
          error: "Tệp sao lưu thiếu cấu trúc dữ liệu các cấp độ (levels).",
        };
      }

      const nextCurrent = this.normalizeLevelId(stateData.currentLevel ?? 1);
      this._writeMeta({ currentLevel: nextCurrent });

      for (const [lvlId, lvlData] of Object.entries(stateData.levels)) {
        if (lvlData && typeof lvlData === "object") {
          const normId = this.normalizeLevelId(lvlId);
          this._writeLevel(normId, this._normalizeLevelData(lvlData));
        }
      }

      if (stateData.customHsk4 && Array.isArray(stateData.customHsk4.lessons)) {
        this.writeCustomHsk4Data(stateData.customHsk4);
      }

      this._emitChange("import", { levelId: nextCurrent });
      return { success: true, levelId: nextCurrent };
    } catch (err) {
      return { success: false, error: err?.message || "Lỗi xử lý tệp sao lưu JSON." };
    }
  }
}
