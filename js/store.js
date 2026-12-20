/**
 * HSK Lexis - Clean Architecture Core Services (AppStore, TTSEngine, HandwritingEngine)
 * - AppStore: Gom toàn bộ trạng thái ứng dụng vào một store rõ ràng, tách bạch pha trả lời & giải thích của Quiz
 * - TTSEngine: Chuẩn hóa đọc giọng zh-CN (luôn cancel hàng chờ trước khi đọc, xử lý êm khi thiếu voice zh-CN)
 * - HandwritingEngine: Pointer Events + touch-action: none + quadraticCurveTo, tách bạch dịch vụ nhận diện cấu hình được & dự phòng offline trung thực
 */

(() => {
  "use strict";

  const normalizeKeyword =
    typeof window !== "undefined" && typeof window.normalizeSearchKeyword === "function"
      ? window.normalizeSearchKeyword
      : (s) => (typeof s === "string" ? s.trim() : "");

  // ============================================================
  // 1. CENTRALIZED APPLICATION STORE
  // ============================================================
  function createInitialHandwritingState() {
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

  function createInitialPracticeState(keepGuide = true) {
    return {
      strokes: [],
      showGuide: Boolean(keepGuide),
    };
  }

  const AppStore = (() => {
    const initialLevel =
      typeof ProgressStore !== "undefined" && typeof ProgressStore.getCurrentLevel === "function"
        ? ProgressStore.getCurrentLevel() || 1
        : 1;

    const state = {
      currentLevel: initialLevel,
      currentTab: "home", // home | dict | study | flash | quiz | listening | sentence | grammar | reading | typing
      selectedTopic: "all",
      filterStatus: "all", // all | learning | mastered
      searchQuery: "",

      study: {
        chunkSize: 45,
        renderedCount: 45,
        cachedWords: [],
        subMode: "vocab", // vocab | passages
        passageShowPinyin: true,
        passageShowVi: true,
      },

      flash: {
        index: 0,
        isFlipped: false,
      },

      // Quiz thuần chữ Hán: tách biệt tuyệt đối phase "answering" và "explained"
      quiz: null,
      quizType: "cloze", // cloze | listen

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
        activeSubTab: "vocab", // vocab | hanzi | grammar | sentence | compound
        langMode: "cn", // cn | vi
        historyExpanded: false,
        activeModal: null, // null | ocr | draw | radicals | favs
        selectedChar: "",
        isListening: false,
        speechRecognizer: null,
        handwriting: createInitialHandwritingState(),
        practice: createInitialPracticeState(true),
      },
    };

    const listeners = new Set();

    function notify(action, payload) {
      listeners.forEach((fn) => {
        try {
          fn(state, action, payload);
        } catch (err) {
          console.warn("[AppStore] Listener error:", err);
        }
      });
    }

    return {
      getState() {
        return state;
      },

      subscribe(listener) {
        if (typeof listener !== "function") return () => {};
        listeners.add(listener);
        return () => listeners.delete(listener);
      },

      setSearchQuery(raw, { normalize = false } = {}) {
        const str = typeof raw === "string" ? raw : "";
        state.searchQuery = normalize ? normalizeKeyword(str) : str;
        state.study.renderedCount = state.study.chunkSize;
        notify("search-query", state.searchQuery);
        return state.searchQuery;
      },

      getNormalizedSearchQuery() {
        return normalizeKeyword(state.searchQuery);
      },

      resetForLevelChange(nextLevel) {
        state.currentLevel = nextLevel;
        state.selectedTopic = "all";
        state.searchQuery = "";
        state.quiz = null;
        state.listening = null;
        state.sentence = null;
        state.reading = null;
        state.typing = null;
        state.flash.index = 0;
        state.flash.isFlipped = false;
        state.study.renderedCount = state.study.chunkSize;
        notify("level-change", nextLevel);
      },

      // --- QUIZ STATE MACHINE (TÁCH PHA TRẢ LỜI & PHA GIẢI THÍCH) ---
      initQuizSession(rawQuestions) {
        const sanitizedItems = (Array.isArray(rawQuestions) ? rawQuestions : []).map((q) => ({
          type: q.type,
          id: q.id,
          promptCn: q.promptCn,
          answer: q.answer,
          // Chỉ giữ mặt chữ Hán cho phương án hiển thị ở pha answering; metadata đóng gói riêng cho pha explained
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

        state.quiz = {
          items: sanitizedItems,
          index: 0,
          correct: 0,
          phase: "answering", // "answering" | "explained"
          answerState: {
            selectedHanzi: null,
            isCorrect: null,
          },
          // Tuyệt đối bằng null khi đang ở pha "answering"
          explanation: null,
          wrongList: [],
          done: false,
        };
        notify("quiz-init", state.quiz);
        return state.quiz;
      },

      submitQuizAnswer(pickedHanzi) {
        const quiz = state.quiz;
        if (!quiz || quiz.done || quiz.phase !== "answering") return null;
        const currentItem = quiz.items[quiz.index];
        if (!currentItem || !pickedHanzi) return null;

        const isCorrect = pickedHanzi === currentItem.answer;
        quiz.phase = "explained";
        quiz.answerState = {
          selectedHanzi: pickedHanzi,
          isCorrect,
        };

        if (isCorrect) {
          quiz.correct += 1;
        } else if (currentItem._sourceQuestion) {
          quiz.wrongList.push(currentItem._sourceQuestion);
        }

        // Chỉ mở khóa dữ liệu Pinyin & nghĩa tiếng Việt sau khi người học đã chốt đáp án
        const meta = currentItem._meta;
        quiz.explanation = {
          type: currentItem.type,
          answer: currentItem.answer,
          fullCn: meta.fullCn,
          targetWord: { ...meta.targetWord },
          sentencePinyin: meta.sentencePinyin,
          sentenceVietnamese: meta.sentenceVietnamese,
          choicesByHanzi: Object.fromEntries(meta.choicesMeta.map((c) => [c.hanzi, c])),
        };

        notify("quiz-answer", quiz);
        return quiz;
      },

      advanceQuizQuestion() {
        const quiz = state.quiz;
        if (!quiz || quiz.done) return null;

        if (quiz.index + 1 >= quiz.items.length) {
          quiz.done = true;
          quiz.explanation = null;
        } else {
          quiz.index += 1;
          quiz.phase = "answering";
          quiz.answerState = {
            selectedHanzi: null,
            isCorrect: null,
          };
          quiz.explanation = null;
        }

        notify("quiz-advance", quiz);
        return quiz;
      },

      // --- HANDWRITING & PRACTICE STATE HELPERS ---
      resetHandwritingModal() {
        state.dict.handwriting = createInitialHandwritingState();
      },

      resetPracticeCanvas() {
        const keepGuide = state.dict.practice?.showGuide ?? true;
        state.dict.practice = createInitialPracticeState(keepGuide);
      },
    };
  })();

  // ============================================================
  // 2. STANDARDIZED CHINESE TTS ENGINE
  // ============================================================
  const TTSEngine = (() => {
    let cachedVoices = [];
    let currentUtterance = null;
    let speakTimer = null;
    let watchdogTimer = null;
    let speechToken = 0;
    let warnedMissingSupport = false;
    let warnedMissingChineseVoice = false;
    let notifyHandler = null;

    function isSupported() {
      return (
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        Boolean(window.speechSynthesis) &&
        typeof window.SpeechSynthesisUtterance === "function"
      );
    }

    function refreshVoices() {
      if (!isSupported()) return [];
      try {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      } catch {
        cachedVoices = [];
      }
      return cachedVoices;
    }

    if (isSupported()) {
      refreshVoices();
      try {
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
        } else {
          window.speechSynthesis.onvoiceschanged = refreshVoices;
        }
      } catch {
        // Bỏ qua trên các WebView cũ không hỗ trợ sự kiện voiceschanged
      }
    }

    function findBestChineseVoice() {
      const voices = cachedVoices.length ? cachedVoices : refreshVoices();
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

    function emitGentleWarningOnce(kind, message) {
      if (kind === "support") {
        if (warnedMissingSupport) return;
        warnedMissingSupport = true;
      } else {
        if (warnedMissingChineseVoice) return;
        warnedMissingChineseVoice = true;
      }
      if (typeof notifyHandler === "function") {
        notifyHandler(message, "warning");
      }
    }

    function stop() {
      speechToken += 1;
      if (speakTimer) {
        clearTimeout(speakTimer);
        speakTimer = null;
      }
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
      currentUtterance = null;

      if (isSupported()) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Xử lý êm nếu engine của trình duyệt ném ngoại lệ khi cancel
        }
      }
    }

    function speak(rawText, rate = 1.0, onEnd = null) {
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

      if (!isSupported()) {
        emitGentleWarningOnce("support", "Trình duyệt hiện tại chưa hỗ trợ phát âm TTS.");
        finishQuietly();
        return false;
      }

      try {
        const hadPendingSpeech =
          Boolean(currentUtterance) ||
          Boolean(window.speechSynthesis.speaking) ||
          Boolean(window.speechSynthesis.pending);

        // Luôn cancel hàng chờ cũ trước khi đọc câu mới
        stop();
        const myToken = speechToken;

        const dispatchUtterance = () => {
          if (myToken !== speechToken) return;

          try {
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            }
          } catch {
            // ignore
          }

          const utter = new window.SpeechSynthesisUtterance(text);
          currentUtterance = utter;
          utter.lang = "zh-CN";
          utter.rate = Number.isFinite(rate) && rate > 0 ? rate : 1.0;

          const voices = cachedVoices.length ? cachedVoices : refreshVoices();
          const zhVoice = findBestChineseVoice();
          if (zhVoice) {
            utter.voice = zhVoice;
          } else if (voices.length > 0) {
            // Danh sách voice đã tải nhưng không có voice zh-CN: vẫn đặt lang="zh-CN" để OS fallback nếu có, và báo nhẹ 1 lần
            emitGentleWarningOnce(
              "voice",
              "Thiết bị chưa cài giọng đọc Tiếng Trung (zh-CN); âm thanh có thể không phát trên trình duyệt này."
            );
          }

          let settled = false;
          const settle = () => {
            if (settled) return;
            settled = true;
            if (watchdogTimer) {
              clearTimeout(watchdogTimer);
              watchdogTimer = null;
            }
            if (currentUtterance === utter) {
              currentUtterance = null;
            }
            if (myToken === speechToken) {
              finishQuietly();
            }
          };

          utter.onend = settle;
          utter.onerror = (ev) => {
            const errCode = String(ev?.error || "");
            if (errCode === "language-unavailable" || errCode === "voice-unavailable") {
              emitGentleWarningOnce(
                "voice",
                "Trình duyệt không tìm thấy gói giọng đọc Tiếng Trung (zh-CN) trên thiết bị."
              );
            }
            settle();
          };

          const clampedRate = utter.rate || 1.0;
          const timeoutMs = Math.max(1800, Math.min(28000, Math.round((text.length * 420) / clampedRate + 1200)));
          watchdogTimer = setTimeout(() => {
            if (!settled && currentUtterance === utter) {
              settle();
            }
          }, timeoutMs);

          try {
            window.speechSynthesis.speak(utter);
          } catch {
            settle();
          }
        };

        // Nhường 35ms sau cancel() nếu trước đó đang đọc để tránh lỗi nuốt utterance trên Chromium/Mobile
        if (hadPendingSpeech) {
          speakTimer = setTimeout(() => {
            speakTimer = null;
            dispatchUtterance();
          }, 35);
        } else {
          dispatchUtterance();
        }
        return true;
      } catch {
        finishQuietly();
        return false;
      }
    }

    return {
      isSupported,
      hasChineseVoice() {
        return Boolean(findBestChineseVoice());
      },
      setNotifier(fn) {
        notifyHandler = fn;
      },
      stop,
      speak,
    };
  })();

  // ============================================================
  // 3. HANDWRITING CANVAS & RECOGNITION ENGINE
  // ============================================================
  const HandwritingEngine = (() => {
    const DEFAULT_CANDIDATES = ["一", "人", "大", "天", "口", "日", "月", "木", "中", "学", "好", "水", "火", "门"];

    const OFFLINE_STROKE_BUCKETS = {
      1: ["一", "乙"],
      2: ["二", "十", "人", "入", "八", "九", "几", "儿", "了", "力", "又", "七", "厂", "刀"],
      3: ["三", "口", "山", "大", "小", "上", "下", "个", "也", "女", "子", "么", "门", "工", "千", "万", "久", "飞", "习", "马"],
      4: ["不", "中", "天", "太", "月", "日", "水", "火", "木", "车", "手", "文", "开", "友", "分", "六", "五", "四", "牛", "毛", "少", "心", "书", "见"],
      5: ["去", "叫", "正", "生", "本", "白", "右", "左", "出", "打", "北", "包", "号", "句", "市", "立", "半", "冬", "平", "以", "他", "们", "写", "电"],
      6: ["多", "在", "同", "吃", "后", "好", "会", "有", "西", "年", "买", "回", "字", "名", "自", "米", "老", "先", "关", "动", "她", "那", "衣", "百"],
      7: ["还", "远", "近", "连", "进", "你", "我", "作", "住", "听", "冷", "应", "完", "每", "体", "弟", "别", "张", "条", "求", "这", "没", "坐", "走"],
      8: ["和", "学", "店", "爸", "国", "画", "明", "朋", "经", "知", "话", "妹", "果", "视", "服", "房", "雨", "玩", "定", "空", "到", "姐", "姓", "杯"],
      9: ["看", "说", "便", "南", "面", "给", "想", "度", "查", "音", "段", "很", "是", "重", "点", "觉", "急", "前", "客", "界", "茶", "星", "昨", "亮"],
      10: ["家", "准", "备", "真", "校", "高", "哥", "桌", "起", "能", "钱", "笑", "请", "病", "通", "特", "拿", "海", "酒", "原", "爱", "读", "谁", "候"],
      11: ["做", "常", "教", "黄", "得", "情", "排", "船", "猫", "理", "眼", "着", "甜", "蛋", "接", "累", "望", "宿", "假", "康", "唱", "晚", "菜", "票"],
      12: ["期", "喜", "喝", "散", "答", "最", "超", "黑", "就", "复", "等", "越", "短", "晴", "然", "街", "棒", "硬", "强", "谢", "饭", "椅"],
      13: ["新", "感", "照", "错", "睡", "跳", "跟", "意", "解", "路", "零", "暖", "满", "输", "勤", "简", "楼", "微"],
      14: ["漂", "精", "慢", "端", "酸", "模", "赛", "管", "算", "演", "需", "愿", "察", "静", "旗"],
      15: ["题", "颜", "熟", "懂", "糖", "镜", "餐", "操", "繁", "翻", "赞", "警", "露"],
    };

    // Cấu hình dịch vụ nhận diện trực tuyến (KHÔNG hardcode bất kỳ secret/key nào ở client)
    const DEFAULT_SERVICE_CONFIG = {
      enabled: true,
      // Có thể ghi đè qua window.HSK_CONFIG.handwriting = { endpoint, providerLabel, timeoutMs, enabled, customRecognizer }
      endpoint: "https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8",
      providerLabel: "Dịch vụ IME Trực tuyến",
      timeoutMs: 3000,
      logicalSize: 280,
      customRecognizer: null,
    };

    const activeCanvasMounts = new Map();
    let activeAbortController = null;
    let recognitionSeq = 0;
    let cachedHskSingleChars = null;

    function getServiceConfig() {
      const external =
        typeof window !== "undefined" &&
        window.HSK_CONFIG &&
        typeof window.HSK_CONFIG.handwriting === "object"
          ? window.HSK_CONFIG.handwriting
          : {};
      return {
        ...DEFAULT_SERVICE_CONFIG,
        ...external,
      };
    }

    function configure(overrides = {}) {
      if (typeof window !== "undefined") {
        window.HSK_CONFIG = window.HSK_CONFIG || {};
        window.HSK_CONFIG.handwriting = {
          ...(window.HSK_CONFIG.handwriting || {}),
          ...overrides,
        };
      }
    }

    function getHskSingleCharSet() {
      if (cachedHskSingleChars && cachedHskSingleChars.size > 0) return cachedHskSingleChars;
      const set = new Set();
      const vocab =
        typeof VOCAB_DATA !== "undefined" && Array.isArray(VOCAB_DATA)
          ? VOCAB_DATA
          : typeof DataStore !== "undefined" && typeof DataStore.getVocab === "function"
            ? DataStore.getVocab()
            : [];

      for (let i = 0; i < vocab.length; i++) {
        const text = vocab[i]?.hanzi || vocab[i]?.word || "";
        for (const ch of text) {
          if (/[\u4e00-\u9fff]/.test(ch)) {
            set.add(ch);
          }
        }
      }
      if (set.size > 0) cachedHskSingleChars = set;
      return set;
    }

    /**
     * Luồng 2 (Độc lập): Chế độ dự phòng Offline theo số nét & hướng nét cơ bản.
     * Nhãn trả về hoàn toàn trung thực, không bao giờ gắn mác AI/IME trực tuyến.
     */
    function recognizeOfflineByStrokes(strokes) {
      const strokeCount = Array.isArray(strokes) ? strokes.length : 0;
      if (strokeCount <= 0) {
        return {
          mode: "idle",
          isFallback: false,
          engineLabel: "Chờ nét vẽ",
          statusLabel: "Hãy viết chữ Hán vào khung",
          candidates: [...DEFAULT_CANDIDATES],
        };
      }

      const bucketKey = Math.min(15, Math.max(1, strokeCount));
      let baseList = [...(OFFLINE_STROKE_BUCKETS[bucketKey] || DEFAULT_CANDIDATES)];

      // Phân tích hình học đơn giản cho nét đơn để ưu tiên ngang (一) hay móc/gập (乙)
      if (strokeCount === 1 && strokes[0]?.length >= 2) {
        const first = strokes[0][0];
        const last = strokes[0][strokes[0].length - 1];
        const dx = Math.abs(last.x - first.x);
        const dy = Math.abs(last.y - first.y);
        baseList = dy > dx * 0.75 ? ["乙", "一"] : ["一", "乙"];
      }

      const hskSet = getHskSingleCharSet();
      let ordered = baseList;
      if (hskSet.size > 0) {
        const inHsk = [];
        const rest = [];
        for (const ch of baseList) {
          if (!/[\u4e00-\u9fff]/.test(ch)) continue;
          if (hskSet.has(ch)) inHsk.push(ch);
          else rest.push(ch);
        }
        ordered = [...inHsk, ...rest];
      }

      const deduped = [...new Set(ordered)];
      return {
        mode: "offline",
        isFallback: true,
        engineLabel: "Dự phòng Offline (theo số nét)",
        statusLabel: `Chế độ dự phòng Offline · Lọc theo ${strokeCount} nét`,
        candidates: deduped.length ? deduped : [...DEFAULT_CANDIDATES],
      };
    }

    /**
     * Luồng 1 (Độc lập): Gọi endpoint/service nhận diện chữ viết tay được cấu hình.
     * Trả về { ok: true, candidates, engineLabel } chỉ khi nhận diện thật thành công.
     */
    async function recognizeViaConfiguredService(strokes, config, signal) {
      if (!config.enabled) {
        return { ok: false, reason: "disabled" };
      }

      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        return { ok: false, reason: "navigator-offline" };
      }

      // Cho phép cắm adapter tùy chỉnh (VD: backend proxy nội bộ) mà không cần sửa code UI
      if (typeof config.customRecognizer === "function") {
        const customList = await config.customRecognizer(strokes, {
          width: config.logicalSize,
          height: config.logicalSize,
          signal,
        });
        const validCustom = extractUniqueHanziCandidates(customList);
        if (validCustom.length > 0) {
          return {
            ok: true,
            candidates: validCustom,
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

      if (!res.ok) {
        return { ok: false, reason: `http-${res.status}` };
      }

      const data = await res.json();

      // Hỗ trợ cả định dạng chuẩn { candidates: [...] } của proxy riêng lẫn mảng trả về từ InputTools IME
      let rawCandidates = [];
      if (Array.isArray(data?.candidates)) {
        rawCandidates = data.candidates;
      } else if (data && data[0] === "SUCCESS" && Array.isArray(data?.[1]?.[0]?.[1])) {
        rawCandidates = data[1][0][1];
      }

      const valid = extractUniqueHanziCandidates(rawCandidates);
      if (!valid.length) {
        return { ok: false, reason: "no-valid-hanzi" };
      }

      return {
        ok: true,
        candidates: valid,
        engineLabel: config.providerLabel || "Dịch vụ IME Trực tuyến",
      };
    }

    function extractUniqueHanziCandidates(rawList) {
      if (!Array.isArray(rawList)) return [];
      const out = [];
      const seen = new Set();
      for (const item of rawList) {
        if (typeof item !== "string") continue;
        const norm = normalizeKeyword(item);
        if (!norm || !/[\u4e00-\u9fff]/.test(norm)) continue;
        if (seen.has(norm)) continue;
        seen.add(norm);
        out.push(norm);
      }
      return out;
    }

    function cancelPendingRecognition() {
      recognitionSeq += 1;
      if (activeAbortController) {
        try {
          activeAbortController.abort();
        } catch {
          // ignore
        }
        activeAbortController = null;
      }
    }

    async function recognize(strokes) {
      const safeStrokes = Array.isArray(strokes) ? strokes.filter((s) => Array.isArray(s) && s.length > 0) : [];
      cancelPendingRecognition();
      const mySeq = recognitionSeq;

      if (safeStrokes.length === 0) {
        return {
          cancelled: false,
          ...recognizeOfflineByStrokes([]),
        };
      }

      const config = getServiceConfig();
      const controller = new AbortController();
      activeAbortController = controller;
      const timerId = setTimeout(() => {
        try {
          controller.abort();
        } catch {
          // ignore
        }
      }, Math.max(800, Number(config.timeoutMs) || 3000));

      try {
        const onlineRes = await recognizeViaConfiguredService(safeStrokes, config, controller.signal);
        clearTimeout(timerId);

        if (mySeq !== recognitionSeq) {
          return { cancelled: true };
        }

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
        if (mySeq !== recognitionSeq) {
          return { cancelled: true };
        }
      } finally {
        if (activeAbortController === controller) {
          activeAbortController = null;
        }
      }

      // Chuyển sang dự phòng Offline với nhãn trung thực 100%
      return {
        cancelled: false,
        ...recognizeOfflineByStrokes(safeStrokes),
      };
    }

    /**
     * Gắn Pointer Events lên Canvas với AbortController riêng (tự động gỡ listener cũ, chống gán chồng 100%).
     * Dùng touch-action: none + HiDPI scaling + quadraticCurveTo mượt mà.
     */
    function mountCanvas(canvasIdOrEl, options = {}) {
      const canvas =
        typeof canvasIdOrEl === "string" ? document.getElementById(canvasIdOrEl) : canvasIdOrEl;
      if (!canvas) return null;

      const mountKey = canvas.id || canvas;
      const prevMount = activeCanvasMounts.get(mountKey);
      if (prevMount) {
        prevMount.destroy();
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const logicalSize = Number(options.logicalSize) || 280;
      const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2.5);
      canvas.width = Math.round(logicalSize * dpr);
      canvas.height = Math.round(logicalSize * dpr);
      canvas.style.touchAction = "none";

      const getStrokes = typeof options.getStrokes === "function" ? options.getStrokes : () => [];
      const setStrokes = typeof options.setStrokes === "function" ? options.setStrokes : () => {};
      const getGuideChar = typeof options.getGuideChar === "function" ? options.getGuideChar : () => "";
      const onStrokesChange =
        typeof options.onStrokesChange === "function" ? options.onStrokesChange : () => {};

      const controller = new AbortController();
      const { signal } = controller;

      let isDrawing = false;
      let activePointerId = null;
      let activeStroke = null;

      function redraw() {
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, logicalSize, logicalSize);

        const guideChar = getGuideChar();
        if (guideChar) {
          ctx.save();
          ctx.font = "bold 188px 'Noto Sans SC', serif";
          ctx.fillStyle = "rgba(212, 160, 23, 0.16)";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(guideChar, logicalSize / 2, logicalSize / 2 + 8);
          ctx.restore();
        }

        const strokes = getStrokes();
        ctx.strokeStyle = "#c23a2b";
        ctx.fillStyle = "#c23a2b";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let s = 0; s < strokes.length; s++) {
          const stroke = strokes[s];
          if (!Array.isArray(stroke) || stroke.length === 0) continue;

          if (stroke.length === 1) {
            ctx.beginPath();
            ctx.arc(stroke[0].x, stroke[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
            ctx.fill();
          } else if (stroke.length === 2) {
            ctx.beginPath();
            ctx.moveTo(stroke[0].x, stroke[0].y);
            ctx.lineTo(stroke[1].x, stroke[1].y);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(stroke[0].x, stroke[0].y);
            for (let i = 1; i < stroke.length - 1; i++) {
              const midX = (stroke[i].x + stroke[i + 1].x) / 2;
              const midY = (stroke[i].y + stroke[i + 1].y) / 2;
              ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, midX, midY);
            }
            const penultimate = stroke[stroke.length - 2];
            const last = stroke[stroke.length - 1];
            ctx.quadraticCurveTo(penultimate.x, penultimate.y, last.x, last.y);
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      function getLogicalPos(e) {
        const rect = canvas.getBoundingClientRect();
        const width = rect.width || logicalSize;
        const height = rect.height || logicalSize;
        const x = Math.max(0, Math.min(logicalSize, ((e.clientX - rect.left) / width) * logicalSize));
        const y = Math.max(0, Math.min(logicalSize, ((e.clientY - rect.top) / height) * logicalSize));
        return { x, y };
      }

      function handlePointerDown(e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (isDrawing && activePointerId !== null && e.pointerId !== activePointerId) return;
        if (e.cancelable) e.preventDefault();

        isDrawing = true;
        activePointerId = e.pointerId;
        try {
          canvas.setPointerCapture?.(e.pointerId);
        } catch {
          // ignore
        }

        const pos = getLogicalPos(e);
        activeStroke = [{ x: pos.x, y: pos.y, t: Date.now() }];
        const nextStrokes = [...getStrokes(), activeStroke];
        setStrokes(nextStrokes);
        redraw();
        onStrokesChange(nextStrokes.length, "stroke-start");
      }

      function handlePointerMove(e) {
        if (!isDrawing || e.pointerId !== activePointerId || !activeStroke) return;
        if (e.cancelable) e.preventDefault();

        const pos = getLogicalPos(e);
        const last = activeStroke[activeStroke.length - 1];
        if (last) {
          const dx = pos.x - last.x;
          const dy = pos.y - last.y;
          if (dx * dx + dy * dy < 1.8) return;
        }
        activeStroke.push({ x: pos.x, y: pos.y, t: Date.now() });
        redraw();
      }

      function finalizeStroke(e, isCancelled = false) {
        if (!isDrawing) return;
        if (e && typeof e.pointerId === "number" && activePointerId !== null && e.pointerId !== activePointerId) {
          return;
        }
        if (e && e.cancelable) e.preventDefault();

        isDrawing = false;
        try {
          if (activePointerId !== null && canvas.hasPointerCapture?.(activePointerId)) {
            canvas.releasePointerCapture(activePointerId);
          }
        } catch {
          // ignore
        }

        // Nếu hệ điều hành hủy cảm ứng ngay lập tức (VD: vuốt cử chỉ hệ thống 1 điểm), bỏ nét rác đó
        const strokes = [...getStrokes()];
        if (isCancelled && activeStroke && activeStroke.length <= 1 && strokes[strokes.length - 1] === activeStroke) {
          strokes.pop();
          setStrokes(strokes);
        }

        activePointerId = null;
        activeStroke = null;
        redraw();
        onStrokesChange(getStrokes().length, "stroke-end");
      }

      canvas.addEventListener("pointerdown", handlePointerDown, { signal });
      canvas.addEventListener("pointermove", handlePointerMove, { signal });
      canvas.addEventListener("pointerup", (e) => finalizeStroke(e, false), { signal });
      canvas.addEventListener("pointercancel", (e) => finalizeStroke(e, true), { signal });

      redraw();

      const handle = {
        redraw,
        getStrokeCount() {
          return getStrokes().length;
        },
        undo() {
          const strokes = [...getStrokes()];
          if (!strokes.length) return 0;
          strokes.pop();
          setStrokes(strokes);
          redraw();
          onStrokesChange(strokes.length, "undo");
          return strokes.length;
        },
        clear() {
          setStrokes([]);
          redraw();
          onStrokesChange(0, "clear");
          return 0;
        },
        destroy() {
          controller.abort();
          if (activeCanvasMounts.get(mountKey) === handle) {
            activeCanvasMounts.delete(mountKey);
          }
        },
      };

      activeCanvasMounts.set(mountKey, handle);
      return handle;
    }

    function getCanvasHandle(canvasId) {
      return activeCanvasMounts.get(canvasId) || null;
    }

    function unmountAllCanvases() {
      for (const handle of activeCanvasMounts.values()) {
        handle.destroy();
      }
      activeCanvasMounts.clear();
    }

    return {
      DEFAULT_CANDIDATES,
      configure,
      getServiceConfig,
      recognize,
      recognizeOfflineByStrokes,
      cancelPendingRecognition,
      mountCanvas,
      getCanvasHandle,
      unmountAllCanvases,
    };
  })();

  if (typeof window !== "undefined") {
    window.AppStore = AppStore;
    window.TTSEngine = TTSEngine;
    window.HandwritingEngine = HandwritingEngine;
  }
})();
