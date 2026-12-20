/**
 * HSK Lexis - Input Normalization & Per-Level Storage Layer
 * - Hàm chuẩn hóa từ khóa duy nhất: normalizeSearchKeyword (alias cleanSearchQuery)
 * - Tự động dọn dữ liệu bẩn trong lịch sử tra cứu & khóa cũ của localStorage khi khởi động
 * - Lưu trữ tiến độ độc lập theo từng cấp: progress_hsk_{level} (mở rộng HSK 1, 2, 3, 4, 5, 6+ không cần sửa UI)
 */

const EDGE_PUNCTUATION_RE =
  /^[。，！？、；：…—–～~.,!?;:"'“”‘’()（）\[\]【】《》〈〉{}<>\/\\|\-+\s]+|[。，！？、；：…—–～~.,!?;:"'“”‘’()（）\[\]【】《》〈〉{}<>\/\\|\-+\s]+$/g;

/**
 * Hàm chuẩn hóa từ khóa duy nhất cho toàn bộ ứng dụng:
 * áp dụng cho ô tìm kiếm chính, lịch sử "Tra cứu gần đây", nhận diện giọng nói (Voice) và bảng vẽ viết tay (Handwriting).
 */
function normalizeSearchKeyword(raw) {
  if (raw == null || typeof raw !== "string") return "";
  return raw
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .replace(EDGE_PUNCTUATION_RE, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Giữ alias cleanSearchQuery để tương thích ngược tuyệt đối
const cleanSearchQuery = normalizeSearchKeyword;
if (typeof window !== "undefined") {
  window.normalizeSearchKeyword = normalizeSearchKeyword;
  window.cleanSearchQuery = normalizeSearchKeyword;
}

const ProgressStore = (() => {
  const LEVEL_KEY_PREFIX = "progress_hsk_";
  const META_KEY = "hsk_progress_meta";
  const SEARCH_HISTORY_KEY = "hsk-search-history";
  const LEGACY_HISTORY_KEYS = ["hsk_search_history", "dict_search_history"];
  const LEGACY_BLOB_V2_KEY = "hsk-progress-v2";
  const LEGACY_BLOB_V1_KEY = "hsk-progress-v1";
  const LEGACY_HSK3_SACH_KEY = "progress_hsk_3_sach";

  const MAX_SEARCH_HISTORY = 15;
  const DEFAULT_SEARCH_HISTORY = ["打", "起", "话", "工作", "朋友", "喜欢"];

  let metaCache = null;
  const levelCache = new Map();
  let migrated = false;

  function normalizeLevelId(levelId) {
    if (String(levelId) === "hsk3_sach") return 3;
    const match = String(levelId ?? "").match(/(\d+)/);
    const num = match ? Number(match[1]) : Number(levelId);
    return Number.isInteger(num) && num > 0 ? num : 1;
  }

  function getLevelStorageKey(levelId) {
    return `${LEVEL_KEY_PREFIX}${normalizeLevelId(levelId)}`;
  }

  function safeParseJson(raw, fallback = null) {
    if (!raw || typeof raw !== "string") return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function normalizeStat(stat) {
    if (!stat || typeof stat !== "object") {
      return { correct: 0, total: 0, lastScore: null };
    }
    const correct = Math.max(0, Number(stat.correct) || 0);
    const total = Math.max(0, Number(stat.total) || 0);
    const lastScore =
      typeof stat.lastScore === "number" && Number.isFinite(stat.lastScore) ? stat.lastScore : null;
    return { correct, total, lastScore };
  }

  function emptyLevel() {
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

  function normalizeBoolMap(mapObj) {
    const clean = {};
    if (!mapObj || typeof mapObj !== "object") return clean;
    for (const [k, v] of Object.entries(mapObj)) {
      if (v && k !== "" && k !== "undefined" && k !== "null") {
        clean[String(k)] = true;
      }
    }
    return clean;
  }

  function normalizeLevelData(lvl) {
    const base = emptyLevel();
    if (!lvl || typeof lvl !== "object") return base;

    base.mastered = normalizeBoolMap(lvl.mastered);
    base.favorites = normalizeBoolMap(lvl.favorites);
    base.quiz = normalizeStat(lvl.quiz);
    base.sentence = normalizeStat(lvl.sentence);
    base.listening = normalizeStat(lvl.listening);
    base.typing = normalizeStat(lvl.typing);

    if (lvl.reading && typeof lvl.reading === "object") {
      const completed = normalizeBoolMap(lvl.reading.completed);
      base.reading = {
        completed,
        count: Object.keys(completed).length,
      };
    }

    return base;
  }

  function mergeStat(primary, secondary) {
    const a = normalizeStat(primary);
    const b = normalizeStat(secondary);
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

  function mergeLevelData(targetData, incomingData) {
    const a = normalizeLevelData(targetData);
    const b = normalizeLevelData(incomingData);
    const completed = { ...b.reading.completed, ...a.reading.completed };
    return {
      mastered: { ...b.mastered, ...a.mastered },
      favorites: { ...b.favorites, ...a.favorites },
      quiz: mergeStat(a.quiz, b.quiz),
      sentence: mergeStat(a.sentence, b.sentence),
      listening: mergeStat(a.listening, b.listening),
      typing: mergeStat(a.typing, b.typing),
      reading: {
        completed,
        count: Object.keys(completed).length,
      },
    };
  }

  function readMeta() {
    if (metaCache) return metaCache;
    ensureMigrated();
    const parsed = safeParseJson(localStorage.getItem(META_KEY), null);
    metaCache = {
      version: 3,
      currentLevel: normalizeLevelId(parsed?.currentLevel ?? 1),
    };
    return metaCache;
  }

  function writeMeta(nextMeta) {
    metaCache = {
      version: 3,
      currentLevel: normalizeLevelId(nextMeta?.currentLevel ?? 1),
    };
    try {
      localStorage.setItem(META_KEY, JSON.stringify(metaCache));
      return true;
    } catch (err) {
      console.error("[ProgressStore] Không thể lưu meta:", err);
      return false;
    }
  }

  function readLevel(levelId) {
    ensureMigrated();
    const normId = normalizeLevelId(levelId);
    if (levelCache.has(normId)) {
      return levelCache.get(normId);
    }
    let parsed = null;
    try {
      parsed = safeParseJson(localStorage.getItem(getLevelStorageKey(normId)), null);
    } catch (err) {
      console.warn(`[ProgressStore] Lỗi đọc ${getLevelStorageKey(normId)}:`, err);
    }
    const normalized = normalizeLevelData(parsed);
    levelCache.set(normId, normalized);
    return normalized;
  }

  function writeLevel(levelId, levelData) {
    const normId = normalizeLevelId(levelId);
    const normalized = normalizeLevelData(levelData);
    levelCache.set(normId, normalized);
    try {
      localStorage.setItem(getLevelStorageKey(normId), JSON.stringify(normalized));
      return true;
    } catch (err) {
      console.error(`[ProgressStore] Không thể lưu ${getLevelStorageKey(normId)}:`, err);
      return false;
    }
  }

  /**
   * Tự động di chuyển dữ liệu từ cấu trúc gộp cũ (hsk-progress-v1/v2, progress_hsk_3_sach)
   * sang các khóa độc lập progress_hsk_{level} và dọn sạch khóa cũ.
   */
  function ensureMigrated() {
    if (migrated) return;
    migrated = true;

    if (typeof localStorage === "undefined") return;

    try {
      let legacyCurrentLevel = null;
      const legacyByLevel = new Map();

      const collectLegacyLevel = (lvlId, data) => {
        if (!data || typeof data !== "object") return;
        const normId = normalizeLevelId(lvlId);
        const prev = legacyByLevel.get(normId);
        legacyByLevel.set(normId, prev ? mergeLevelData(data, prev) : normalizeLevelData(data));
      };

      const rawV1 = localStorage.getItem(LEGACY_BLOB_V1_KEY);
      if (rawV1) {
        const v1 = safeParseJson(rawV1, null);
        if (v1 && typeof v1 === "object") {
          if (v1.currentLevel != null) legacyCurrentLevel = normalizeLevelId(v1.currentLevel);
          if (v1.levels && typeof v1.levels === "object") {
            for (const [k, v] of Object.entries(v1.levels)) collectLegacyLevel(k, v);
          }
        }
      }

      const rawV2 = localStorage.getItem(LEGACY_BLOB_V2_KEY);
      if (rawV2) {
        const v2 = safeParseJson(rawV2, null);
        if (v2 && typeof v2 === "object") {
          if (v2.currentLevel != null) legacyCurrentLevel = normalizeLevelId(v2.currentLevel);
          if (v2.levels && typeof v2.levels === "object") {
            for (const [k, v] of Object.entries(v2.levels)) collectLegacyLevel(k, v);
          }
        }
      }

      const rawSach3 = localStorage.getItem(LEGACY_HSK3_SACH_KEY);
      if (rawSach3) {
        const sach3 = safeParseJson(rawSach3, null);
        if (sach3) collectLegacyLevel(3, sach3);
      }

      let allWritesSucceeded = true;
      for (const [normId, legacyData] of legacyByLevel.entries()) {
        const key = getLevelStorageKey(normId);
        const existing = safeParseJson(localStorage.getItem(key), null);
        const merged = existing ? mergeLevelData(existing, legacyData) : legacyData;
        try {
          localStorage.setItem(key, JSON.stringify(merged));
          levelCache.set(normId, merged);
        } catch {
          allWritesSucceeded = false;
        }
      }

      const existingMeta = safeParseJson(localStorage.getItem(META_KEY), null);
      if (!existingMeta && legacyCurrentLevel != null) {
        writeMeta({ currentLevel: legacyCurrentLevel });
      }

      if (allWritesSucceeded) {
        if (rawV1) localStorage.removeItem(LEGACY_BLOB_V1_KEY);
        if (rawV2) localStorage.removeItem(LEGACY_BLOB_V2_KEY);
        if (rawSach3) localStorage.removeItem(LEGACY_HSK3_SACH_KEY);
      }
    } catch (err) {
      console.warn("[ProgressStore] Lỗi migrate dữ liệu cũ:", err);
    }
  }

  /**
   * Dọn sạch các mục lịch sử tìm kiếm bẩn/trùng lặp/chứa dấu câu trong localStorage ngay khi khởi động
   */
  function sanitizeSearchHistoryStorage() {
    if (typeof localStorage === "undefined") return;
    try {
      // Gộp từ khóa lịch sử cũ nếu có và xóa khóa thừa
      let mergedRawList = null;
      const currentRaw = localStorage.getItem(SEARCH_HISTORY_KEY);
      if (currentRaw !== null) {
        const parsed = safeParseJson(currentRaw, null);
        mergedRawList = Array.isArray(parsed) ? [...parsed] : [];
      }

      for (const legacyKey of LEGACY_HISTORY_KEYS) {
        const lRaw = localStorage.getItem(legacyKey);
        if (lRaw !== null) {
          const lParsed = safeParseJson(lRaw, null);
          if (Array.isArray(lParsed)) {
            mergedRawList = [...(mergedRawList || []), ...lParsed];
          }
          localStorage.removeItem(legacyKey);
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
        localStorage.setItem(SEARCH_HISTORY_KEY, serialized);
      }
    } catch (err) {
      console.warn("[ProgressStore] Không thể dọn lịch sử tìm kiếm:", err);
    }
  }

  function getKnownLevelIds() {
    ensureMigrated();
    const ids = new Set();

    if (typeof DataStore !== "undefined" && typeof DataStore.getEnabledLevels === "function") {
      for (const lvl of DataStore.getEnabledLevels()) {
        ids.add(normalizeLevelId(lvl.id));
      }
    } else if (typeof HSK_LEVELS !== "undefined" && Array.isArray(HSK_LEVELS)) {
      for (const lvl of HSK_LEVELS) {
        ids.add(normalizeLevelId(lvl.id));
      }
    }

    for (const cachedId of levelCache.keys()) {
      ids.add(normalizeLevelId(cachedId));
    }

    if (typeof localStorage !== "undefined") {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith(LEVEL_KEY_PREFIX)) {
            const suffix = key.slice(LEVEL_KEY_PREFIX.length);
            if (/^\d+$/.test(suffix)) {
              ids.add(Number(suffix));
            }
          }
        }
      } catch {
        // Bỏ qua nếu trình duyệt chặn duyệt localStorage
      }
    }

    if (ids.size === 0) ids.add(1);
    return Array.from(ids).sort((a, b) => a - b);
  }

  function emitChange(type, detail = {}) {
    try {
      if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(
          new CustomEvent("hsk:progress-updated", {
            detail: { type, ...detail, timestamp: Date.now() },
          })
        );
      }
    } catch {
      // Bỏ qua nếu môi trường không hỗ trợ CustomEvent
    }
  }

  function recordPracticeStat(levelId, key, correct, total) {
    const normId = normalizeLevelId(levelId);
    const level = readLevel(normId);
    const stat = normalizeStat(level[key]);
    const c = Math.max(0, Number(correct) || 0);
    const t = Math.max(0, Number(total) || 0);
    stat.correct += c;
    stat.total += t;
    stat.lastScore = t ? Math.round((c / t) * 100) : 0;
    level[key] = stat;
    writeLevel(normId, level);
    emitChange(key, { levelId: normId, ...stat });
    return { ...stat };
  }

  function getPracticeStat(levelId, key) {
    const level = readLevel(levelId);
    return { ...(level[key] || { correct: 0, total: 0, lastScore: null }) };
  }

  // Khởi chạy dọn dẹp & migrate ngay khi nạp module
  ensureMigrated();
  sanitizeSearchHistoryStorage();

  // Đồng bộ đa tab cho mọi khóa progress_hsk_{level}, meta và lịch sử tìm kiếm
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (!e.key) {
        metaCache = null;
        levelCache.clear();
        emitChange("external-sync");
        return;
      }
      if (e.key === META_KEY) {
        metaCache = null;
        emitChange("external-sync");
      } else if (e.key.startsWith(LEVEL_KEY_PREFIX)) {
        const suffix = e.key.slice(LEVEL_KEY_PREFIX.length);
        if (/^\d+$/.test(suffix)) {
          levelCache.delete(Number(suffix));
        } else {
          levelCache.clear();
        }
        emitChange("external-sync");
      } else if (e.key === SEARCH_HISTORY_KEY) {
        sanitizeSearchHistoryStorage();
        emitChange("history-sync");
      }
    });
  }

  return {
    normalizeLevelId,
    getLevelStorageKey,
    getKnownLevelIds,

    getCurrentLevel() {
      return readMeta().currentLevel;
    },

    setCurrentLevel(levelId) {
      const normId = normalizeLevelId(levelId);
      writeMeta({ currentLevel: normId });
      // Đảm bảo khóa progress_hsk_{level} sẵn sàng cho cấp độ này
      readLevel(normId);
      emitChange("level-change", { levelId: normId });
    },

    getLevelProgress(levelId) {
      return normalizeLevelData(readLevel(levelId));
    },

    isMastered(levelId, wordId) {
      const level = readLevel(levelId);
      return Boolean(level.mastered[String(wordId)]);
    },

    setMastered(levelId, wordId, mastered) {
      const normId = normalizeLevelId(levelId);
      const level = readLevel(normId);
      const key = String(wordId);
      if (mastered) {
        level.mastered[key] = true;
      } else {
        delete level.mastered[key];
      }
      writeLevel(normId, level);
      emitChange("mastered", { levelId: normId, wordId: Number(wordId), mastered: Boolean(mastered) });
    },

    toggleMastered(levelId, wordId) {
      const next = !this.isMastered(levelId, wordId);
      this.setMastered(levelId, wordId, next);
      return next;
    },

    getMasteredIds(levelId) {
      const level = readLevel(levelId);
      return Object.keys(level.mastered).map(Number);
    },

    countMastered(levelId, words) {
      if (!Array.isArray(words) || words.length === 0) return 0;
      const mastered = readLevel(levelId).mastered;
      let count = 0;
      for (let i = 0; i < words.length; i++) {
        if (mastered[String(words[i].id)]) count++;
      }
      return count;
    },

    isFavorite(levelId, wordId) {
      const level = readLevel(levelId);
      return Boolean(level.favorites[String(wordId)]);
    },

    toggleFavorite(levelId, wordId) {
      const normId = normalizeLevelId(levelId);
      const level = readLevel(normId);
      const key = String(wordId);
      const next = !level.favorites[key];
      if (next) {
        level.favorites[key] = true;
      } else {
        delete level.favorites[key];
      }
      writeLevel(normId, level);
      emitChange("favorite", { levelId: normId, wordId: Number(wordId), favorite: next });
      return next;
    },

    recordQuiz(levelId, correct, total) {
      return recordPracticeStat(levelId, "quiz", correct, total);
    },

    getQuizStats(levelId) {
      return getPracticeStat(levelId, "quiz");
    },

    recordSentence(levelId, correct, total) {
      return recordPracticeStat(levelId, "sentence", correct, total);
    },

    getSentenceStats(levelId) {
      return getPracticeStat(levelId, "sentence");
    },

    recordListening(levelId, correct, total) {
      return recordPracticeStat(levelId, "listening", correct, total);
    },

    getListeningStats(levelId) {
      return getPracticeStat(levelId, "listening");
    },

    recordReading(levelId, readingId) {
      const normId = normalizeLevelId(levelId);
      const level = readLevel(normId);
      const key = String(readingId);
      if (!level.reading.completed[key]) {
        level.reading.completed[key] = true;
        level.reading.count = Object.keys(level.reading.completed).length;
        writeLevel(normId, level);
        emitChange("reading", { levelId: normId, ...level.reading });
      }
      return {
        completed: { ...level.reading.completed },
        count: level.reading.count,
      };
    },

    isReadingDone(levelId, readingId) {
      const level = readLevel(levelId);
      return Boolean(level.reading?.completed?.[String(readingId)]);
    },

    getReadingStats(levelId) {
      const level = readLevel(levelId);
      return {
        completed: { ...(level.reading?.completed || {}) },
        count: level.reading?.count || 0,
      };
    },

    recordTyping(levelId, correct, total) {
      return recordPracticeStat(levelId, "typing", correct, total);
    },

    getTypingStats(levelId) {
      return getPracticeStat(levelId, "typing");
    },

    resetLevel(levelId) {
      const normId = normalizeLevelId(levelId);
      writeLevel(normId, emptyLevel());
      emitChange("reset", { levelId: normId });
    },

    exportProgress() {
      const levelsSnapshot = {};
      for (const lvlId of getKnownLevelIds()) {
        levelsSnapshot[String(lvlId)] = readLevel(lvlId);
      }
      const exportData = {
        version: "3.0",
        storageScheme: "progress_hsk_{level}",
        appName: "HSK Lexis",
        exportedAt: new Date().toISOString(),
        data: {
          currentLevel: readMeta().currentLevel,
          levels: levelsSnapshot,
        },
      };
      const jsonStr = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hsk_progress_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    },

    importProgress(jsonInput) {
      try {
        const parsed = typeof jsonInput === "string" ? JSON.parse(jsonInput) : jsonInput;
        if (!parsed || typeof parsed !== "object") {
          return { success: false, error: "Dữ liệu JSON không hợp lệ." };
        }
        const stateData = parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
        if (!stateData.levels || typeof stateData.levels !== "object") {
          return { success: false, error: "Tệp sao lưu thiếu cấu trúc dữ liệu các cấp độ (levels)." };
        }

        const nextCurrent = normalizeLevelId(stateData.currentLevel ?? 1);
        writeMeta({ currentLevel: nextCurrent });

        for (const [lvlId, lvlData] of Object.entries(stateData.levels)) {
          if (lvlData && typeof lvlData === "object") {
            const normId = normalizeLevelId(lvlId);
            writeLevel(normId, normalizeLevelData(lvlData));
          }
        }

        emitChange("import", { levelId: nextCurrent });
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message || "Lỗi xử lý tệp sao lưu JSON." };
      }
    },

    // ================= TỪ ĐIỂN: LỊCH SỬ TRA CỨU SẠCH & THẺ TỪ CỦA TÔI =================
    getSearchHistory() {
      try {
        const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
        if (raw === null) return [...DEFAULT_SEARCH_HISTORY];

        const parsed = safeParseJson(raw, null);
        if (!Array.isArray(parsed)) {
          localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(DEFAULT_SEARCH_HISTORY));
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
          localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(cleaned));
        }

        return cleaned;
      } catch {
        return [...DEFAULT_SEARCH_HISTORY];
      }
    },

    addSearchHistory(term) {
      const clean = normalizeSearchKeyword(term);
      if (!clean) return [];
      try {
        const current = this.getSearchHistory();
        const next = [clean, ...current.filter((item) => item !== clean)].slice(0, MAX_SEARCH_HISTORY);
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
        return next;
      } catch (err) {
        console.warn("[ProgressStore] Không thể lưu lịch sử tra cứu:", err);
        return [];
      }
    },

    removeSearchHistory(term) {
      try {
        const clean = normalizeSearchKeyword(term);
        const history = this.getSearchHistory().filter((x) => x !== clean && x !== term);
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
        return history;
      } catch {
        return [];
      }
    },

    clearSearchHistory() {
      try {
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify([]));
      } catch {
        // ignore
      }
      return [];
    },

    sanitizeSearchHistory: sanitizeSearchHistoryStorage,

    getAllFavorites() {
      const favList = [];
      const seenIds = new Set();
      if (typeof DataStore === "undefined") return favList;

      for (const lvlId of getKnownLevelIds()) {
        const lvlData = readLevel(lvlId);
        if (!lvlData || !lvlData.favorites) continue;
        for (const wordId of Object.keys(lvlData.favorites)) {
          if (lvlData.favorites[wordId]) {
            const numId = Number(wordId);
            if (seenIds.has(numId)) continue;
            const word = DataStore.getVocabById(numId);
            if (word) {
              seenIds.add(numId);
              favList.push(word);
            }
          }
        }
      }
      return favList;
    },
  };
})();

if (typeof window !== "undefined") {
  window.ProgressStore = ProgressStore;
}
