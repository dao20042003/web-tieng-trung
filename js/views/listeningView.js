/**
 * HSK Lexis – Listening Practice View (js/views/listeningView.js)
 * - Thuần tầng hiển thị cho bài Luyện nghe 20 câu không trùng, tốc độ 0.8x / 1.0x / 1.2x
 * - Không gọi localStorage, không gắn chồng event listener khi re-render
 */

import { escapeAttr, createTopicSelectHtml } from "./viewUtils.js";

export class ListeningView {
  setPlayingState(container, isPlaying) {
    const speakerEl = container?.querySelector("#listen-main-speaker");
    if (speakerEl) {
      speakerEl.classList.toggle("is-playing", Boolean(isPlaying));
    }
  }

  render(
    container,
    {
      listening = null,
      topics = [],
      selectedTopic = "all",
      isHsk4 = false,
    } = {}
  ) {
    if (!container) return;

    if (!listening || !listening.items.length) {
      container.innerHTML = `<div class="max-w-md mx-auto glass-card rounded-3xl p-8 text-center text-paper/50">Không đủ dữ liệu từ vựng cho cấp độ này.</div>`;
      return;
    }

    if (listening.done) {
      const pct = Math.round((listening.correct / listening.items.length) * 100);
      container.innerHTML = `
        <div class="max-w-xl mx-auto glass-card rounded-3xl p-8 text-center">
          <div class="seal hanzi text-2xl mx-auto mb-3">听</div>
          <h2 class="text-2xl font-bold">Hoàn thành bài Luyện nghe!</h2>
          <div class="my-6 py-5 border-y border-white/10 flex justify-around">
            <div>
              <p class="text-xs text-paper/50">Điểm số</p>
              <p class="text-3xl font-bold mt-1 text-sky-400">${listening.correct} / ${listening.items.length}</p>
            </div>
            <div>
              <p class="text-xs text-paper/50">Độ chính xác</p>
              <p class="text-3xl font-bold mt-1 text-emerald-400">${pct}%</p>
            </div>
          </div>
          <button type="button" id="listen-retry-btn" class="bg-vermillion text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-vermillion/90 transition">
            Luyện vòng mới
          </button>
        </div>
      `;
      return;
    }

    const q = listening.items[listening.index];
    const progressPct = Math.round(((listening.index + 1) / listening.items.length) * 100);

    container.innerHTML = `
      <div class="max-w-2xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          ${createTopicSelectHtml({ topics, selectedTopic, isHsk4, extraClass: "text-xs py-1.5" })}
          <div class="flex items-center gap-3 text-xs text-paper/60">
            <span>Câu ${listening.index + 1} / ${listening.items.length}</span>
            <span class="text-sky-400 font-medium">${listening.correct} câu đúng</span>
          </div>
        </div>
        <div class="progress-bar mb-6">
          <span style="width: ${progressPct}%"></span>
        </div>

        <div class="glass-card rounded-3xl p-6 sm:p-8 text-center">
          <div class="py-6 flex flex-col items-center justify-center">
            <button type="button" id="listen-main-speaker" class="listening-speaker-btn ${listening.isPlaying ? "is-playing" : ""}" title="Nghe phát âm">
              <i data-lucide="volume-2" class="w-12 h-12 text-gold"></i>
            </button>
            <p class="text-xs text-paper/50 mt-3">Bấm vào biểu tượng loa để nghe phát âm</p>
          </div>

          <div class="flex justify-center gap-2 mb-6">
            <button type="button" data-speed="0.8" class="speed-btn ${listening.speed === 0.8 ? "is-active" : ""}">0.8x Chậm</button>
            <button type="button" data-speed="1.0" class="speed-btn ${listening.speed === 1.0 ? "is-active" : ""}">1.0x Chuẩn</button>
            <button type="button" data-speed="1.2" class="speed-btn ${listening.speed === 1.2 ? "is-active" : ""}">1.2x Nhanh</button>
          </div>

          <div class="grid sm:grid-cols-2 gap-3 text-left">
            ${q.choices
              .map((w, idx) => {
                const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
                let btnClass = "listen-choice-btn";
                if (listening.answered) {
                  if (w.id === q.word.id) {
                    btnClass += listening.isCorrect ? " is-correct" : " flash-correct";
                  } else if (w.id === listening.selectedId && !listening.isCorrect) {
                    btnClass += " is-wrong";
                  }
                }
                return `
                  <button type="button" data-listen-choice="${w.id}" class="${btnClass}" ${listening.answered ? "disabled" : ""}>
                    <span class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold shrink-0 text-paper/80">${letter}</span>
                    <div class="flex-1 min-w-0">
                      <p class="text-base sm:text-lg font-medium text-paper line-clamp-1">${escapeAttr(w.meaning)}</p>
                      ${
                        listening.answered
                          ? `<p class="hanzi text-sm text-gold mt-0.5">${escapeAttr(w.hanzi)} (${escapeAttr(w.pinyin)})</p>`
                          : ""
                      }
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            listening.answered
              ? `<button type="button" id="listen-next-btn" class="w-full mt-6 bg-vermillion hover:bg-vermillion/90 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition">
                  <span>${listening.index + 1 >= listening.items.length ? "Hoàn thành & Xem kết quả" : "Câu tiếp theo"}</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>`
              : ""
          }
        </div>
      </div>
    `;
  }
}
