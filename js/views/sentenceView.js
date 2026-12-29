/**
 * HSK Lexis – Sentence Building View (js/views/sentenceView.js)
 * - Bố cục mobile-safe-sentence không bị bàn phím ảo che khuất
 * - Thuần tầng hiển thị, không gọi localStorage hay gắn chồng listener khi re-render
 */

import { escapeAttr } from "./viewUtils.js";

export class SentenceView {
  render(
    container,
    {
      sentence = null,
      activeGrammar = null,
      relatedGrammars = [],
      levelName = "HSK 1",
    } = {}
  ) {
    if (!container) return;

    const modeBannerHtml = activeGrammar
      ? `
        <div class="mb-4 p-3.5 rounded-2xl bg-violet-950/35 border border-violet-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="min-w-0">
            <p class="text-[11px] uppercase tracking-wider text-violet-300 font-bold flex items-center gap-1.5">
              <i data-lucide="library" class="w-3.5 h-3.5"></i> Đang luyện cấu trúc ngữ pháp
            </p>
            <p class="text-xs sm:text-sm font-semibold text-paper mt-0.5 truncate">${escapeAttr(activeGrammar.title)}</p>
            <p class="text-[11px] text-gold/90 font-mono mt-0.5">${escapeAttr(activeGrammar.formula)}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-action="sentence-back-grammar" class="glass rounded-xl px-3 py-1.5 text-xs text-paper/80 hover:border-violet-400/50 transition">
              Xem ngữ pháp
            </button>
            <button type="button" data-action="sentence-random-mode" class="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl px-3 py-1.5 text-xs font-medium text-gold transition">
              Đổi sang test ngẫu nhiên toàn bộ
            </button>
          </div>
        </div>
      `
      : `
        <div class="mb-4 flex items-center justify-between gap-2 text-xs">
          <span class="text-paper/50">Chế độ: <strong class="text-paper/80">Ngẫu nhiên ${escapeAttr(levelName)}</strong></span>
          <button type="button" data-action="sentence-open-grammar" class="glass rounded-xl px-3 py-1.5 text-xs text-violet-300 hover:border-violet-400/50 flex items-center gap-1.5 transition">
            <i data-lucide="library" class="w-3.5 h-3.5"></i> Chọn theo cấu trúc Ngữ pháp
          </button>
        </div>
      `;

    if (!sentence || !sentence.questions.length) {
      container.innerHTML = `
        <div class="max-w-2xl mx-auto">
          ${modeBannerHtml}
          <div class="glass-card rounded-3xl p-8 text-center">
            <p class="text-paper/60">Không đủ câu hỏi mẫu cho bộ lọc hiện tại.</p>
            ${
              activeGrammar
                ? `<button type="button" data-action="sentence-random-mode" class="mt-4 px-4 py-2 bg-vermillion rounded-xl text-xs font-semibold text-white">Đổi sang test ngẫu nhiên toàn bộ</button>`
                : ""
            }
          </div>
        </div>
      `;
      return;
    }

    if (sentence.done) {
      const pct = Math.round((sentence.correctCount / sentence.questions.length) * 100);
      container.innerHTML = `
        <div class="max-w-xl mx-auto">
          ${modeBannerHtml}
          <div class="glass-card rounded-3xl p-8 text-center">
            <div class="seal hanzi text-2xl mx-auto mb-3">句</div>
            <h2 class="text-2xl font-bold">Hoàn thành Luyện đặt câu!</h2>
            ${activeGrammar ? `<p class="text-xs text-violet-300 mt-1">${escapeAttr(activeGrammar.title)}</p>` : ""}
            <div class="my-6 py-5 border-y border-white/10 flex justify-around">
              <div>
                <p class="text-xs text-paper/50">Câu đúng</p>
                <p class="text-3xl font-bold mt-1 text-emerald-400">${sentence.correctCount} / ${sentence.questions.length}</p>
              </div>
              <div>
                <p class="text-xs text-paper/50">Tỷ lệ chính xác</p>
                <p class="text-3xl font-bold mt-1 text-gold">${pct}%</p>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 justify-center">
              <button type="button" data-action="sentence-retry" class="bg-vermillion hover:bg-vermillion/90 text-white px-6 py-3 rounded-xl text-sm font-semibold transition">
                Làm bài luyện mới
              </button>
              ${
                activeGrammar
                  ? `<button type="button" data-action="sentence-random-mode" class="glass px-5 py-3 rounded-xl text-sm text-paper/80 hover:border-gold/50 transition">Test ngẫu nhiên toàn bộ</button>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
      return;
    }

    const q = sentence.questions[sentence.index];
    const progressPct = Math.round((sentence.index / sentence.questions.length) * 100);
    const fullText = escapeAttr((q.correctOrder || []).join(""));

    container.innerHTML = `
      <div class="max-w-2xl mx-auto mobile-safe-sentence">
        ${modeBannerHtml}
        <div class="flex items-center justify-between text-xs text-paper/60 mb-2">
          <span class="font-medium text-gold">Câu ${sentence.index + 1} / ${sentence.questions.length}</span>
          <span>${sentence.correctCount} câu đúng</span>
        </div>
        <div class="progress-bar mb-5">
          <span style="width: ${progressPct}%"></span>
        </div>

        <div class="glass-card rounded-3xl p-5 sm:p-7">
          <div class="flex items-start justify-between gap-4 mb-4">
            <div>
              <p class="text-xs uppercase tracking-wider text-gold/80 font-bold">Ghép từ theo thứ tự đúng</p>
              <h3 class="text-lg sm:text-xl font-bold mt-1 text-paper leading-snug">${escapeAttr(q.vietnamese)}</h3>
            </div>
            <button type="button" data-action="sentence-speak" data-text="${fullText}" class="flash-speaker-btn shrink-0" title="Nghe câu chuẩn">
              <i data-lucide="volume-2" class="w-5 h-5 text-gold"></i>
            </button>
          </div>

          <div class="flex items-center justify-between mb-1.5">
            <span class="text-xs text-paper/50">Vùng ghép câu:</span>
            ${
              sentence.currentAnswer.length && !sentence.checked
                ? `<button type="button" data-action="sentence-clear" class="text-[11px] text-paper/40 hover:text-vermillion transition">Xóa hết</button>`
                : ""
            }
          </div>

          <div id="sentence-answer-zone" class="answer-zone ${sentence.currentAnswer.length ? "has-items" : ""} ${
            sentence.checked ? (sentence.isCorrect ? "sentence-correct" : "sentence-wrong") : ""
          }">
            ${
              sentence.currentAnswer.length
                ? sentence.currentAnswer
                    .map(
                      (token) =>
                        `<button type="button" data-unpick-id="${escapeAttr(token.id)}" class="word-chip word-chip-answer" ${
                          sentence.checked ? "disabled" : ""
                        } title="Nhấn để tháo từ">
                          <span>${escapeAttr(token.text)}</span>
                          ${!sentence.checked ? '<i data-lucide="x" class="w-3.5 h-3.5 opacity-60"></i>' : ""}
                        </button>`
                    )
                    .join("")
                : `<p class="text-paper/40 text-xs sm:text-sm select-none py-2">Nhấn các khối từ bên dưới để ghép câu...</p>`
            }
          </div>

          ${
            sentence.checked
              ? `<div class="mt-4 p-4 rounded-2xl border transition animate-fade-in ${
                  sentence.isCorrect
                    ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                    : "bg-red-950/40 border-vermillion/40 text-red-300"
                }">
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-xs sm:text-sm flex items-center gap-2">
                      <i data-lucide="${sentence.isCorrect ? "check-circle" : "x-circle"}" class="w-4 h-4"></i>
                      ${sentence.isCorrect ? "Chính xác! Thứ tự câu rất chuẩn!" : "Thứ tự chưa chuẩn xác!"}
                    </span>
                    <button type="button" data-action="sentence-speak" data-text="${fullText}" class="text-xs text-paper/70 hover:text-gold flex items-center gap-1">
                      <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe câu
                    </button>
                  </div>
                  ${
                    !sentence.isCorrect
                      ? sentence.revealed
                        ? `<div class="mt-3 pt-3 border-t border-white/10">
                            <p class="text-[11px] text-paper/50">Đáp án chuẩn:</p>
                            <p class="hanzi text-xl font-bold text-gold mt-1">${fullText}</p>
                            <p class="text-xs text-paper/80 mt-0.5">${escapeAttr(q.pinyin)}</p>
                          </div>`
                        : `<button type="button" data-action="sentence-reveal" class="mt-2.5 text-xs text-gold underline hover:text-gold/80 flex items-center gap-1">
                            <i data-lucide="eye" class="w-3.5 h-3.5"></i> Xem đáp án chuẩn
                          </button>`
                      : `<p class="mt-1.5 text-xs text-paper/70 font-mono">${escapeAttr(q.pinyin)}</p>`
                  }
                </div>`
              : ""
          }

          ${
            relatedGrammars.length
              ? `<div class="mt-3 p-3.5 grammar-hint-box animate-fade-in">
                  <p class="text-[11px] uppercase tracking-wider text-violet-300 font-bold flex items-center gap-1.5 mb-2">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Gợi ý cấu trúc ngữ pháp liên quan
                  </p>
                  <div class="space-y-2">
                    ${relatedGrammars
                      .map(
                        (g) => `
                      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-black/20 rounded-xl p-2.5 border border-white/5">
                        <div class="min-w-0">
                          <p class="text-xs font-semibold text-paper">${escapeAttr(g.title)}</p>
                          <p class="text-[11px] text-gold font-mono mt-0.5">${escapeAttr(g.formula)}</p>
                        </div>
                        <button type="button" data-jump-grammar="${g.id}" class="shrink-0 text-[11px] text-violet-300 hover:text-white bg-violet-500/20 hover:bg-violet-500/35 px-2.5 py-1.5 rounded-lg transition">
                          Xem chi tiết →
                        </button>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }

          <p class="text-xs text-paper/50 mt-5 mb-2">Kho từ vựng (nhấn để chọn):</p>
          <div class="flex flex-wrap gap-2 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 min-h-[64px]">
            ${sentence.bankTokens
              .map(
                (token) =>
                  `<button type="button" data-pick-id="${escapeAttr(token.id)}" class="word-chip ${
                    token.used ? "is-used" : ""
                  }" ${token.used || sentence.checked ? "disabled" : ""}>
                    ${escapeAttr(token.text)}
                  </button>`
              )
              .join("")}
          </div>

          <div class="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-white/10">
            ${
              !sentence.checked
                ? `<button type="button" data-action="sentence-check" class="bg-vermillion hover:bg-vermillion/90 text-white font-semibold px-6 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg transition disabled:opacity-40" ${
                    sentence.currentAnswer.length === 0 ? "disabled" : ""
                  }>
                    Kiểm tra câu
                  </button>`
                : `<button type="button" data-action="sentence-next" class="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg transition">
                    <span>${sentence.index + 1 >= sentence.questions.length ? "Xem kết quả" : "Câu tiếp theo"}</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </button>`
            }
          </div>
        </div>
      </div>
    `;
  }
}
