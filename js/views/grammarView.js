/**
 * HSK Lexis – Grammar & Confusion Comparisons View (js/views/grammarView.js)
 * - Sử dụng DocumentFragment để render nhanh 70 cấu trúc ngữ pháp & 10 cặp so sánh
 * - Thuần tầng hiển thị, dùng chung ô tìm kiếm chính duy nhất (#search-input)
 */

import { escapeAttr } from "./viewUtils.js";

export class GrammarView {
  render(
    container,
    {
      parts = [],
      totalGrammarCount = 0,
      totalComparisonCount = 0,
      filteredGrammars = [],
      filteredComparisons = [],
      partId = "all",
      showComparisons = false,
      activeQuery = "",
    } = {}
  ) {
    if (!container) return;

    container.innerHTML = `
      <div class="space-y-5">
        <div class="glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
          <div class="flex flex-wrap gap-3 items-center justify-between">
            <div class="flex items-center gap-2 text-xs text-paper/65">
              <i data-lucide="filter" class="w-4 h-4 text-gold"></i>
              <span>${
                activeQuery
                  ? `Đang lọc theo từ khóa trên thanh tìm kiếm chính: <strong class="text-gold">"${escapeAttr(activeQuery)}"</strong>`
                  : "Gõ vào ô tìm kiếm phía trên hoặc chọn nhóm ngữ pháp bên dưới"
              }</span>
              ${
                activeQuery
                  ? `<button type="button" data-grammar-clear-query class="text-xs text-vermillion hover:underline ml-1 font-semibold">Xóa lọc</button>`
                  : ""
              }
            </div>

            <button type="button" id="grammar-toggle-compare" class="shrink-0 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border transition ${
              showComparisons
                ? "bg-violet-500/25 border-violet-400/60 text-violet-200 shadow-sm"
                : "glass border-white/15 text-paper/80 hover:border-violet-400/40"
            }">
              <i data-lucide="git-compare" class="w-4 h-4 text-violet-400"></i>
              <span>Bảng so sánh dễ nhầm (${totalComparisonCount})</span>
            </button>
          </div>

          <div class="${showComparisons ? "hidden" : "flex"} items-center gap-1.5 flex-wrap">
            <button type="button" data-grammar-part="all" class="grammar-part-pill rounded-xl px-3 py-1.5 text-xs ${
              partId === "all" ? "is-active" : ""
            }">
              Tất cả (${totalGrammarCount})
            </button>
            ${parts
              .map(
                (p) => `
                <button type="button" data-grammar-part="${escapeAttr(p.id)}" class="grammar-part-pill rounded-xl px-3 py-1.5 text-xs ${
                  partId === p.id ? "is-active" : ""
                }" title="${escapeAttr(p.name)}">
                  ${escapeAttr(p.short)}
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div id="grammar-results-container"></div>
      </div>
    `;

    const resultsContainer = container.querySelector("#grammar-results-container");
    if (!resultsContainer) return;

    if (showComparisons) {
      if (!filteredComparisons.length) {
        resultsContainer.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-paper/50 text-sm">Không tìm thấy cặp so sánh phù hợp với "${escapeAttr(activeQuery)}".</div>`;
        return;
      }

      resultsContainer.innerHTML = `
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-sm sm:text-base font-bold text-violet-300 flex items-center gap-2">
            <i data-lucide="git-compare" class="w-4 h-4"></i> Phần 11: Bảng so sánh các cấu trúc dễ nhầm
          </h3>
          <span class="text-xs text-paper/40">${filteredComparisons.length} cặp so sánh</span>
        </div>
        <div id="grammar-compare-grid" class="grid md:grid-cols-2 gap-4"></div>
      `;

      const cmpGrid = resultsContainer.querySelector("#grammar-compare-grid");
      const frag = document.createDocumentFragment();
      for (const c of filteredComparisons) {
        const article = document.createElement("article");
        article.className = "grammar-comparison-card flex flex-col gap-3";
        article.innerHTML = `
          <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
            <h4 class="hanzi text-base sm:text-lg font-bold text-gold">${escapeAttr(c.pair)}</h4>
          </div>
          <div class="grid sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <p class="hanzi text-sm font-bold text-emerald-300">${escapeAttr(c.itemA.label)}</p>
              <p class="text-xs text-paper/80 mt-1 leading-relaxed">${escapeAttr(c.itemA.desc)}</p>
              <div class="mt-2 pt-2 border-t border-white/5 flex items-start justify-between gap-2">
                <p class="hanzi text-xs text-paper/90">${escapeAttr(c.itemA.example)}</p>
                <button type="button" data-speak-text="${escapeAttr(c.itemA.example)}" class="shrink-0 p-1 rounded-lg hover:bg-white/10 text-gold" title="Nghe ví dụ">
                  <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
            <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <p class="hanzi text-sm font-bold text-sky-300">${escapeAttr(c.itemB.label)}</p>
              <p class="text-xs text-paper/80 mt-1 leading-relaxed">${escapeAttr(c.itemB.desc)}</p>
              <div class="mt-2 pt-2 border-t border-white/5 flex items-start justify-between gap-2">
                <p class="hanzi text-xs text-paper/90">${escapeAttr(c.itemB.example)}</p>
                <button type="button" data-speak-text="${escapeAttr(c.itemB.example)}" class="shrink-0 p-1 rounded-lg hover:bg-white/10 text-gold" title="Nghe ví dụ">
                  <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          </div>
        `;
        frag.appendChild(article);
      }
      cmpGrid?.appendChild(frag);
      return;
    }

    if (!filteredGrammars.length) {
      resultsContainer.innerHTML = `<div class="glass-card rounded-2xl p-8 text-center text-paper/50 text-sm">Không tìm thấy cấu trúc ngữ pháp nào phù hợp với "${escapeAttr(activeQuery)}".</div>`;
      return;
    }

    resultsContainer.innerHTML = `
      <div class="mb-3 flex items-center justify-between text-xs text-paper/50">
        <span>Hiển thị <strong class="text-gold">${filteredGrammars.length}</strong> / ${totalGrammarCount} cấu trúc ngữ pháp</span>
      </div>
      <div id="grammar-cards-grid" class="grid lg:grid-cols-2 gap-4"></div>
    `;

    const cardsGrid = resultsContainer.querySelector("#grammar-cards-grid");
    const fragment = document.createDocumentFragment();

    for (const g of filteredGrammars) {
      const article = document.createElement("article");
      article.className = "glass-card p-5 flex flex-col justify-between gap-4";
      article.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <span class="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-paper/60">${escapeAttr(g.part)}</span>
          </div>
          <h3 class="text-base sm:text-lg font-bold text-paper leading-snug">${escapeAttr(g.title)}</h3>
          <p class="text-xs sm:text-sm text-paper/75">${escapeAttr(g.meaning)}</p>

          <div class="grammar-formula-box">
            <p class="text-[10px] uppercase tracking-wider text-gold/80 font-bold mb-1">Công thức</p>
            <p class="hanzi text-sm sm:text-base font-semibold text-gold">${escapeAttr(g.formula)}</p>
          </div>

          <p class="text-xs text-paper/65 leading-relaxed">
            <strong class="text-amber-300">Lưu ý:</strong> ${escapeAttr(g.note)}
          </p>

          <div class="space-y-2 pt-1">
            ${(g.examples || [])
              .map(
                (ex) => `
              <div class="grammar-example-row flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="hanzi text-sm sm:text-base font-medium text-paper">${escapeAttr(ex.zh)}</p>
                  <p class="text-xs text-gold/80 mt-0.5 font-mono">${escapeAttr(ex.pinyin)}</p>
                  <p class="text-xs text-paper/65 mt-0.5">${escapeAttr(ex.vi)}</p>
                </div>
                <button type="button" data-speak-text="${escapeAttr(ex.zh)}" class="shrink-0 p-2 rounded-xl bg-white/5 hover:bg-gold/20 text-gold transition" title="Nghe phát âm">
                  <i data-lucide="volume-2" class="w-4 h-4"></i>
                </button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="pt-3 border-t border-white/10 flex items-center justify-end">
          <button type="button" data-practice-grammar="${g.id}" class="bg-vermillion/90 hover:bg-vermillion text-white rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-1.5 transition shadow-md">
            <span>Luyện đặt câu mẫu này</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;
      fragment.appendChild(article);
    }

    cardsGrid?.appendChild(fragment);
  }
}
