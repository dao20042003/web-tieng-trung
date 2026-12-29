/**
 * HSK Lexis – Study Vocabulary List & Lesson Passages View (js/views/listView.js)
 * - Sử dụng DocumentFragment + Chunk Pagination (45 từ/lần) giúp render mượt <10ms cho HSK 3 (492 từ) & HSK 4 (891 từ)
 * - Cập nhật O(1) riêng nút "Đã thuộc" mà không vẽ lại danh sách
 * - Hiển thị Bài khóa & Đáp án HSK 4 và Modal thêm từ mới HSK 4 (thuần DOM, không gọi localStorage)
 */

import {
  escapeAttr,
  createTopicSelectHtml,
  renderWordExamplesHtml,
  refreshIcons,
} from "./viewUtils.js";

export class ListView {
  createVocabRowElement(word, isMastered) {
    const itemEl = document.createElement("div");
    itemEl.className = "glass-card px-4 py-3 rounded-2xl flex items-start gap-3.5 transition group";
    itemEl.id = `vocab-row-${word.id}`;
    const safeHanzi = escapeAttr(word.hanzi || "");
    const examplesHtml = renderWordExamplesHtml(word, { mode: "study" });

    itemEl.innerHTML = `
      <button type="button" data-action="speak" data-text="${safeHanzi}" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 hover:bg-gold/20 text-gold transition mt-0.5" title="Nghe phát âm">
        <i data-lucide="volume-2" class="w-4 h-4"></i>
      </button>
      <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-baseline gap-2">
          <span class="hanzi text-2xl font-bold leading-none text-paper">${safeHanzi}</span>
          <span class="text-xs sm:text-sm text-gold font-medium">${escapeAttr(word.pinyin || "")}</span>
          ${
            word.pos
              ? `<span class="text-[11px] px-1.5 py-0.5 rounded bg-white/10 text-paper/60">${escapeAttr(word.pos)}</span>`
              : ""
          }
        </div>
        <p class="text-xs sm:text-sm text-paper/70 mt-1 line-clamp-2">${escapeAttr(word.meaning || "")}</p>
        ${examplesHtml}
      </div>
      <button type="button" data-action="toggle-master" data-id="${word.id}" class="master-badge text-xs rounded-full px-3.5 py-1.5 border transition shrink-0 mt-0.5 ${
        isMastered
          ? "border-emerald-500/60 bg-emerald-950/40 text-emerald-300 font-medium"
          : "border-white/15 text-paper/50 hover:border-gold/40 hover:text-paper"
      }">
        ${isMastered ? "Đã thuộc" : "Chưa thuộc"}
      </button>
    `;
    return itemEl;
  }

  appendChunk(container, words, masteredSet, { totalCount = 0, nextRenderedCount = 0, chunkSize = 45 } = {}) {
    const listContainer = container?.querySelector("#study-vocab-container");
    if (!listContainer || !words.length) return;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      fragment.appendChild(this.createVocabRowElement(word, masteredSet.has(word.id)));
    }
    listContainer.appendChild(fragment);

    const visibleCountEl = container.querySelector("#study-visible-count");
    if (visibleCountEl) visibleCountEl.textContent = String(nextRenderedCount);

    const wrapEl = container.querySelector("#study-load-more-wrap");
    const labelEl = container.querySelector("#btn-load-more-label");
    if (nextRenderedCount >= totalCount) {
      wrapEl?.classList.add("hidden");
    } else if (labelEl) {
      labelEl.textContent = `Tải thêm ${Math.min(chunkSize, totalCount - nextRenderedCount)} từ nữa...`;
    }
  }

  updateMasteredBadge(container, wordId, isMastered) {
    const row = container?.querySelector(`#vocab-row-${wordId}`);
    const btn = row?.querySelector('[data-action="toggle-master"]');
    if (!btn) return;
    btn.textContent = isMastered ? "Đã thuộc" : "Chưa thuộc";
    btn.className = `master-badge text-xs rounded-full px-3.5 py-1.5 border transition shrink-0 mt-0.5 ${
      isMastered
        ? "border-emerald-500/60 bg-emerald-950/40 text-emerald-300 font-medium"
        : "border-white/15 text-paper/50 hover:border-gold/40 hover:text-paper"
    }`;
  }

  render(
    container,
    {
      topics = [],
      selectedTopic = "all",
      filterStatus = "all",
      isHsk4 = false,
      subMode = "vocab",
      words = [],
      visibleWords = [],
      masteredSet = new Set(),
      chunkSize = 45,
      passages = [],
      passageShowPinyin = true,
      passageShowVi = true,
    } = {}
  ) {
    if (!container) return;

    const currentCount = visibleWords.length;
    const totalCount = words.length;

    const subModeTabsHtml =
      passages.length > 0
        ? `<div class="flex rounded-xl glass p-0.5 border border-white/10 text-xs">
            <button type="button" data-study-submode="vocab" class="px-3 py-1.5 rounded-lg transition ${
              subMode === "vocab"
                ? "bg-vermillion text-white font-semibold shadow-sm"
                : "text-paper/60 hover:text-paper"
            }">Từ vựng (${totalCount})</button>
            <button type="button" data-study-submode="passages" class="px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              subMode === "passages"
                ? "bg-amber-500 text-ink font-bold shadow-sm"
                : "text-amber-300/80 hover:text-amber-200"
            }"><i data-lucide="book-open-check" class="w-3.5 h-3.5"></i> Bài khóa & Đáp án (${passages.length})</button>
          </div>`
        : "";

    const quickAddBtnHtml = isHsk4
      ? `<button type="button" data-action="open-hsk4-quick-add" class="bg-gold/90 hover:bg-gold text-ink font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1 transition">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Nhập dữ liệu mới
        </button>`
      : "";

    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex flex-wrap items-center gap-2">
          ${createTopicSelectHtml({ topics, selectedTopic, isHsk4 })}
          ${
            subMode === "vocab"
              ? `<select id="study-status-select" class="study-status-dropdown bg-ink border border-white/15 text-paper rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-gold/60 transition" aria-label="Lọc trạng thái">
                  <option value="all" ${filterStatus === "all" ? "selected" : ""}>Tất cả từ</option>
                  <option value="learning" ${filterStatus === "learning" ? "selected" : ""}>Chưa thuộc</option>
                  <option value="mastered" ${filterStatus === "mastered" ? "selected" : ""}>Đã thuộc</option>
                </select>`
              : ""
          }
          ${subModeTabsHtml}
        </div>

        <div class="flex items-center gap-2.5">
          ${quickAddBtnHtml}
          <div id="study-count-summary" class="text-xs text-paper/50 font-medium">
            ${
              subMode === "passages"
                ? `<span class="text-amber-300 font-bold">${passages.length}</span> bài khóa`
                : `Hiển thị <span id="study-visible-count" class="text-gold font-bold">${currentCount}</span> / ${totalCount} từ`
            }
          </div>
        </div>
      </div>

      ${
        subMode === "passages"
          ? this._renderPassagesHtml(passages, passageShowPinyin, passageShowVi)
          : `
            <div id="study-vocab-container" class="grid gap-2.5"></div>
            <div id="study-load-more-wrap" class="mt-6 text-center ${currentCount < totalCount ? "" : "hidden"}">
              <button type="button" data-action="load-more-words" class="glass-card hover:border-gold/60 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-gold inline-flex items-center gap-2 transition shadow-lg">
                <i data-lucide="chevron-down" class="w-4 h-4"></i>
                <span id="btn-load-more-label">Tải thêm ${Math.min(chunkSize, totalCount - currentCount)} từ nữa...</span>
              </button>
            </div>
          `
      }
    `;

    if (subMode === "vocab") {
      const listContainer = container.querySelector("#study-vocab-container");
      if (listContainer) {
        if (visibleWords.length === 0) {
          listContainer.innerHTML = `<div class="p-8 text-center text-paper/50 glass-card rounded-2xl">Không tìm thấy từ vựng nào khớp bộ lọc.</div>`;
        } else {
          const fragment = document.createDocumentFragment();
          for (let i = 0; i < visibleWords.length; i++) {
            const word = visibleWords[i];
            fragment.appendChild(this.createVocabRowElement(word, masteredSet.has(word.id)));
          }
          listContainer.appendChild(fragment);
        }
      }
    }
  }

  _renderPassagesHtml(passages, showPinyin, showVi) {
    return `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4 p-3 rounded-2xl glass border border-white/10">
        <div class="flex items-center gap-2 text-xs">
          <button type="button" data-action="passage-toggle-pinyin" class="px-3 py-1.5 rounded-xl border transition ${
            showPinyin
              ? "border-gold/60 bg-gold/15 text-gold font-semibold"
              : "border-white/15 text-paper/60"
          }">Pinyin: ${showPinyin ? "Hiện" : "Ẩn"}</button>
          <button type="button" data-action="passage-toggle-vi" class="px-3 py-1.5 rounded-xl border transition ${
            showVi
              ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300 font-semibold"
              : "border-white/15 text-paper/60"
          }">Dịch nghĩa: ${showVi ? "Hiện" : "Ẩn"}</button>
        </div>
        <span class="text-xs text-paper/50">Bấm biểu tượng loa để nghe từng câu hoặc cả bài</span>
      </div>

      <div class="space-y-5">
        ${passages
          .map((p, pIdx) => {
            const fullText = (p.lines || []).map((l) => l.hanzi).join(" ");
            return `
              <article class="glass-card rounded-2xl p-4 sm:p-6 space-y-4">
                <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-white/10">
                  <div>
                    <h3 class="text-base sm:text-lg font-bold text-gold">${escapeAttr(p.title)}</h3>
                    ${
                      p.context
                        ? `<p class="text-sm hanzi text-paper/90 mt-1.5">${escapeAttr(p.context)}</p>`
                        : ""
                    }
                    ${
                      showVi && p.contextVi
                        ? `<p class="text-xs text-paper/60 italic mt-0.5">${escapeAttr(p.contextVi)}</p>`
                        : ""
                    }
                  </div>
                  <button type="button" data-action="speak" data-text="${escapeAttr(fullText)}" class="shrink-0 glass hover:border-gold/60 text-gold px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition">
                    <i data-lucide="volume-2" class="w-4 h-4"></i> Nghe cả bài
                  </button>
                </div>

                <div class="space-y-3">
                  ${(p.lines || [])
                    .map(
                      (line) => `
                        <div class="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3">
                          <button type="button" data-action="speak" data-text="${escapeAttr(line.hanzi || "")}" class="mt-0.5 w-8 h-8 rounded-full bg-white/5 hover:bg-gold/20 text-gold flex items-center justify-center shrink-0 transition" title="Nghe câu này">
                            <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                          </button>
                          <div class="flex-1 min-w-0">
                            ${
                              line.speaker
                                ? `<span class="inline-block text-[11px] font-bold text-amber-300 mb-0.5">${escapeAttr(line.speaker)}:</span>`
                                : ""
                            }
                            <p class="hanzi text-base sm:text-lg text-paper leading-relaxed">${escapeAttr(line.hanzi || "")}</p>
                            ${
                              showPinyin && line.pinyin
                                ? `<p class="text-xs sm:text-sm text-gold/85 mt-1">${escapeAttr(line.pinyin)}</p>`
                                : ""
                            }
                            ${
                              showVi && line.vi
                                ? `<p class="text-xs sm:text-sm text-paper/70 mt-1">${escapeAttr(line.vi)}</p>`
                                : ""
                            }
                          </div>
                        </div>
                      `
                    )
                    .join("")}
                </div>

                ${
                  p.questions && p.questions.length
                    ? `<div class="pt-3 border-t border-white/10 space-y-2.5">
                        <p class="text-xs uppercase tracking-wider text-gold/80 font-bold">Câu hỏi & Đáp án</p>
                        ${p.questions
                          .map(
                            (q, qIdx) => `
                              <div class="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <p class="text-xs sm:text-sm text-paper/90 hanzi">${escapeAttr(q.question)}</p>
                                <div class="flex items-center gap-2 shrink-0">
                                  <span id="passage-ans-${pIdx}-${qIdx}" class="hidden text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/40 px-2.5 py-1 rounded-lg">
                                    Đáp án: ${escapeAttr(q.answer)}${q.answerText ? ` (${escapeAttr(q.answerText)})` : ""}
                                  </span>
                                  <button type="button" data-toggle-ans="passage-ans-${pIdx}-${qIdx}" class="glass hover:border-gold/50 text-xs text-gold px-3 py-1 rounded-lg transition">
                                    Xem đáp án
                                  </button>
                                </div>
                              </div>
                            `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  openHsk4QuickAddModal({
    lessons = [],
    selectedTopic = "all",
    hasCustom = false,
    onParse,
    onSave,
    onClearCustom,
  } = {}) {
    const existingModal = document.getElementById("hsk4-quick-add-modal");
    if (existingModal) existingModal.remove();

    const modal = document.createElement("div");
    modal.id = "hsk4-quick-add-modal";
    modal.className =
      "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto";
    modal.innerHTML = `
      <div class="w-full max-w-2xl bg-[#18120e] border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
        <div class="flex items-center justify-between pb-3 border-b border-white/10">
          <div>
            <p class="text-[11px] uppercase tracking-wider text-gold font-bold">Mở rộng HSK 4 mỗi ngày</p>
            <h3 class="text-lg sm:text-xl font-bold text-paper">Thêm từ vựng / bài học mới</h3>
          </div>
          <button type="button" id="hsk4-modal-close" class="p-2 rounded-xl text-paper/60 hover:text-white hover:bg-white/10 transition" aria-label="Đóng">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs text-paper/70 mb-1.5 font-medium">Chọn đích đến</label>
            <select id="hsk4-target-lesson" class="w-full bg-ink border border-white/15 text-paper rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-gold/60">
              <option value="__new__">+ Tạo bài học mới</option>
              ${lessons
                .map(
                  (l) =>
                    `<option value="${escapeAttr(l.id)}" ${l.id === selectedTopic ? "selected" : ""}>${escapeAttr(l.name)}</option>`
                )
                .join("")}
            </select>
          </div>
          <div id="hsk4-new-lesson-fields">
            <label class="block text-xs text-paper/70 mb-1.5 font-medium">Tên bài mới (VD: Bài mở rộng - Ngày 30/12)</label>
            <input id="hsk4-new-lesson-title" type="text" placeholder="Bài ${lessons.length + 1}: ..." class="w-full bg-white/5 border border-white/15 text-paper rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-gold/60" />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label class="text-xs text-paper/70 font-medium">Dán danh sách từ (mỗi dòng 1 từ hoặc JSON)</label>
            <span id="hsk4-parse-preview" class="text-xs text-gold font-semibold">0 từ hợp lệ</span>
          </div>
          <textarea id="hsk4-quick-input" rows="7" placeholder="Định dạng đơn giản (mỗi dòng 1 từ):&#10;安排 | ānpái | đgt. | sắp xếp, bố trí&#10;坚持 | jiānchí | đgt. | kiên trì&#10;&#10;Hoặc dán JSON mảng:&#10;[{&quot;hanzi&quot;:&quot;安排&quot;,&quot;pinyin&quot;:&quot;ānpái&quot;,&quot;pos&quot;:&quot;đgt.&quot;,&quot;meaning&quot;:&quot;sắp xếp&quot;}]" class="w-full bg-white/5 border border-white/15 text-paper rounded-2xl p-3 text-xs sm:text-sm font-mono outline-none focus:border-gold/60"></textarea>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
          <div>
            ${
              hasCustom
                ? `<button type="button" id="hsk4-clear-custom" class="text-xs text-vermillion hover:underline">Xóa dữ liệu tự thêm</button>`
                : `<span class="text-[11px] text-paper/45">Lưu tự động qua StorageModel (custom_hsk4_data)</span>`
            }
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="hsk4-modal-cancel" class="glass px-4 py-2 rounded-xl text-xs sm:text-sm text-paper/70 hover:text-white transition">Hủy</button>
            <button type="button" id="hsk4-modal-save" class="bg-gold hover:bg-amber-400 text-ink font-bold px-4 py-2 rounded-xl text-xs sm:text-sm transition shadow">Lưu & Cập nhật ngay</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    refreshIcons();

    const targetSelect = modal.querySelector("#hsk4-target-lesson");
    const newTitleWrap = modal.querySelector("#hsk4-new-lesson-fields");
    const newTitleInput = modal.querySelector("#hsk4-new-lesson-title");
    const textarea = modal.querySelector("#hsk4-quick-input");
    const previewEl = modal.querySelector("#hsk4-parse-preview");

    const toggleNewFields = () => {
      const isNew = targetSelect.value === "__new__";
      newTitleWrap.classList.toggle("opacity-40", !isNew);
      newTitleInput.disabled = !isNew;
    };
    toggleNewFields();

    const closeModal = () => modal.remove();

    modal.addEventListener("change", (e) => {
      if (e.target === targetSelect) toggleNewFields();
    });

    modal.addEventListener("input", (e) => {
      if (e.target === textarea && typeof onParse === "function") {
        try {
          const parsed = onParse(textarea.value);
          const total = (parsed.words || []).length;
          previewEl.textContent = `${total} từ hợp lệ${parsed.passages?.length ? ` + ${parsed.passages.length} bài khóa` : ""}`;
          previewEl.className = "text-xs text-emerald-400 font-semibold";
        } catch {
          previewEl.textContent = "Lỗi cú pháp JSON";
          previewEl.className = "text-xs text-vermillion font-semibold";
        }
      }
    });

    modal.addEventListener("click", (e) => {
      if (
        e.target === modal ||
        e.target.closest("#hsk4-modal-close") ||
        e.target.closest("#hsk4-modal-cancel")
      ) {
        closeModal();
        return;
      }

      if (e.target.closest("#hsk4-clear-custom") && typeof onClearCustom === "function") {
        if (onClearCustom()) closeModal();
        return;
      }

      if (e.target.closest("#hsk4-modal-save") && typeof onSave === "function") {
        const ok = onSave({
          rawInput: textarea.value,
          targetLessonId: targetSelect.value,
          newLessonTitle: newTitleInput.value,
        });
        if (ok) closeModal();
      }
    });
  }
}
