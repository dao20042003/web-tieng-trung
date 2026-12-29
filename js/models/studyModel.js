/**
 * HSK Lexis – Study & Practice Session Model (js/models/studyModel.js)
 * - Quản lý state & logic nghiệp vụ riêng cho:
 *   1. Bài test Trắc nghiệm 20 câu KHÔNG TRÙNG, tách bạch pha "answering" (thuần Hán tự) & "explained"
 *   2. Luyện nghe 20 câu không trùng
 *   3. Luyện đặt câu ngữ pháp 20 câu không trùng
 *   4. Luyện đọc hiểu (Cloze & QA)
 *   5. Game Thần Bút & Phi Đao (Arcade word pool & matching)
 *   6. Lịch sử tra cứu sạch & Nhận diện viết tay (tách bạch Online IME & Dự phòng Offline trung thực)
 */

import {
  normalizeSearchKeyword,
  normalizeVietnamese,
  normalizePinyinRaw,
} from "./storage.js";

export function shuffleArray(array) {
  const copy = Array.isArray(array) ? [...array] : [];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class StudyModel {
  constructor({ vocabModel, storage }) {
    this._vocabModel = vocabModel;
    this._storage = storage;

    this._activeHandwritingAbort = null;
    this._handwritingSeq = 0;
    this._handwritingConfig = {
      enabled: true,
      endpoint:
        "https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8",
      providerLabel: "Dịch vụ IME Trực tuyến",
      timeoutMs: 3000,
      logicalSize: 280,
      customRecognizer: null,
    };
  }

  // ================= DEDUPLICATION HELPER FOR 20-QUESTION TESTS =================
  _pickUniqueItems(items, limit = 20, keyFn = (x) => x?.id ?? x?.hanzi) {
    const shuffled = shuffleArray(items);
    const picked = [];
    const seen = new Set();
    for (const item of shuffled) {
      const key = keyFn(item);
      if (key == null || seen.has(key)) continue;
      seen.add(key);
      picked.push(item);
      if (picked.length >= limit) break;
    }
    return picked;
  }

  _pickUniqueDistractors(pool, excludeHanziSet, desiredLength, count = 3) {
    const uniqueByHanzi = [];
    const seenHanzi = new Set(excludeHanziSet);
    for (const w of shuffleArray(pool)) {
      if (!w || !w.hanzi || seenHanzi.has(w.hanzi)) continue;
      seenHanzi.add(w.hanzi);
      uniqueByHanzi.push(w);
    }
    const sameLen = uniqueByHanzi.filter((w) => w.hanzi.length === desiredLength);
    if (sameLen.length >= count) {
      return sameLen.slice(0, count);
    }
    const rest = uniqueByHanzi.filter((w) => w.hanzi.length !== desiredLength);
    return [...sameLen, ...rest].slice(0, count);
  }

  // ================= 1. QUIZ 20 CÂU KHÔNG TRÙNG (THUẦN CHỮ HÁN) =================
  createQuizSession({ level, topicId = "all", quizType = "cloze", customQuestions = null } = {}) {
    if (Array.isArray(customQuestions) && customQuestions.length > 0) {
      return this._wrapSanitizedQuizSession(customQuestions);
    }

    const levelVocab = this._vocabModel.getVocab({ level });
    const allVocab = this._vocabModel.getAllVocab();
    let rawQuestions = [];

    if (quizType === "cloze") {
      const allSentences = this._vocabModel.getSentences({ level });
      let candidateSentences = allSentences;

      if (topicId && topicId !== "all") {
        const topicWords = this._vocabModel.getVocab({ level, topicId });
        const matched = allSentences.filter((s) => {
          const text = (s.correctOrder || []).join("");
          return topicWords.some((w) => text.includes(w.hanzi));
        });
        if (matched.length >= 8) candidateSentences = matched;
      }

      const uniqueSentences = this._pickUniqueItems(
        candidateSentences,
        40,
        (s) => `${s.id}::${(s.correctOrder || []).join("")}`
      );

      const usedTargets = new Set();
      for (const s of uniqueSentences) {
        const q = this._buildClozeQuestion(s, levelVocab, allVocab, usedTargets);
        if (!q) continue;
        usedTargets.add(`${q.id}::${q.answer}`);
        rawQuestions.push(q);
        if (rawQuestions.length >= 20) break;
      }

      if (!rawQuestions.length) {
        const uniqueWords = this._pickUniqueItems(levelVocab, 20, (w) => w.hanzi);
        rawQuestions = uniqueWords.map((w) => this._buildListenHanziQuestion(w, levelVocab));
      }
    } else {
      const topicPool = this._vocabModel.getVocab({
        level,
        topicId: topicId === "all" ? undefined : topicId,
      });
      const source = topicPool.length >= 4 ? topicPool : levelVocab;
      const uniqueWords = this._pickUniqueItems(source, 20, (w) => w.hanzi);
      rawQuestions = uniqueWords.map((w) => this._buildListenHanziQuestion(w, levelVocab));
    }

    return this._wrapSanitizedQuizSession(rawQuestions);
  }

  _buildClozeQuestion(sentence, levelVocab, allVocab, usedTargets) {
    const fullText = (sentence.correctOrder || []).join("");
    if (!fullText) return null;

    let fullWithPunc = fullText;
    if (!/[。？！,.?!]$/.test(fullWithPunc)) {
      fullWithPunc += sentence.vietnamese && sentence.vietnamese.endsWith("?") ? "？" : "。";
    }

    const matches = levelVocab.filter((w) => w.hanzi && fullText.includes(w.hanzi));
    let targetWord = null;

    if (matches.length > 0) {
      const sorted = [...matches].sort((a, b) => b.hanzi.length - a.hanzi.length);
      const unpicked = sorted.filter((w) => !usedTargets.has(`${sentence.id}::${w.hanzi}`));
      const topCandidates = (unpicked.length ? unpicked : sorted).slice(0, 3);
      targetWord = topCandidates[Math.floor(Math.random() * topCandidates.length)];
    } else {
      const validTokens = (sentence.correctOrder || []).filter(
        (t) => t.length >= 1 && t.length <= 4 && !/[。？！,.?!，]/.test(t)
      );
      const chosenToken = validTokens.length ? validTokens[0] : sentence.correctOrder[0] || "好";
      const found = allVocab.find((w) => w.hanzi === chosenToken);
      targetWord = found || {
        hanzi: chosenToken,
        pinyin: sentence.pinyin || "",
        meaning: sentence.vietnamese || "",
      };
    }

    const answer = targetWord.hanzi;
    const promptCn = fullWithPunc.replace(answer, " ____ ");
    const distractorPool = levelVocab.filter(
      (w) => w.hanzi !== answer && !fullText.includes(w.hanzi)
    );
    const distractors = this._pickUniqueDistractors(
      distractorPool,
      new Set([answer]),
      answer.length,
      3
    );
    const choices = shuffleArray([targetWord, ...distractors]);

    return {
      type: "cloze",
      id: sentence.id,
      promptCn,
      fullCn: fullWithPunc,
      answer,
      targetWord,
      sentencePinyin: sentence.pinyin || "",
      sentenceVietnamese: sentence.vietnamese || "",
      choices,
    };
  }

  _buildListenHanziQuestion(word, levelVocab) {
    const answer = word.hanzi;
    const distractors = this._pickUniqueDistractors(
      levelVocab,
      new Set([answer]),
      answer.length,
      3
    );
    const choices = shuffleArray([word, ...distractors]);

    return {
      type: "listen",
      id: word.id,
      promptCn: "",
      fullCn: word.hanzi,
      answer,
      targetWord: word,
      sentencePinyin: word.pinyin || "",
      sentenceVietnamese: word.meaning || "",
      choices,
    };
  }

  _wrapSanitizedQuizSession(rawQuestions) {
    const sanitizedItems = (Array.isArray(rawQuestions) ? rawQuestions : []).map((q) => ({
      type: q.type,
      id: q.id,
      promptCn: q.promptCn,
      answer: q.answer,
      choiceHanziList: (q.choices || []).map((c) => c.hanzi),
      _meta: {
        fullCn: q.fullCn,
        targetWord: q.targetWord
          ? {
              hanzi: q.targetWord.hanzi,
              pinyin: q.targetWord.pinyin || "",
              meaning: q.targetWord.meaning || "",
            }
          : { hanzi: q.answer, pinyin: "", meaning: "" },
        sentencePinyin: q.sentencePinyin || "",
        sentenceVietnamese: q.sentenceVietnamese || "",
        choicesMeta: (q.choices || []).map((c) => ({
          hanzi: c.hanzi,
          pinyin: c.pinyin || "",
          meaning: c.meaning || "",
        })),
      },
      _sourceQuestion: q,
    }));

    return {
      items: sanitizedItems,
      index: 0,
      correct: 0,
      phase: "answering", // "answering" | "explained"
      answerState: {
        selectedHanzi: null,
        isCorrect: null,
      },
      explanation: null, // Tuyệt đối bằng null khi đang ở pha "answering"
      wrongList: [],
      done: false,
    };
  }

  submitQuizAnswer(quizSession, pickedHanzi) {
    if (!quizSession || quizSession.done || quizSession.phase !== "answering") return null;
    const currentItem = quizSession.items[quizSession.index];
    if (!currentItem || !pickedHanzi) return null;

    const isCorrect = pickedHanzi === currentItem.answer;
    quizSession.phase = "explained";
    quizSession.answerState = {
      selectedHanzi: pickedHanzi,
      isCorrect,
    };

    if (isCorrect) {
      quizSession.correct += 1;
    } else if (currentItem._sourceQuestion) {
      quizSession.wrongList.push(currentItem._sourceQuestion);
    }

    const meta = currentItem._meta;
    quizSession.explanation = {
      type: currentItem.type,
      answer: currentItem.answer,
      fullCn: meta.fullCn,
      targetWord: { ...meta.targetWord },
      sentencePinyin: meta.sentencePinyin,
      sentenceVietnamese: meta.sentenceVietnamese,
      choicesByHanzi: Object.fromEntries(meta.choicesMeta.map((c) => [c.hanzi, c])),
    };

    return quizSession;
  }

  advanceQuizQuestion(quizSession, levelId) {
    if (!quizSession || quizSession.done) return null;
    if (quizSession.index + 1 >= quizSession.items.length) {
      quizSession.done = true;
      quizSession.explanation = null;
      if (this._storage) {
        this._storage.recordQuiz(levelId, quizSession.correct, quizSession.items.length);
      }
    } else {
      quizSession.index += 1;
      quizSession.phase = "answering";
      quizSession.answerState = { selectedHanzi: null, isCorrect: null };
      quizSession.explanation = null;
    }
    return quizSession;
  }

  // ================= 2. LISTENING 20 CÂU KHÔNG TRÙNG =================
  createListeningSession({ level, topicId = "all", speed = 1.0 } = {}) {
    const topicPool = this._vocabModel.getVocab({
      level,
      topicId: topicId === "all" ? undefined : topicId,
    });
    const levelVocab = this._vocabModel.getVocab({ level });
    const source = topicPool.length >= 4 ? topicPool : levelVocab;
    const selected = this._pickUniqueItems(source, 20, (w) => `${w.id}::${w.hanzi}`);

    const items = selected.map((word) => {
      const distractors = this._pickUniqueDistractors(
        levelVocab.filter((w) => w.id !== word.id && w.meaning !== word.meaning),
        new Set([word.hanzi]),
        word.hanzi.length,
        3
      );
      return {
        word,
        choices: shuffleArray([word, ...distractors]),
      };
    });

    return {
      items,
      index: 0,
      correct: 0,
      answered: false,
      selectedId: null,
      isCorrect: null,
      speed: Number.isFinite(speed) ? speed : 1.0,
      isPlaying: false,
      wrongList: [],
      done: false,
    };
  }

  submitListeningAnswer(listenSession, pickedWordId) {
    if (!listenSession || listenSession.done || listenSession.answered) return null;
    const q = listenSession.items[listenSession.index];
    if (!q) return null;

    listenSession.answered = true;
    const numId = Number(pickedWordId);
    listenSession.selectedId = numId;
    const ok = numId === q.word.id;
    listenSession.isCorrect = ok;

    if (ok) {
      listenSession.correct += 1;
    } else {
      listenSession.wrongList.push(q);
    }
    return listenSession;
  }

  advanceListeningQuestion(listenSession, levelId) {
    if (!listenSession || listenSession.done) return null;
    if (listenSession.index + 1 >= listenSession.items.length) {
      listenSession.done = true;
      if (this._storage) {
        this._storage.recordListening(levelId, listenSession.correct, listenSession.items.length);
      }
    } else {
      listenSession.index += 1;
      listenSession.answered = false;
      listenSession.selectedId = null;
      listenSession.isCorrect = null;
    }
    return listenSession;
  }

  // ================= 3. SENTENCE BUILDING 20 CÂU KHÔNG TRÙNG =================
  createSentenceSession({ level, grammarItem = null } = {}) {
    const pool = grammarItem
      ? this._vocabModel.getSentencesForGrammar(grammarItem, level)
      : this._vocabModel.getSentences({ level });

    const selected = this._pickUniqueItems(
      pool,
      20,
      (s) => `${s.id}::${(s.correctOrder || []).join("")}`
    );

    const session = {
      questions: selected,
      index: 0,
      currentAnswer: [],
      bankTokens: [],
      checked: false,
      isCorrect: null,
      revealed: false,
      correctCount: 0,
      wrongList: [],
      done: false,
      grammarTitle: grammarItem ? grammarItem.title : null,
    };

    this.loadSentenceQuestion(session);
    return session;
  }

  loadSentenceQuestion(sentenceSession) {
    if (!sentenceSession || !sentenceSession.questions[sentenceSession.index]) return;
    const q = sentenceSession.questions[sentenceSession.index];
    sentenceSession.currentAnswer = [];
    sentenceSession.checked = false;
    sentenceSession.isCorrect = null;
    sentenceSession.revealed = false;

    const tokens = (q.correctOrder || []).map((word, idx) => ({
      id: `${q.id}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      text: word,
      used: false,
    }));
    sentenceSession.bankTokens = shuffleArray(tokens);
  }

  pickSentenceToken(sentenceSession, tokenId) {
    if (!sentenceSession || sentenceSession.checked) return false;
    const token = sentenceSession.bankTokens.find((t) => t.id === tokenId);
    if (!token || token.used) return false;
    token.used = true;
    sentenceSession.currentAnswer.push(token);
    return true;
  }

  unpickSentenceToken(sentenceSession, tokenId) {
    if (!sentenceSession || sentenceSession.checked) return false;
    const token = sentenceSession.bankTokens.find((t) => t.id === tokenId);
    if (!token) return false;
    token.used = false;
    sentenceSession.currentAnswer = sentenceSession.currentAnswer.filter((t) => t.id !== tokenId);
    return true;
  }

  clearSentenceAnswer(sentenceSession) {
    if (!sentenceSession || sentenceSession.checked) return false;
    sentenceSession.currentAnswer = [];
    sentenceSession.bankTokens.forEach((t) => {
      t.used = false;
    });
    return true;
  }

  checkSentenceAnswer(sentenceSession) {
    if (!sentenceSession || sentenceSession.checked || !sentenceSession.currentAnswer.length) {
      return null;
    }
    const q = sentenceSession.questions[sentenceSession.index];
    if (!q) return null;

    sentenceSession.checked = true;
    const userText = sentenceSession.currentAnswer.map((t) => t.text).join("");
    const correctText = (q.correctOrder || []).join("");
    const ok = userText === correctText;
    sentenceSession.isCorrect = ok;

    if (ok) {
      sentenceSession.correctCount += 1;
    } else {
      sentenceSession.wrongList.push(q);
    }

    return { ok, correctText };
  }

  advanceSentenceQuestion(sentenceSession, levelId) {
    if (!sentenceSession || sentenceSession.done) return null;
    if (sentenceSession.index + 1 >= sentenceSession.questions.length) {
      sentenceSession.done = true;
      if (this._storage) {
        this._storage.recordSentence(
          levelId,
          sentenceSession.correctCount,
          sentenceSession.questions.length
        );
      }
    } else {
      sentenceSession.index += 1;
      this.loadSentenceQuestion(sentenceSession);
    }
    return sentenceSession;
  }

  // ================= 4. READING COMPREHENSION SESSION =================
  createReadingSession({ level, typeFilter = "all" } = {}) {
    const passages = this._vocabModel.getReadings({
      level,
      type: typeFilter === "all" ? undefined : typeFilter,
    });
    return {
      typeFilter,
      passages,
      index: 0,
      showPinyin: false,
      isSpeaking: false,
      userClozeAnswers: {},
      activeBlank: "1",
      userQaSelection: null,
      checked: false,
      isCorrect: null,
    };
  }

  selectReadingBlank(readingSession, blankId) {
    if (!readingSession || readingSession.checked) return;
    if (readingSession.userClozeAnswers[blankId]) {
      readingSession.userClozeAnswers[blankId] = null;
    }
    readingSession.activeBlank = blankId;
  }

  pickReadingClozeWord(readingSession, word) {
    if (!readingSession || readingSession.checked) return;
    const r = readingSession.passages[readingSession.index];
    if (!r || !r.answers) return;

    const keys = Object.keys(r.answers);
    Object.keys(readingSession.userClozeAnswers).forEach((k) => {
      if (readingSession.userClozeAnswers[k] === word) {
        readingSession.userClozeAnswers[k] = null;
      }
    });

    let target = readingSession.activeBlank;
    if (!target || readingSession.userClozeAnswers[target]) {
      target = keys.find((k) => !readingSession.userClozeAnswers[k]);
    }

    if (target) {
      readingSession.userClozeAnswers[target] = word;
      readingSession.activeBlank = keys.find((k) => !readingSession.userClozeAnswers[k]) || null;
    }
  }

  checkReadingAnswer(readingSession, levelId) {
    if (!readingSession || readingSession.checked) return null;
    const r = readingSession.passages[readingSession.index];
    if (!r) return null;

    readingSession.checked = true;
    if (r.type === "cloze") {
      readingSession.isCorrect = Object.entries(r.answers).every(
        ([k, v]) => readingSession.userClozeAnswers[k] === v
      );
    } else {
      readingSession.isCorrect = readingSession.userQaSelection === r.correctIndex;
    }

    if (readingSession.isCorrect && this._storage) {
      this._storage.recordReading(levelId, r.id);
    }
    return readingSession.isCorrect;
  }

  stepReadingPassage(readingSession, delta) {
    if (!readingSession || !readingSession.passages.length) return false;
    const nextIdx = readingSession.index + delta;
    if (nextIdx < 0 || nextIdx >= readingSession.passages.length) return false;
    readingSession.index = nextIdx;
    readingSession.checked = false;
    readingSession.isCorrect = null;
    readingSession.userClozeAnswers = {};
    readingSession.activeBlank = "1";
    readingSession.userQaSelection = null;
    return true;
  }

  // ================= 5. ARCADE TYPING ("THẦN BÚT & PHI ĐAO") =================
  createInitialTypingState(currentLevel = 1, selectedTopic = "all") {
    return {
      screen: "lobby", // "lobby" | "game" | "gameover" | "victory"
      gameMode: "blade", // "blade" | "brush"
      playMode: "stage", // "stage" | "endless"
      selectedLevels: [currentLevel || 1],
      selectedTopic: selectedTopic || "all",
      score: 0,
      hearts: 3,
      progressCount: 0,
      targetTotal: 15,
      combo: 0,
      maxCombo: 0,
      isPaused: false,
      soundEnabled: true,
      showPinyin: true,
      wordPool: [],
      fallingWords: [],
      clearedWords: [],
      missedWords: [],
      projectiles: [],
      particles: [],
      floatingTexts: [],
      currentInput: "",
      targetFallingWord: null,
      isPandaThrowing: false,
      animationFrameId: null,
      lastSpawnTime: 0,
      spawnInterval: 2500,
      lastFrameTime: 0,
    };
  }

  getArcadeWordPool(selectedLevels, topicId = "all", fallbackLevel = 1) {
    const levels =
      Array.isArray(selectedLevels) && selectedLevels.length ? selectedLevels : [fallbackLevel];
    let pool = [];
    if (levels.length === 1 && topicId && topicId !== "all") {
      pool = this._vocabModel.getVocab({ level: levels[0], topicId });
    } else {
      for (const lvl of levels) {
        pool = pool.concat(this._vocabModel.getVocab({ level: lvl }));
      }
    }
    if (!pool.length) pool = this._vocabModel.getVocab({ level: 1 });
    return this._pickUniqueItems(pool, pool.length, (w) => `${w.id}::${w.hanzi}`);
  }

  findMatchingFallingWord(fallingWords, rawInput) {
    if (!rawInput || !Array.isArray(fallingWords) || !fallingWords.length) return -1;
    const inputTrim = rawInput.trim();
    if (!inputTrim) return -1;
    const inputNoTone = normalizePinyinRaw(inputTrim);
    const inputVi = normalizeVietnamese(inputTrim);

    for (let i = 0; i < fallingWords.length; i++) {
      const w = fallingWords[i].word;
      if (inputTrim === w.hanzi) return i;
      if (inputTrim.toLowerCase() === w.pinyin.toLowerCase().trim()) return i;
      const targetNoTone = normalizePinyinRaw(w.pinyin);
      if (inputNoTone.length > 0 && inputNoTone === targetNoTone) return i;
      if (
        inputVi.length >= 2 &&
        normalizeVietnamese(w.meaning)
          .split(/[,;\/]/)
          .some((part) => part.trim() === inputVi)
      ) {
        return i;
      }
    }
    return -1;
  }

  findPrefixTargetFallingWord(fallingWords, rawInput) {
    const inputNoTone = normalizePinyinRaw((rawInput || "").trim());
    if (!inputNoTone || !Array.isArray(fallingWords)) return null;
    let bestTarget = null;
    let maxY = -999;
    for (const fw of fallingWords) {
      const pinyinNoTone = normalizePinyinRaw(fw.word.pinyin);
      if (pinyinNoTone.startsWith(inputNoTone) && fw.y > maxY) {
        maxY = fw.y;
        bestTarget = fw;
      }
    }
    return bestTarget;
  }

  // ================= 6. SEARCH HISTORY & HANDWRITING RECOGNITION =================
  getSearchHistory() {
    return this._storage ? this._storage.getSearchHistory() : [];
  }

  addSearchHistory(term) {
    return this._storage ? this._storage.addSearchHistory(term) : [];
  }

  removeSearchHistory(term) {
    return this._storage ? this._storage.removeSearchHistory(term) : [];
  }

  clearSearchHistory() {
    return this._storage ? this._storage.clearSearchHistory() : [];
  }

  createInitialHandwritingState() {
    return {
      strokes: [],
      candidates: [],
      selectedChar: "",
      mode: "idle", // idle | recognizing | online | offline
      isFallback: false,
      engineLabel: "Chờ nét vẽ",
      statusLabel: "Hãy viết chữ Hán vào khung",
    };
  }

  createInitialPracticeState(keepGuide = true) {
    return {
      strokes: [],
      showGuide: Boolean(keepGuide),
    };
  }

  configureHandwritingService(overrides = {}) {
    this._handwritingConfig = {
      ...this._handwritingConfig,
      ...overrides,
    };
  }

  _getHandwritingServiceConfig() {
    const external =
      typeof window !== "undefined" &&
      window.HSK_CONFIG &&
      typeof window.HSK_CONFIG.handwriting === "object"
        ? window.HSK_CONFIG.handwriting
        : {};
    return {
      ...this._handwritingConfig,
      ...external,
    };
  }

  cancelPendingHandwritingRecognition() {
    this._handwritingSeq += 1;
    if (this._activeHandwritingAbort) {
      try {
        this._activeHandwritingAbort.abort();
      } catch {
        // ignore
      }
      this._activeHandwritingAbort = null;
    }
  }

  _extractUniqueHanziCandidates(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    const seen = new Set();
    for (const item of rawList) {
      if (typeof item !== "string") continue;
      const norm = normalizeSearchKeyword(item);
      if (!norm || !/[\u4e00-\u9fff]/.test(norm)) continue;
      if (seen.has(norm)) continue;
      seen.add(norm);
      out.push(norm);
    }
    return out;
  }

  async _recognizeViaOnlineService(strokes, config, signal) {
    if (!config.enabled) return { ok: false, reason: "disabled" };
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { ok: false, reason: "navigator-offline" };
    }

    if (typeof config.customRecognizer === "function") {
      const customList = await config.customRecognizer(strokes, {
        width: config.logicalSize,
        height: config.logicalSize,
        signal,
      });
      const valid = this._extractUniqueHanziCandidates(customList);
      if (valid.length > 0) {
        return {
          ok: true,
          candidates: valid,
          engineLabel: config.providerLabel || "Dịch vụ nhận diện tùy chỉnh",
        };
      }
      return { ok: false, reason: "empty-custom-result" };
    }

    if (!config.endpoint || typeof fetch !== "function") {
      return { ok: false, reason: "no-endpoint" };
    }

    const ink = strokes.map((stroke) => {
      const xs = [];
      const ys = [];
      const ts = [];
      const t0 = stroke[0]?.t || 0;
      for (let i = 0; i < stroke.length; i++) {
        const pt = stroke[i];
        xs.push(Math.round(pt.x));
        ys.push(Math.round(pt.y));
        ts.push(Math.round(pt.t ? Math.max(0, pt.t - t0) : 0));
      }
      return [xs, ys, ts];
    });

    const payload = {
      app_version: 0.4,
      api_level: "537.36",
      device: "537.36",
      input_type: "0",
      options: "enable_pre_space",
      requests: [
        {
          writing_guide: {
            writing_area_width: config.logicalSize,
            writing_area_height: config.logicalSize,
          },
          pre_context: "",
          max_num_results: 14,
          max_completions: 0,
          language: "zh",
          ink,
        },
      ],
    };

    const res = await fetch(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal,
    });

    if (!res.ok) return { ok: false, reason: `http-${res.status}` };
    const data = await res.json();

    let rawCandidates = [];
    if (Array.isArray(data?.candidates)) {
      rawCandidates = data.candidates;
    } else if (data && data[0] === "SUCCESS" && Array.isArray(data?.[1]?.[0]?.[1])) {
      rawCandidates = data[1][0][1];
    }

    const valid = this._extractUniqueHanziCandidates(rawCandidates);
    if (!valid.length) return { ok: false, reason: "no-valid-hanzi" };

    return {
      ok: true,
      candidates: valid,
      engineLabel: config.providerLabel || "Dịch vụ IME Trực tuyến",
    };
  }

  async recognizeHandwriting(strokes) {
    const safeStrokes = Array.isArray(strokes)
      ? strokes.filter((s) => Array.isArray(s) && s.length > 0)
      : [];
    this.cancelPendingHandwritingRecognition();
    const mySeq = this._handwritingSeq;

    if (safeStrokes.length === 0) {
      return {
        cancelled: false,
        ...this._vocabModel.recognizeOfflineHandwriting([]),
      };
    }

    const config = this._getHandwritingServiceConfig();
    const controller = new AbortController();
    this._activeHandwritingAbort = controller;
    const timerId = setTimeout(() => {
      try {
        controller.abort();
      } catch {
        // ignore
      }
    }, Math.max(800, Number(config.timeoutMs) || 3000));

    try {
      const onlineRes = await this._recognizeViaOnlineService(
        safeStrokes,
        config,
        controller.signal
      );
      clearTimeout(timerId);

      if (mySeq !== this._handwritingSeq) return { cancelled: true };

      if (onlineRes.ok && onlineRes.candidates.length > 0) {
        return {
          cancelled: false,
          mode: "online",
          isFallback: false,
          engineLabel: onlineRes.engineLabel,
          statusLabel: `Đã nhận diện trực tuyến (${onlineRes.candidates.length} gợi ý)`,
          candidates: onlineRes.candidates,
        };
      }
    } catch {
      clearTimeout(timerId);
      if (mySeq !== this._handwritingSeq) return { cancelled: true };
    } finally {
      if (this._activeHandwritingAbort === controller) {
        this._activeHandwritingAbort = null;
      }
    }

    return {
      cancelled: false,
      ...this._vocabModel.recognizeOfflineHandwriting(safeStrokes),
    };
  }
}
