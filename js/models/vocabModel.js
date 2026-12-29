/**
 * HSK Lexis – Vocabulary, Grammar, Sentence & Reading Domain Model (js/models/vocabModel.js)
 * - Gộp dữ liệu HSK 1–4 gốc với dữ liệu người dùng tự thêm (custom_hsk4_data) mà không đè lên ID cố định
 * - Lọc từ vựng O(1) theo cấp độ / chủ đề / trạng thái thuộc, tìm kiếm đa chế độ (CN / Pinyin / Tiếng Việt)
 * - Truy vấn câu mẫu theo cấp độ & tag ngữ pháp, ngữ pháp, bảng so sánh, bài đọc hiểu và từ điển Hán tự
 */

import {
  normalizeSearchKeyword,
  normalizeVietnamese,
  normalizePinyinRaw,
} from "./storage.js";

export class VocabModel {
  constructor({
    levels = [],
    hsk1Topics = [],
    hsk1Vocab = [],
    hsk2Topics = [],
    hsk2Vocab = [],
    hsk3Topics = [],
    hsk3Vocab = [],
    hsk4Lessons = [],
    sentences = [],
    grammarParts = [],
    grammarData = [],
    grammarComparisons = [],
    readingData = [],
    dictionaryMeta = {},
    storage = null,
  } = {}) {
    this._storage = storage;
    this._baseLevels = levels.map((l) => ({ ...l }));
    this._staticTopics = [...hsk1Topics, ...hsk2Topics, ...hsk3Topics].map((t) => ({ ...t }));
    this._staticVocab = [...hsk1Vocab, ...hsk2Vocab, ...hsk3Vocab].map((w) => ({ ...w }));
    this._baseHsk4Lessons = hsk4Lessons;

    this._sentences = Array.isArray(sentences) ? sentences : [];
    this._grammarParts = Array.isArray(grammarParts) ? grammarParts : [];
    this._grammarData = Array.isArray(grammarData) ? grammarData : [];
    this._grammarComparisons = Array.isArray(grammarComparisons) ? grammarComparisons : [];
    this._readingData = Array.isArray(readingData) ? readingData : [];

    this._commonRadicals = dictionaryMeta.COMMON_RADICALS || [];
    this._hotKeywords = dictionaryMeta.HOT_KEYWORDS || [];
    this._sinoVietDict = dictionaryMeta.SINO_VIET_DICT || {};
    this._dictGrammarPoints = dictionaryMeta.DICT_GRAMMAR_POINTS || [];
    this._ocrSamples = dictionaryMeta.OCR_SAMPLES || [];
    this._defaultHandwritingCandidates = dictionaryMeta.DEFAULT_HANDWRITING_CANDIDATES || [];
    this._offlineStrokeBuckets = dictionaryMeta.OFFLINE_STROKE_BUCKETS || {};

    this._levels = [];
    this._topics = [];
    this._allVocab = [];
    this._mergedHsk4Lessons = [];

    this._vocabByLevel = new Map();
    this._vocabByTopic = new Map();
    this._vocabById = new Map();
    this._sentencesByLevel = new Map();
    this._sentencesById = new Map();
    this._singleCharSet = new Set();

    this._buildSentenceIndex();
    this.syncData();
  }

  normalizeLevelId(levelId) {
    if (levelId == null) return null;
    if (String(levelId) === "hsk3_sach") return 3;
    const num = Number(levelId);
    return Number.isNaN(num) ? levelId : num;
  }

  _buildSentenceIndex() {
    this._sentencesByLevel.clear();
    this._sentencesById.clear();
    for (let i = 0; i < this._sentences.length; i++) {
      const s = this._sentences[i];
      let list = this._sentencesByLevel.get(s.level);
      if (!list) {
        list = [];
        this._sentencesByLevel.set(s.level, list);
      }
      list.push(s);
      this._sentencesById.set(s.id, s);
    }
  }

  /**
   * Gộp bài học HSK 4 gốc + dữ liệu người dùng nhập thêm trong localStorage (custom_hsk4_data)
   * và xây dựng lại chỉ mục O(1) cho toàn bộ kho từ vựng HSK 1–4.
   */
  syncData() {
    const custom = this._storage ? this._storage.readCustomHsk4Data() : { lessons: [] };
    const lessonMap = new Map();

    this._baseHsk4Lessons.forEach((lesson) => {
      lessonMap.set(lesson.id, {
        id: lesson.id,
        badge: lesson.badge || "",
        name: lesson.name,
        cn: lesson.cn || "",
        words: Array.isArray(lesson.words) ? lesson.words.map((w) => ({ ...w })) : [],
        passages: Array.isArray(lesson.passages) ? lesson.passages.map((p) => ({ ...p })) : [],
        isCustom: false,
      });
    });

    (custom.lessons || []).forEach((cLesson) => {
      if (!cLesson || !cLesson.id) return;
      if (lessonMap.has(cLesson.id)) {
        const target = lessonMap.get(cLesson.id);
        if (Array.isArray(cLesson.words)) {
          target.words = target.words.concat(cLesson.words.map((w) => ({ ...w, isCustom: true })));
        }
        if (Array.isArray(cLesson.passages)) {
          target.passages = target.passages.concat(cLesson.passages);
        }
      } else {
        lessonMap.set(cLesson.id, {
          id: cLesson.id,
          badge: cLesson.badge || "",
          name: cLesson.name || cLesson.id,
          cn: cLesson.cn || "自选课程",
          words: Array.isArray(cLesson.words)
            ? cLesson.words.map((w) => ({ ...w, isCustom: true }))
            : [],
          passages: Array.isArray(cLesson.passages) ? cLesson.passages : [],
          isCustom: true,
        });
      }
    });

    this._mergedHsk4Lessons = Array.from(lessonMap.values());

    // Cấp phát ID an toàn cho HSK 4, bảo toàn tuyệt đối các ID cố định (ví dụ 20394..20446)
    const usedIds = new Set();
    for (const w of this._staticVocab) {
      if (w.id != null) usedIds.add(Number(w.id));
    }
    for (const lesson of this._mergedHsk4Lessons) {
      for (const w of lesson.words || []) {
        if (w.id != null) usedIds.add(Number(w.id));
      }
    }

    let nextHsk4Id = 20001;
    const allocateNextHsk4Id = () => {
      while (usedIds.has(nextHsk4Id)) nextHsk4Id++;
      const assigned = nextHsk4Id++;
      usedIds.add(assigned);
      return assigned;
    };

    const hsk4Topics = [];
    const hsk4Vocab = [];

    this._mergedHsk4Lessons.forEach((lesson) => {
      const words = lesson.words || [];
      hsk4Topics.push({
        id: lesson.id,
        level: 4,
        badge: lesson.badge || "",
        name: lesson.name,
        cn: lesson.cn || "",
        count: words.length,
        hasPassages: Boolean(lesson.passages && lesson.passages.length),
        isCustom: Boolean(lesson.isCustom),
      });

      words.forEach((w) => {
        const id = w.id != null ? Number(w.id) : allocateNextHsk4Id();
        hsk4Vocab.push({
          id,
          level: 4,
          topicId: lesson.id,
          lessonId: lesson.id,
          lessonTitle: lesson.name,
          hanzi: String(w.hanzi || "").trim(),
          pinyin: String(w.pinyin || "").trim(),
          pos: String(w.pos || "").trim(),
          meaning: String(w.meaning || "").trim(),
          examples: Array.isArray(w.examples) ? w.examples : [],
          isCustom: Boolean(w.isCustom),
        });
      });
    });

    this._topics = [...this._staticTopics, ...hsk4Topics];
    this._allVocab = [...this._staticVocab, ...hsk4Vocab];

    // Xây dựng chỉ mục tra cứu O(1)
    this._vocabByLevel.clear();
    this._vocabByTopic.clear();
    this._vocabById.clear();
    this._singleCharSet.clear();

    for (let i = 0; i < this._allVocab.length; i++) {
      const w = this._allVocab[i];
      let lvlList = this._vocabByLevel.get(w.level);
      if (!lvlList) {
        lvlList = [];
        this._vocabByLevel.set(w.level, lvlList);
      }
      lvlList.push(w);

      if (w.topicId) {
        let topicList = this._vocabByTopic.get(w.topicId);
        if (!topicList) {
          topicList = [];
          this._vocabByTopic.set(w.topicId, topicList);
        }
        topicList.push(w);
      }

      this._vocabById.set(w.id, w);

      const text = w.hanzi || "";
      for (const ch of text) {
        if (/[\u4e00-\u9fff]/.test(ch)) {
          this._singleCharSet.add(ch);
        }
      }
    }

    this._levels = this._baseLevels.map((lvl) => ({
      ...lvl,
      totalWords: (this._vocabByLevel.get(lvl.id) || []).length || lvl.totalWords || 0,
    }));

    return {
      lessons: this._mergedHsk4Lessons,
      totalVocab: this._allVocab.length,
    };
  }

  // ================= LEVELS, TOPICS & VOCABULARY QUERIES =================
  getEnabledLevels() {
    return this._levels.filter((level) => level.enabled);
  }

  getLevel(id) {
    const target = this.normalizeLevelId(id);
    return this._levels.find((level) => level.id === target) || null;
  }

  getTopicsByLevel(levelId) {
    const target = this.normalizeLevelId(levelId);
    return this._topics.filter((topic) => topic.level === target);
  }

  getTopic(topicId) {
    if (!topicId || topicId === "all") return null;
    return this._topics.find((topic) => topic.id === topicId) || null;
  }

  getAllVocab() {
    return this._allVocab;
  }

  getVocabById(id) {
    return this._vocabById.get(Number(id)) || null;
  }

  getVocab({ level, topicId, search = "", filterStatus = "all", masteredIds = null } = {}) {
    const cleanSearch = normalizeSearchKeyword(search);
    const queryLower = cleanSearch.toLowerCase();
    const queryNormVi = cleanSearch ? normalizeVietnamese(cleanSearch) : "";
    const queryNormPy = cleanSearch ? normalizePinyinRaw(cleanSearch) : "";
    const normalizedLevel = this.normalizeLevelId(level);

    let baseList = null;
    if (topicId && topicId !== "all") {
      baseList = this._vocabByTopic.get(topicId) || [];
    } else if (normalizedLevel != null) {
      baseList = this._vocabByLevel.get(normalizedLevel) || [];
    } else {
      baseList = this._allVocab;
    }

    const masteredSet =
      filterStatus !== "all" && Array.isArray(masteredIds) ? new Set(masteredIds) : null;

    if (
      !cleanSearch &&
      filterStatus === "all" &&
      (topicId === "all" || !topicId) &&
      normalizedLevel != null
    ) {
      return baseList;
    }

    return baseList.filter((word) => {
      if (normalizedLevel != null && word.level !== normalizedLevel) return false;
      if (topicId && topicId !== "all" && word.topicId !== topicId) return false;

      if (filterStatus !== "all" && masteredSet) {
        const isMastered = masteredSet.has(word.id);
        if (filterStatus === "mastered" && !isMastered) return false;
        if (filterStatus === "learning" && isMastered) return false;
      }

      if (!cleanSearch) return true;

      if (word.hanzi.includes(cleanSearch)) return true;
      if (word.pinyin.toLowerCase().includes(queryLower)) return true;
      if (queryNormPy && normalizePinyinRaw(word.pinyin).includes(queryNormPy)) return true;
      if (word.meaning.toLowerCase().includes(queryLower)) return true;
      if (queryNormVi.length >= 2 && normalizeVietnamese(word.meaning).includes(queryNormVi)) {
        return true;
      }
      return false;
    });
  }

  getAllFavorites() {
    if (!this._storage) return [];
    const favIds = this._storage.getAllFavoriteWordIds();
    const list = [];
    for (const id of favIds) {
      const word = this.getVocabById(id);
      if (word) list.push(word);
    }
    return list;
  }

  // ================= HSK 4 PASSAGES & CUSTOM USER DATA =================
  getHsk4Lessons() {
    return this._mergedHsk4Lessons;
  }

  hasCustomHsk4Data() {
    if (!this._storage) return false;
    return this._storage.readCustomHsk4Data().lessons.length > 0;
  }

  getPassages(lessonId) {
    if (!lessonId || lessonId === "all") {
      return this._mergedHsk4Lessons.flatMap((l) =>
        (l.passages || []).map((p) => ({ ...p, lessonId: l.id, lessonName: l.name }))
      );
    }
    const found = this._mergedHsk4Lessons.find((l) => l.id === lessonId);
    return found && Array.isArray(found.passages)
      ? found.passages.map((p) => ({ ...p, lessonId: found.id, lessonName: found.name }))
      : [];
  }

  parseHsk4Input(rawText) {
    const trimmed = (rawText || "").trim();
    if (!trimmed) return { words: [], passages: [], lessonTitle: null, lessonCn: null };

    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const words = parsed
          .filter((item) => item && item.hanzi)
          .map((item) => ({
            hanzi: String(item.hanzi).trim(),
            pinyin: String(item.pinyin || "").trim(),
            pos: String(item.pos || "").trim(),
            meaning: String(item.meaning || "").trim(),
            examples: Array.isArray(item.examples) ? item.examples : [],
          }));
        return { words, passages: [], lessonTitle: null, lessonCn: null };
      }
      if (parsed && typeof parsed === "object") {
        const words = Array.isArray(parsed.words)
          ? parsed.words
              .filter((item) => item && item.hanzi)
              .map((item) => ({
                hanzi: String(item.hanzi).trim(),
                pinyin: String(item.pinyin || "").trim(),
                pos: String(item.pos || "").trim(),
                meaning: String(item.meaning || "").trim(),
                examples: Array.isArray(item.examples) ? item.examples : [],
              }))
          : [];
        const passages = Array.isArray(parsed.passages) ? parsed.passages : [];
        return {
          words,
          passages,
          lessonTitle: parsed.lessonTitle || parsed.name || null,
          lessonCn: parsed.cn || null,
        };
      }
    }

    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const words = [];
    for (const line of lines) {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length >= 2 && parts[0]) {
        if (parts.length >= 4) {
          words.push({
            hanzi: parts[0],
            pinyin: parts[1],
            pos: parts[2],
            meaning: parts.slice(3).join(" | "),
          });
        } else if (parts.length === 3) {
          words.push({ hanzi: parts[0], pinyin: parts[1], pos: "", meaning: parts[2] });
        } else {
          words.push({ hanzi: parts[0], pinyin: "", pos: "", meaning: parts[1] });
        }
      }
    }
    return { words, passages: [], lessonTitle: null, lessonCn: null };
  }

  appendCustomHsk4Data({ targetLessonId, newLessonTitle, newLessonCn, words = [], passages = [] }) {
    if ((!words || !words.length) && (!passages || !passages.length)) {
      throw new Error("Không có từ vựng hoặc bài khóa hợp lệ để thêm.");
    }
    if (!this._storage) {
      throw new Error("StorageModel chưa sẵn sàng.");
    }

    const custom = this._storage.readCustomHsk4Data();
    let lessonId = targetLessonId;

    if (!lessonId || lessonId === "__new__") {
      const existingCount = this._mergedHsk4Lessons.length;
      lessonId = `hsk4-lesson-custom-${Date.now()}`;
      const title = (newLessonTitle || "").trim() || `Bài ${existingCount + 1}`;
      custom.lessons.push({
        id: lessonId,
        badge: "Tự thêm",
        name: title,
        cn: (newLessonCn || "").trim() || "每日补充",
        words,
        passages,
      });
    } else {
      let existingCustom = custom.lessons.find((l) => l.id === lessonId);
      if (!existingCustom) {
        const builtIn = this._baseHsk4Lessons.find((l) => l.id === lessonId);
        existingCustom = {
          id: lessonId,
          badge: builtIn ? builtIn.badge || "" : "",
          name: builtIn ? builtIn.name : lessonId,
          cn: builtIn ? builtIn.cn : "",
          words: [],
          passages: [],
        };
        custom.lessons.push(existingCustom);
      }
      existingCustom.words = (existingCustom.words || []).concat(words);
      existingCustom.passages = (existingCustom.passages || []).concat(passages);
    }

    this._storage.writeCustomHsk4Data(custom);
    const syncRes = this.syncData();
    return {
      lessonId,
      addedWords: words.length,
      addedPassages: passages.length,
      ...syncRes,
    };
  }

  clearCustomHsk4Data() {
    if (this._storage) {
      this._storage.clearCustomHsk4Data();
    }
    return this.syncData();
  }

  // ================= SENTENCES & GRAMMAR QUERIES =================
  getSentences({ level } = {}) {
    if (level == null) return this._sentences;
    return this._sentencesByLevel.get(this.normalizeLevelId(level)) || [];
  }

  getSentenceById(id) {
    return this._sentencesById.get(Number(id)) || null;
  }

  matchesGrammarTag(text, tag) {
    if (!text || !tag) return false;
    if (tag.includes("……") || tag.includes("...")) {
      const parts = tag.split(/……|\.{3}/).filter(Boolean);
      let pos = 0;
      for (const p of parts) {
        const found = text.indexOf(p, pos);
        if (found === -1) return false;
        pos = found + p.length;
      }
      return true;
    }
    return text.includes(tag);
  }

  _tokenizeExampleSentence(zh) {
    const clean = (zh || "").replace(/[。？！.!?]+$/g, "").trim();
    if (!clean) return [];
    const tokens = [];
    const clauses = clean
      .split(/[，,、；;]+/)
      .map((c) => c.trim())
      .filter(Boolean);
    for (const clause of clauses) {
      let i = 0;
      while (i < clause.length) {
        if (/\s/.test(clause[i])) {
          i++;
          continue;
        }
        const remaining = clause.length - i;
        const step = remaining >= 3 ? 2 : remaining === 2 ? 2 : 1;
        tokens.push(clause.slice(i, i + step));
        i += step;
      }
    }
    return tokens;
  }

  getSentencesForGrammar(grammarItem, currentLevel = 1) {
    if (!grammarItem) return [];
    const tags = grammarItem.grammarTags || [];
    const matched = this._sentences.filter((s) => {
      const text = (s.correctOrder || []).join("");
      return tags.some((tag) => this.matchesGrammarTag(text, tag));
    });

    const seenTexts = new Set(matched.map((s) => (s.correctOrder || []).join("")));
    const extras = [];
    (grammarItem.examples || []).forEach((ex, idx) => {
      const norm = (ex.zh || "").replace(/[。？！.!?，,、\s]+/g, "");
      const hasNorm = Array.from(seenTexts).some(
        (t) => t.replace(/[。？！.!?，,、\s]+/g, "") === norm
      );
      if (!hasNorm) {
        const tokens = this._tokenizeExampleSentence(ex.zh);
        if (tokens.length >= 2) {
          extras.push({
            id: `g_${grammarItem.id}_${idx}`,
            level: currentLevel,
            pinyin: ex.pinyin,
            vietnamese: ex.vi,
            correctOrder: tokens,
            grammarId: grammarItem.id,
          });
        }
      }
    });

    return [...matched, ...extras];
  }

  findMatchingGrammarsForSentence(question) {
    if (!question || !this._grammarData.length) return [];
    if (question.grammarId) {
      const exact = this._grammarData.find((g) => g.id === question.grammarId);
      if (exact) return [exact];
    }
    const text = (question.correctOrder || []).join("");
    const scored = [];
    for (const g of this._grammarData) {
      let bestScore = 0;
      for (const tag of g.grammarTags || []) {
        if (this.matchesGrammarTag(text, tag)) {
          const score = (tag.includes("……") ? 10 : 0) + tag.length;
          if (score > bestScore) bestScore = score;
        }
      }
      if (bestScore > 0) scored.push({ g, score: bestScore });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 2).map((item) => item.g);
  }

  getGrammarParts() {
    return this._grammarParts;
  }

  getTotalGrammarCount() {
    return this._grammarData.length;
  }

  getTotalComparisonCount() {
    return this._grammarComparisons.length;
  }

  getGrammarById(id) {
    return this._grammarData.find((g) => g.id === Number(id)) || null;
  }

  getGrammarList({ partId = "all", query = "" } = {}) {
    const cleanQuery = normalizeSearchKeyword(query).toLowerCase();
    return this._grammarData.filter((g) => {
      if (partId !== "all" && g.partId !== partId) return false;
      if (!cleanQuery) return true;
      const inExamples = (g.examples || []).some(
        (ex) =>
          (ex.zh || "").toLowerCase().includes(cleanQuery) ||
          (ex.pinyin || "").toLowerCase().includes(cleanQuery) ||
          (ex.vi || "").toLowerCase().includes(cleanQuery)
      );
      return (
        (g.title || "").toLowerCase().includes(cleanQuery) ||
        (g.meaning || "").toLowerCase().includes(cleanQuery) ||
        (g.formula || "").toLowerCase().includes(cleanQuery) ||
        (g.note || "").toLowerCase().includes(cleanQuery) ||
        (g.part || "").toLowerCase().includes(cleanQuery) ||
        inExamples
      );
    });
  }

  getGrammarComparisons({ query = "" } = {}) {
    const cleanQuery = normalizeSearchKeyword(query).toLowerCase();
    if (!cleanQuery) return this._grammarComparisons;
    return this._grammarComparisons.filter(
      (c) =>
        c.pair.toLowerCase().includes(cleanQuery) ||
        c.itemA.label.toLowerCase().includes(cleanQuery) ||
        c.itemA.desc.toLowerCase().includes(cleanQuery) ||
        c.itemA.example.toLowerCase().includes(cleanQuery) ||
        c.itemB.label.toLowerCase().includes(cleanQuery) ||
        c.itemB.desc.toLowerCase().includes(cleanQuery) ||
        c.itemB.example.toLowerCase().includes(cleanQuery)
    );
  }

  // ================= READING QUERIES =================
  getReadings({ level, type } = {}) {
    const normalizedLevel = this.normalizeLevelId(level);
    return this._readingData.filter((r) => {
      if (normalizedLevel != null && r.level !== normalizedLevel) return false;
      if (type && type !== "all" && r.type !== type) return false;
      return true;
    });
  }

  getReadingById(id) {
    return this._readingData.find((r) => r.id === id) || null;
  }

  // ================= SMART DICTIONARY QUERIES =================
  getCommonRadicals() {
    return this._commonRadicals;
  }

  getHotKeywords() {
    return this._hotKeywords;
  }

  getOcrSamples() {
    return this._ocrSamples;
  }

  getDefaultHandwritingCandidates() {
    return [...this._defaultHandwritingCandidates];
  }

  getSinoVietnamese(char) {
    return this._sinoVietDict[char] || "---";
  }

  searchDictionaryWords(query, langMode = "cn") {
    const qRaw = normalizeSearchKeyword(query);
    if (!qRaw) return [];
    const qLower = qRaw.toLowerCase();
    const qNormVi = normalizeVietnamese(qRaw);
    const qNormPy = normalizePinyinRaw(qRaw);
    const hasHanzi = /[\u4e00-\u9fff]/.test(qRaw);
    const matches = [];

    for (let i = 0; i < this._allVocab.length; i++) {
      const w = this._allVocab[i];
      let score = 0;

      if (hasHanzi) {
        if (w.hanzi === qRaw) score = 100;
        else if (w.hanzi.startsWith(qRaw)) score = 85;
        else if (w.hanzi.includes(qRaw)) score = 70;
      } else if (langMode === "vi") {
        const viNorm = normalizeVietnamese(w.meaning);
        if (viNorm === qNormVi) score = 100;
        else if (viNorm.startsWith(qNormVi)) score = 80;
        else if (viNorm.includes(qNormVi)) score = 60;
        else if (w.meaning.toLowerCase().includes(qLower)) score = 40;
      } else {
        if (w.hanzi === qRaw) score = 100;
        else if (w.hanzi.startsWith(qRaw)) score = 85;
        else if (w.hanzi.includes(qRaw)) score = 70;
        else {
          const pyNorm = normalizePinyinRaw(w.pinyin);
          if (pyNorm && pyNorm === qNormPy) score = 90;
          else if (pyNorm && qNormPy && pyNorm.startsWith(qNormPy)) score = 75;
          else if (pyNorm && qNormPy && pyNorm.includes(qNormPy)) score = 55;
          else {
            const viNorm = normalizeVietnamese(w.meaning);
            if (qNormVi.length >= 2 && viNorm.includes(qNormVi)) score = 40;
          }
        }
      }

      if (score > 0) matches.push({ word: w, score });
    }

    matches.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.word.level !== b.word.level) return a.word.level - b.word.level;
      return a.word.hanzi.length - b.word.hanzi.length;
    });

    return matches.map((m) => m.word);
  }

  searchDictionarySentences(query, primaryWord = null) {
    const qTrim = normalizeSearchKeyword(query);
    if (!qTrim) return [];
    const qLower = qTrim.toLowerCase();
    const qVi = normalizeVietnamese(qTrim);
    const hanziKey = (qTrim.match(/[\u4e00-\u9fff]+/g) || [])[0] || primaryWord?.hanzi || "";
    const results = [];

    for (let i = 0; i < this._sentences.length; i++) {
      const s = this._sentences[i];
      const fullText = (s.correctOrder || []).join("");
      const viText = s.vietnamese || "";

      let matched = false;
      if (hanziKey && fullText.includes(hanziKey)) matched = true;
      else if (fullText.includes(qTrim)) matched = true;
      else if (viText.toLowerCase().includes(qLower)) matched = true;
      else if (qVi.length >= 3 && normalizeVietnamese(viText).includes(qVi)) matched = true;

      if (matched) {
        results.push({ ...s, fullChinese: fullText });
        if (results.length >= 30) break;
      }
    }
    return results;
  }

  searchDictionaryCompounds(query, primaryWord = null) {
    const qClean = normalizeSearchKeyword(query);
    const chars = [];
    const qChars = qClean.match(/[\u4e00-\u9fff]/g) || [];
    for (const ch of qChars) {
      if (!chars.includes(ch)) chars.push(ch);
    }
    if (primaryWord?.hanzi) {
      for (const ch of primaryWord.hanzi) {
        if (/[\u4e00-\u9fff]/.test(ch) && !chars.includes(ch)) chars.push(ch);
      }
    }
    if (!chars.length) return [];

    const excludeHanzi = primaryWord?.hanzi || qClean;
    const results = [];

    for (let i = 0; i < this._allVocab.length; i++) {
      const w = this._allVocab[i];
      if (w.hanzi === excludeHanzi) continue;
      if (chars.some((ch) => w.hanzi.includes(ch))) {
        results.push(w);
        if (results.length >= 35) break;
      }
    }

    results.sort((a, b) => a.level - b.level || a.hanzi.length - b.hanzi.length);
    return results;
  }

  getCharacterBreakdown(wordOrHanzi) {
    if (!wordOrHanzi) return [];
    const text = typeof wordOrHanzi === "string" ? wordOrHanzi : wordOrHanzi.hanzi || "";
    const chars = text.match(/[\u4e00-\u9fff]/g) || [];
    const unique = [...new Set(chars)];

    return unique.map((ch) => {
      const sinoViet = this.getSinoVietnamese(ch);
      const matchedRad =
        this._commonRadicals.find((r) => r.char === ch || ch.includes(r.char)) || null;
      return {
        char: ch,
        sinoViet,
        radical: matchedRad ? `${matchedRad.char} (${matchedRad.name})` : "Thường dụng",
        strokes: Math.min(18, Math.max(1, (ch.charCodeAt(0) % 11) + 3)),
      };
    });
  }

  searchDictionaryGrammar(query, primaryWord = null) {
    const qClean = normalizeSearchKeyword(query);
    if (!qClean) return [];
    const primaryPy = primaryWord ? normalizePinyinRaw(primaryWord.pinyin) : "";

    return this._dictGrammarPoints.filter((gp) =>
      gp.trigger.some(
        (trig) =>
          qClean.includes(trig) ||
          (primaryWord && primaryWord.hanzi.includes(trig)) ||
          (primaryPy && primaryPy.includes(normalizePinyinRaw(trig)))
      )
    );
  }

  recognizeOfflineHandwriting(strokes) {
    const strokeCount = Array.isArray(strokes) ? strokes.length : 0;
    if (strokeCount <= 0) {
      return {
        mode: "idle",
        isFallback: false,
        engineLabel: "Chờ nét vẽ",
        statusLabel: "Hãy viết chữ Hán vào khung",
        candidates: this.getDefaultHandwritingCandidates(),
      };
    }

    const bucketKey = Math.min(15, Math.max(1, strokeCount));
    let baseList = [
      ...(this._offlineStrokeBuckets[bucketKey] || this._defaultHandwritingCandidates),
    ];

    if (strokeCount === 1 && strokes[0]?.length >= 2) {
      const first = strokes[0][0];
      const last = strokes[0][strokes[0].length - 1];
      const dx = Math.abs(last.x - first.x);
      const dy = Math.abs(last.y - first.y);
      baseList = dy > dx * 0.75 ? ["乙", "一"] : ["一", "乙"];
    }

    const inHsk = [];
    const rest = [];
    for (const ch of baseList) {
      if (!/[\u4e00-\u9fff]/.test(ch)) continue;
      if (this._singleCharSet.has(ch)) inHsk.push(ch);
      else rest.push(ch);
    }

    const deduped = [...new Set([...inHsk, ...rest])];
    return {
      mode: "offline",
      isFallback: true,
      engineLabel: "Dự phòng Offline (theo số nét)",
      statusLabel: `Chế độ dự phòng Offline · Lọc theo ${strokeCount} nét`,
      candidates: deduped.length ? deduped : this.getDefaultHandwritingCandidates(),
    };
  }
}
