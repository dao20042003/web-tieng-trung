/**
 * HSK Lexis – Centralized Application Controller (js/controllers/appController.js)
 * - Quản lý state tập trung cho toàn bộ ứng dụng
 * - Gắn Event Delegation ĐÚNG 1 LẦN trong init() (không bao giờ gắn chồng listener khi re-render)
 * - Điều phối chuyển tab / chuyển cấp độ HSK 1–4, tìm kiếm debounce 150ms, xuất/nhập JSON
 * - Chuẩn hóa TTS tiếng Trung (luôn gọi window.speechSynthesis.cancel() trước khi đọc zh-CN)
 */

import { normalizeSearchKeyword } from "../models/storage.js";
import { refreshIcons, showToast } from "../views/viewUtils.js";

function debounce(fn, delay = 150) {
  let timer = null;
  return function debounced(...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

class ChineseTTSService {
  constructor({ onNotify = null } = {}) {
    this._onNotify = onNotify;
    this._cachedVoices = [];
    this._currentUtterance = null;
    this._speakTimer = null;
    this._watchdogTimer = null;
    this._speechToken = 0;
    this._warnedMissingSupport = false;
    this._warnedMissingChineseVoice = false;

    if (this.isSupported()) {
      this.refreshVoices();
      try {
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", () => this.refreshVoices());
        } else {
          window.speechSynthesis.onvoiceschanged = () => this.refreshVoices();
        }
      } catch {
        // Bỏ qua trên các WebView không hỗ trợ sự kiện voiceschanged
      }
    }
  }

  isSupported() {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      Boolean(window.speechSynthesis) &&
      typeof window.SpeechSynthesisUtterance === "function"
    );
  }

  refreshVoices() {
    if (!this.isSupported()) return [];
    try {
      this._cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch {
      this._cachedVoices = [];
    }
    return this._cachedVoices;
  }

  _findBestChineseVoice() {
    const voices = this._cachedVoices.length ? this._cachedVoices : this.refreshVoices();
    if (!voices.length) return null;
    const normLang = (v) => String(v?.lang || "").toLowerCase().replace("_", "-");
    return (
      voices.find((v) => normLang(v) === "zh-cn" && v.localService) ||
      voices.find((v) => normLang(v) === "zh-cn") ||
      voices.find((v) => normLang(v).startsWith("cmn")) ||
      voices.find((v) => normLang(v).startsWith("zh")) ||
      null
    );
  }

  _warnOnce(kind, message) {
    if (kind === "support") {
      if (this._warnedMissingSupport) return;
      this._warnedMissingSupport = true;
    } else {
      if (this._warnedMissingChineseVoice) return;
      this._warnedMissingChineseVoice = true;
    }
    if (typeof this._onNotify === "function") {
      this._onNotify(message, "warning");
    }
  }

  stop() {
    this._speechToken += 1;
    if (this._speakTimer) {
      clearTimeout(this._speakTimer);
      this._speakTimer = null;
    }
    if (this._watchdogTimer) {
      clearTimeout(this._watchdogTimer);
      this._watchdogTimer = null;
    }
    this._currentUtterance = null;

    if (this.isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Xử lý êm khi trình duyệt ném ngoại lệ
      }
    }
  }

  speak(rawText, rate = 1.0, onEnd = null) {
    const finishQuietly = () => {
      if (typeof onEnd === "function") {
        try {
          onEnd();
        } catch {
          // ignore
        }
      }
    };

    const text = typeof rawText === "string" ? rawText.replace(/____/g, " ").trim() : "";
    if (!text) {
      finishQuietly();
      return false;
    }

    if (!this.isSupported()) {
      this._warnOnce("support", "Trình duyệt hiện tại chưa hỗ trợ phát âm TTS.");
      finishQuietly();
      return false;
    }

    try {
      const hadPending =
        Boolean(this._currentUtterance) ||
        Boolean(window.speechSynthesis.speaking) ||
        Boolean(window.speechSynthesis.pending);

      // Bắt buộc hủy hàng chờ cũ trước khi đọc zh-CN mới
      this.stop();
      const myToken = this._speechToken;

      const dispatch = () => {
        if (myToken !== this._speechToken) return;
        try {
          if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        } catch {
          // ignore
        }

        const utter = new window.SpeechSynthesisUtterance(text);
        this._currentUtterance = utter;
        utter.lang = "zh-CN";
        utter.rate = Number.isFinite(rate) && rate > 0 ? rate : 1.0;

        const voices = this._cachedVoices.length ? this._cachedVoices : this.refreshVoices();
        const zhVoice = this._findBestChineseVoice();
        if (zhVoice) {
          utter.voice = zhVoice;
        } else if (voices.length > 0) {
          this._warnOnce(
            "voice",
            "Thiết bị chưa cài giọng đọc Tiếng Trung (zh-CN); âm thanh có thể không phát trên trình duyệt này."
          );
        }

        let settled = false;
        const settle = () => {
          if (settled) return;
          settled = true;
          if (this._watchdogTimer) {
            clearTimeout(this._watchdogTimer);
            this._watchdogTimer = null;
          }
          if (this._currentUtterance === utter) {
            this._currentUtterance = null;
          }
          if (myToken === this._speechToken) {
            finishQuietly();
          }
        };

        utter.onend = settle;
        utter.onerror = (ev) => {
          const code = String(ev?.error || "");
          if (code === "language-unavailable" || code === "voice-unavailable") {
            this._warnOnce(
              "voice",
              "Trình duyệt không tìm thấy gói giọng đọc Tiếng Trung (zh-CN) trên thiết bị."
            );
          }
          settle();
        };

        const timeoutMs = Math.max(
          1800,
          Math.min(28000, Math.round((text.length * 420) / (utter.rate || 1.0) + 1200))
        );
        this._watchdogTimer = setTimeout(() => {
          if (!settled && this._currentUtterance === utter) settle();
        }, timeoutMs);

        try {
          window.speechSynthesis.speak(utter);
        } catch {
          settle();
        }
      };

      if (hadPending) {
        this._speakTimer = setTimeout(() => {
          this._speakTimer = null;
          dispatch();
        }, 35);
      } else {
        dispatch();
      }
      return true;
    } catch {
      finishQuietly();
      return false;
    }
  }
}

export class AppController {
  constructor({ storage, vocabModel, studyModel, views }) {
    this.storage = storage;
    this.vocabModel = vocabModel;
    this.studyModel = studyModel;
    this.views = views;

    this._initialized = false;
    this._recognitionDebounceTimer = null;
    this._historyCommitTimer = null;
    this._arcadeAudioCtx = null;

    this.state = {
      currentLevel: this.storage.getCurrentLevel() || 1,
      currentTab: "home",
      selectedTopic: "all",
      filterStatus: "all",
      searchQuery: "",

      study: {
        chunkSize: 45,
        renderedCount: 45,
        cachedWords: [],
        subMode: "vocab",
        passageShowPinyin: true,
        passageShowVi: true,
      },

      flash: {
        index: 0,
        isFlipped: false,
      },

      quiz: null,
      quizType: "cloze",

      listening: null,
      sentence: null,
      sentenceGrammarFilter: null,

      grammar: {
        partId: "all",
        showComparisons: false,
      },

      reading: null,
      typing: null,

      dict: {
        activeSubTab: "vocab",
        langMode: "cn",
        historyExpanded: false,
        activeModal: null,
        selectedChar: "",
        isListening: false,
        speechRecognizer: null,
        handwriting: this.studyModel.createInitialHandwritingState(),
        practice: this.studyModel.createInitialPracticeState(true),
      },
    };

    this.dom = {};
    this.tts = new ChineseTTSService({
      onNotify: (msg, type) => this.notify(msg, type),
    });
  }

  init() {
    if (this._initialized) return;
    this._initialized = true;

    this._cacheDomElements();
    this._bindOneTimeEvents();
    this._initMobileKeyboardSafeZone();

    this.storage.subscribe((payload) => {
      if (
        payload.type === "custom-hsk4-sync" ||
        payload.type === "custom-hsk4-updated" ||
        payload.type === "custom-hsk4-cleared"
      ) {
        this.vocabModel.syncData();
        this.renderLevelList();
      }
      this.renderProgress();
      if (
        payload.type === "external-sync" ||
        payload.type === "history-sync" ||
        (this.state.currentTab === "dict" && !this.getNormalizedSearchQuery())
      ) {
        if (this.state.currentTab === "dict") this.renderDict();
      }
    });

    this.renderLevelList();
    this.switchView("home");
  }

  _cacheDomElements() {
    this.dom = {
      levelList: document.getElementById("level-list"),
      levelProgressLabel: document.getElementById("level-progress-label"),
      levelProgressBar: document.getElementById("level-progress-bar"),
      sidebarLevelsSummary: document.getElementById("sidebar-levels-summary"),

      levelListMobile: document.getElementById("level-list-mobile"),
      mobileProgressLabel: document.getElementById("mobile-progress-label"),
      mobileProgressBar: document.getElementById("mobile-progress-bar"),
      mobileLevelBadge: document.getElementById("mobile-level-badge"),
      mobileLevelsSummary: document.getElementById("mobile-levels-summary"),
      mobileDrawerBackdrop: document.getElementById("mobile-drawer-backdrop"),
      mobileDrawer: document.getElementById("mobile-drawer"),
      mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
      mobileDrawerClose: document.getElementById("mobile-drawer-close"),

      crumb: document.getElementById("crumb"),
      pageTitle: document.getElementById("page-title"),
      topSearchBarContainer: document.getElementById("top-search-bar-container"),
      searchInput: document.getElementById("search-input"),
      searchClearBtn: document.getElementById("search-clear-btn"),
      searchLangToggle: document.getElementById("search-lang-toggle"),
      toastContainer: document.getElementById("toast-container"),
      importFileInput: document.getElementById("import-file-input"),

      views: {
        home: document.getElementById("view-home"),
        dict: document.getElementById("view-dict"),
        study: document.getElementById("view-study"),
        flash: document.getElementById("view-flash"),
        quiz: document.getElementById("view-quiz"),
        listening: document.getElementById("view-listening"),
        sentence: document.getElementById("view-sentence"),
        grammar: document.getElementById("view-grammar"),
        reading: document.getElementById("view-reading"),
        typing: document.getElementById("view-typing"),
      },
    };
  }

  // ================= COMMON HELPERS =================
  notify(message, type = "success") {
    showToast(this.dom.toastContainer, message, type);
  }

  speakChinese(text, rate = 1.0, onEnd = null) {
    return this.tts.speak(text, rate, onEnd);
  }

  stopSpeech() {
    this.tts.stop();
  }

  getCurrentLevelInfo() {
    return (
      this.vocabModel.getLevel(this.state.currentLevel) ||
      this.vocabModel.getEnabledLevels()[0] || { id: 1, name: "HSK 1 (3.0)", totalWords: 0 }
    );
  }

  getLevelTopics() {
    return this.vocabModel.getTopicsByLevel(this.state.currentLevel) || [];
  }

  getNormalizedSearchQuery() {
    return normalizeSearchKeyword(this.state.searchQuery);
  }

  setSearchQuery(raw, { normalize = false } = {}) {
    const str = typeof raw === "string" ? raw : "";
    this.state.searchQuery = normalize ? normalizeSearchKeyword(str) : str;
    this.state.study.renderedCount = this.state.study.chunkSize;
    return this.state.searchQuery;
  }

  getFilteredWords() {
    const masteredIds =
      this.state.filterStatus === "all"
        ? null
        : this.storage.getMasteredIds(this.state.currentLevel);
    return this.vocabModel.getVocab({
      level: this.state.currentLevel,
      topicId: this.state.selectedTopic === "all" ? undefined : this.state.selectedTopic,
      search: this.state.searchQuery,
      filterStatus: this.state.filterStatus,
      masteredIds,
    });
  }

  syncSearchBarUI({ forceInputValue = false } = {}) {
    const { searchInput, searchClearBtn, searchLangToggle } = this.dom;
    if (searchInput) {
      if (forceInputValue || document.activeElement !== searchInput) {
        if (searchInput.value !== this.state.searchQuery) {
          searchInput.value = this.state.searchQuery;
        }
      }

      if (this.state.currentTab === "grammar") {
        searchInput.placeholder =
          "Tìm cấu trúc ngữ pháp (VD: 比, 把, 如果, Pinyin, nghĩa Việt)...";
      } else if (this.state.dict.langMode === "vi") {
        searchInput.placeholder = "Tìm nghĩa tiếng Việt (VD: hoa, làm việc, bạn bè)...";
      } else {
        searchInput.placeholder =
          "Tìm Hán tự, Pinyin, nghĩa Việt (VD: 打, gongzuo, làm việc)...";
      }
    }

    if (searchClearBtn) {
      const val = searchInput ? searchInput.value : this.state.searchQuery;
      searchClearBtn.classList.toggle("hidden", !val.length);
    }

    if (searchLangToggle) {
      searchLangToggle.querySelectorAll("[data-lang-pill]").forEach((pill) => {
        const isActive = pill.dataset.langPill === this.state.dict.langMode;
        pill.classList.toggle("active", isActive);
        pill.classList.toggle("text-paper/60", !isActive);
      });
    }
  }

  // ================= LEVEL & TAB NAVIGATION =================
  handleLevelChange(levelId) {
    const nextLevel = this.storage.normalizeLevelId(levelId);
    if (nextLevel === this.state.currentLevel) return;

    if (this.state.typing?.animationFrameId) {
      cancelAnimationFrame(this.state.typing.animationFrameId);
      this.state.typing.animationFrameId = null;
    }

    this.state.currentLevel = nextLevel;
    this.state.selectedTopic = "all";
    this.state.searchQuery = "";
    this.state.quiz = null;
    this.state.listening = null;
    this.state.sentence = null;
    this.state.reading = null;
    this.state.typing = null;
    this.state.flash.index = 0;
    this.state.flash.isFlipped = false;
    this.state.study.renderedCount = this.state.study.chunkSize;

    this.syncSearchBarUI({ forceInputValue: true });
    this.storage.setCurrentLevel(nextLevel);
    this.renderLevelList();
    this.renderActiveView();
    this.closeMobileDrawer();
  }

  switchView(targetTab) {
    this.stopSpeech();

    if (targetTab !== "dict") {
      if (this._recognitionDebounceTimer) {
        clearTimeout(this._recognitionDebounceTimer);
        this._recognitionDebounceTimer = null;
      }
      this.studyModel.cancelPendingHandwritingRecognition();
      this.views.dictionary.unmountCanvases();
    }

    if (this.state.reading) this.state.reading.isSpeaking = false;
    if (this.state.listening) this.state.listening.isPlaying = false;
    if (this.state.dict.speechRecognizer && this.state.dict.isListening) {
      try {
        this.state.dict.speechRecognizer.stop();
      } catch {
        // ignore
      }
      this.state.dict.isListening = false;
    }

    if (this.state.typing?.animationFrameId) {
      cancelAnimationFrame(this.state.typing.animationFrameId);
      this.state.typing.animationFrameId = null;
    }
    if (this.state.typing) {
      this.state.typing.isPaused = true;
    }

    this.state.currentTab = targetTab;
    this.syncSearchBarUI();

    Object.entries(this.dom.views).forEach(([tabName, el]) => {
      if (el) el.classList.toggle("hidden", tabName !== targetTab);
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const isActive = btn.dataset.view === targetTab;
      btn.classList.toggle("border-gold/50", isActive);
      btn.classList.toggle("bg-white/10", isActive);
      btn.classList.toggle("text-white", isActive);
      btn.classList.toggle("font-medium", isActive);
    });

    this.renderActiveView();
  }

  renderLevelList() {
    this.views.home.renderLevelList(this.dom, {
      levels: this.vocabModel.getEnabledLevels(),
      currentLevel: this.state.currentLevel,
    });
  }

  renderProgress() {
    const allWords = this.vocabModel.getVocab({ level: this.state.currentLevel });
    const masteredCount = this.storage.countMastered(this.state.currentLevel, allWords);
    const lvl = this.getCurrentLevelInfo();
    this.views.home.renderProgress(this.dom, {
      masteredCount,
      totalWords: allWords.length || lvl.totalWords || 0,
      levelName: lvl ? lvl.name : `HSK ${this.state.currentLevel}`,
    });
  }

  renderActiveView() {
    this.renderProgress();

    switch (this.state.currentTab) {
      case "home":
        this.renderHome();
        break;
      case "dict":
        this.renderDict();
        break;
      case "study":
        this.renderStudy();
        break;
      case "flash":
        this.renderFlash();
        break;
      case "quiz":
        this.renderQuiz();
        break;
      case "listening":
        this.renderListening();
        break;
      case "sentence":
        this.renderSentence();
        break;
      case "grammar":
        this.renderGrammar();
        break;
      case "reading":
        this.renderReading();
        break;
      case "typing":
        this.renderTyping();
        break;
      default:
        this.renderHome();
        break;
    }

    refreshIcons();
  }

  // ================= VIEW RENDER DISPATCHERS =================
  renderHome() {
    const lvl = this.getCurrentLevelInfo();
    const isHsk4 = this.state.currentLevel === 4;
    if (this.dom.crumb) this.dom.crumb.textContent = lvl ? lvl.name : "HSK";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = isHsk4 ? "Chọn bài học HSK 4" : "Chọn chủ đề để học";
    }

    const levelId = this.state.currentLevel;
    const allWords = this.vocabModel.getVocab({ level: levelId });
    const masteredSet = new Set(this.storage.getMasteredIds(levelId));

    const topicCards = this.getLevelTopics().map((topic) => {
      const list = this.vocabModel.getVocab({ level: levelId, topicId: topic.id });
      let done = 0;
      for (let i = 0; i < list.length; i++) {
        if (masteredSet.has(list[i].id)) done++;
      }
      const total = list.length;
      return {
        id: topic.id,
        badge: topic.badge || "",
        name: topic.name,
        cn: topic.cn,
        hasPassages: Boolean(topic.hasPassages),
        total,
        done,
        pct: total ? Math.round((done / total) * 100) : 0,
      };
    });

    this.views.home.render(this.dom.views.home, {
      isHsk4,
      totalWords: allWords.length,
      masteredAll: masteredSet.size
        ? allWords.reduce((acc, w) => acc + (masteredSet.has(w.id) ? 1 : 0), 0)
        : 0,
      quizStats: this.storage.getQuizStats(levelId),
      listenStats: this.storage.getListeningStats(levelId),
      sentenceStats: this.storage.getSentenceStats(levelId),
      typeStats: this.storage.getTypingStats(levelId),
      topicCards,
    });
  }

  renderStudy() {
    const isHsk4 = this.state.currentLevel === 4;
    const topic = this.vocabModel.getTopic(this.state.selectedTopic);
    if (this.dom.crumb) this.dom.crumb.textContent = "Học từ vựng";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = topic
        ? isHsk4
          ? topic.name
          : `${topic.name} (${topic.cn})`
        : isHsk4
          ? "Tất cả bài HSK 4"
          : "Toàn bộ danh sách từ vựng";
    }

    const passages = isHsk4 ? this.vocabModel.getPassages(this.state.selectedTopic) : [];
    if (!passages.length && this.state.study.subMode === "passages") {
      this.state.study.subMode = "vocab";
    }

    const allFiltered = this.getFilteredWords();
    this.state.study.cachedWords = allFiltered;
    if (this.state.study.renderedCount < this.state.study.chunkSize) {
      this.state.study.renderedCount = this.state.study.chunkSize;
    }

    const currentCount = Math.min(this.state.study.renderedCount, allFiltered.length);
    const visibleWords = allFiltered.slice(0, currentCount);
    const masteredSet = new Set(this.storage.getMasteredIds(this.state.currentLevel));

    this.views.list.render(this.dom.views.study, {
      topics: this.getLevelTopics(),
      selectedTopic: this.state.selectedTopic,
      filterStatus: this.state.filterStatus,
      isHsk4,
      subMode: this.state.study.subMode,
      words: allFiltered,
      visibleWords,
      masteredSet,
      chunkSize: this.state.study.chunkSize,
      passages,
      passageShowPinyin: this.state.study.passageShowPinyin,
      passageShowVi: this.state.study.passageShowVi,
    });
  }

  openHsk4QuickAddModal() {
    this.views.list.openHsk4QuickAddModal({
      lessons: this.vocabModel.getHsk4Lessons(),
      selectedTopic: this.state.selectedTopic,
      hasCustom: this.vocabModel.hasCustomHsk4Data(),
      onParse: (raw) => this.vocabModel.parseHsk4Input(raw),
      onClearCustom: () => {
        if (!window.confirm("Bạn có chắc muốn xóa toàn bộ từ vựng/bài học tự thêm của HSK 4?")) {
          return false;
        }
        this.vocabModel.clearCustomHsk4Data();
        this.state.selectedTopic = "all";
        this.renderLevelList();
        this.renderActiveView();
        this.notify("Đã xóa dữ liệu tự thêm của HSK 4.");
        return true;
      },
      onSave: ({ rawInput, targetLessonId, newLessonTitle }) => {
        try {
          const parsed = this.vocabModel.parseHsk4Input(rawInput);
          const res = this.vocabModel.appendCustomHsk4Data({
            targetLessonId,
            newLessonTitle: newLessonTitle || parsed.lessonTitle,
            newLessonCn: parsed.lessonCn,
            words: parsed.words,
            passages: parsed.passages,
          });
          this.state.selectedTopic = res.lessonId;
          this.renderLevelList();
          this.renderActiveView();
          this.notify(`Đã thêm ${res.addedWords} từ mới vào HSK 4!`);
          return true;
        } catch (err) {
          this.notify(err?.message || "Không thể lưu dữ liệu.", "error");
          return false;
        }
      },
    });
  }

  renderFlash() {
    const topic = this.vocabModel.getTopic(this.state.selectedTopic);
    if (this.dom.crumb) this.dom.crumb.textContent = "Flashcard";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = topic
        ? `Thẻ ghi nhớ · ${topic.name}`
        : "Luyện thẻ ghi nhớ";
    }

    const words = this.getFilteredWords();
    if (this.state.flash.index >= words.length) {
      this.state.flash.index = 0;
    }
    const currentWord = words[this.state.flash.index] || null;
    const isMastered = currentWord
      ? this.storage.isMastered(this.state.currentLevel, currentWord.id)
      : false;

    this.views.flashcard.render(this.dom.views.flash, {
      topics: this.getLevelTopics(),
      selectedTopic: this.state.selectedTopic,
      isHsk4: this.state.currentLevel === 4,
      words,
      index: this.state.flash.index,
      isFlipped: this.state.flash.isFlipped,
      isMastered,
    });
  }

  startQuizSession(customQuestions = null) {
    this.state.quiz = this.studyModel.createQuizSession({
      level: this.state.currentLevel,
      topicId: this.state.selectedTopic,
      quizType: this.state.quizType,
      customQuestions,
    });
  }

  renderQuiz() {
    const topic = this.vocabModel.getTopic(this.state.selectedTopic);
    if (this.dom.crumb) this.dom.crumb.textContent = "Trắc nghiệm";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = topic
        ? `Trắc nghiệm Hán tự · ${topic.name}`
        : "Trắc nghiệm thuần chữ Hán";
    }

    if (!this.state.quiz) this.startQuizSession();

    this.views.quiz.render(this.dom.views.quiz, {
      quiz: this.state.quiz,
      quizType: this.state.quizType,
      topics: this.getLevelTopics(),
      selectedTopic: this.state.selectedTopic,
      isHsk4: this.state.currentLevel === 4,
      levelName: this.getCurrentLevelInfo()?.name || `HSK ${this.state.currentLevel}`,
    });
  }

  startListeningSession() {
    const prevSpeed = this.state.listening?.speed || 1.0;
    this.state.listening = this.studyModel.createListeningSession({
      level: this.state.currentLevel,
      topicId: this.state.selectedTopic,
      speed: prevSpeed,
    });
  }

  playCurrentListeningAudio() {
    const listen = this.state.listening;
    if (!listen || listen.done) return;
    const q = listen.items[listen.index];
    if (!q) return;

    listen.isPlaying = true;
    this.views.listening.setPlayingState(this.dom.views.listening, true);

    this.speakChinese(q.word.hanzi, listen.speed, () => {
      if (this.state.listening) this.state.listening.isPlaying = false;
      this.views.listening.setPlayingState(this.dom.views.listening, false);
    });
  }

  renderListening() {
    if (this.dom.crumb) this.dom.crumb.textContent = "Luyện nghe phản xạ";
    if (this.dom.pageTitle) this.dom.pageTitle.textContent = "Luyện nghe từ vựng";

    if (!this.state.listening) this.startListeningSession();

    this.views.listening.render(this.dom.views.listening, {
      listening: this.state.listening,
      topics: this.getLevelTopics(),
      selectedTopic: this.state.selectedTopic,
      isHsk4: this.state.currentLevel === 4,
    });
  }

  startSentenceSession(grammarItem = undefined) {
    if (grammarItem !== undefined) {
      this.state.sentenceGrammarFilter = grammarItem;
    }
    this.state.sentence = this.studyModel.createSentenceSession({
      level: this.state.currentLevel,
      grammarItem: this.state.sentenceGrammarFilter,
    });
  }

  renderSentence() {
    const activeGrammar = this.state.sentenceGrammarFilter;
    const levelName = this.getCurrentLevelInfo()?.name || "HSK";
    if (this.dom.crumb) this.dom.crumb.textContent = "Luyện tập ngữ pháp";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = activeGrammar
        ? "Luyện đặt câu theo cấu trúc"
        : `Luyện đặt câu ${levelName}`;
    }

    if (!this.state.sentence || !this.state.sentence.questions.length) {
      this.startSentenceSession();
    }

    const s = this.state.sentence;
    const q = s?.questions?.[s.index] || null;
    const relatedGrammars =
      s?.checked && (s.isCorrect || s.revealed) && q
        ? activeGrammar
          ? [activeGrammar]
          : this.vocabModel.findMatchingGrammarsForSentence(q)
        : [];

    this.views.sentence.render(this.dom.views.sentence, {
      sentence: s,
      activeGrammar,
      relatedGrammars,
      levelName,
    });
  }

  renderGrammar() {
    if (this.dom.crumb) this.dom.crumb.textContent = "Hệ thống Ngữ pháp HSK 3.0";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = "70 Cấu trúc Ngữ pháp & Bảng so sánh";
    }

    const activeQuery = this.getNormalizedSearchQuery();
    const { partId, showComparisons } = this.state.grammar;

    this.views.grammar.render(this.dom.views.grammar, {
      parts: this.vocabModel.getGrammarParts(),
      totalGrammarCount: this.vocabModel.getTotalGrammarCount(),
      totalComparisonCount: this.vocabModel.getTotalComparisonCount(),
      filteredGrammars: showComparisons
        ? []
        : this.vocabModel.getGrammarList({ partId, query: activeQuery }),
      filteredComparisons: showComparisons
        ? this.vocabModel.getGrammarComparisons({ query: activeQuery })
        : [],
      partId,
      showComparisons,
      activeQuery,
    });
  }

  startReadingSession(typeFilter = null) {
    const nextFilter = typeFilter || this.state.reading?.typeFilter || "all";
    this.state.reading = this.studyModel.createReadingSession({
      level: this.state.currentLevel,
      typeFilter: nextFilter,
    });
  }

  renderReading() {
    const levelName = this.getCurrentLevelInfo()?.name || "HSK";
    if (this.dom.crumb) this.dom.crumb.textContent = "Luyện đọc hiểu";
    if (this.dom.pageTitle) {
      this.dom.pageTitle.textContent = `${levelName} · Đọc hiểu & Điền từ`;
    }

    if (!this.state.reading) this.startReadingSession();
    const reading = this.state.reading;
    const currentPassage = reading?.passages?.[reading.index] || null;
    const isDone = currentPassage
      ? this.storage.isReadingDone(this.state.currentLevel, currentPassage.id)
      : false;

    this.views.reading.render(this.dom.views.reading, {
      reading,
      isDone,
    });
  }

  // ================= SMART DICTIONARY & HANDWRITING =================
  performDictionarySearch(term, { showFeedback = true, recordHistory = true } = {}) {
    const clean = normalizeSearchKeyword(term);
    if (!clean) return;

    const d = this.state.dict;
    this.setSearchQuery(clean, { normalize: true });

    if (/[\u4e00-\u9fff]/.test(clean)) {
      d.langMode = "cn";
    }

    if (this._recognitionDebounceTimer) {
      clearTimeout(this._recognitionDebounceTimer);
      this._recognitionDebounceTimer = null;
    }
    this.studyModel.cancelPendingHandwritingRecognition();
    d.activeModal = null;
    d.handwriting = this.studyModel.createInitialHandwritingState();
    d.practice = this.studyModel.createInitialPracticeState(d.practice?.showGuide ?? true);

    const words = this.vocabModel.searchDictionaryWords(clean, d.langMode);
    if (words.length > 0) {
      d.activeSubTab = "vocab";
    } else if (/[\u4e00-\u9fff]/.test(clean)) {
      d.activeSubTab = "hanzi";
    } else {
      d.activeSubTab = "vocab";
    }

    const chars = clean.match(/[\u4e00-\u9fff]/g);
    if (chars && chars.length) {
      d.selectedChar = chars[0];
    }

    if (recordHistory) {
      this.studyModel.addSearchHistory(clean);
    }

    this.syncSearchBarUI({ forceInputValue: true });

    if (this.state.currentTab !== "dict") {
      this.switchView("dict");
    } else {
      this.renderDict();
      refreshIcons();
    }

    if (showFeedback) {
      this.notify(`Đã tra cứu: "${clean}"`, "success");
    }
  }

  scheduleHandwritingRecognition(delayMs = 200) {
    const hw = this.state.dict.handwriting;
    const defaultCandidates = this.vocabModel.getDefaultHandwritingCandidates();

    if (this._recognitionDebounceTimer) {
      clearTimeout(this._recognitionDebounceTimer);
      this._recognitionDebounceTimer = null;
    }

    if (hw.strokes.length === 0) {
      this.studyModel.cancelPendingHandwritingRecognition();
      this.state.dict.handwriting = this.studyModel.createInitialHandwritingState();
      this.views.dictionary.updateHandwritingModalUI(
        this.state.dict.handwriting,
        defaultCandidates
      );
      return;
    }

    hw.mode = "recognizing";
    hw.statusLabel = "Đang nhận diện nét vẽ...";
    hw.engineLabel = "Đang xử lý...";
    this.views.dictionary.updateHandwritingModalUI(hw, defaultCandidates);

    this._recognitionDebounceTimer = setTimeout(async () => {
      this._recognitionDebounceTimer = null;
      const result = await this.studyModel.recognizeHandwriting(hw.strokes);
      if (!result || result.cancelled || this.state.dict.activeModal !== "draw") return;

      hw.mode = result.mode;
      hw.isFallback = Boolean(result.isFallback);
      hw.engineLabel = result.engineLabel;
      hw.statusLabel = result.statusLabel;
      hw.candidates = result.candidates || [];
      hw.selectedChar = hw.strokes.length > 0 && hw.candidates.length > 0 ? hw.candidates[0] : "";
      this.views.dictionary.updateHandwritingModalUI(hw, defaultCandidates);
    }, delayMs);
  }

  toggleDictVoiceRecognition() {
    const d = this.state.dict;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRec) {
      this.notify("Trình duyệt không hỗ trợ nhận diện giọng nói Web Speech API.", "warning");
      return;
    }

    if (d.isListening && d.speechRecognizer) {
      try {
        d.speechRecognizer.stop();
      } catch {
        // ignore
      }
      d.isListening = false;
      this.renderDict();
      refreshIcons();
      return;
    }

    try {
      const recog = new SpeechRec();
      d.speechRecognizer = recog;
      recog.continuous = false;
      recog.interimResults = false;
      recog.lang = d.langMode === "cn" ? "zh-CN" : "vi-VN";

      recog.onstart = () => {
        d.isListening = true;
        this.renderDict();
        refreshIcons();
        this.notify(
          `Đang nghe... Hãy nói từ vựng bằng ${d.langMode === "cn" ? "Tiếng Trung" : "Tiếng Việt"}`
        );
      };

      recog.onresult = (e) => {
        const rawTranscript = e.results?.[0]?.[0]?.transcript || "";
        const cleanTranscript = normalizeSearchKeyword(rawTranscript);
        d.isListening = false;
        if (cleanTranscript) {
          this.performDictionarySearch(cleanTranscript, {
            showFeedback: true,
            recordHistory: true,
          });
        } else {
          this.renderDict();
          refreshIcons();
        }
      };

      recog.onerror = () => {
        d.isListening = false;
        this.renderDict();
        refreshIcons();
        this.notify("Không nghe rõ âm thanh hoặc quyền truy cập micro bị từ chối.", "warning");
      };

      recog.onend = () => {
        if (d.isListening) {
          d.isListening = false;
          this.renderDict();
          refreshIcons();
        }
      };

      recog.start();
    } catch {
      d.isListening = false;
      this.renderDict();
      refreshIcons();
      this.notify("Không thể khởi động micro.", "error");
    }
  }

  renderDict() {
    if (this.dom.crumb) this.dom.crumb.textContent = "Tra cứu / Từ điển";
    if (this.dom.pageTitle) this.dom.pageTitle.textContent = "Từ điển Tra cứu thông minh HSK";

    const d = this.state.dict;
    const query = this.getNormalizedSearchQuery();
    const hasQuery = Boolean(query);

    const matchedWords = hasQuery
      ? this.vocabModel.searchDictionaryWords(query, d.langMode)
      : [];
    const primaryWord = matchedWords[0] || null;
    const matchedSentences = hasQuery
      ? this.vocabModel.searchDictionarySentences(query, primaryWord)
      : [];
    const matchedCompounds = hasQuery
      ? this.vocabModel.searchDictionaryCompounds(query, primaryWord)
      : [];
    const matchedGrammar = hasQuery
      ? this.vocabModel.searchDictionaryGrammar(query, primaryWord)
      : [];

    const characters = this.vocabModel.getCharacterBreakdown(query);
    if (primaryWord) {
      for (const pc of this.vocabModel.getCharacterBreakdown(primaryWord)) {
        if (!characters.some((c) => c.char === pc.char)) characters.push(pc);
      }
    }
    if (!d.selectedChar && characters.length) {
      d.selectedChar = characters[0].char;
    } else if (characters.length && !characters.some((c) => c.char === d.selectedChar)) {
      d.selectedChar = characters[0].char;
    }

    this.views.dictionary.render(this.dom.views.dict, {
      dictState: d,
      query,
      matchedWords,
      primaryWord,
      isPrimaryFavorite: primaryWord
        ? this.storage.isFavorite(primaryWord.level, primaryWord.id)
        : false,
      singleCharSinoViet: query.length === 1 ? this.vocabModel.getSinoVietnamese(query) : "---",
      matchedSentences,
      matchedCompounds,
      characters,
      matchedGrammar,
      historyList: this.studyModel.getSearchHistory(),
      hotKeywords: this.vocabModel.getHotKeywords(),
      commonRadicals: this.vocabModel.getCommonRadicals(),
      ocrSamples: this.vocabModel.getOcrSamples(),
      favoriteWords: d.activeModal === "favs" ? this.vocabModel.getAllFavorites() : [],
      defaultHandwritingCandidates: this.vocabModel.getDefaultHandwritingCandidates(),
      onHandwritingStrokesChange: (_count, reason) => {
        if (reason === "stroke-start") {
          if (this._recognitionDebounceTimer) {
            clearTimeout(this._recognitionDebounceTimer);
            this._recognitionDebounceTimer = null;
          }
        } else if (reason === "stroke-end") {
          this.scheduleHandwritingRecognition(200);
        } else if (reason === "undo") {
          this.scheduleHandwritingRecognition(120);
        } else if (reason === "clear") {
          this.scheduleHandwritingRecognition(0);
        }
      },
    });
  }

  // ================= ARCADE MINI-GAME ("THẦN BÚT & PHI ĐAO") =================
  startTypingModule() {
    if (!this.state.typing) {
      this.state.typing = this.studyModel.createInitialTypingState(
        this.state.currentLevel,
        this.state.selectedTopic
      );
    } else {
      if (this.state.typing.animationFrameId) {
        cancelAnimationFrame(this.state.typing.animationFrameId);
        this.state.typing.animationFrameId = null;
      }
      this.state.typing.screen = "lobby";
    }
  }

  renderTyping() {
    if (this.dom.crumb) this.dom.crumb.textContent = "Arcade Game";
    if (this.dom.pageTitle) this.dom.pageTitle.textContent = "Thần Bút & Phi Đao · HSK Arcade";

    if (!this.state.typing) this.startTypingModule();
    const t = this.state.typing;
    const enabledLevelIds = this.vocabModel.getEnabledLevels().map((l) => l.id);
    const singleLevelTopics =
      t.selectedLevels.length === 1
        ? this.vocabModel.getTopicsByLevel(t.selectedLevels[0])
        : [];

    this.views.typing.render(this.dom.views.typing, {
      typing: t,
      enabledLevelIds,
      singleLevelTopics,
    });

    if (t.screen === "game" && !t.isPaused) {
      this._focusArcadeInput();
    }
  }

  _getArcadeAudioCtx() {
    if (!this._arcadeAudioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this._arcadeAudioCtx = new AudioCtx();
    }
    if (this._arcadeAudioCtx && this._arcadeAudioCtx.state === "suspended") {
      this._arcadeAudioCtx.resume();
    }
    return this._arcadeAudioCtx;
  }

  _playArcadeSfx(type) {
    if (!this.state.typing?.soundEnabled) return;
    try {
      const ctx = this._getArcadeAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === "whoosh") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === "hit") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.05);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === "loss") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.linearRampToValueAtTime(95, now + 0.28);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
      } else if (type === "victory") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.22, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.45);
        });
      }
    } catch {
      // ignore
    }
  }

  _startArcadeSession(gameMode) {
    const t = this.state.typing;
    t.screen = "game";
    t.gameMode = gameMode;
    t.score = 0;
    t.hearts = 3;
    t.progressCount = 0;
    t.combo = 0;
    t.maxCombo = 0;
    t.isPaused = false;
    t.currentInput = "";
    t.targetFallingWord = null;
    t.isPandaThrowing = false;

    const rawPool = this.studyModel.getArcadeWordPool(
      t.selectedLevels,
      t.selectedTopic,
      this.state.currentLevel
    );
    t.wordPool = t.playMode === "stage" ? rawPool.slice(0, 15) : rawPool;
    t.targetTotal = t.playMode === "stage" ? Math.max(1, t.wordPool.length) : 15;
    t.fallingWords = [];
    t.clearedWords = [];
    t.missedWords = [];
    t.projectiles = [];
    t.particles = [];
    t.floatingTexts = [];
    t.lastSpawnTime = 0;
    t.spawnInterval = gameMode === "brush" ? 3400 : 2500;
    t.lastFrameTime = performance.now();

    this.renderTyping();
    refreshIcons();

    if (t.animationFrameId) cancelAnimationFrame(t.animationFrameId);
    t.animationFrameId = requestAnimationFrame((ts) => this._arcadeGameLoop(ts));
  }

  _arcadeGameLoop(timestamp) {
    const t = this.state.typing;
    if (!t || t.screen !== "game" || this.state.currentTab !== "typing") return;

    const dt = Math.min(0.05, (timestamp - t.lastFrameTime) / 1000);
    t.lastFrameTime = timestamp;

    if (!t.isPaused) {
      this._updateArcadePhysics(dt, timestamp);
    }

    this.views.typing.renderFrame(t);

    if (t.hearts <= 0) {
      this._endArcadeGame("gameover");
      return;
    }

    if (
      t.playMode === "stage" &&
      t.progressCount >= t.targetTotal &&
      t.fallingWords.length === 0 &&
      t.projectiles.length === 0
    ) {
      this._endArcadeGame("victory");
      return;
    }

    t.animationFrameId = requestAnimationFrame((ts) => this._arcadeGameLoop(ts));
  }

  _updateArcadePhysics(dt, timestamp) {
    const t = this.state.typing;
    const arenaEl = document.getElementById("arcade-play-arena");
    const arenaHeight = arenaEl ? arenaEl.clientHeight : 600;
    const snowLimit = arenaHeight - (window.innerWidth < 640 ? 95 : 115);

    const maxActive = t.gameMode === "brush" ? 2 : 3;
    const canSpawn =
      t.playMode === "endless" ||
      t.progressCount + t.fallingWords.length + t.projectiles.length < t.targetTotal;

    if (
      canSpawn &&
      t.fallingWords.length < maxActive &&
      timestamp - t.lastSpawnTime > t.spawnInterval
    ) {
      if (t.wordPool.length > 0) {
        const nextWord = t.wordPool.shift();
        const baseSpeed = t.gameMode === "brush" ? 38 : 46;
        const speedBonus = Math.min(30, Math.floor(t.score / 100) * 4);
        const xPos = Math.floor(Math.random() * 55) + 15;

        t.fallingWords.push({
          id: `fw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          word: nextWord,
          x: xPos,
          y: -40,
          speed: baseSpeed + speedBonus,
        });
        t.lastSpawnTime = timestamp;
      } else if (t.playMode === "endless") {
        t.wordPool = this.studyModel.getArcadeWordPool(
          t.selectedLevels,
          t.selectedTopic,
          this.state.currentLevel
        );
      }
    }

    for (let i = t.fallingWords.length - 1; i >= 0; i--) {
      const item = t.fallingWords[i];
      item.y += item.speed * dt;

      if (item.y >= snowLimit) {
        this._playArcadeSfx("loss");
        t.hearts--;
        t.combo = 0;
        t.missedWords.push(item.word);
        t.fallingWords.splice(i, 1);

        if (arenaEl) {
          arenaEl.classList.remove("arena-screen-shake");
          void arenaEl.offsetWidth;
          arenaEl.classList.add("arena-screen-shake");
        }
        this.views.typing.spawnFloatingScoreTag(item.x, snowLimit - 20, "Hụt!", "#ef4444");
      }
    }

    let lowest = null;
    let maxY = -999;
    for (const fw of t.fallingWords) {
      if (fw.y > maxY) {
        maxY = fw.y;
        lowest = fw;
      }
    }
    t.targetFallingWord = lowest;

    for (let i = t.projectiles.length - 1; i >= 0; i--) {
      const p = t.projectiles[i];
      p.progress += dt * p.speed;

      if (p.progress >= 1) {
        this._playArcadeSfx("hit");
        if (t.soundEnabled) this.speakChinese(p.word.hanzi);

        const earned = 10 + Math.min(20, t.combo * 2);
        t.score += earned;
        t.combo++;
        if (t.combo > t.maxCombo) t.maxCombo = t.combo;
        t.progressCount++;
        t.clearedWords.push(p.word);

        this.views.typing.spawnFloatingScoreTag(
          p.targetX,
          p.targetY,
          `+${earned} ${p.word.hanzi}: ${p.word.meaning}`,
          p.type === "blade" ? "#38bdf8" : "#f59e0b"
        );
        t.projectiles.splice(i, 1);
      }
    }
  }

  _launchArcadeProjectile(targetWordItem, type = "blade") {
    const t = this.state.typing;
    if (!t || !targetWordItem) return;
    this._playArcadeSfx("whoosh");

    t.isPandaThrowing = true;
    const pandaSprite = document.getElementById("arcade-panda-sprite");
    if (pandaSprite) {
      pandaSprite.innerHTML =
        t.gameMode === "blade"
          ? this.views.typing.getPandaInGameWarriorSvg(true)
          : this.views.typing.getPandaInGameScholarSvg(true);
      setTimeout(() => {
        t.isPandaThrowing = false;
        if (pandaSprite) {
          pandaSprite.innerHTML =
            t.gameMode === "blade"
              ? this.views.typing.getPandaInGameWarriorSvg(false)
              : this.views.typing.getPandaInGameScholarSvg(false);
        }
      }, 200);
    }

    const arenaEl = document.getElementById("arcade-play-arena");
    const arenaH = arenaEl ? arenaEl.clientHeight : 600;
    const startX = window.innerWidth < 640 ? 80 : 84;
    const startY = Math.max(160, arenaH - (window.innerWidth < 640 ? 115 : 125));

    t.projectiles.push({
      startX,
      startY,
      targetX: targetWordItem.x,
      targetY: targetWordItem.y + 15,
      progress: 0,
      speed: 4.8,
      type,
      word: targetWordItem.word,
    });

    const idx = t.fallingWords.indexOf(targetWordItem);
    if (idx !== -1) t.fallingWords.splice(idx, 1);
  }

  _syncArcadeInputDOM() {
    const t = this.state.typing;
    if (!t) return;
    const inputEl = document.getElementById("arcade-virtual-input");
    if (inputEl && inputEl.value !== t.currentInput) {
      inputEl.value = t.currentInput || "";
    }
    const clearBtn = document.getElementById("arcade-clear-input-btn");
    if (clearBtn) clearBtn.classList.toggle("hidden", !t.currentInput);
  }

  _checkAndThrowBlade(rawInput) {
    const t = this.state.typing;
    if (!t) return false;
    const matchedIdx = this.studyModel.findMatchingFallingWord(t.fallingWords, rawInput);
    if (matchedIdx !== -1) {
      const target = t.fallingWords[matchedIdx];
      this._launchArcadeProjectile(target, t.gameMode === "brush" ? "brush" : "blade");
      t.currentInput = "";
      this._syncArcadeInputDOM();
      return true;
    }
    return false;
  }

  _shootBladeAtTarget() {
    const t = this.state.typing;
    if (!t || !t.fallingWords.length) return false;

    if (t.currentInput && t.currentInput.trim()) {
      if (this._checkAndThrowBlade(t.currentInput)) return true;

      const prefixTarget = this.studyModel.findPrefixTargetFallingWord(
        t.fallingWords,
        t.currentInput
      );
      if (prefixTarget) {
        this._launchArcadeProjectile(prefixTarget, t.gameMode === "brush" ? "brush" : "blade");
        t.currentInput = "";
        this._syncArcadeInputDOM();
        return true;
      }
    }

    const container = document.querySelector(".arcade-typing-bar-interactive");
    if (container) {
      container.classList.remove("arcade-input-shake");
      void container.offsetWidth;
      container.classList.add("arcade-input-shake");
    }
    return false;
  }

  _focusArcadeInput() {
    const inputEl = document.getElementById("arcade-virtual-input");
    if (!inputEl) return;
    try {
      inputEl.focus({ preventScroll: true });
    } catch {
      inputEl.focus();
    }
  }

  _endArcadeGame(resultType) {
    const t = this.state.typing;
    if (!t) return;
    if (t.animationFrameId) {
      cancelAnimationFrame(t.animationFrameId);
      t.animationFrameId = null;
    }
    t.screen = resultType;

    if (resultType === "victory") {
      this._playArcadeSfx("victory");
      this.storage.recordTyping(
        this.state.currentLevel,
        t.clearedWords.length,
        t.targetTotal
      );
    }

    this.renderTyping();
    refreshIcons();
  }

  // ================= MOBILE DRAWER & KEYBOARD SAFE LAYOUT =================
  openMobileDrawer() {
    if (!this.dom.mobileDrawerBackdrop || !this.dom.mobileDrawer) return;
    this.dom.mobileDrawerBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
      this.dom.mobileDrawer.classList.remove("-translate-x-full");
    });
  }

  closeMobileDrawer() {
    if (!this.dom.mobileDrawerBackdrop || !this.dom.mobileDrawer) return;
    this.dom.mobileDrawer.classList.add("-translate-x-full");
    setTimeout(() => {
      this.dom.mobileDrawerBackdrop.classList.add("hidden");
    }, 300);
  }

  _initMobileKeyboardSafeZone() {
    if (typeof window !== "undefined" && window.visualViewport) {
      let baseHeight = window.innerHeight;
      const updateKeyboardState = () => {
        if (window.innerHeight > baseHeight) baseHeight = window.innerHeight;
        const isKeyboardOpen = window.visualViewport.height < baseHeight * 0.78;
        document.body.classList.toggle("keyboard-open", isKeyboardOpen);
      };
      window.visualViewport.addEventListener("resize", updateKeyboardState);
    }

    document.addEventListener("focusin", (e) => {
      if (window.innerWidth > 768) return;
      const target = e.target;
      if (!target || (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA")) return;
      if (target.closest(".mobile-safe-typing, .mobile-safe-sentence, .arcade-input-dock")) {
        setTimeout(() => {
          target.scrollIntoView({ block: "center", behavior: "smooth" });
        }, 180);
      }
    });
  }

  // ================= ONE-TIME EVENT DELEGATION (ZERO LISTENER STACKING) =================
  _bindOneTimeEvents() {
    // 1. Chọn cấp độ HSK (Sidebar & Mobile Drawer)
    const onLevelClick = (e) => {
      const btn = e.target.closest("[data-level-id]");
      if (btn) this.handleLevelChange(btn.dataset.levelId);
    };
    this.dom.levelList?.addEventListener("click", onLevelClick);
    this.dom.levelListMobile?.addEventListener("click", onLevelClick);

    // 2. Điều hướng Tab toàn cục (Event Delegation trên document cho .nav-btn)
    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest(".nav-btn[data-view]");
      if (!navBtn) return;
      const targetView = navBtn.dataset.view;
      if (targetView === "listening") this.startListeningSession();
      if (targetView === "quiz") this.startQuizSession();
      if (targetView === "sentence") this.startSentenceSession();
      if (targetView === "typing") this.startTypingModule();
      if (targetView === "reading") this.startReadingSession();
      if (targetView === "dict") this.state.dict.activeModal = null;
      if (targetView === "flash") {
        this.state.flash.index = 0;
        this.state.flash.isFlipped = false;
      }
      this.switchView(targetView);
    });

    // 3. Mobile Drawer
    this.dom.mobileMenuToggle?.addEventListener("click", () => this.openMobileDrawer());
    this.dom.mobileDrawerClose?.addEventListener("click", () => this.closeMobileDrawer());
    this.dom.mobileDrawerBackdrop?.addEventListener("click", (e) => {
      if (e.target === this.dom.mobileDrawerBackdrop) this.closeMobileDrawer();
    });

    // 4. Xuất / Nhập tiến độ JSON (hsk_progress_backup.json)
    const triggerExport = () => {
      try {
        this.storage.exportProgress({
          triggerDownload: true,
          filename: "hsk_progress_backup.json",
        });
        this.notify("Đã tải tệp sao lưu hsk_progress_backup.json thành công!");
      } catch {
        this.notify("Lỗi khi xuất tệp sao lưu.", "error");
      }
    };
    const triggerImport = () => this.dom.importFileInput?.click();

    ["btn-export-sidebar", "btn-export-header", "btn-export-drawer"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", triggerExport);
    });
    ["btn-import-sidebar", "btn-import-header", "btn-import-drawer"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", triggerImport);
    });

    this.dom.importFileInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const res = this.storage.importProgress(evt.target.result);
        if (res.success) {
          this.vocabModel.syncData();
          this.state.currentLevel = this.storage.getCurrentLevel() || 1;
          this.state.selectedTopic = "all";
          this.state.quiz = null;
          this.state.listening = null;
          this.state.sentence = null;
          this.state.reading = null;
          this.renderLevelList();
          this.renderActiveView();
          this.closeMobileDrawer();
          this.notify("Khôi phục tiến độ thành công!");
        } else {
          this.notify(res.error || "Tệp sao lưu không hợp lệ.", "error");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // 5. Ô tìm kiếm chính duy nhất (#search-input) với Debounce 150ms
    const scheduleCleanHistorySave = (rawVal) => {
      if (this._historyCommitTimer) clearTimeout(this._historyCommitTimer);
      const clean = normalizeSearchKeyword(rawVal);
      if (!clean) return;
      this._historyCommitTimer = setTimeout(() => {
        this._historyCommitTimer = null;
        if (this.state.currentTab === "dict") {
          const latestClean = this.getNormalizedSearchQuery();
          if (latestClean && latestClean === clean) {
            this.studyModel.addSearchHistory(latestClean);
          }
        }
      }, 900);
    };

    const debouncedSearch = debounce((rawQuery) => {
      this.setSearchQuery(rawQuery, { normalize: false });
      this.syncSearchBarUI();

      const tabsSupportingLocalFilter = new Set(["dict", "study", "flash", "grammar"]);
      if (!tabsSupportingLocalFilter.has(this.state.currentTab)) {
        if (normalizeSearchKeyword(rawQuery)) {
          this.switchView("dict");
        } else {
          this.renderActiveView();
        }
      } else {
        this.renderActiveView();
      }

      if (this.state.currentTab === "dict") {
        scheduleCleanHistorySave(rawQuery);
      }
    }, 150);

    this.dom.searchInput?.addEventListener("focus", () => {
      if (this.state.currentTab === "home") this.switchView("dict");
    });

    this.dom.searchInput?.addEventListener("input", (e) => {
      debouncedSearch(e.target.value);
    });

    this.dom.searchInput?.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (this._historyCommitTimer) {
        clearTimeout(this._historyCommitTimer);
        this._historyCommitTimer = null;
      }
      const clean = normalizeSearchKeyword(this.dom.searchInput.value);
      if (!clean) {
        this.setSearchQuery("", { normalize: true });
        this.syncSearchBarUI({ forceInputValue: true });
        this.renderActiveView();
        return;
      }
      if (
        this.state.currentTab === "study" ||
        this.state.currentTab === "flash" ||
        this.state.currentTab === "grammar"
      ) {
        this.setSearchQuery(clean, { normalize: true });
        this.syncSearchBarUI({ forceInputValue: true });
        this.renderActiveView();
      } else {
        this.performDictionarySearch(clean, { showFeedback: true, recordHistory: true });
      }
    });

    this.dom.searchClearBtn?.addEventListener("click", () => {
      if (this._historyCommitTimer) {
        clearTimeout(this._historyCommitTimer);
        this._historyCommitTimer = null;
      }
      this.setSearchQuery("", { normalize: true });
      this.syncSearchBarUI({ forceInputValue: true });
      this.renderActiveView();
      this.dom.searchInput?.focus();
    });

    this.dom.searchLangToggle?.addEventListener("click", () => {
      this.state.dict.langMode = this.state.dict.langMode === "cn" ? "vi" : "cn";
      this.syncSearchBarUI();
      if (this.state.currentTab === "dict") {
        this.renderDict();
        refreshIcons();
      }
      this.notify(
        `Chuyển sang ưu tiên tìm kiếm ${
          this.state.dict.langMode === "cn" ? "Tiếng Trung / Pinyin" : "Nghĩa Tiếng Việt"
        }`
      );
    });

    // 6. Delegation cho từng View Container (Mỗi container gắn ĐÚNG 1 LẦN)
    this._bindHomeViewEvents();
    this._bindStudyViewEvents();
    this._bindFlashcardViewEvents();
    this._bindQuizViewEvents();
    this._bindListeningViewEvents();
    this._bindSentenceViewEvents();
    this._bindGrammarViewEvents();
    this._bindReadingViewEvents();
    this._bindDictionaryViewEvents();
    this._bindTypingViewEvents();
  }

  _bindHomeViewEvents() {
    this.dom.views.home?.addEventListener("click", (e) => {
      if (e.target.closest('[data-action="open-hsk4-quick-add"]')) {
        this.openHsk4QuickAddModal();
        return;
      }

      const jumpEl = e.target.closest("[data-jump]");
      if (jumpEl) {
        const targetView = jumpEl.dataset.jump;
        if (targetView === "listening") this.startListeningSession();
        if (targetView === "quiz") this.startQuizSession();
        if (targetView === "sentence") this.startSentenceSession();
        if (targetView === "typing") this.startTypingModule();
        this.switchView(targetView);
        return;
      }

      const actionBtn = e.target.closest("[data-action][data-topic]");
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        this.state.selectedTopic = actionBtn.dataset.topic;
        this.state.study.renderedCount = this.state.study.chunkSize;

        if (action === "open-study") {
          this.state.study.subMode = "vocab";
          this.switchView("study");
        } else if (action === "open-passages") {
          this.state.study.subMode = "passages";
          this.switchView("study");
        } else if (action === "open-flash") {
          this.state.flash.index = 0;
          this.state.flash.isFlipped = false;
          this.switchView("flash");
        } else if (action === "open-quiz") {
          this.startQuizSession();
          this.switchView("quiz");
        } else if (action === "open-listening") {
          this.startListeningSession();
          this.switchView("listening");
        }
      }
    });
  }

  _bindStudyViewEvents() {
    const viewEl = this.dom.views.study;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      if (e.target.closest('[data-action="open-hsk4-quick-add"]')) {
        this.openHsk4QuickAddModal();
        return;
      }

      const speakBtn = e.target.closest('[data-action="speak"]');
      if (speakBtn) {
        this.speakChinese(speakBtn.dataset.text);
        return;
      }

      const masterBtn = e.target.closest('[data-action="toggle-master"]');
      if (masterBtn) {
        const wordId = Number(masterBtn.dataset.id);
        const nextState = this.storage.toggleMastered(this.state.currentLevel, wordId);
        if (this.state.filterStatus !== "all") {
          this.renderStudy();
          refreshIcons();
        } else {
          this.views.list.updateMasteredBadge(viewEl, wordId, nextState);
        }
        this.renderProgress();
        return;
      }

      if (e.target.closest('[data-action="load-more-words"]')) {
        const allFiltered = this.state.study.cachedWords;
        const prevCount = Math.min(this.state.study.renderedCount, allFiltered.length);
        this.state.study.renderedCount += this.state.study.chunkSize;
        const nextCount = Math.min(this.state.study.renderedCount, allFiltered.length);
        if (nextCount > prevCount) {
          const masteredSet = new Set(this.storage.getMasteredIds(this.state.currentLevel));
          this.views.list.appendChunk(viewEl, allFiltered.slice(prevCount, nextCount), masteredSet, {
            totalCount: allFiltered.length,
            nextRenderedCount: nextCount,
            chunkSize: this.state.study.chunkSize,
          });
          refreshIcons();
        }
        return;
      }

      const subModeBtn = e.target.closest("[data-study-submode]");
      if (subModeBtn) {
        this.state.study.subMode = subModeBtn.dataset.studySubmode;
        this.renderStudy();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="passage-toggle-pinyin"]')) {
        this.state.study.passageShowPinyin = !this.state.study.passageShowPinyin;
        this.renderStudy();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="passage-toggle-vi"]')) {
        this.state.study.passageShowVi = !this.state.study.passageShowVi;
        this.renderStudy();
        refreshIcons();
        return;
      }

      const toggleAnsBtn = e.target.closest("[data-toggle-ans]");
      if (toggleAnsBtn) {
        const target = document.getElementById(toggleAnsBtn.dataset.toggleAns);
        if (target) {
          const isHidden = target.classList.contains("hidden");
          target.classList.toggle("hidden", !isHidden);
          toggleAnsBtn.textContent = isHidden ? "Ẩn đáp án" : "Xem đáp án";
        }
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.matches(".topic-dropdown")) {
        this.state.selectedTopic = e.target.value;
        this.state.study.renderedCount = this.state.study.chunkSize;
        this.renderStudy();
        refreshIcons();
      } else if (e.target.matches("#study-status-select")) {
        this.state.filterStatus = e.target.value;
        this.state.study.renderedCount = this.state.study.chunkSize;
        this.renderStudy();
        refreshIcons();
      }
    });
  }

  _bindFlashcardViewEvents() {
    const viewEl = this.dom.views.flash;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      const words = this.getFilteredWords();
      if (!words.length) return;
      const flash = this.state.flash;
      if (flash.index >= words.length) flash.index = 0;
      const currentWord = words[flash.index];

      const exampleSpeakBtn = e.target.closest('.word-examples-flash [data-action="speak"]');
      if (exampleSpeakBtn) {
        e.stopPropagation();
        this.speakChinese(exampleSpeakBtn.dataset.text);
        return;
      }

      if (e.target.closest(".word-examples-flash")) return;

      if (e.target.closest("#flash-speak-front") || e.target.closest("#flash-speak-back")) {
        e.stopPropagation();
        this.speakChinese(currentWord.hanzi);
        return;
      }

      if (e.target.closest("#flash-btn-master")) {
        this.storage.toggleMastered(this.state.currentLevel, currentWord.id);
        this.renderProgress();
        this.renderFlash();
        refreshIcons();
        return;
      }

      if (e.target.closest("#flash-btn-prev")) {
        flash.index = (flash.index - 1 + words.length) % words.length;
        flash.isFlipped = false;
        this.renderFlash();
        refreshIcons();
        return;
      }

      if (e.target.closest("#flash-btn-next")) {
        flash.index = (flash.index + 1) % words.length;
        flash.isFlipped = false;
        this.renderFlash();
        refreshIcons();
        return;
      }

      if (e.target.closest("#flash-card-element")) {
        flash.isFlipped = !flash.isFlipped;
        this.views.flashcard.toggleFlip(viewEl, flash.isFlipped);
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.matches(".topic-dropdown")) {
        this.state.selectedTopic = e.target.value;
        this.state.flash.index = 0;
        this.state.flash.isFlipped = false;
        this.renderFlash();
        refreshIcons();
      }
    });
  }

  _bindQuizViewEvents() {
    const viewEl = this.dom.views.quiz;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      const quiz = this.state.quiz;

      if (e.target.closest("#quiz-btn-retry")) {
        this.startQuizSession();
        this.renderQuiz();
        refreshIcons();
        if (this.state.quiz?.items?.[0]?.type === "listen") {
          this.speakChinese(this.state.quiz.items[0].answer);
        }
        return;
      }

      if (e.target.closest("#quiz-btn-review")) {
        const wrongItems = quiz?.wrongList ? [...quiz.wrongList] : [];
        if (wrongItems.length) {
          this.startQuizSession(wrongItems);
          this.renderQuiz();
          refreshIcons();
          if (this.state.quiz?.items?.[0]?.type === "listen") {
            this.speakChinese(this.state.quiz.items[0].answer);
          }
        }
        return;
      }

      const typeBtn = e.target.closest(".quiz-type-btn");
      if (typeBtn) {
        this.state.quizType = typeBtn.dataset.type;
        this.startQuizSession();
        this.renderQuiz();
        refreshIcons();
        if (this.state.quizType === "listen" && this.state.quiz?.items?.[0]) {
          this.speakChinese(this.state.quiz.items[0].answer);
        }
        return;
      }

      if (!quiz || quiz.done) return;
      const q = quiz.items[quiz.index];
      if (!q) return;

      if (e.target.closest("#quiz-speaker-big")) {
        this.speakChinese(q.answer);
        return;
      }

      const explainSpeakBtn = e.target.closest("#quiz-btn-speak-explain");
      if (explainSpeakBtn) {
        this.speakChinese(explainSpeakBtn.dataset.speakExplain);
        return;
      }

      const choiceBtn = e.target.closest("[data-choice]");
      if (choiceBtn) {
        if (quiz.phase !== "answering") return;
        const updated = this.studyModel.submitQuizAnswer(quiz, choiceBtn.dataset.choice);
        if (updated && updated.explanation) {
          const exp = updated.explanation;
          this.speakChinese(exp.type === "cloze" ? exp.fullCn : exp.targetWord.hanzi);
          this.renderQuiz();
          refreshIcons();
        }
        return;
      }

      if (e.target.closest("#quiz-btn-next")) {
        if (quiz.phase !== "explained") return;
        this.studyModel.advanceQuizQuestion(quiz, this.state.currentLevel);
        this.renderQuiz();
        refreshIcons();
        if (!quiz.done && quiz.items[quiz.index]?.type === "listen") {
          this.speakChinese(quiz.items[quiz.index].answer);
        }
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.matches(".topic-dropdown")) {
        this.state.selectedTopic = e.target.value;
        this.startQuizSession();
        this.renderQuiz();
        refreshIcons();
        if (this.state.quizType === "listen" && this.state.quiz?.items?.[0]) {
          this.speakChinese(this.state.quiz.items[0].answer);
        }
      }
    });
  }

  _bindListeningViewEvents() {
    const viewEl = this.dom.views.listening;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      if (e.target.closest("#listen-retry-btn")) {
        this.startListeningSession();
        this.renderListening();
        refreshIcons();
        this.playCurrentListeningAudio();
        return;
      }

      const listen = this.state.listening;
      if (!listen || listen.done) return;

      if (e.target.closest("#listen-main-speaker")) {
        this.playCurrentListeningAudio();
        return;
      }

      const speedBtn = e.target.closest("[data-speed]");
      if (speedBtn) {
        listen.speed = parseFloat(speedBtn.dataset.speed);
        this.renderListening();
        refreshIcons();
        this.playCurrentListeningAudio();
        return;
      }

      const choiceBtn = e.target.closest("[data-listen-choice]");
      if (choiceBtn) {
        if (listen.answered) return;
        this.studyModel.submitListeningAnswer(listen, choiceBtn.dataset.listenChoice);
        this.renderListening();
        refreshIcons();
        return;
      }

      if (e.target.closest("#listen-next-btn")) {
        this.studyModel.advanceListeningQuestion(listen, this.state.currentLevel);
        this.renderListening();
        refreshIcons();
        if (!listen.done) {
          this.playCurrentListeningAudio();
        }
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.matches(".topic-dropdown")) {
        this.state.selectedTopic = e.target.value;
        this.startListeningSession();
        this.renderListening();
        refreshIcons();
      }
    });
  }

  _bindSentenceViewEvents() {
    const viewEl = this.dom.views.sentence;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      if (e.target.closest('[data-action="sentence-random-mode"]')) {
        this.startSentenceSession(null);
        this.renderSentence();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="sentence-retry"]')) {
        this.startSentenceSession();
        this.renderSentence();
        refreshIcons();
        return;
      }

      if (
        e.target.closest('[data-action="sentence-back-grammar"]') ||
        e.target.closest('[data-action="sentence-open-grammar"]')
      ) {
        this.switchView("grammar");
        return;
      }

      const jumpGrammarBtn = e.target.closest("[data-jump-grammar]");
      if (jumpGrammarBtn) {
        const found = this.vocabModel.getGrammarById(jumpGrammarBtn.dataset.jumpGrammar);
        if (found) {
          this.state.grammar.showComparisons = false;
          this.state.grammar.partId = found.partId || "all";
          this.setSearchQuery(found.title, { normalize: true });
          this.syncSearchBarUI({ forceInputValue: true });
        }
        this.switchView("grammar");
        return;
      }

      const speakBtn = e.target.closest('[data-action="sentence-speak"]');
      if (speakBtn) {
        this.speakChinese(speakBtn.dataset.text);
        return;
      }

      const s = this.state.sentence;
      if (!s || s.done) return;

      if (e.target.closest('[data-action="sentence-clear"]')) {
        if (this.studyModel.clearSentenceAnswer(s)) {
          this.renderSentence();
          refreshIcons();
        }
        return;
      }

      const pickBtn = e.target.closest("[data-pick-id]");
      if (pickBtn) {
        if (this.studyModel.pickSentenceToken(s, pickBtn.dataset.pickId)) {
          this.renderSentence();
          refreshIcons();
        }
        return;
      }

      const unpickBtn = e.target.closest("[data-unpick-id]");
      if (unpickBtn) {
        if (this.studyModel.unpickSentenceToken(s, unpickBtn.dataset.unpickId)) {
          this.renderSentence();
          refreshIcons();
        }
        return;
      }

      if (e.target.closest('[data-action="sentence-check"]')) {
        const res = this.studyModel.checkSentenceAnswer(s);
        if (res) {
          this.speakChinese(res.correctText);
          this.renderSentence();
          refreshIcons();
        }
        return;
      }

      if (e.target.closest('[data-action="sentence-reveal"]')) {
        s.revealed = true;
        this.renderSentence();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="sentence-next"]')) {
        this.studyModel.advanceSentenceQuestion(s, this.state.currentLevel);
        this.renderSentence();
        refreshIcons();
      }
    });
  }

  _bindGrammarViewEvents() {
    const viewEl = this.dom.views.grammar;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      const speakBtn = e.target.closest("[data-speak-text]");
      if (speakBtn) {
        this.speakChinese(speakBtn.dataset.speakText);
        return;
      }

      const practiceBtn = e.target.closest("[data-practice-grammar]");
      if (practiceBtn) {
        const item = this.vocabModel.getGrammarById(practiceBtn.dataset.practiceGrammar);
        if (item) {
          this.startSentenceSession(item);
          this.switchView("sentence");
        }
        return;
      }

      if (e.target.closest("[data-grammar-clear-query]")) {
        this.setSearchQuery("", { normalize: true });
        this.syncSearchBarUI({ forceInputValue: true });
        this.renderGrammar();
        refreshIcons();
        return;
      }

      if (e.target.closest("#grammar-toggle-compare")) {
        this.state.grammar.showComparisons = !this.state.grammar.showComparisons;
        this.renderGrammar();
        refreshIcons();
        return;
      }

      const partBtn = e.target.closest("[data-grammar-part]");
      if (partBtn) {
        this.state.grammar.partId = partBtn.dataset.grammarPart;
        this.state.grammar.showComparisons = false;
        this.renderGrammar();
        refreshIcons();
      }
    });
  }

  _bindReadingViewEvents() {
    const viewEl = this.dom.views.reading;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      const filterBtn = e.target.closest("[data-reading-filter]");
      if (filterBtn) {
        this.startReadingSession(filterBtn.dataset.readingFilter);
        this.renderReading();
        refreshIcons();
        return;
      }

      const reading = this.state.reading;
      if (!reading || !reading.passages.length) return;
      const r = reading.passages[reading.index];
      if (!r) return;

      if (e.target.closest('[data-action="reading-speak"]')) {
        let speech = r.passage;
        if (r.type === "cloze" && r.answers) {
          speech = r.passage.replace(/\[(\d+)\]/g, (_m, k) => r.answers[k] || "");
        }
        this.speakChinese(speech);
        return;
      }

      if (e.target.closest('[data-action="reading-toggle-pinyin"]')) {
        reading.showPinyin = !reading.showPinyin;
        this.renderReading();
        refreshIcons();
        return;
      }

      const blankSlot = e.target.closest("[data-blank-id]");
      if (blankSlot) {
        if (reading.checked) return;
        this.studyModel.selectReadingBlank(reading, blankSlot.dataset.blankId);
        this.renderReading();
        refreshIcons();
        return;
      }

      const wordChip = e.target.closest("[data-word-chip]");
      if (wordChip) {
        if (reading.checked) return;
        this.studyModel.pickReadingClozeWord(reading, wordChip.dataset.wordChip);
        this.renderReading();
        refreshIcons();
        return;
      }

      const qaBtn = e.target.closest("[data-qa-idx]");
      if (qaBtn) {
        if (reading.checked) return;
        reading.userQaSelection = parseInt(qaBtn.dataset.qaIdx, 10);
        this.renderReading();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="reading-check"]')) {
        this.studyModel.checkReadingAnswer(reading, this.state.currentLevel);
        this.renderReading();
        refreshIcons();
        return;
      }

      if (e.target.closest('[data-action="reading-prev"]')) {
        if (this.studyModel.stepReadingPassage(reading, -1)) {
          this.renderReading();
          refreshIcons();
        }
        return;
      }

      if (e.target.closest('[data-action="reading-next"]')) {
        if (this.studyModel.stepReadingPassage(reading, 1)) {
          this.renderReading();
          refreshIcons();
        }
      }
    });
  }

  _bindDictionaryViewEvents() {
    const viewEl = this.dom.views.dict;
    if (!viewEl) return;

    viewEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("[data-select-handwriting-char], #modal-btn-search-first")) {
        if (this._recognitionDebounceTimer) {
          clearTimeout(this._recognitionDebounceTimer);
          this._recognitionDebounceTimer = null;
        }
        this.studyModel.cancelPendingHandwritingRecognition();
      }
    });

    viewEl.addEventListener("click", (e) => {
      const d = this.state.dict;

      if (e.target.closest("#dict-btn-back")) {
        this.switchView("study");
        return;
      }

      if (e.target.closest("#dict-btn-ocr")) {
        d.activeModal = "ocr";
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-draw")) {
        d.handwriting = this.studyModel.createInitialHandwritingState();
        d.activeModal = "draw";
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-radicals")) {
        d.activeModal = "radicals";
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-favs")) {
        d.activeModal = "favs";
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-voice")) {
        this.toggleDictVoiceRecognition();
        return;
      }

      if (
        e.target.closest(".dict-btn-close-modal") ||
        (e.target.classList && e.target.classList.contains("dict-modal-overlay"))
      ) {
        if (this._recognitionDebounceTimer) {
          clearTimeout(this._recognitionDebounceTimer);
          this._recognitionDebounceTimer = null;
        }
        this.studyModel.cancelPendingHandwritingRecognition();
        d.activeModal = null;
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#modal-btn-undo-draw")) {
        this.views.dictionary.getCanvasHandle("modal-draw-canvas")?.undo();
        return;
      }

      if (e.target.closest("#modal-btn-clear-draw")) {
        this.views.dictionary.getCanvasHandle("modal-draw-canvas")?.clear();
        return;
      }

      if (e.target.closest("#modal-btn-search-first")) {
        const hw = d.handwriting;
        const targetChar =
          hw.selectedChar ||
          (hw.candidates && hw.candidates.length > 0 ? hw.candidates[0] : "") ||
          (hw.strokes.length > 0
            ? this.vocabModel.recognizeOfflineHandwriting(hw.strokes).candidates[0]
            : "");
        if (targetChar) {
          this.performDictionarySearch(targetChar, {
            showFeedback: true,
            recordHistory: true,
          });
        } else {
          this.notify("Vui lòng viết hoặc chọn một chữ gợi ý trước khi tra cứu.", "warning");
        }
        return;
      }

      const hwCandBtn = e.target.closest("[data-select-handwriting-char]");
      if (hwCandBtn) {
        this.performDictionarySearch(hwCandBtn.dataset.selectHandwritingChar, {
          showFeedback: true,
          recordHistory: true,
        });
        return;
      }

      if (e.target.closest("#dict-btn-toggle-guide")) {
        d.practice.showGuide = !d.practice.showGuide;
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-undo-stroke")) {
        this.views.dictionary.getCanvasHandle("handwriting-stroke-canvas")?.undo();
        return;
      }

      if (e.target.closest("#dict-btn-clear-canvas")) {
        this.views.dictionary.getCanvasHandle("handwriting-stroke-canvas")?.clear();
        return;
      }

      const speakBtn = e.target.closest("[data-dict-speak]");
      if (speakBtn) {
        e.stopPropagation();
        this.speakChinese(speakBtn.dataset.dictSpeak);
        return;
      }

      const favBtn = e.target.closest("[data-dict-toggle-fav]");
      if (favBtn) {
        e.stopPropagation();
        const next = this.storage.toggleFavorite(
          favBtn.dataset.dictLevel,
          favBtn.dataset.dictToggleFav
        );
        this.notify(next ? "Đã lưu từ vào Thẻ từ của tôi ⭐" : "Đã bỏ lưu từ khỏi Thẻ từ");
        this.renderDict();
        refreshIcons();
        return;
      }

      const delHistBtn = e.target.closest("[data-del-term]");
      if (delHistBtn) {
        e.stopPropagation();
        this.studyModel.removeSearchHistory(delHistBtn.dataset.delTerm);
        this.renderDict();
        refreshIcons();
        return;
      }

      if (e.target.closest("#dict-btn-clear-history")) {
        this.studyModel.clearSearchHistory();
        this.renderDict();
        refreshIcons();
        this.notify("Đã xóa toàn bộ lịch sử tra cứu.");
        return;
      }

      if (e.target.closest("#dict-btn-toggle-history")) {
        d.historyExpanded = !d.historyExpanded;
        this.renderDict();
        refreshIcons();
        return;
      }

      const subtabBtn = e.target.closest(".dict-subtab-btn");
      if (subtabBtn) {
        d.activeSubTab = subtabBtn.dataset.subtab;
        this.renderDict();
        refreshIcons();
        return;
      }

      const quickTabBtn = e.target.closest("[data-quick-tab]");
      if (quickTabBtn) {
        d.activeSubTab = quickTabBtn.dataset.quickTab;
        this.renderDict();
        refreshIcons();
        return;
      }

      const pickCharBtn = e.target.closest("[data-pick-char]");
      if (pickCharBtn) {
        d.selectedChar = pickCharBtn.dataset.pickChar;
        d.practice = this.studyModel.createInitialPracticeState(d.practice?.showGuide ?? true);
        this.renderDict();
        refreshIcons();
        return;
      }

      const selectWordEl = e.target.closest("[data-select-word]");
      if (selectWordEl) {
        this.performDictionarySearch(selectWordEl.dataset.selectWord);
        return;
      }

      const histOrHotEl = e.target.closest("[data-history-term], [data-hot-term]");
      if (histOrHotEl) {
        this.performDictionarySearch(
          histOrHotEl.dataset.historyTerm || histOrHotEl.dataset.hotTerm
        );
        return;
      }

      const ocrSampleEl = e.target.closest("[data-ocr-sample]");
      if (ocrSampleEl) {
        this.performDictionarySearch(ocrSampleEl.dataset.ocrSample);
        return;
      }

      if (e.target.closest("#ocr-upload-zone")) {
        document.getElementById("ocr-file-input")?.click();
        return;
      }

      const radicalEl = e.target.closest("[data-select-radical]");
      if (radicalEl) {
        this.performDictionarySearch(radicalEl.dataset.selectRadical);
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.id === "ocr-file-input") {
        const file = e.target.files?.[0];
        if (file) {
          this.notify("Đang xử lý quét ảnh mẫu...");
          setTimeout(() => this.performDictionarySearch("中国"), 500);
        }
      }
    });
  }

  _bindTypingViewEvents() {
    const viewEl = this.dom.views.typing;
    if (!viewEl) return;

    viewEl.addEventListener("click", (e) => {
      const t = this.state.typing;
      if (!t) return;

      const lobbyLevelBtn = e.target.closest("[data-lobby-level]");
      if (lobbyLevelBtn) {
        const lvl = lobbyLevelBtn.dataset.lobbyLevel;
        const enabledIds = this.vocabModel.getEnabledLevels().map((l) => l.id);
        t.selectedLevels = lvl === "all" ? [...enabledIds] : [Number(lvl)];
        t.selectedTopic = "all";
        this.renderTyping();
        refreshIcons();
        return;
      }

      const lobbyModeBtn = e.target.closest("[data-lobby-mode]");
      if (lobbyModeBtn) {
        t.playMode = lobbyModeBtn.dataset.lobbyMode;
        this.renderTyping();
        refreshIcons();
        return;
      }

      const startGameEl = e.target.closest("[data-start-game]");
      if (startGameEl) {
        this._startArcadeSession(startGameEl.dataset.startGame);
        this._focusArcadeInput();
        return;
      }

      const arcadeSpeakBtn = e.target.closest("[data-arcade-speak]");
      if (arcadeSpeakBtn) {
        this.speakChinese(arcadeSpeakBtn.dataset.arcadeSpeak);
        return;
      }

      if (e.target.closest("#endgame-btn-replay")) {
        this._startArcadeSession(t.gameMode);
        this._focusArcadeInput();
        return;
      }

      if (
        e.target.closest("#endgame-btn-lobby") ||
        e.target.closest("#btn-exit-lobby") ||
        e.target.closest("#pause-btn-quit")
      ) {
        if (t.animationFrameId) {
          cancelAnimationFrame(t.animationFrameId);
          t.animationFrameId = null;
        }
        t.screen = "lobby";
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (e.target.closest("#btn-toggle-sound")) {
        t.soundEnabled = !t.soundEnabled;
        this.notify(t.soundEnabled ? "Đã bật âm thanh 🔊" : "Đã tắt âm thanh 🔇");
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (e.target.closest("#btn-toggle-pinyin")) {
        t.showPinyin = !t.showPinyin;
        this.notify(t.showPinyin ? "Đã hiện Pinyin trên chữ rơi" : "Đã ẩn Pinyin");
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (e.target.closest("#btn-toggle-pause")) {
        t.isPaused = !t.isPaused;
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (e.target.closest("#pause-btn-resume")) {
        t.isPaused = false;
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (e.target.closest("#brush-btn-strike")) {
        if (t.targetFallingWord) {
          this._launchArcadeProjectile(
            t.targetFallingWord,
            t.gameMode === "brush" ? "brush" : "blade"
          );
          t.currentInput = "";
          this._syncArcadeInputDOM();
        }
        this._focusArcadeInput();
        return;
      }

      if (e.target.closest("#arcade-target-badge")) {
        if (t.gameMode === "brush" && t.targetFallingWord) {
          this._launchArcadeProjectile(t.targetFallingWord, "brush");
          t.currentInput = "";
          this._syncArcadeInputDOM();
        }
        this._focusArcadeInput();
        return;
      }

      if (e.target.closest("#blade-btn-shoot")) {
        this._shootBladeAtTarget();
        this._focusArcadeInput();
        return;
      }

      if (e.target.closest("#arcade-clear-input-btn")) {
        t.currentInput = "";
        this._syncArcadeInputDOM();
        this._focusArcadeInput();
        return;
      }

      if (t.screen === "game" && !e.target.closest("button, a, input, select")) {
        this._focusArcadeInput();
      }
    });

    viewEl.addEventListener("change", (e) => {
      if (e.target.id === "arcade-topic-select" && this.state.typing) {
        this.state.typing.selectedTopic = e.target.value;
      }
    });

    viewEl.addEventListener("input", (e) => {
      if (e.target.id !== "arcade-virtual-input") return;
      const t = this.state.typing;
      if (!t || t.screen !== "game" || t.isPaused) return;

      const val = e.target.value;
      t.currentInput = val;
      document
        .getElementById("arcade-clear-input-btn")
        ?.classList.toggle("hidden", !val);

      if (t.gameMode === "brush" && (val.endsWith(" ") || val === " ")) {
        if (t.targetFallingWord) {
          this._launchArcadeProjectile(t.targetFallingWord, "brush");
        }
        t.currentInput = "";
        this._syncArcadeInputDOM();
        return;
      }

      this._checkAndThrowBlade(val);
    });

    viewEl.addEventListener("compositionend", (e) => {
      if (e.target.id !== "arcade-virtual-input") return;
      const t = this.state.typing;
      if (!t || t.screen !== "game" || t.isPaused) return;
      t.currentInput = e.target.value;
      this._checkAndThrowBlade(e.target.value);
    });

    viewEl.addEventListener("keydown", (e) => {
      if (e.target.id !== "arcade-virtual-input") return;
      const t = this.state.typing;
      if (!t || t.screen !== "game") return;

      if (e.key === "Escape") {
        e.preventDefault();
        t.isPaused = !t.isPaused;
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (t.isPaused) return;

      if (e.key === "Enter") {
        e.preventDefault();
        if (t.gameMode === "brush") {
          if (t.targetFallingWord) {
            this._launchArcadeProjectile(t.targetFallingWord, "brush");
            t.currentInput = "";
            this._syncArcadeInputDOM();
          }
        } else {
          this._shootBladeAtTarget();
        }
        return;
      }

      if (e.key === " " && t.gameMode === "brush") {
        e.preventDefault();
        if (t.targetFallingWord) {
          this._launchArcadeProjectile(t.targetFallingWord, "brush");
          t.currentInput = "";
          this._syncArcadeInputDOM();
        }
      }
    });

    window.addEventListener("keydown", (e) => {
      const t = this.state.typing;
      if (!t || t.screen !== "game" || this.state.currentTab !== "typing") return;
      const inputEl = document.getElementById("arcade-virtual-input");
      if (document.activeElement === inputEl) return;

      if (e.key === "Escape") {
        e.preventDefault();
        t.isPaused = !t.isPaused;
        this.renderTyping();
        refreshIcons();
        return;
      }

      if (t.isPaused) return;

      if (e.key === " " && t.gameMode === "brush") {
        e.preventDefault();
        if (t.targetFallingWord) {
          this._launchArcadeProjectile(t.targetFallingWord, "brush");
          t.currentInput = "";
          this._syncArcadeInputDOM();
        }
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (t.gameMode === "brush") {
          if (t.targetFallingWord) {
            this._launchArcadeProjectile(t.targetFallingWord, "brush");
            t.currentInput = "";
            this._syncArcadeInputDOM();
          }
        } else {
          this._shootBladeAtTarget();
        }
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        if (t.currentInput.length > 0) {
          t.currentInput = t.currentInput.slice(0, -1);
          this._syncArcadeInputDOM();
        }
        this._focusArcadeInput();
        return;
      }

      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (e.key.length > 1 && !/^[\u4e00-\u9fff]$/.test(e.key))
      ) {
        return;
      }

      this._focusArcadeInput();
      t.currentInput += e.key;
      this._syncArcadeInputDOM();
      this._checkAndThrowBlade(t.currentInput);
    });
  }
}
