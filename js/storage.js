/**
 * HSK Lexis - Centralized Progress Storage Manager
 * Quản lý lưu trữ tiến độ học tập, từ yêu thích và thống kê các chế độ luyện tập.
 * Tối ưu: In-memory cache (tránh JSON.parse lặp lại), đồng bộ đa tab và chuẩn hóa levelId.
 */

/**
 * Chuẩn hóa từ khóa tìm kiếm: loại bỏ khoảng trắng và toàn bộ dấu câu tiếng Trung & tiếng Anh ở 2 đầu
 */
function cleanSearchQuery(text) {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/^[。，！？、.,!?;:"'“”‘’()（）\[\]【】\s]+/g, "")
    .replace(/[。，！？、.,!?;:"'“”‘’()（）\[\]【】\s]+$/g, "")
    .trim();
}
window.cleanSearchQuery = cleanSearchQuery;

const ProgressStore = (() => {
  const STORAGE_KEY = "hsk-progress-v2";
  const LEGACY_KEY = "hsk-progress-v1";
  const HSK3_SACH_KEY = "progress_hsk_3_sach";
  const HSK4_KEY = "progress_hsk_4";
  const SEARCH_HISTORY_KEY = "hsk-search-history";
  const DEFAULT_SEARCH_HISTORY = ["打", "起", "话", "工作", "朋友", "喜欢"];

  let cachedState = null;

  function normalizeLevelId(levelId) {
    if (String(levelId) === "hsk3_sach") return 3;
    const num = Number(levelId);
    return Number.isFinite(num) && num > 0 ? num : 1;
  }

  function normalizeStat(stat) {
    if (!stat || typeof stat !== "object") {
      return { correct: 0, total: 0, lastScore: null };
    }
    return {
      correct: Number(stat.correct) || 0,
      total: Number(stat.total) || 0,
      lastScore: typeof stat.lastScore === "number" ? stat.lastScore : null,
    };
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

  function normalizeLevelData(lvl) {
    const base = emptyLevel();
    if (!lvl || typeof lvl !== "object") return base;

    base.mastered = lvl.mastered && typeof lvl.mastered === "object" ? { ...lvl.mastered } : {};
    base.favorites = lvl.favorites && typeof lvl.favorites === "object" ? { ...lvl.favorites } : {};
    base.quiz = normalizeStat(lvl.quiz);
    base.sentence = normalizeStat(lvl.sentence);
    base.listening = normalizeStat(lvl.listening);
    base.typing = normalizeStat(lvl.typing);

    if (lvl.reading && typeof lvl.reading === "object") {
      const completed =
        lvl.reading.completed && typeof lvl.reading.completed === "object" ? { ...lvl.reading.completed } : {};
      const count =
        typeof lvl.reading.count === "number" && Number.isFinite(lvl.reading.count)
          ? lvl.reading.count
          : Object.keys(completed).length;
      base.reading = { completed, count };
    }

    return base;
  }

  function safeParseJson(raw, fallback = null) {
    if (!raw || typeof raw !== "string") return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  // Đọc dữ liệu với bộ nhớ đệm in-memory + try-catch an toàn và tự động migrate từ v1
  function read() {
    if (cachedState) return cachedState;

    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const legacyRaw = localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          raw = legacyRaw;
          try {
            localStorage.setItem(STORAGE_KEY, legacyRaw);
          } catch {
            // Bỏ qua nếu bộ nhớ đầy khi migrate
          }
        }
      }

      const parsed = safeParseJson(raw, {}) || {};
      const rawLevels = parsed.levels && typeof parsed.levels === "object" ? parsed.levels : {};
      const normalizedLevels = {};

      for (const [lvlId, lvlData] of Object.entries(rawLevels)) {
        normalizedLevels[String(normalizeLevelId(lvlId))] = normalizeLevelData(lvlData);
      }

      // Tự động migrate tiến độ HSK 3.1 cũ (progress_hsk_3_sach) sang HSK 3 ("3") nếu có
      const sachParsed = safeParseJson(localStorage.getItem(HSK3_SACH_KEY), null);
      if (sachParsed) {
        const migrated = normalizeLevelData(sachParsed);
        const existing3 = normalizedLevels["3"];
        if (existing3) {
          Object.assign(migrated.mastered, existing3.mastered, migrated.mastered);
          Object.assign(migrated.favorites, existing3.favorites, migrated.favorites);
        }
        normalizedLevels["3"] = migrated;
      }

      // Đọc tiến độ riêng của HSK 4 từ key độc lập (progress_hsk_4)
      const hsk4Parsed = safeParseJson(localStorage.getItem(HSK4_KEY), null);
      if (hsk4Parsed) {
        normalizedLevels["4"] = normalizeLevelData(hsk4Parsed);
      }

      cachedState = {
        currentLevel: normalizeLevelId(parsed.currentLevel),
        levels: normalizedLevels,
      };
      return cachedState;
    } catch (err) {
      console.warn("[ProgressStore] Lỗi đọc dữ liệu localStorage:", err);
      cachedState = { currentLevel: 1, levels: {} };
      return cachedState;
    }
  }

  // Ghi dữ liệu an toàn với try-catch (chống lỗi QuotaExceededError)
  function write(state) {
    cachedState = state;
    try {
      const levelsCopy = { ...(state.levels || {}) };
      if (levelsCopy["hsk3_sach"]) {
        localStorage.setItem(HSK3_SACH_KEY, JSON.stringify(levelsCopy["hsk3_sach"]));
        delete levelsCopy["hsk3_sach"];
      }
      if (levelsCopy["4"]) {
        localStorage.setItem(HSK4_KEY, JSON.stringify(levelsCopy["4"]));
        delete levelsCopy["4"];
      }
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentLevel: normalizeLevelId(state.currentLevel),
          levels: levelsCopy,
        })
      );
      return true;
    } catch (err) {
      console.error("[ProgressStore] Không thể lưu vào localStorage:", err);
      return false;
    }
  }

  // Đảm bảo cấu trúc dữ liệu của một cấp độ luôn đầy đủ các trường
  function ensureLevel(state, levelId) {
    const id = String(normalizeLevelId(levelId));
    if (!state.levels[id]) {
      state.levels[id] = emptyLevel();
    } else {
      const lvl = state.levels[id];
      if (!lvl.mastered || typeof lvl.mastered !== "object") lvl.mastered = {};
      if (!lvl.favorites || typeof lvl.favorites !== "object") lvl.favorites = {};
      if (!lvl.quiz) lvl.quiz = { correct: 0, total: 0, lastScore: null };
      if (!lvl.sentence) lvl.sentence = { correct: 0, total: 0, lastScore: null };
      if (!lvl.listening) lvl.listening = { correct: 0, total: 0, lastScore: null };
      if (!lvl.reading || typeof lvl.reading !== "object") lvl.reading = { completed: {}, count: 0 };
      if (!lvl.reading.completed || typeof lvl.reading.completed !== "object") lvl.reading.completed = {};
      if (typeof lvl.reading.count !== "number") lvl.reading.count = Object.keys(lvl.reading.completed).length;
      if (!lvl.typing) lvl.typing = { correct: 0, total: 0, lastScore: null };
    }
    return state.levels[id];
  }

  // Bắn CustomEvent để đồng bộ ngay lập tức cho Sidebar và các thành phần khác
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
    const state = read();
    const normId = normalizeLevelId(levelId);
    const level = ensureLevel(state, normId);
    const stat = level[key];
    stat.correct += Number(correct) || 0;
    stat.total += Number(total) || 0;
    stat.lastScore = total ? Math.round((correct / total) * 100) : 0;
    write(state);
    emitChange(key, { levelId: normId, ...stat });
    return stat;
  }

  function getPracticeStat(levelId, key) {
    const state = read();
    return ensureLevel(state, levelId)[key] || { correct: 0, total: 0, lastScore: null };
  }

  // Đồng bộ cache khi có tab khác cập nhật localStorage
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY || e.key === HSK3_SACH_KEY || e.key === HSK4_KEY) {
        cachedState = null;
        emitChange("external-sync");
      }
    });
  }

  return {
    getCurrentLevel() {
      return read().currentLevel;
    },

    setCurrentLevel(levelId) {
      const state = read();
      state.currentLevel = normalizeLevelId(levelId);
      write(state);
      emitChange("level-change", { levelId: state.currentLevel });
    },

    isMastered(levelId, wordId) {
      const state = read();
      const level = ensureLevel(state, levelId);
      return Boolean(level.mastered[String(wordId)]);
    },

    setMastered(levelId, wordId, mastered) {
      const state = read();
      const normId = normalizeLevelId(levelId);
      const level = ensureLevel(state, normId);
      const key = String(wordId);
      if (mastered) {
        level.mastered[key] = true;
      } else {
        delete level.mastered[key];
      }
      write(state);
      emitChange("mastered", { levelId: normId, wordId: Number(wordId), mastered: Boolean(mastered) });
    },

    toggleMastered(levelId, wordId) {
      const next = !this.isMastered(levelId, wordId);
      this.setMastered(levelId, wordId, next);
      return next;
    },

    getMasteredIds(levelId) {
      const state = read();
      const level = ensureLevel(state, levelId);
      return Object.keys(level.mastered).map(Number);
    },

    countMastered(levelId, words) {
      if (!Array.isArray(words) || words.length === 0) return 0;
      const state = read();
      const level = ensureLevel(state, levelId);
      const mastered = level.mastered;
      let count = 0;
      for (let i = 0; i < words.length; i++) {
        if (mastered[String(words[i].id)]) count++;
      }
      return count;
    },

    isFavorite(levelId, wordId) {
      const state = read();
      const level = ensureLevel(state, levelId);
      return Boolean(level.favorites[String(wordId)]);
    },

    toggleFavorite(levelId, wordId) {
      const state = read();
      const normId = normalizeLevelId(levelId);
      const level = ensureLevel(state, normId);
      const key = String(wordId);
      const next = !level.favorites[key];
      if (next) {
        level.favorites[key] = true;
      } else {
        delete level.favorites[key];
      }
      write(state);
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
      const state = read();
      const normId = normalizeLevelId(levelId);
      const level = ensureLevel(state, normId);
      const key = String(readingId);
      if (!level.reading.completed[key]) {
        level.reading.completed[key] = true;
        level.reading.count = Object.keys(level.reading.completed).length;
        write(state);
        emitChange("reading", { levelId: normId, ...level.reading });
      }
      return level.reading;
    },

    isReadingDone(levelId, readingId) {
      const state = read();
      const level = ensureLevel(state, levelId);
      return Boolean(level.reading?.completed?.[String(readingId)]);
    },

    getReadingStats(levelId) {
      const state = read();
      return ensureLevel(state, levelId).reading || { completed: {}, count: 0 };
    },

    recordTyping(levelId, correct, total) {
      return recordPracticeStat(levelId, "typing", correct, total);
    },

    getTypingStats(levelId) {
      return getPracticeStat(levelId, "typing");
    },

    resetLevel(levelId) {
      const state = read();
      const normId = normalizeLevelId(levelId);
      state.levels[String(normId)] = emptyLevel();
      write(state);
      emitChange("reset", { levelId: normId });
    },

    exportProgress() {
      const state = read();
      const exportData = {
        version: "2.0",
        appName: "HSK Lexis",
        exportedAt: new Date().toISOString(),
        data: state,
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
        const cleanState = {
          currentLevel: normalizeLevelId(stateData.currentLevel),
          levels: {},
        };
        for (const [lvlId, lvlData] of Object.entries(stateData.levels)) {
          if (lvlData && typeof lvlData === "object") {
            cleanState.levels[String(normalizeLevelId(lvlId))] = normalizeLevelData(lvlData);
          }
        }
        write(cleanState);
        emitChange("import", { levelId: cleanState.currentLevel });
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message || "Lỗi xử lý tệp sao lưu JSON." };
      }
    },

    // ================= TỪ ĐIỂN: LỊCH SỬ TRA CỨU & THẺ TỪ CỦA TÔI =================
    getSearchHistory() {
      try {
        const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
        if (!raw) return [...DEFAULT_SEARCH_HISTORY];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [...DEFAULT_SEARCH_HISTORY];

        const cleaned = [];
        let modified = false;
        for (const item of parsed) {
          const c = cleanSearchQuery(item);
          if (c && !cleaned.includes(c)) {
            cleaned.push(c);
          }
          if (c !== item) modified = true;
        }
        if (modified || cleaned.length !== parsed.length) {
          localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(cleaned));
        }
        return cleaned.length > 0 ? cleaned : [...DEFAULT_SEARCH_HISTORY];
      } catch {
        return [...DEFAULT_SEARCH_HISTORY];
      }
    },

    addSearchHistory(term) {
      if (!term || typeof term !== "string") return;
      const clean = cleanSearchQuery(term);
      if (!clean) return;
      try {
        let history = this.getSearchHistory().filter((x) => x !== clean);
        history.unshift(clean);
        if (history.length > 15) history = history.slice(0, 15);
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
      } catch (e) {
        console.warn("[DictStore] Failed to save search history:", e);
      }
    },

    removeSearchHistory(term) {
      try {
        const clean = cleanSearchQuery(term);
        const history = this.getSearchHistory().filter((x) => x !== clean && x !== term);
        localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
        return history;
      } catch {
        return [];
      }
    },

    clearSearchHistory() {
      try {
        localStorage.removeItem(SEARCH_HISTORY_KEY);
      } catch {
        // ignore
      }
    },

    getAllFavorites() {
      const state = read();
      const favList = [];
      const seenIds = new Set();
      if (typeof DataStore === "undefined") return favList;

      for (const lvlData of Object.values(state.levels)) {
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
