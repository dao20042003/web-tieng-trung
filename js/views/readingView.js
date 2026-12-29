/**
 * HSK Lexis – Reading Comprehension & Cloze View (js/views/readingView.js)
 * - Thuần tầng hiển thị cho Điền từ đoạn văn (选词填空) & Đọc hiểu (阅读理解)
 * - Không gọi localStorage, không gắn chồng event listener khi re-render
 */

import { escapeAttr } from "./viewUtils.js";

export class ReadingView {
  render(container, { reading = null, isDone = false } = {}) {
    if (!container) return;

    const list = reading?.passages || [];
    if (!reading || !list.length) {
      container.innerHTML = `
        <div class="max-w-md mx-auto glass-card rounded-3xl p-8 text-center">
          <p class="text-paper/60">Không có bài đọc nào cho bộ lọc này.</p>
          <button type="button" data-reading-filter="all" class="mt-4 px-4 py-2 bg-vermillion rounded-xl text-xs font-semibold text-white">
            Xem tất cả bài đọc
          </button>
        </div>
      `;
      return;
    }

    const safeIndex = reading.index >= list.length ? 0 : reading.index;
    const r = list[safeIndex];

    const passageHtml =
      r.type === "cloze"
        ? escapeAttr(r.passage).replace(/\[(\d+)\]/g, (m, num) => {
            const filled = reading.userClozeAnswers[num];
            const isActive = reading.activeBlank === num && !reading.checked;
            let statusClass = "";
            if (reading.checked) {
              statusClass = filled === r.answers[num] ? "slot-correct" : "slot-wrong";
            }
            return `<span class="cloze-slot ${isActive ? "is-active" : ""} ${filled ? "is-filled" : ""} ${statusClass}" data-blank-id="${num}">
              <span class="text-xs text-gold/80 font-mono mr-0.5">[${num}]</span>
              <span class="hanzi text-xl">${escapeAttr(filled || "____")}</span>
            </span>`;
          })
        : escapeAttr(r.passage);

    container.innerHTML = `
      <div class="max-w-3xl mx-auto space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex rounded-xl glass p-0.5 border border-white/10 text-xs">
            <button type="button" data-reading-filter="all" class="px-3 py-1.5 rounded-lg transition ${
              reading.typeFilter === "all"
                ? "bg-white/15 text-white font-medium"
                : "text-paper/60 hover:text-paper"
            }">Tất cả</button>
            <button type="button" data-reading-filter="cloze" class="px-3 py-1.5 rounded-lg transition ${
              reading.typeFilter === "cloze"
                ? "bg-white/15 text-white font-medium"
                : "text-paper/60 hover:text-paper"
            }">Điền từ</button>
            <button type="button" data-reading-filter="qa" class="px-3 py-1.5 rounded-lg transition ${
              reading.typeFilter === "qa"
                ? "bg-white/15 text-white font-medium"
                : "text-paper/60 hover:text-paper"
            }">Đọc hiểu</button>
          </div>

          <div class="flex items-center gap-2 text-xs">
            ${
              isDone
                ? `<span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium">✓ Đã làm</span>`
                : ""
            }
            <span class="text-paper/60">Bài ${safeIndex + 1} / ${list.length}</span>
          </div>
        </div>

        <article class="glass-card rounded-3xl p-6 sm:p-8">
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <div>
              <h3 class="font-bold text-base text-paper">${escapeAttr(r.title)}</h3>
              <p class="text-[11px] text-paper/50 uppercase">${
                r.type === "cloze" ? "Điền từ vào đoạn văn" : "Đọc hiểu trả lời câu hỏi"
              }</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-action="reading-speak" class="glass px-3 py-1.5 rounded-xl text-xs text-gold hover:text-gold/80 flex items-center gap-1">
                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> Nghe bài
              </button>
              <button type="button" data-action="reading-toggle-pinyin" class="glass px-3 py-1.5 rounded-xl text-xs ${
                reading.showPinyin ? "text-gold border-gold/40" : "text-paper/70"
              } flex items-center gap-1">
                <i data-lucide="languages" class="w-3.5 h-3.5"></i> ${
                  reading.showPinyin ? "Ẩn Pinyin" : "Hiện Pinyin"
                }
              </button>
            </div>
          </div>

          <div class="reading-passage-box p-2 select-text">${passageHtml}</div>

          ${
            reading.showPinyin
              ? `<div class="mt-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-gold font-mono leading-relaxed animate-fade-in">
                  ${escapeAttr(r.pinyin)}
                </div>`
              : ""
          }

          ${
            r.type === "cloze"
              ? `<div class="mt-6 pt-5 border-t border-white/10">
                  <p class="text-xs text-gold/90 font-bold mb-2">Kho từ vựng:</p>
                  <div class="flex flex-wrap gap-2">
                    ${r.wordBank
                      .map((word) => {
                        const isUsed = Object.values(reading.userClozeAnswers).includes(word);
                        return `
                          <button type="button" data-word-chip="${escapeAttr(word)}" class="reading-word-chip ${
                            isUsed ? "is-used" : ""
                          }" ${reading.checked ? "disabled" : ""}>
                            <span class="hanzi">${escapeAttr(word)}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                </div>`
              : `<div class="mt-6 pt-5 border-t border-white/10">
                  <p class="hanzi text-lg font-bold text-paper mb-3">${escapeAttr(r.question)}</p>
                  <div class="grid sm:grid-cols-2 gap-3">
                    ${r.options
                      .map((opt, idx) => {
                        const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
                        let btnClass = "qa-option-btn";
                        if (reading.userQaSelection === idx) btnClass += " is-selected";
                        if (reading.checked) {
                          if (idx === r.correctIndex) btnClass += " is-correct";
                          else if (reading.userQaSelection === idx) btnClass += " is-wrong";
                        }
                        return `
                          <button type="button" data-qa-idx="${idx}" class="${btnClass}" ${
                            reading.checked ? "disabled" : ""
                          }>
                            <span class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold shrink-0">${letter}</span>
                            <span class="hanzi text-base flex-1 min-w-0">${escapeAttr(opt)}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                </div>`
          }

          <div class="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
            ${
              !reading.checked
                ? `<button type="button" data-action="reading-check" class="bg-vermillion hover:bg-vermillion/90 text-white font-semibold py-2.5 px-6 rounded-xl text-xs sm:text-sm transition">
                    Kiểm tra đáp án
                  </button>`
                : `<div class="flex-1 flex flex-col gap-2">
                    <p class="text-xs font-bold ${reading.isCorrect ? "text-emerald-400" : "text-red-400"}">
                      ${reading.isCorrect ? "✓ Hoàn thành chính xác!" : "✗ Chưa chính xác!"}
                    </p>
                    <div class="p-3 rounded-xl bg-white/[0.03] text-xs text-paper/80 leading-relaxed">
                      <b>Dịch nghĩa:</b> ${escapeAttr(r.translation)}
                    </div>
                  </div>`
            }
          </div>
        </article>

        <div class="flex items-center justify-between pt-2">
          <button type="button" data-action="reading-prev" class="glass-card px-4 py-2 rounded-xl text-xs font-semibold ${
            safeIndex === 0 ? "opacity-30 pointer-events-none" : ""
          }">Bài trước</button>
          <span class="text-xs text-paper/50">Bài ${safeIndex + 1} / ${list.length}</span>
          <button type="button" data-action="reading-next" class="glass-card px-4 py-2 rounded-xl text-xs font-semibold ${
            safeIndex === list.length - 1 ? "opacity-30 pointer-events-none" : ""
          }">Bài tiếp theo</button>
        </div>
      </div>
    `;
  }
}
