/**
 * HSK Lexis – Shared View Utilities & Pointer-Events Canvas Manager (js/views/viewUtils.js)
 * - Thuần tầng hiển thị (DOM & Canvas), tuyệt đối không truy cập localStorage
 */

export function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function refreshIcons() {
  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

export function showToast(toastContainer, message, type = "success") {
  if (!toastContainer) return;
  const toast = document.createElement("div");
  const safeType = type === "warning" || type === "error" ? type : "success";
  toast.className = `toast toast-${safeType}`;
  const iconName =
    safeType === "success"
      ? "check-circle"
      : safeType === "warning"
        ? "alert-triangle"
        : "alert-circle";
  const iconColor =
    safeType === "success"
      ? "text-emerald-400"
      : safeType === "warning"
        ? "text-amber-400"
        : "text-vermillion";
  toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4 shrink-0 ${iconColor}"></i><span class="text-xs sm:text-sm">${escapeAttr(message)}</span>`;
  toastContainer.appendChild(toast);
  refreshIcons();

  setTimeout(() => {
    toast.classList.add("toast-fadeout");
    setTimeout(() => toast.remove(), 320);
  }, 2600);
}

export function createTopicSelectHtml({
  topics = [],
  selectedTopic = "all",
  isHsk4 = false,
  extraClass = "",
} = {}) {
  const allLabel = isHsk4 ? "Tất cả bài HSK 4" : "Tất cả chủ đề";
  const options = [`<option value="all">${allLabel}</option>`]
    .concat(
      topics.map((t) => {
        const label = isHsk4 ? t.name : `${t.name} (${t.cn})`;
        return `<option value="${escapeAttr(t.id)}" ${t.id === selectedTopic ? "selected" : ""}>${escapeAttr(label)}</option>`;
      })
    )
    .join("");

  return `
    <select class="topic-dropdown bg-ink border border-white/15 text-paper rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-gold/60 transition ${extraClass}" aria-label="${isHsk4 ? "Lọc theo bài học" : "Lọc theo chủ đề"}">
      ${options}
    </select>
  `;
}

export function renderWordExamplesHtml(word, { mode = "study" } = {}) {
  const examples = Array.isArray(word?.examples) ? word.examples : [];
  if (!examples.length) return "";

  const renderRows = () =>
    examples
      .map((ex) => {
        const safeZh = escapeAttr(ex.zh || "");
        const speakAttr =
          mode === "dict"
            ? `data-dict-speak="${safeZh}"`
            : `data-action="speak" data-text="${safeZh}"`;
        return `
          <div class="word-example-item">
            <div class="min-w-0 flex-1 text-left">
              <p class="hanzi text-sm text-paper leading-snug">${escapeAttr(ex.zh || "")}</p>
              <p class="text-[11px] text-gold/85 font-mono mt-0.5">${escapeAttr(ex.pinyin || "")}</p>
              <p class="text-xs text-paper/65 mt-0.5">${escapeAttr(ex.vi || "")}</p>
            </div>
            <button type="button" ${speakAttr} class="word-example-speak-btn shrink-0" title="Nghe câu ví dụ">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `;
      })
      .join("");

  if (mode === "flash") {
    return `
      <div class="word-examples-flash w-full max-w-md mt-4 text-left">
        <p class="text-[10px] uppercase tracking-wider text-gold/80 font-bold mb-1.5">Ví dụ</p>
        <div class="space-y-1.5">${renderRows()}</div>
      </div>
    `;
  }

  if (mode === "dict") {
    return `
      <div class="pt-3 border-t border-white/10">
        <p class="text-xs uppercase tracking-wider text-paper/45 font-semibold mb-2">Ví dụ mẫu câu (${examples.length})</p>
        <div class="space-y-2">${renderRows()}</div>
      </div>
    `;
  }

  return `
    <details class="word-examples-details mt-2">
      <summary class="word-examples-summary">
        <span>Ví dụ (${examples.length})</span>
      </summary>
      <div class="space-y-1.5 mt-2">${renderRows()}</div>
    </details>
  `;
}

/**
 * Quản lý bảng vẽ Canvas bằng Pointer Events + touch-action: none + quadraticCurveTo
 * Tự động hủy listener cũ bằng AbortController, không bao giờ gắn chồng sự kiện.
 */
export class HandwritingCanvasManager {
  constructor() {
    this._mounts = new Map();
  }

  mountCanvas(canvasIdOrEl, options = {}) {
    const canvas =
      typeof canvasIdOrEl === "string"
        ? document.getElementById(canvasIdOrEl)
        : canvasIdOrEl;
    if (!canvas) return null;

    const mountKey = canvas.id || canvas;
    const prevMount = this._mounts.get(mountKey);
    if (prevMount) prevMount.destroy();

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const logicalSize = Number(options.logicalSize) || 280;
    const dpr = Math.min(
      typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
      2.5
    );
    canvas.width = Math.round(logicalSize * dpr);
    canvas.height = Math.round(logicalSize * dpr);
    canvas.style.touchAction = "none";

    const getStrokes = typeof options.getStrokes === "function" ? options.getStrokes : () => [];
    const setStrokes = typeof options.setStrokes === "function" ? options.setStrokes : () => {};
    const getGuideChar =
      typeof options.getGuideChar === "function" ? options.getGuideChar : () => "";
    const onStrokesChange =
      typeof options.onStrokesChange === "function" ? options.onStrokesChange : () => {};

    const controller = new AbortController();
    const { signal } = controller;

    let isDrawing = false;
    let activePointerId = null;
    let activeStroke = null;

    const redraw = () => {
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
    };

    const getLogicalPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || logicalSize;
      const height = rect.height || logicalSize;
      const x = Math.max(
        0,
        Math.min(logicalSize, ((e.clientX - rect.left) / width) * logicalSize)
      );
      const y = Math.max(
        0,
        Math.min(logicalSize, ((e.clientY - rect.top) / height) * logicalSize)
      );
      return { x, y };
    };

    const handlePointerDown = (e) => {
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
    };

    const handlePointerMove = (e) => {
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
    };

    const finalizeStroke = (e, isCancelled = false) => {
      if (!isDrawing) return;
      if (
        e &&
        typeof e.pointerId === "number" &&
        activePointerId !== null &&
        e.pointerId !== activePointerId
      ) {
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

      const strokes = [...getStrokes()];
      if (
        isCancelled &&
        activeStroke &&
        activeStroke.length <= 1 &&
        strokes[strokes.length - 1] === activeStroke
      ) {
        strokes.pop();
        setStrokes(strokes);
      }

      activePointerId = null;
      activeStroke = null;
      redraw();
      onStrokesChange(getStrokes().length, "stroke-end");
    };

    canvas.addEventListener("pointerdown", handlePointerDown, { signal });
    canvas.addEventListener("pointermove", handlePointerMove, { signal });
    canvas.addEventListener("pointerup", (e) => finalizeStroke(e, false), { signal });
    canvas.addEventListener("pointercancel", (e) => finalizeStroke(e, true), { signal });

    redraw();

    const handle = {
      redraw,
      getStrokeCount: () => getStrokes().length,
      undo: () => {
        const strokes = [...getStrokes()];
        if (!strokes.length) return 0;
        strokes.pop();
        setStrokes(strokes);
        redraw();
        onStrokesChange(strokes.length, "undo");
        return strokes.length;
      },
      clear: () => {
        setStrokes([]);
        redraw();
        onStrokesChange(0, "clear");
        return 0;
      },
      destroy: () => {
        controller.abort();
        if (this._mounts.get(mountKey) === handle) {
          this._mounts.delete(mountKey);
        }
      },
    };

    this._mounts.set(mountKey, handle);
    return handle;
  }

  getHandle(canvasId) {
    return this._mounts.get(canvasId) || null;
  }

  unmountAll() {
    for (const handle of this._mounts.values()) {
      handle.destroy();
    }
    this._mounts.clear();
  }
}
