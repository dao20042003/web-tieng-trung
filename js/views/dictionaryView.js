/**
 * HSK Lexis – Smart Multi-Modal Dictionary View (js/views/dictionaryView.js)
 * - Thuần tầng hiển thị cho Tra cứu Từ điển, Bộ thủ, Lịch sử tra cứu, Từ khóa Hót, Khung tập viết 米字格 & Bảng vẽ Viết tay
 * - Không gọi localStorage, không tạo ô tìm kiếm trùng lặp (liên kết 100% với #search-input)
 */

import {
  escapeAttr,
  renderWordExamplesHtml,
  refreshIcons,
} from "./viewUtils.js";

export class DictionaryView {
  constructor({ canvasManager }) {
    this._canvasManager = canvasManager;
  }

  unmountCanvases() {
    this._canvasManager?.unmountAll();
  }

  getCanvasHandle(canvasId) {
    return this._canvasManager?.getHandle(canvasId) || null;
  }

  render(
    container,
    {
      dictState,
      query = "",
      matchedWords = [],
      primaryWord = null,
      isPrimaryFavorite = false,
      singleCharSinoViet = "---",
      matchedSentences = [],
      matchedCompounds = [],
      characters = [],
      matchedGrammar = [],
      historyList = [],
      hotKeywords = [],
      commonRadicals = [],
      ocrSamples = [],
      favoriteWords = [],
      defaultHandwritingCandidates = [],
      onPracticeStrokesChange,
      onHandwritingStrokesChange,
    } = {}
  ) {
    if (!container) return;
    this.unmountCanvases();

    const d = dictState;
    const hasQuery = Boolean(query);
    const visibleHistory = d.historyExpanded ? historyList : historyList.slice(0, 5);

    container.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-2 px-2">
          <button id="dict-btn-back" type="button" class="dict-pill-btn shrink-0" title="Quay về Học từ vựng">
            <i data-lucide="arrow-left" class="w-4 h-4 text-paper/75"></i>
            <span>Học từ</span>
          </button>
          <button id="dict-btn-ocr" type="button" class="dict-pill-btn shrink-0">
            <i data-lucide="camera" class="w-4 h-4 text-sky-400"></i>
            <span>Quét ảnh</span>
          </button>
          <button id="dict-btn-voice" type="button" class="dict-pill-btn shrink-0 ${
            d.isListening ? "voice-listening-pulse !border-red-500 !bg-red-950/70" : ""
          }">
            <i data-lucide="${d.isListening ? "mic-off" : "mic"}" class="w-4 h-4 ${
              d.isListening ? "text-red-400" : "text-emerald-400"
            }"></i>
            <span>${d.isListening ? "Đang nghe..." : "Giọng nói"}</span>
          </button>
          <button id="dict-btn-draw" type="button" class="dict-pill-btn shrink-0">
            <i data-lucide="pen-tool" class="w-4 h-4 text-amber-400"></i>
            <span>Viết tay</span>
          </button>
          <button id="dict-btn-radicals" type="button" class="dict-pill-btn shrink-0">
            <i data-lucide="puzzle" class="w-4 h-4 text-purple-400"></i>
            <span>Ghép từ / Bộ thủ</span>
          </button>
          <button id="dict-btn-favs" type="button" class="dict-pill-btn shrink-0">
            <i data-lucide="star" class="w-4 h-4 text-gold"></i>
            <span>Thẻ từ của tôi</span>
          </button>
        </div>

        ${
          !hasQuery
            ? this._renderDashboardHtml(visibleHistory, historyList.length, d.historyExpanded, hotKeywords)
            : this._renderSearchResultsHtml({
                d,
                query,
                matchedWords,
                primaryWord,
                isPrimaryFavorite,
                singleCharSinoViet,
                matchedSentences,
                matchedCompounds,
                characters,
                matchedGrammar,
              })
        }

        ${
          d.activeModal === "ocr"
            ? this._renderOcrModalHtml(ocrSamples)
            : d.activeModal === "draw"
              ? this._renderHandwritingModalHtml(d.handwriting, defaultHandwritingCandidates)
              : d.activeModal === "radicals"
                ? this._renderRadicalsModalHtml(commonRadicals)
                : d.activeModal === "favs"
                  ? this._renderFavoritesModalHtml(favoriteWords)
                  : ""
        }
      </div>
    `;

    this._mountActiveCanvases(d, onPracticeStrokesChange, onHandwritingStrokesChange);
  }

  _mountActiveCanvases(d, onPracticeStrokesChange, onHandwritingStrokesChange) {
    if (!this._canvasManager) return;

    if (d.activeSubTab === "hanzi" && d.selectedChar) {
      this._canvasManager.mountCanvas("handwriting-stroke-canvas", {
        getStrokes: () => d.practice.strokes,
        setStrokes: (next) => {
          d.practice.strokes = next;
        },
        getGuideChar: () => (d.practice.showGuide ? d.selectedChar : ""),
        onStrokesChange: (count) => {
          const badge = document.getElementById("practice-stroke-count");
          if (badge) badge.textContent = `${count} nét`;
          if (typeof onPracticeStrokesChange === "function") onPracticeStrokesChange(count);
        },
      });
    }

    if (d.activeModal === "draw") {
      this._canvasManager.mountCanvas("modal-draw-canvas", {
        getStrokes: () => d.handwriting.strokes,
        setStrokes: (next) => {
          d.handwriting.strokes = next;
        },
        getGuideChar: () => "",
        onStrokesChange: (count, reason) => {
          const countBadge = document.getElementById("handwriting-stroke-count");
          if (countBadge) countBadge.textContent = `${count} nét`;
          if (typeof onHandwritingStrokesChange === "function") {
            onHandwritingStrokesChange(count, reason);
          }
        },
      });
    }
  }

  updateHandwritingModalUI(hw, defaultCandidates = []) {
    const strokeCount = hw.strokes.length;

    const countBadge = document.getElementById("handwriting-stroke-count");
    if (countBadge) countBadge.textContent = `${strokeCount} nét`;

    const statusBadge = document.getElementById("handwriting-status-badge");
    if (statusBadge) {
      statusBadge.className = `text-[11px] px-2 py-0.5 rounded-full border font-medium truncate ${
        hw.mode === "online"
          ? "text-emerald-400 border-emerald-500/35 bg-emerald-500/10"
          : hw.mode === "offline"
            ? "text-amber-300 border-amber-500/35 bg-amber-500/10"
            : hw.mode === "recognizing"
              ? "text-amber-400 border-amber-400/30 bg-amber-500/10"
              : "text-paper/60 border-white/10 bg-white/5"
      }`;
      statusBadge.textContent = hw.statusLabel;
    }

    const engineBadge = document.getElementById("handwriting-engine-badge");
    if (engineBadge) {
      engineBadge.className = `text-[10px] font-mono shrink-0 ${
        hw.mode === "online"
          ? "text-emerald-400"
          : hw.mode === "offline"
            ? "text-amber-300"
            : "text-paper/45"
      }`;
      engineBadge.textContent = hw.engineLabel;
    }

    const candidates =
      hw.candidates && hw.candidates.length > 0 ? hw.candidates : defaultCandidates;
    const activeChar =
      hw.selectedChar && candidates.includes(hw.selectedChar)
        ? hw.selectedChar
        : strokeCount > 0 && candidates.length > 0
          ? candidates[0]
          : "";

    const firstSearchBtn = document.getElementById("modal-btn-search-first");
    if (firstSearchBtn) {
      firstSearchBtn.disabled = !activeChar;
      firstSearchBtn.classList.toggle("opacity-50", !activeChar);
      firstSearchBtn.classList.toggle("cursor-not-allowed", !activeChar);
      firstSearchBtn.innerHTML = `<i data-lucide="search" class="w-3.5 h-3.5"></i> ${
        activeChar ? `Tìm "${escapeAttr(activeChar)}"` : "Viết hoặc chọn chữ"
      }`;
    }

    const candContainer = document.getElementById("handwriting-candidates-container");
    if (candContainer) {
      candContainer.innerHTML = this._renderHandwritingCandidatesHtml(
        candidates,
        activeChar,
        strokeCount > 0
      );
    }

    refreshIcons();
  }

  _renderDashboardHtml(visibleHistory, totalHistoryCount, historyExpanded, hotKeywords) {
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        <div class="dict-card-dark p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-3 mb-2 border-b border-white/5">
              <div class="flex items-center gap-2">
                <i data-lucide="clock" class="w-4 h-4 text-gold"></i>
                <h3 class="text-sm font-bold tracking-tight text-paper">Tra cứu gần đây</h3>
              </div>
              ${
                totalHistoryCount
                  ? `<button id="dict-btn-clear-history" type="button" class="text-[11px] text-paper/40 hover:text-vermillion transition" title="Xóa toàn bộ lịch sử">
                      Xóa hết
                    </button>`
                  : ""
              }
            </div>

            <div id="dict-history-container" class="space-y-0.5">
              ${
                visibleHistory.length
                  ? visibleHistory
                      .map(
                        (term) => `
                        <div class="dict-history-row" data-history-term="${escapeAttr(term)}">
                          <div class="flex items-center gap-3 min-w-0">
                            <i data-lucide="search" class="w-3.5 h-3.5 text-paper/30 shrink-0"></i>
                            <span class="hanzi text-sm sm:text-base font-semibold text-paper/90 hover:text-gold transition truncate">${escapeAttr(term)}</span>
                          </div>
                          <button type="button" class="dict-btn-del-history p-1 text-paper/30 hover:text-vermillion rounded transition shrink-0" data-del-term="${escapeAttr(term)}" title="Xóa từ này">
                            <i data-lucide="x" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                      `
                      )
                      .join("")
                  : `<div class="py-10 text-center text-paper/40 text-xs">
                      <i data-lucide="history" class="w-6 h-6 mx-auto mb-2 opacity-40"></i>
                      Chưa có lịch sử tra cứu nào.
                    </div>`
              }
            </div>
          </div>

          ${
            totalHistoryCount > 5
              ? `<button id="dict-btn-toggle-history" type="button" class="mt-3 pt-3 border-t border-white/5 w-full text-center text-xs font-semibold text-gold/80 hover:text-gold flex items-center justify-center gap-1 transition">
                  <span>${historyExpanded ? "Thu gọn ⌃" : `Xem thêm (${totalHistoryCount - 5}) ⌄`}</span>
                </button>`
              : ""
          }
        </div>

        <div class="dict-card-dark p-4 sm:p-5">
          <div class="flex items-center justify-between pb-3 mb-2 border-b border-white/5">
            <div class="flex items-center gap-2">
              <span class="text-base">🔥</span>
              <h3 class="text-sm font-bold tracking-tight text-paper">Từ khoá 'Hót'</h3>
            </div>
            <span class="text-[11px] text-paper/40">Tra nhiều nhất</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
            ${hotKeywords
              .map((item, idx) => {
                const rankColor =
                  idx === 0
                    ? "bg-amber-500 text-ink font-bold shadow-sm"
                    : idx === 1
                      ? "bg-slate-300 text-ink font-bold shadow-sm"
                      : idx === 2
                        ? "bg-amber-700 text-white font-bold"
                        : "bg-white/10 text-paper/70";
                return `
                  <div class="dict-hot-item" data-hot-term="${escapeAttr(item.hanzi)}">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <span class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${rankColor} shrink-0">${idx + 1}</span>
                      <div class="min-w-0 truncate">
                        <span class="hanzi text-sm font-bold text-paper">${escapeAttr(item.hanzi)}</span>
                        <span class="text-[11px] text-paper/50 ml-1 font-mono">${escapeAttr(item.pinyin)}</span>
                      </div>
                    </div>
                    <span class="text-[10px] font-semibold text-gold/90 bg-gold/10 px-1.5 py-0.5 rounded-full shrink-0">(${item.count})</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  _renderSearchResultsHtml({
    d,
    query,
    matchedWords,
    primaryWord,
    isPrimaryFavorite,
    singleCharSinoViet,
    matchedSentences,
    matchedCompounds,
    characters,
    matchedGrammar,
  }) {
    return `
      <div class="space-y-5 animate-fade-in">
        <div class="dict-subtabs-bar">
          <button type="button" class="dict-subtab-btn ${d.activeSubTab === "vocab" ? "active" : ""}" data-subtab="vocab">
            <span>Từ vựng</span>
            <span class="text-xs text-paper/40 ml-1 font-mono">(${matchedWords.length})</span>
          </button>
          <button type="button" class="dict-subtab-btn ${d.activeSubTab === "hanzi" ? "active" : ""}" data-subtab="hanzi">
            <span>Hán tự</span>
            <span class="text-xs text-paper/40 ml-1 font-mono">(${characters.length})</span>
          </button>
          <button type="button" class="dict-subtab-btn ${d.activeSubTab === "grammar" ? "active" : ""}" data-subtab="grammar">
            <span>Ngữ pháp</span>
            ${matchedGrammar.length ? `<span class="text-xs text-gold ml-1 font-mono">(${matchedGrammar.length})</span>` : ""}
          </button>
          <button type="button" class="dict-subtab-btn ${d.activeSubTab === "sentence" ? "active" : ""}" data-subtab="sentence">
            <span>Mẫu câu</span>
            <span class="text-xs text-paper/40 ml-1 font-mono">(${matchedSentences.length})</span>
          </button>
          <button type="button" class="dict-subtab-btn ${d.activeSubTab === "compound" ? "active" : ""}" data-subtab="compound">
            <span>Kết hợp từ</span>
            <span class="text-xs text-paper/40 ml-1 font-mono">(${matchedCompounds.length})</span>
          </button>
        </div>

        <div class="mt-4">
          ${
            d.activeSubTab === "vocab"
              ? this._renderVocabSubtabHtml({
                  query,
                  matchedWords,
                  primaryWord,
                  isPrimaryFavorite,
                  singleCharSinoViet,
                  sentenceCount: matchedSentences.length,
                  compoundCount: matchedCompounds.length,
                })
              : d.activeSubTab === "hanzi"
                ? this._renderHanziSubtabHtml(
                    characters,
                    d.selectedChar,
                    d.practice.showGuide,
                    d.practice.strokes.length
                  )
                : d.activeSubTab === "grammar"
                  ? this._renderGrammarSubtabHtml(matchedGrammar, primaryWord, query)
                  : d.activeSubTab === "sentence"
                    ? this._renderSentenceSubtabHtml(matchedSentences, query, primaryWord)
                    : this._renderCompoundSubtabHtml(matchedCompounds)
          }
        </div>
      </div>
    `;
  }

  _renderVocabSubtabHtml({
    query,
    matchedWords,
    primaryWord,
    isPrimaryFavorite,
    singleCharSinoViet,
    sentenceCount,
    compoundCount,
  }) {
    if (!primaryWord) {
      const singleChar = query.length === 1 && /[\u4e00-\u9fff]/.test(query) ? query : null;
      if (singleChar) {
        return `
          <div class="dict-card-dark p-6 sm:p-8 space-y-5 animate-fade-in">
            <div class="flex items-center justify-between pb-4 border-b border-white/10">
              <div class="flex items-center gap-4 sm:gap-6">
                <span class="hanzi text-5xl sm:text-6xl font-extrabold text-paper">${escapeAttr(singleChar)}</span>
                <div>
                  <span class="text-xs uppercase tracking-wider text-gold font-bold">Âm Hán Việt:</span>
                  <h3 class="text-xl font-bold text-paper">${escapeAttr(singleCharSinoViet)}</h3>
                  <p class="text-xs text-paper/50 mt-0.5">Chữ Hán đơn (chưa có trong danh mục từ vựng cơ bản HSK 1-4)</p>
                </div>
              </div>
              <button type="button" class="flash-speaker-btn w-10 h-10" data-dict-speak="${escapeAttr(singleChar)}" title="Nghe phát âm">
                <i data-lucide="volume-2" class="w-5 h-5 text-gold"></i>
              </button>
            </div>
            <div class="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p class="text-xs text-paper/70">Xem chi tiết số nét, bộ thủ và tập viết chữ này trên bảng Mễ Tự Cách:</p>
              <button type="button" class="bg-gold hover:bg-gold-light text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition shrink-0" data-quick-tab="hanzi">
                Mở tab Hán tự & Tập viết ➔
              </button>
            </div>
          </div>
        `;
      }

      return `
        <div class="dict-card-dark p-8 sm:p-12 text-center text-paper/50">
          <i data-lucide="search-x" class="w-12 h-12 mx-auto mb-3 opacity-40 text-gold"></i>
          <h4 class="text-base font-bold text-paper">Không tìm thấy từ vựng chính xác</h4>
          <p class="text-xs mt-1 max-w-sm mx-auto text-paper/60">
            Thử chuyển sang tab <span class="text-gold font-semibold">Mẫu câu</span>, dùng chức năng <span class="text-gold font-semibold">Viết tay</span> hoặc gõ từ không dấu.
          </p>
        </div>
      `;
    }

    const otherWords = matchedWords.slice(1, 15);

    return `
      <div class="space-y-6">
        <div class="dict-card-dark p-6 sm:p-8 relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 text-white/[0.02] text-9xl hanzi pointer-events-none select-none font-bold">
            ${escapeAttr(primaryWord.hanzi)}
          </div>

          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div class="flex items-center gap-5 sm:gap-7">
              <div class="flex flex-col">
                <h1 class="hanzi text-5xl sm:text-6xl font-extrabold text-paper tracking-tight">${escapeAttr(primaryWord.hanzi)}</h1>
                <div class="flex items-center gap-3 mt-2">
                  <span class="text-xl sm:text-2xl font-bold text-gold font-mono">${escapeAttr(primaryWord.pinyin)}</span>
                  <button type="button" class="flash-speaker-btn w-9 h-9" data-dict-speak="${escapeAttr(primaryWord.hanzi)}" title="Nghe phát âm chuẩn">
                    <i data-lucide="volume-2" class="w-4 h-4 text-gold"></i>
                  </button>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2 self-start md:self-auto">
              <span class="level-badge badge-hsk${primaryWord.level}">HSK ${primaryWord.level}</span>
              <button type="button" class="glass p-2.5 rounded-xl ${
                isPrimaryFavorite
                  ? "text-amber-400 border-amber-400/50 bg-amber-400/10"
                  : "text-paper/40 hover:text-amber-300"
              } transition" data-dict-toggle-fav="${primaryWord.id}" data-dict-level="${primaryWord.level}" title="Đánh dấu sao">
                <i data-lucide="star" class="w-5 h-5 ${isPrimaryFavorite ? "fill-amber-400 text-amber-400" : ""}"></i>
              </button>
            </div>
          </div>

          <div class="pt-6 space-y-4">
            <div>
              <p class="text-xs uppercase tracking-wider text-paper/40 font-semibold mb-1">Nghĩa tiếng Việt</p>
              <p class="text-lg sm:text-xl font-bold text-paper leading-relaxed">${escapeAttr(primaryWord.meaning)}</p>
            </div>

            ${renderWordExamplesHtml(primaryWord, { mode: "dict" })}

            <div class="pt-4 flex flex-wrap gap-2.5">
              <button type="button" class="glass rounded-xl px-3.5 py-2 text-xs font-semibold hover:border-gold/50 flex items-center gap-1.5 transition text-paper/80 hover:text-white" data-quick-tab="hanzi">
                <i data-lucide="pen-tool" class="w-3.5 h-3.5 text-amber-400"></i> Xem nét viết Hán tự
              </button>
              <button type="button" class="glass rounded-xl px-3.5 py-2 text-xs font-semibold hover:border-gold/50 flex items-center gap-1.5 transition text-paper/80 hover:text-white" data-quick-tab="sentence">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 text-gold"></i> Xem câu mẫu (${sentenceCount})
              </button>
              <button type="button" class="glass rounded-xl px-3.5 py-2 text-xs font-semibold hover:border-gold/50 flex items-center gap-1.5 transition text-paper/80 hover:text-white" data-quick-tab="compound">
                <i data-lucide="puzzle" class="w-3.5 h-3.5 text-purple-400"></i> Từ ghép liên quan (${compoundCount})
              </button>
            </div>
          </div>
        </div>

        ${
          otherWords.length
            ? `
            <div class="space-y-3 pt-2">
              <h3 class="text-xs uppercase tracking-wider text-paper/50 font-bold px-1">Các từ vựng liên quan khác (${otherWords.length})</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${otherWords
                  .map(
                    (w) => `
                    <div class="dict-card-dark p-3.5 flex items-center justify-between gap-3 hover:border-gold/40 transition cursor-pointer" data-select-word="${escapeAttr(w.hanzi)}">
                      <div class="min-w-0">
                        <div class="flex items-center gap-2">
                          <span class="hanzi text-lg font-bold text-paper">${escapeAttr(w.hanzi)}</span>
                          <span class="text-xs text-gold font-mono">${escapeAttr(w.pinyin)}</span>
                        </div>
                        <p class="text-xs text-paper/70 truncate mt-0.5">${escapeAttr(w.meaning)}</p>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <span class="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-paper/60 font-semibold">HSK ${w.level}</span>
                        <button type="button" class="p-1.5 text-paper/40 hover:text-gold transition" data-dict-speak="${escapeAttr(w.hanzi)}" title="Nghe">
                          <i data-lucide="volume-2" class="w-4 h-4"></i>
                        </button>
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>`
            : ""
        }
      </div>
    `;
  }

  _renderHanziSubtabHtml(characters, selectedChar, showGuide, practiceStrokeCount) {
    if (!characters.length) {
      return `<p class="dict-card-dark p-8 text-center text-paper/40 text-xs">Không có Hán tự nào để phân tích.</p>`;
    }

    const currentCharObj = characters.find((c) => c.char === selectedChar) || characters[0];
    const currentChar = currentCharObj.char;

    return `
      <div class="space-y-6">
        ${
          characters.length > 1
            ? `<div class="flex items-center gap-2 pb-2 overflow-x-auto no-scrollbar">
                <span class="text-xs text-paper/50 font-medium shrink-0">Chọn chữ:</span>
                ${characters
                  .map(
                    (c) => `
                    <button type="button" class="px-4 py-1.5 rounded-xl text-base hanzi font-bold transition ${
                      c.char === currentChar
                        ? "bg-gold text-ink shadow-md"
                        : "glass text-paper/80 hover:text-white hover:border-gold/50"
                    }" data-pick-char="${escapeAttr(c.char)}">
                      ${escapeAttr(c.char)}
                    </button>
                  `
                  )
                  .join("")}
              </div>`
            : ""
        }

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="dict-card-dark p-5 sm:p-6 flex flex-col items-center">
            <div class="w-full flex flex-wrap items-center justify-between gap-2 mb-4">
              <div class="flex items-center gap-2">
                <span class="text-xs uppercase tracking-wider text-gold font-bold">Khung tập viết (米字格)</span>
                <span id="practice-stroke-count" class="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-paper/70 font-mono">
                  ${practiceStrokeCount} nét
                </span>
              </div>
              <div class="flex items-center gap-2">
                <button id="dict-btn-toggle-guide" type="button" class="text-xs glass px-2.5 py-1 rounded-lg ${
                  showGuide ? "text-gold border-gold/40" : "text-paper/40"
                } transition" title="Bật/tắt chữ mẫu mờ bên dưới">
                  ${showGuide ? "Ẩn mẫu" : "Hiện mẫu"}
                </button>
                <button id="dict-btn-undo-stroke" type="button" class="text-xs glass px-2.5 py-1 rounded-lg text-paper/70 hover:text-white transition" title="Hoàn tác nét">
                  Hoàn tác
                </button>
                <button id="dict-btn-clear-canvas" type="button" class="text-xs glass px-2.5 py-1 rounded-lg text-vermillion/90 hover:text-vermillion transition" title="Xóa toàn bộ">
                  Xóa hết
                </button>
              </div>
            </div>

            <div class="mizige-box" id="mizige-wrap">
              <div class="mizige-lines"></div>
              <div class="mizige-diagonals"></div>
              <canvas id="handwriting-stroke-canvas" width="280" height="280" class="handwriting-canvas absolute inset-0 z-10"></canvas>
            </div>

            <p class="text-[11px] text-paper/40 mt-3 text-center">
              Dùng chuột hoặc ngón tay để đồ theo nét chữ Hán trên màn hình cảm ứng
            </p>
          </div>

          <div class="dict-card-dark p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center justify-between pb-3 border-b border-white/10">
                <span class="hanzi text-4xl font-extrabold text-paper">${escapeAttr(currentChar)}</span>
                <button type="button" class="flash-speaker-btn w-9 h-9" data-dict-speak="${escapeAttr(currentChar)}" title="Nghe phát âm">
                  <i data-lucide="volume-2" class="w-4 h-4 text-gold"></i>
                </button>
              </div>

              <div class="grid grid-cols-2 gap-4 my-5">
                <div class="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <p class="text-[10px] uppercase text-paper/40 font-semibold">Âm Hán Việt</p>
                  <p class="text-base font-bold text-gold mt-0.5">${escapeAttr(currentCharObj.sinoViet)}</p>
                </div>
                <div class="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <p class="text-[10px] uppercase text-paper/40 font-semibold">Số nét ước tính</p>
                  <p class="text-base font-bold text-emerald-400 mt-0.5">${currentCharObj.strokes} nét</p>
                </div>
                <div class="bg-white/[0.02] p-3 rounded-xl border border-white/5 col-span-2">
                  <p class="text-[10px] uppercase text-paper/40 font-semibold">Bộ thủ chủ đạo</p>
                  <p class="text-sm font-semibold text-paper mt-0.5">${escapeAttr(currentCharObj.radical)}</p>
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-white/10 flex items-center justify-between">
              <span class="text-xs text-paper/50">Quy tắc viết: Từ trên xuống dưới, từ trái sang phải</span>
              <button type="button" class="text-xs text-gold hover:underline font-semibold" data-quick-tab="compound">
                Xem từ ghép có chữ này ➔
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _renderGrammarSubtabHtml(matchedGrammar, primaryWord, query) {
    if (matchedGrammar.length) {
      return `
        <div class="space-y-6 animate-fade-in">
          ${matchedGrammar
            .map(
              (g) => `
              <div class="dict-card-dark p-6 sm:p-7 space-y-4">
                <div class="flex items-center justify-between pb-3 border-b border-white/10">
                  <div class="flex items-center gap-2.5">
                    <span class="seal hanzi text-sm w-7 h-7">法</span>
                    <h2 class="text-lg font-bold text-paper">${escapeAttr(g.title)}</h2>
                  </div>
                  <span class="text-xs px-2.5 py-0.5 rounded-full bg-gold/15 text-gold font-semibold">${escapeAttr(g.level)}</span>
                </div>

                <div class="p-3.5 rounded-xl bg-gold/10 border border-gold/30">
                  <p class="text-[11px] uppercase tracking-wider text-gold font-bold mb-1">Công thức cấu trúc:</p>
                  <p class="text-sm sm:text-base font-bold text-paper font-mono">${escapeAttr(g.formula)}</p>
                </div>

                <p class="text-sm text-paper/80 leading-relaxed">${escapeAttr(g.explanation)}</p>

                <div class="space-y-2 pt-2">
                  <p class="text-xs font-bold uppercase tracking-wider text-paper/40">Các câu ví dụ thực tế:</p>
                  ${g.examples
                    .map(
                      (ex) => `
                      <div class="bg-white/[0.03] p-3 rounded-xl border border-white/5 flex items-start justify-between gap-3">
                        <div class="space-y-1">
                          <p class="hanzi text-base font-bold text-paper">${escapeAttr(ex.cn)}</p>
                          <p class="text-xs font-mono text-gold">${escapeAttr(ex.py)}</p>
                          <p class="text-xs text-paper/70">${escapeAttr(ex.vi)}</p>
                        </div>
                        <button type="button" class="flash-speaker-btn w-8 h-8 shrink-0" data-dict-speak="${escapeAttr(ex.cn)}" title="Nghe ví dụ">
                          <i data-lucide="volume-2" class="w-3.5 h-3.5 text-gold"></i>
                        </button>
                      </div>
                    `
                    )
                    .join("")}
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    return `
      <div class="dict-card-dark p-6 sm:p-8 space-y-4">
        <div class="flex items-center gap-2.5 pb-3 border-b border-white/10">
          <i data-lucide="book-open" class="w-5 h-5 text-gold"></i>
          <h2 class="text-base font-bold text-paper">Đặc điểm ngữ pháp & Vị trí trong câu</h2>
        </div>

        <p class="text-sm text-paper/80 leading-relaxed">
          Từ vựng <span class="hanzi text-gold font-bold text-base">${escapeAttr(primaryWord ? primaryWord.hanzi : query)}</span>
          ${primaryWord ? `có nghĩa là <b>"${escapeAttr(primaryWord.meaning)}"</b>` : ""}, thường được sử dụng trong các kết cấu chuẩn của tiếng Hán như:
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div class="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1.5">
            <p class="text-xs font-bold text-emerald-400">1. Làm vị ngữ hoặc thành phần chính</p>
            <p class="text-xs text-paper/70 font-mono">Chủ ngữ + [Từ này] + Tân ngữ / Bổ ngữ</p>
          </div>
          <div class="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-1.5">
            <p class="text-xs font-bold text-sky-400">2. Kết hợp với phó từ hoặc trợ từ</p>
            <p class="text-xs text-paper/70 font-mono">很 / 非常 / 不 / 没 + [Từ này]</p>
          </div>
        </div>

        <div class="pt-4 flex items-center justify-between">
          <span class="text-xs text-paper/40">Xem các câu mẫu chứa từ này ở tab bên cạnh:</span>
          <button type="button" class="text-xs text-gold hover:underline font-semibold" data-quick-tab="sentence">
            Xem tab Mẫu câu ➔
          </button>
        </div>
      </div>
    `;
  }

  _renderSentenceSubtabHtml(matchedSentences, query, primaryWord) {
    if (!matchedSentences.length) {
      return `
        <div class="dict-card-dark p-8 sm:p-12 text-center text-paper/50">
          <i data-lucide="message-square-off" class="w-12 h-12 mx-auto mb-3 opacity-40 text-gold"></i>
          <h4 class="text-base font-bold text-paper">Chưa có câu mẫu chứa từ khóa này</h4>
          <p class="text-xs mt-1 text-paper/60">Hệ thống đang liên tục bổ sung thêm ngân hàng câu ngữ pháp.</p>
        </div>
      `;
    }

    const highlightTarget = primaryWord?.hanzi || query.trim();

    return `
      <div class="space-y-3">
        <p class="text-xs uppercase tracking-wider text-paper/40 font-bold px-1">
          Tìm thấy ${matchedSentences.length} câu ví dụ thực tế:
        </p>

        <div class="space-y-3">
          ${matchedSentences
            .map((s) => {
              const safeFull = escapeAttr(s.fullChinese);
              const safeTarget = escapeAttr(highlightTarget);
              let highlighted = safeFull;
              if (safeTarget && highlighted.includes(safeTarget)) {
                highlighted = highlighted
                  .split(safeTarget)
                  .join(`<span class="text-gold font-black bg-gold/15 px-1 rounded">${safeTarget}</span>`);
              }

              return `
                <div class="dict-card-dark p-4 sm:p-5 flex items-start justify-between gap-4 hover:border-gold/30 transition">
                  <div class="space-y-1.5 min-w-0">
                    <p class="hanzi text-lg sm:text-xl font-bold text-paper leading-snug">${highlighted}</p>
                    <p class="text-xs sm:text-sm font-mono text-gold/90">${escapeAttr(s.pinyin)}</p>
                    <p class="text-xs sm:text-sm text-paper/75">${escapeAttr(s.vietnamese)}</p>
                  </div>

                  <div class="flex flex-col items-end gap-2 shrink-0">
                    <span class="text-[10px] px-2 py-0.5 rounded bg-white/10 text-paper/60 font-semibold">HSK ${s.level}</span>
                    <button type="button" class="flash-speaker-btn w-9 h-9" data-dict-speak="${safeFull}" title="Nghe câu này">
                      <i data-lucide="volume-2" class="w-4 h-4 text-gold"></i>
                    </button>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  _renderCompoundSubtabHtml(matchedCompounds) {
    if (!matchedCompounds.length) {
      return `
        <div class="dict-card-dark p-8 sm:p-12 text-center text-paper/50">
          <i data-lucide="layers" class="w-12 h-12 mx-auto mb-3 opacity-40 text-gold"></i>
          <h4 class="text-base font-bold text-paper">Không tìm thấy từ ghép liên quan</h4>
          <p class="text-xs mt-1 text-paper/60">Thử tra cứu các chữ Hán đơn lẻ để tìm nhiều từ ghép hơn.</p>
        </div>
      `;
    }

    return `
      <div class="space-y-3">
        <p class="text-xs uppercase tracking-wider text-paper/40 font-bold px-1">
          Tìm thấy ${matchedCompounds.length} từ ghép có chứa các chữ Hán này:
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          ${matchedCompounds
            .map(
              (w) => `
              <div class="dict-card-dark p-3.5 flex items-center justify-between gap-2.5 hover:border-gold/50 transition cursor-pointer group" data-select-word="${escapeAttr(w.hanzi)}">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="hanzi text-base font-bold text-paper group-hover:text-gold transition">${escapeAttr(w.hanzi)}</span>
                    <span class="text-[11px] text-paper/40 font-mono">${escapeAttr(w.pinyin)}</span>
                  </div>
                  <p class="text-xs text-paper/70 truncate mt-0.5">${escapeAttr(w.meaning)}</p>
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="text-[9px] px-1 py-0.5 rounded bg-white/5 text-paper/50 font-semibold">HSK ${w.level}</span>
                  <button type="button" class="p-1 text-paper/30 hover:text-gold transition" data-dict-speak="${escapeAttr(w.hanzi)}" title="Nghe">
                    <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  _renderOcrModalHtml(ocrSamples) {
    return `
      <div class="dict-modal-overlay" id="dict-ocr-modal-backdrop">
        <div class="dict-modal-card p-6 space-y-5">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-2">
              <i data-lucide="camera" class="w-5 h-5 text-sky-400"></i>
              <h3 class="text-base font-bold text-paper">Quét ảnh / Nhận diện chữ Hán</h3>
            </div>
            <button type="button" class="dict-btn-close-modal p-1.5 text-paper/50 hover:text-white rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="border-2 border-dashed border-white/20 rounded-2xl p-6 text-center hover:border-sky-400/60 transition cursor-pointer" id="ocr-upload-zone">
            <i data-lucide="image" class="w-10 h-10 mx-auto text-sky-400/80 mb-2"></i>
            <p class="text-xs font-semibold text-paper">Tải ảnh chụp từ máy của bạn</p>
            <p class="text-[11px] text-paper/40 mt-1">Hỗ trợ JPG, PNG chụp biển báo, thực đơn hoặc trang sách</p>
            <input type="file" id="ocr-file-input" accept="image/*" class="hidden" />
          </div>

          <div class="space-y-2 pt-2">
            <p class="text-xs font-bold uppercase tracking-wider text-paper/40">Hoặc chọn một mẫu biển hiệu để quét thử:</p>
            <div class="space-y-2">
              ${ocrSamples
                .map(
                  (s) => `
                  <div class="bg-white/[0.03] p-3 rounded-xl border border-white/5 hover:border-sky-400/50 transition cursor-pointer flex items-center justify-between gap-3" data-ocr-sample="${escapeAttr(s.cn)}">
                    <div>
                      <p class="hanzi text-base font-bold text-sky-300">${escapeAttr(s.cn)}</p>
                      <p class="text-xs text-paper/60">${escapeAttr(s.py)} · ${escapeAttr(s.vi)}</p>
                    </div>
                    <span class="text-xs text-sky-400 font-semibold shrink-0">Tra từ này ➔</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _renderHandwritingModalHtml(hw, defaultCandidates) {
    const strokeCount = hw.strokes.length;
    const currentCandidates =
      hw.candidates && hw.candidates.length > 0 ? hw.candidates : defaultCandidates;
    const activeChar =
      hw.selectedChar && currentCandidates.includes(hw.selectedChar)
        ? hw.selectedChar
        : strokeCount > 0 && currentCandidates.length > 0
          ? currentCandidates[0]
          : "";

    const statusBadgeClass =
      hw.mode === "online"
        ? "text-emerald-400 border-emerald-500/35 bg-emerald-500/10"
        : hw.mode === "offline"
          ? "text-amber-300 border-amber-500/35 bg-amber-500/10"
          : hw.mode === "recognizing"
            ? "text-amber-400 border-amber-400/30 bg-amber-500/10"
            : "text-paper/60 border-white/10 bg-white/5";

    const engineBadgeClass =
      hw.mode === "online"
        ? "text-emerald-400"
        : hw.mode === "offline"
          ? "text-amber-300"
          : "text-paper/45";

    return `
      <div class="dict-modal-overlay" id="dict-draw-modal-backdrop">
        <div class="dict-modal-card p-4 sm:p-6 space-y-3.5 sm:space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-2">
              <i data-lucide="pen-tool" class="w-5 h-5 text-amber-400 shrink-0"></i>
              <div>
                <h3 class="text-base font-bold text-paper">Bảng vẽ viết tay chữ Hán</h3>
                <p class="text-[11px] text-paper/45">Nhận diện qua dịch vụ cấu hình hoặc gợi ý cục bộ theo số nét</p>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span id="handwriting-stroke-count" class="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-paper/80 font-mono">
                ${strokeCount} nét
              </span>
              <button type="button" class="dict-btn-close-modal p-1.5 text-paper/50 hover:text-white rounded-lg transition" title="Đóng bảng vẽ" aria-label="Đóng bảng vẽ">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          <div class="flex flex-col items-center">
            <div class="mizige-box" id="modal-mizige-wrap">
              <div class="mizige-lines"></div>
              <div class="mizige-diagonals"></div>
              <canvas id="modal-draw-canvas" width="280" height="280" class="handwriting-canvas absolute inset-0 z-10"></canvas>
            </div>

            <div class="w-full max-w-[280px] flex items-center justify-between gap-2 mt-3">
              <button id="modal-btn-undo-draw" type="button" class="glass px-2.5 py-1.5 rounded-xl text-xs text-paper/80 hover:text-white flex items-center gap-1 transition" title="Hoàn tác nét gần nhất">
                <i data-lucide="undo-2" class="w-3.5 h-3.5"></i> Hoàn tác
              </button>
              <button id="modal-btn-clear-draw" type="button" class="glass px-2.5 py-1.5 rounded-xl text-xs text-vermillion/90 hover:text-vermillion hover:bg-vermillion/10 flex items-center gap-1 transition" title="Xóa toàn bộ nét vẽ">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Xóa hết
              </button>
              <button id="modal-btn-search-first" type="button" class="bg-gold hover:bg-gold-light text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition shadow-lg shadow-gold/20 ${
                activeChar ? "" : "opacity-50 cursor-not-allowed"
              }" ${activeChar ? "" : "disabled"} title="Tra cứu chữ đang chọn">
                <i data-lucide="search" class="w-3.5 h-3.5"></i> ${
                  activeChar ? `Tìm "${escapeAttr(activeChar)}"` : "Viết hoặc chọn chữ"
                }
              </button>
            </div>
          </div>

          <div class="pt-3 border-t border-white/10 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xs text-paper/60 font-medium shrink-0">${strokeCount > 0 ? "Gợi ý:" : "Mẫu nhanh:"}</span>
                <span id="handwriting-status-badge" class="text-[11px] px-2 py-0.5 rounded-full border font-medium truncate ${statusBadgeClass}">
                  ${escapeAttr(hw.statusLabel)}
                </span>
              </div>
              <span id="handwriting-engine-badge" class="text-[10px] font-mono shrink-0 ${engineBadgeClass}">
                ${escapeAttr(hw.engineLabel)}
              </span>
            </div>

            <div id="handwriting-candidates-container" class="flex flex-wrap gap-2 max-h-28 overflow-y-auto p-1">
              ${this._renderHandwritingCandidatesHtml(currentCandidates, activeChar, strokeCount > 0)}
            </div>
            <p class="text-[10px] text-paper/40 text-center">Chạm vào chữ gợi ý hoặc bấm nút Tìm để tra cứu ngay</p>
          </div>
        </div>
      </div>
    `;
  }

  _renderHandwritingCandidatesHtml(chars, activeChar, hasStrokes) {
    if (!chars || !chars.length) {
      return `
        <div class="w-full py-2 text-center text-xs text-paper/40 italic">
          Chưa có gợi ý phù hợp, vui lòng vẽ tiếp hoặc hoàn tác...
        </div>
      `;
    }

    return chars
      .map((char, idx) => {
        const isFirst = hasStrokes && idx === 0;
        const isActive = char === activeChar;
        const safeChar = escapeAttr(char);
        return `
          <button type="button" aria-pressed="${isActive ? "true" : "false"}" class="handwriting-cand-btn ${
            isFirst ? "handwriting-cand-first ring-2 ring-gold/40" : ""
          } ${isActive ? "handwriting-cand-active" : ""} w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass text-lg sm:text-xl hanzi font-bold flex items-center justify-center transition"
            data-select-handwriting-char="${safeChar}" title="Tra cứu chữ ${safeChar}">
            ${safeChar}
          </button>
        `;
      })
      .join("");
  }

  _renderRadicalsModalHtml(commonRadicals) {
    return `
      <div class="dict-modal-overlay" id="dict-radicals-modal-backdrop">
        <div class="dict-modal-card p-6 space-y-4 max-w-xl">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-2">
              <i data-lucide="puzzle" class="w-5 h-5 text-purple-400"></i>
              <h3 class="text-base font-bold text-paper">Tra cứu theo 24 Bộ thủ thông dụng</h3>
            </div>
            <button type="button" class="dict-btn-close-modal p-1.5 text-paper/50 hover:text-white rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <p class="text-xs text-paper/60">
            Nhấp vào bất kỳ bộ thủ nào để lọc toàn bộ từ vựng HSK có chứa bộ thủ hoặc nghĩa liên quan:
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[55vh] overflow-y-auto pr-1">
            ${commonRadicals
              .map(
                (r) => `
              <div class="bg-white/[0.03] p-3 rounded-xl border border-white/5 hover:border-purple-400/60 hover:bg-white/[0.06] transition cursor-pointer flex items-center gap-3" data-select-radical="${escapeAttr(r.char)}">
                <span class="hanzi text-2xl font-bold text-purple-300 w-8 text-center shrink-0">${escapeAttr(r.char)}</span>
                <div class="min-w-0">
                  <p class="text-xs font-bold text-paper truncate">${escapeAttr(r.name)}</p>
                  <p class="text-[10px] text-paper/50 truncate">${escapeAttr(r.meaning)}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  _renderFavoritesModalHtml(favWords) {
    return `
      <div class="dict-modal-overlay" id="dict-favs-modal-backdrop">
        <div class="dict-modal-card p-6 space-y-4 max-w-lg">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-2">
              <i data-lucide="star" class="w-5 h-5 text-gold fill-gold"></i>
              <h3 class="text-base font-bold text-paper">Thẻ từ của tôi (${favWords.length})</h3>
            </div>
            <button type="button" class="dict-btn-close-modal p-1.5 text-paper/50 hover:text-white rounded-lg">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="max-h-[55vh] overflow-y-auto space-y-2 pr-1">
            ${
              favWords.length
                ? favWords
                    .map(
                      (w) => `
                      <div class="bg-white/[0.03] p-3 rounded-xl border border-white/5 flex items-center justify-between gap-3 hover:border-gold/40 transition">
                        <div class="min-w-0 cursor-pointer" data-select-word="${escapeAttr(w.hanzi)}">
                          <div class="flex items-center gap-2">
                            <span class="hanzi text-lg font-bold text-paper">${escapeAttr(w.hanzi)}</span>
                            <span class="text-xs font-mono text-gold">${escapeAttr(w.pinyin)}</span>
                          </div>
                          <p class="text-xs text-paper/70 truncate mt-0.5">${escapeAttr(w.meaning)}</p>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                          <span class="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-paper/50 font-semibold">HSK ${w.level}</span>
                          <button type="button" class="flash-speaker-btn w-8 h-8" data-dict-speak="${escapeAttr(w.hanzi)}" title="Nghe">
                            <i data-lucide="volume-2" class="w-3.5 h-3.5 text-gold"></i>
                          </button>
                        </div>
                      </div>
                    `
                    )
                    .join("")
                : `<div class="py-12 text-center text-paper/40 text-xs">
                    <i data-lucide="star" class="w-8 h-8 mx-auto mb-2 opacity-30"></i>
                    Bạn chưa đánh dấu sao cho từ vựng nào.<br>Hãy bấm vào icon ngôi sao khi xem từ để lưu vào đây!
                  </div>`
            }
          </div>
        </div>
      </div>
    `;
  }
}
