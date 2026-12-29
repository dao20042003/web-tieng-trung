/**
 * HSK Lexis – Home & Global Shell View (js/views/homeView.js)
 * - Render màn hình Chủ đề / Bài học HSK, thẻ KPI thống kê, danh sách cấp độ Sidebar/Drawer
 * - Tối ưu lưới chủ đề lớn bằng DocumentFragment, tuyệt đối không gắn chồng listener hay gọi localStorage
 */

import { escapeAttr } from "./viewUtils.js";

export class HomeView {
  renderLevelList(dom, { levels = [], currentLevel = 1 } = {}) {
    const renderItems = (targetContainer) => {
      if (!targetContainer) return;
      targetContainer.innerHTML = levels
        .map((lvl) => {
          const isActive = lvl.id === currentLevel;
          const wordCount = lvl.totalWords || 0;
          return `
            <button type="button" data-level-id="${lvl.id}" class="w-full text-left glass-card rounded-xl px-3.5 py-2.5 text-xs sm:text-sm flex items-center justify-between transition ${
              isActive
                ? "border-gold/60 bg-white/10 text-white font-semibold shadow-sm"
                : "text-paper/70 hover:border-gold/30 hover:text-paper"
            }">
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full ${isActive ? "bg-gold" : "bg-white/20"}"></span>
                <span>${escapeAttr(lvl.name)}</span>
              </span>
              <span class="text-[11px] text-paper/40">${wordCount} từ</span>
            </button>
          `;
        })
        .join("");
    };

    renderItems(dom.levelList);
    renderItems(dom.levelListMobile);

    const summaryText =
      levels
        .map((lvl) => {
          const count = lvl.totalWords || 0;
          const shortName = String(lvl.name || `HSK ${lvl.id}`).replace(/\s*\([^)]*\)/g, "");
          return `${shortName} (${count} từ)`;
        })
        .join(" · ") + ".";

    if (dom.sidebarLevelsSummary) dom.sidebarLevelsSummary.textContent = summaryText;
    if (dom.mobileLevelsSummary) dom.mobileLevelsSummary.textContent = summaryText;
  }

  renderProgress(dom, { masteredCount = 0, totalWords = 0, levelName = "HSK 1" } = {}) {
    const percentage = totalWords ? Math.round((masteredCount / totalWords) * 100) : 0;
    const labelText = `${masteredCount} / ${totalWords}`;
    const widthStyle = `${percentage}%`;

    if (dom.levelProgressLabel) dom.levelProgressLabel.textContent = labelText;
    if (dom.levelProgressBar) dom.levelProgressBar.style.width = widthStyle;
    if (dom.mobileProgressLabel) dom.mobileProgressLabel.textContent = labelText;
    if (dom.mobileProgressBar) dom.mobileProgressBar.style.width = widthStyle;
    if (dom.mobileLevelBadge) dom.mobileLevelBadge.textContent = levelName;
  }

  render(
    container,
    {
      isHsk4 = false,
      totalWords = 0,
      masteredAll = 0,
      quizStats = {},
      listenStats = {},
      sentenceStats = {},
      typeStats = {},
      topicCards = [],
    } = {}
  ) {
    if (!container) return;

    const hsk4ActionBar = isHsk4
      ? `<div class="flex flex-wrap items-center justify-between gap-3 mb-5 p-3.5 rounded-2xl bg-gold/10 border border-gold/25">
          <div class="text-xs sm:text-sm text-paper/80">
            <span class="font-semibold text-gold">HSK 4 theo bài học</span> · Dữ liệu mở hỗ trợ thêm bài & từ mới mỗi ngày.
          </div>
          <button type="button" data-action="open-hsk4-quick-add" class="bg-gold hover:bg-amber-400 text-ink font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition shadow">
            <i data-lucide="plus" class="w-4 h-4"></i> Nhập dữ liệu mới
          </button>
        </div>`
      : "";

    container.innerHTML = `
      ${hsk4ActionBar}
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <div data-jump="study" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-gold/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium">Tổng từ vựng</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-paper">${totalWords}</p>
        </div>
        <div data-jump="study" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-gold/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium">Đã thuộc</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-gold">${masteredAll}</p>
        </div>
        <div data-jump="quiz" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-gold/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium">Trắc nghiệm</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-paper">${quizStats.lastScore == null ? "—" : quizStats.lastScore + "%"}</p>
        </div>
        <div data-jump="listening" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-sky-400/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium text-sky-400">Luyện nghe</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-sky-400">${listenStats.lastScore == null ? "—" : listenStats.lastScore + "%"}</p>
        </div>
        <div data-jump="sentence" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-emerald-400/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium text-emerald-400">Đặt câu</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-emerald-400">${sentenceStats.lastScore == null ? "—" : sentenceStats.lastScore + "%"}</p>
        </div>
        <div data-jump="typing" class="glass-card p-3.5 sm:p-4 cursor-pointer hover:border-amber-400/50 transition flex flex-col justify-between">
          <p class="text-[11px] text-paper/50 uppercase tracking-wider font-medium text-amber-400">Thần Bút Phi Đao</p>
          <p class="text-xl sm:text-2xl font-bold mt-1 text-amber-400">${typeStats.lastScore == null ? "—" : typeStats.lastScore + "%"}</p>
        </div>
      </div>

      <div id="home-topics-grid" class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4"></div>
    `;

    const gridEl = container.querySelector("#home-topics-grid");
    if (!gridEl) return;

    const fragment = document.createDocumentFragment();
    topicCards.forEach((card, idx) => {
      const topicNum = card.badge || String(idx + 1).padStart(2, "0");
      const topicBadgeClass = card.badge
        ? "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gold/15 text-gold border border-gold/30"
        : "text-xs font-mono text-gold/80 font-bold tracking-wider";

      const article = document.createElement("article");
      article.className = "glass-card p-5 flex flex-col justify-between group";
      article.innerHTML = `
        <div>
          <div class="flex justify-between items-start">
            <span class="${topicBadgeClass}">${escapeAttr(topicNum)}</span>
            <span class="text-xs text-paper/40">${card.total} từ</span>
          </div>
          <h3 class="hanzi text-xl font-bold mt-3 text-paper group-hover:text-gold transition">${escapeAttr(card.cn)}</h3>
          <p class="text-xs sm:text-sm text-paper/70 mt-1 line-clamp-1">${escapeAttr(card.name)}</p>

          <div class="progress-bar mt-4">
            <span style="width: ${card.pct}%"></span>
          </div>
          <p class="text-[11px] text-paper/40 mt-1.5">${card.done}/${card.total} đã thuộc (${card.pct}%)</p>
        </div>

        <div class="flex flex-wrap gap-2 mt-5 pt-3 border-t border-white/5">
          <button type="button" data-action="open-study" data-topic="${escapeAttr(card.id)}" class="flex-1 bg-vermillion/90 hover:bg-vermillion text-white rounded-xl py-2 text-xs font-semibold transition">
            Học từ
          </button>
          ${
            card.hasPassages
              ? `<button type="button" data-action="open-passages" data-topic="${escapeAttr(card.id)}" class="px-3 glass rounded-xl border-amber-400/30 hover:border-amber-400 text-amber-300 text-xs font-medium transition flex items-center gap-1" title="Bài khóa & Đáp án">
                  <i data-lucide="book-open-check" class="w-3.5 h-3.5"></i> Bài khóa
                </button>`
              : ""
          }
          <button type="button" data-action="open-flash" data-topic="${escapeAttr(card.id)}" class="px-3 glass rounded-xl hover:border-gold/40 text-paper/80 transition" title="Flashcard">
            <i data-lucide="layers" class="w-4 h-4"></i>
          </button>
          <button type="button" data-action="open-quiz" data-topic="${escapeAttr(card.id)}" class="px-3 glass rounded-xl hover:border-gold/40 text-paper/80 transition" title="Trắc nghiệm">
            <i data-lucide="list-checks" class="w-4 h-4"></i>
          </button>
          <button type="button" data-action="open-listening" data-topic="${escapeAttr(card.id)}" class="px-3 glass rounded-xl hover:border-sky-400 text-sky-400 transition" title="Luyện nghe">
            <i data-lucide="headphones" class="w-4 h-4"></i>
          </button>
        </div>
      `;
      fragment.appendChild(article);
    });

    gridEl.appendChild(fragment);
  }
}
