/**
 * HSK Lexis – 3D Flip Flashcard View (js/views/flashcardView.js)
 * - Mặt trước (.flip-front): CHỈ hiển thị Hán tự lớn + nút loa (ẩn hoàn toàn Pinyin & nghĩa tiếng Việt)
 * - Mặt sau (.flip-back): Hiển thị Hán tự, Pinyin, nghĩa tiếng Việt, câu ví dụ & nút loa
 * - Thuần tầng hiển thị, không gọi localStorage hay gắn chồng listener
 */

import {
  escapeAttr,
  createTopicSelectHtml,
  renderWordExamplesHtml,
} from "./viewUtils.js";

export class FlashcardView {
  toggleFlip(container, isFlipped) {
    const cardEl = container?.querySelector("#flash-card-element");
    if (cardEl) {
      cardEl.classList.toggle("is-flipped", Boolean(isFlipped));
    }
  }

  render(
    container,
    {
      topics = [],
      selectedTopic = "all",
      isHsk4 = false,
      words = [],
      index = 0,
      isFlipped = false,
      isMastered = false,
    } = {}
  ) {
    if (!container) return;

    if (!words.length) {
      container.innerHTML = `
        <div class="max-w-md mx-auto glass-card rounded-3xl p-8 text-center text-paper/60">
          <p>Không có thẻ từ vựng nào khớp bộ lọc.</p>
        </div>
      `;
      return;
    }

    const safeIndex = index >= words.length ? 0 : index;
    const currentWord = words[safeIndex];

    container.innerHTML = `
      <div class="max-w-xl mx-auto">
        <div class="flex items-center justify-between gap-3 mb-4">
          ${createTopicSelectHtml({ topics, selectedTopic, isHsk4, extraClass: "flex-1 text-xs py-1.5" })}
          <span class="text-xs text-paper/50 font-mono font-medium">${safeIndex + 1} / ${words.length}</span>
        </div>

        <div class="flip-scene">
          <div id="flash-card-element" class="flip-card ${isFlipped ? "is-flipped" : ""}">
            <!-- Mặt trước (Front): Chỉ chữ Hán to và nút loa (KHÔNG lộ Pinyin) -->
            <div class="flip-face flip-front select-none">
              <div class="flex-1 flex flex-col items-center justify-center w-full">
                <p class="hanzi text-6xl sm:text-7xl font-bold tracking-wide text-center text-paper drop-shadow-md">${escapeAttr(currentWord.hanzi)}</p>
                <button type="button" id="flash-speak-front" class="flash-speaker-btn mt-6" title="Nghe phát âm">
                  <i data-lucide="volume-2" class="w-5 h-5 text-gold"></i>
                </button>
              </div>
              <p class="text-xs text-paper/40 mt-auto pt-4 flex items-center gap-1.5 tracking-wide">
                <i data-lucide="rotate-cw" class="w-3.5 h-3.5 opacity-60"></i> Nhấn để lật xem Pinyin & Nghĩa
              </p>
            </div>

            <!-- Mặt sau (Back): Hán tự nhỏ, Pinyin vàng, Nghĩa tiếng Việt, Ví dụ, Nút loa -->
            <div class="flip-face flip-back select-none">
              <div class="flex-1 flex flex-col items-center justify-center w-full text-center">
                <p class="hanzi text-3xl sm:text-4xl text-paper/70 font-medium mb-1">${escapeAttr(currentWord.hanzi)}</p>
                <p class="text-lg sm:text-xl text-gold font-bold mb-2 tracking-wide">${escapeAttr(currentWord.pinyin)}</p>
                <p class="text-xl sm:text-2xl font-bold text-paper max-w-md leading-snug">${escapeAttr(currentWord.meaning)}</p>
                <button type="button" id="flash-speak-back" class="flash-speaker-btn mt-4" title="Nghe phát âm">
                  <i data-lucide="volume-2" class="w-5 h-5 text-gold"></i>
                </button>
                ${renderWordExamplesHtml(currentWord, { mode: "flash" })}
              </div>
              <p class="text-xs text-paper/40 mt-auto pt-3 flex items-center gap-1.5 tracking-wide">
                <i data-lucide="rotate-cw" class="w-3.5 h-3.5 opacity-60"></i> Nhấn để lật lại mặt trước
              </p>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between mt-6 gap-3">
          <button type="button" id="flash-btn-prev" class="glass-card rounded-xl px-5 py-2.5 text-xs sm:text-sm font-medium hover:border-gold/50 transition">
            Trước
          </button>
          <button type="button" id="flash-btn-master" class="rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition ${
            isMastered ? "bg-emerald-800 text-emerald-100" : "bg-vermillion text-white"
          }">
            ${isMastered ? "Đã thuộc" : "Đánh dấu thuộc"}
          </button>
          <button type="button" id="flash-btn-next" class="glass-card rounded-xl px-5 py-2.5 text-xs sm:text-sm font-medium hover:border-gold/50 transition">
            Sau
          </button>
        </div>
      </div>
    `;
  }
}
