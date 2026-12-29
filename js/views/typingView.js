/**
 * HSK Lexis – 2D Arcade Mini-Game View: "Thần Bút & Phi Đao" (js/views/typingView.js)
 * - Thuần tầng hiển thị (Sảnh game, Sàn đấu 60FPS, Tổng kết Thắng/Thua)
 * - Tuyệt đối không gọi localStorage hay gắn chồng event listener trong render()
 */

import { escapeAttr } from "./viewUtils.js";
import { normalizePinyinRaw } from "../models/storage.js";

export class TypingView {
  getPandaLobbyWarriorSvg() {
    return `
      <svg viewBox="0 0 320 240" class="w-full h-auto max-h-56 mx-auto drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mtnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#334155" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0.2"/>
          </linearGradient>
          <linearGradient id="bladeGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#ffffff"/>
          </linearGradient>
        </defs>
        <polygon points="20,190 90,90 160,190" fill="url(#mtnGrad)"/>
        <polygon points="120,190 200,70 280,190" fill="url(#mtnGrad)"/>
        <polygon points="80,105 90,90 100,105 90,112" fill="#e2e8f0"/>
        <polygon points="188,85 200,70 212,85 200,94" fill="#e2e8f0"/>
        <line x1="60" y1="80" x2="60" y2="200" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
        <polygon points="60,82 110,98 60,114" fill="#ef4444"/>
        <text x="72" y="103" fill="#ffffff" font-size="12" font-family="'Noto Sans SC', serif" font-weight="bold">武</text>
        <ellipse cx="190" cy="165" rx="36" ry="32" fill="#1e293b"/>
        <circle cx="190" cy="158" r="24" fill="#f8fafc"/>
        <ellipse cx="190" cy="118" r="28" fill="#f8fafc"/>
        <circle cx="168" cy="98" r="10" fill="#0f172a"/>
        <circle cx="212" cy="98" r="10" fill="#0f172a"/>
        <ellipse cx="178" cy="118" rx="8" ry="11" fill="#0f172a" transform="rotate(-15 178 118)"/>
        <ellipse cx="202" cy="118" rx="8" ry="11" fill="#0f172a" transform="rotate(15 202 118)"/>
        <circle cx="180" cy="117" r="2.8" fill="#ffffff"/>
        <circle cx="200" cy="117" r="2.8" fill="#ffffff"/>
        <ellipse cx="190" cy="128" rx="4.5" ry="3.5" fill="#0f172a"/>
        <path d="M 186 132 Q 190 135 194 132" stroke="#0f172a" stroke-width="2" fill="none"/>
        <polygon points="140,102 190,62 240,102" fill="#b45309"/>
        <polygon points="142,100 190,64 238,100" fill="#d97706"/>
        <line x1="145" y1="98" x2="235" y2="98" stroke="#92400e" stroke-width="1.5"/>
        <line x1="155" y1="88" x2="225" y2="88" stroke="#92400e" stroke-width="1.5"/>
        <line x1="170" y1="76" x2="210" y2="76" stroke="#92400e" stroke-width="1.5"/>
        <circle cx="190" cy="62" r="3" fill="#ef4444"/>
        <path d="M 172 136 C 160 148, 140 155, 125 150 C 135 160, 155 158, 175 142 Z" fill="#ef4444"/>
        <ellipse cx="230" cy="148" rx="8" ry="14" fill="#0f172a" transform="rotate(-40 230 148)"/>
        <polygon points="234,142 278,132 242,148" fill="url(#bladeGlow)"/>
        <polygon points="234,142 274,134 240,146" fill="#e0f2fe"/>
        <circle cx="278" cy="132" r="3.5" fill="#38bdf8"/>
        <line x1="278" y1="124" x2="278" y2="140" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="270" y1="132" x2="286" y2="132" stroke="#ffffff" stroke-width="1.5"/>
      </svg>
    `;
  }

  getPandaLobbyScholarSvg() {
    return `
      <svg viewBox="0 0 320 240" class="w-full h-auto max-h-56 mx-auto drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lanternGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
        <polygon points="20,105 75,65 130,105" fill="#78350f"/>
        <polygon points="15,103 75,60 135,103" fill="#f8fafc"/>
        <rect x="35" y="105" width="80" height="90" fill="#451a03"/>
        <rect x="48" y="118" width="26" height="34" fill="#fef08a" opacity="0.85" rx="3"/>
        <line x1="61" y1="118" x2="61" y2="152" stroke="#78350f" stroke-width="1.5"/>
        <line x1="48" y1="135" x2="74" y2="135" stroke="#78350f" stroke-width="1.5"/>
        <line x1="115" y1="102" x2="115" y2="115" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="115" cy="126" r="16" fill="rgba(245, 158, 11, 0.25)"/>
        <ellipse cx="115" cy="126" rx="9" ry="12" fill="url(#lanternGlow)"/>
        <line x1="115" y1="138" x2="115" y2="148" stroke="#dc2626" stroke-width="1.5"/>
        <path d="M 120 70 Q 155 45, 180 55 Q 210 65, 230 45" stroke="#451a03" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <circle cx="160" cy="50" r="5" fill="#f472b6"/>
        <circle cx="180" cy="53" r="6" fill="#fbcfe8"/>
        <circle cx="205" cy="62" r="5" fill="#f472b6"/>
        <circle cx="225" cy="48" r="5.5" fill="#fbcfe8"/>
        <ellipse cx="195" cy="168" rx="38" ry="32" fill="#047857"/>
        <circle cx="195" cy="160" r="22" fill="#ecfdf5"/>
        <ellipse cx="195" cy="120" r="28" fill="#f8fafc"/>
        <circle cx="173" cy="100" r="10" fill="#0f172a"/>
        <circle cx="217" cy="100" r="10" fill="#0f172a"/>
        <ellipse cx="183" cy="120" rx="8" ry="11" fill="#0f172a" transform="rotate(-15 183 120)"/>
        <ellipse cx="207" cy="120" rx="8" ry="11" fill="#0f172a" transform="rotate(15 207 120)"/>
        <circle cx="185" cy="119" r="2.8" fill="#ffffff"/>
        <circle cx="205" cy="119" r="2.8" fill="#ffffff"/>
        <ellipse cx="195" cy="128" rx="4" ry="3" fill="#0f172a"/>
        <path d="M 191 133 Q 195 137 199 133" stroke="#0f172a" stroke-width="2" fill="none"/>
        <rect x="175" y="88" width="40" height="20" fill="#0f172a" rx="4"/>
        <circle cx="195" cy="94" r="3.5" fill="#10b981"/>
        <ellipse cx="156" cy="98" rx="18" ry="4.5" fill="#0f172a"/>
        <ellipse cx="234" cy="98" rx="18" ry="4.5" fill="#0f172a"/>
        <line x1="235" y1="175" x2="270" y2="92" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
        <rect x="265" y="85" width="8" height="12" fill="#d4a017" rx="2" transform="rotate(22 265 85)"/>
        <path d="M 270 85 C 274 72, 282 66, 278 60 C 268 70, 266 78, 270 85 Z" fill="#0f172a"/>
        <circle cx="278" cy="60" r="3" fill="#f59e0b"/>
        <circle cx="286" cy="56" r="2" fill="#d4a017"/>
        <circle cx="272" cy="50" r="1.5" fill="#f59e0b"/>
      </svg>
    `;
  }

  getPandaInGameWarriorSvg(isThrowing = false) {
    return `
      <svg viewBox="0 0 100 110" class="w-24 sm:w-28 h-auto drop-shadow-xl ${isThrowing ? "panda-throw-anim" : ""}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="inGameBladeGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#ffffff"/>
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="74" rx="22" ry="20" fill="#1e293b"/>
        <circle cx="50" cy="70" r="14" fill="#f8fafc"/>
        <ellipse cx="50" cy="44" r="18" fill="#f8fafc"/>
        <circle cx="36" cy="30" r="7" fill="#0f172a"/>
        <circle cx="64" cy="30" r="7" fill="#0f172a"/>
        <ellipse cx="43" cy="44" rx="5.5" ry="7.5" fill="#0f172a" transform="rotate(-15 43 44)"/>
        <ellipse cx="57" cy="44" rx="5.5" ry="7.5" fill="#0f172a" transform="rotate(15 57 44)"/>
        <circle cx="44" cy="43" r="2" fill="#ffffff"/>
        <circle cx="56" cy="43" r="2" fill="#ffffff"/>
        <ellipse cx="50" cy="51" rx="3" ry="2" fill="#0f172a"/>
        <polygon points="18,34 50,6 82,34" fill="#d97706"/>
        <line x1="24" y1="31" x2="76" y2="31" stroke="#92400e" stroke-width="1.5"/>
        <line x1="34" y1="23" x2="66" y2="23" stroke="#92400e" stroke-width="1.5"/>
        <circle cx="50" cy="6" r="2.5" fill="#ef4444"/>
        <path d="M 38 56 Q 30 65, 22 64 Q 32 70, 42 60 Z" fill="#ef4444"/>
        <g transform="${isThrowing ? "rotate(-25 72 60)" : "rotate(0 72 60)"}">
          <ellipse cx="72" cy="62" rx="5" ry="8" fill="#0f172a" transform="rotate(-30 72 62)"/>
          <polygon points="74,58 98,50 78,64" fill="url(#inGameBladeGlow)"/>
          <circle cx="98" cy="50" r="2.5" fill="#38bdf8"/>
        </g>
      </svg>
    `;
  }

  getPandaInGameScholarSvg(isCasting = false) {
    return `
      <svg viewBox="0 0 100 110" class="w-24 sm:w-28 h-auto drop-shadow-xl ${isCasting ? "panda-throw-anim" : ""}" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="74" rx="22" ry="20" fill="#047857"/>
        <circle cx="50" cy="70" r="14" fill="#ecfdf5"/>
        <ellipse cx="50" cy="44" r="18" fill="#f8fafc"/>
        <circle cx="36" cy="30" r="7" fill="#0f172a"/>
        <circle cx="64" cy="30" r="7" fill="#0f172a"/>
        <ellipse cx="43" cy="44" rx="5.5" ry="7.5" fill="#0f172a" transform="rotate(-15 43 44)"/>
        <ellipse cx="57" cy="44" rx="5.5" ry="7.5" fill="#0f172a" transform="rotate(15 57 44)"/>
        <circle cx="44" cy="43" r="2" fill="#ffffff"/>
        <circle cx="56" cy="43" r="2" fill="#ffffff"/>
        <ellipse cx="50" cy="51" rx="3" ry="2" fill="#0f172a"/>
        <rect x="36" y="22" width="28" height="14" fill="#0f172a" rx="3"/>
        <circle cx="50" cy="26" r="2.5" fill="#10b981"/>
        <ellipse cx="23" cy="29" rx="12" ry="3.5" fill="#0f172a"/>
        <ellipse cx="77" cy="29" rx="12" ry="3.5" fill="#0f172a"/>
        <g transform="${isCasting ? "rotate(-30 72 60)" : "rotate(0 72 60)"}">
          <line x1="68" y1="78" x2="88" y2="35" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M 88 35 C 92 24, 96 22, 94 16 C 88 22, 85 28, 88 35 Z" fill="#0f172a"/>
          <circle cx="94" cy="16" r="2.5" fill="#f59e0b"/>
        </g>
      </svg>
    `;
  }

  render(container, { typing, enabledLevelIds = [], singleLevelTopics = [] } = {}) {
    if (!container || !typing) return;

    if (typing.screen === "lobby") {
      this._renderLobby(container, typing, enabledLevelIds, singleLevelTopics);
    } else if (typing.screen === "victory" || typing.screen === "gameover") {
      this._renderEndGame(container, typing);
    } else {
      this._renderArena(container, typing);
    }
  }

  _renderLobby(container, t, enabledLevelIds, singleLevelTopics) {
    const isAllLevels = t.selectedLevels.length >= enabledLevelIds.length;
    const singleLvl = t.selectedLevels.length === 1 ? t.selectedLevels[0] : null;
    const isHsk4 = singleLvl === 4;
    const allLabel = isHsk4 ? "Tất cả bài HSK 4" : "Tất cả danh sách / chủ đề";

    container.innerHTML = `
      <div class="arcade-container flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-fade-in relative">
        <div class="arcade-moon"></div>
        <div class="arcade-snowground-back"></div>
        <div class="arcade-snowground"></div>

        <div class="arcade-sakura-layer">
          <div class="sakura-petal w-3 h-2 top-10 left-1/4" style="animation-duration: 6.5s; animation-delay: 0s;"></div>
          <div class="sakura-petal w-2.5 h-2 top-20 left-1/2" style="animation-duration: 8s; animation-delay: 2s;"></div>
          <div class="sakura-petal w-3 h-2.5 top-5 left-3/4" style="animation-duration: 7s; animation-delay: 4s;"></div>
          <div class="sakura-petal w-2 h-1.5 top-28 left-1/6" style="animation-duration: 9s; animation-delay: 1.5s;"></div>
        </div>

        <div class="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-xs text-gold/90 font-bold uppercase tracking-wider flex items-center gap-1 mr-1">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i> Nguồn từ:
            </span>
            <button type="button" class="game-pill rounded-xl px-3 py-1.5 text-xs font-semibold ${
              isAllLevels ? "is-active" : ""
            }" data-lobby-level="all">
              Tất cả HSK
            </button>
            ${enabledLevelIds
              .map(
                (lvl) => `
                <button type="button" class="game-pill rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  t.selectedLevels.includes(lvl) && !isAllLevels ? "is-active" : ""
                }" data-lobby-level="${lvl}">
                  HSK ${lvl}
                </button>
              `
              )
              .join("")}
            ${
              singleLvl && singleLevelTopics.length
                ? `<select id="arcade-topic-select" class="bg-ink border border-gold/40 text-paper rounded-xl px-2.5 py-1.5 text-xs outline-none focus:border-gold max-w-[220px] truncate" aria-label="Chọn danh sách từ vựng">
                    <option value="all" ${t.selectedTopic === "all" ? "selected" : ""}>${allLabel}</option>
                    ${singleLevelTopics
                      .map((l) => {
                        const label = isHsk4 ? l.name : l.cn ? `${l.name} (${l.cn})` : l.name;
                        return `<option value="${escapeAttr(l.id)}" ${
                          t.selectedTopic === l.id ? "selected" : ""
                        }>${escapeAttr(label)}</option>`;
                      })
                      .join("")}
                  </select>`
                : ""
            }
          </div>

          <div class="flex items-center gap-1 p-1 rounded-2xl bg-white/5 border border-white/10 text-xs">
            <button type="button" class="px-3 py-1.5 rounded-xl transition ${
              t.playMode === "stage"
                ? "bg-gold text-ink font-bold shadow-md"
                : "text-paper/60 hover:text-white"
            }" data-lobby-mode="stage">
              🚩 Theo màn (15 từ)
            </button>
            <button type="button" class="px-3 py-1.5 rounded-xl transition ${
              t.playMode === "endless"
                ? "bg-cyan-500 text-ink font-bold shadow-md"
                : "text-paper/60 hover:text-white"
            }" data-lobby-mode="endless">
              ∞ Vô hạn
            </button>
          </div>
        </div>

        <div class="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 my-auto py-4">
          <div class="lobby-split-card card-brush flex flex-col justify-between group" data-start-game="brush">
            <div>
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                  <span class="seal hanzi text-xs w-6 h-6 bg-amber-500 text-ink font-bold">笔</span>
                  <h3 class="text-xl sm:text-2xl font-black text-paper group-hover:text-gold transition">Thần Bút</h3>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="lobby-tag border-amber-400/40 text-amber-300">Nhớ nét chữ</span>
                  <span class="lobby-tag border-emerald-400/40 text-emerald-300">Chơi một tay</span>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-paper/70 font-medium">
                Viết chữ / Chọn nét để hạ chữ rơi từ trên trời xuống.
              </p>
              <div class="my-4 transform group-hover:scale-105 transition duration-300">
                ${this.getPandaLobbyScholarSvg()}
              </div>
            </div>
            <button type="button" class="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition">
              <i data-lucide="pen-tool" class="w-4 h-4"></i>
              <span>Vào Luyện Bút</span>
            </button>
          </div>

          <div class="lobby-split-card card-blade flex flex-col justify-between group" data-start-game="blade">
            <div>
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                  <span class="seal hanzi text-xs w-6 h-6 bg-sky-500 text-ink font-bold">刀</span>
                  <h3 class="text-xl sm:text-2xl font-black text-paper group-hover:text-sky-300 transition">Phi Đao</h3>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="lobby-tag border-sky-400/40 text-sky-300">Gõ pinyin</span>
                  <span class="lobby-tag border-purple-400/40 text-purple-300">Cần bàn phím</span>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-paper/70 font-medium">
                Gõ pinyin / chữ Hán để phóng đao tiêu diệt chữ trước khi chạm đất.
              </p>
              <div class="my-4 transform group-hover:scale-105 transition duration-300">
                ${this.getPandaLobbyWarriorSvg()}
              </div>
            </div>
            <button type="button" class="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition">
              <i data-lucide="zap" class="w-4 h-4"></i>
              <span>Vào Phóng Đao</span>
            </button>
          </div>
        </div>

        <div class="relative z-20 text-center text-[11px] text-paper/40 pb-1">
          Lấy cảm hứng từ game "Thần Bút & Phi Đao" Hanzii · Hỗ trợ cả bàn phím máy tính và màn hình cảm ứng
        </div>
      </div>
    `;
  }

  _renderArena(container, t) {
    const isBrush = t.gameMode === "brush";

    container.innerHTML = `
      <div id="arcade-play-arena" class="arcade-container flex flex-col justify-between p-3 sm:p-5 relative animate-fade-in">
        <div class="arcade-moon"></div>
        <div class="arcade-snowground-back"></div>
        <div class="arcade-snowground"></div>

        <div class="arcade-sakura-layer">
          <div class="sakura-petal w-3 h-2 top-8 left-1/4" style="animation-duration: 6.5s;"></div>
          <div class="sakura-petal w-2.5 h-2 top-16 left-1/2" style="animation-duration: 8s; animation-delay: 1.5s;"></div>
          <div class="sakura-petal w-3 h-2.5 top-4 left-3/4" style="animation-duration: 7s; animation-delay: 3s;"></div>
        </div>

        <div class="relative z-30 flex flex-col gap-2">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 sm:gap-3">
              <div class="glass px-3 py-1.5 rounded-xl flex items-center gap-1.5 border-gold/40">
                <span class="text-xs sm:text-sm font-bold text-gold">🏆 <span id="hud-score">${t.score}</span></span>
              </div>
              <div class="glass px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-paper/90 font-mono">
                🚩 <span id="hud-progress">${
                  t.playMode === "stage" ? `${t.progressCount} / ${t.targetTotal}` : `${t.progressCount} từ`
                }</span>
              </div>
              ${
                t.combo > 1
                  ? `<div class="combo-flame text-xs font-bold animate-pulse">
                      🔥 x<span id="hud-combo">${t.combo}</span>
                    </div>`
                  : ""
              }
            </div>

            <div class="flex items-center gap-2">
              <div class="glass px-2.5 py-1.5 rounded-xl flex items-center gap-1" title="Số mạng còn lại">
                ${[1, 2, 3]
                  .map((i) =>
                    i <= t.hearts
                      ? `<span class="text-sm text-red-500 animate-pulse">❤️</span>`
                      : `<span class="text-sm text-white/20">💔</span>`
                  )
                  .join("")}
              </div>

              <button type="button" id="btn-toggle-sound" class="glass p-2 rounded-xl text-paper/70 hover:text-white transition" title="Bật/Tắt âm thanh">
                <i data-lucide="${t.soundEnabled ? "volume-2" : "volume-x"}" class="w-4 h-4 text-gold"></i>
              </button>

              <button type="button" id="btn-toggle-pinyin" class="glass p-2 rounded-xl ${
                t.showPinyin ? "text-cyan-400 border-cyan-400/50 bg-cyan-400/10" : "text-paper/40"
              } transition" title="Bật/Tắt hiển thị Pinyin trên chữ">
                <i data-lucide="keyboard" class="w-4 h-4"></i>
              </button>

              <button type="button" id="btn-toggle-pause" class="glass p-2 rounded-xl text-paper/70 hover:text-white transition" title="Tạm dừng">
                <i data-lucide="${t.isPaused ? "play" : "pause"}" class="w-4 h-4"></i>
              </button>

              <button type="button" id="btn-exit-lobby" class="glass p-2 rounded-xl text-paper/50 hover:text-vermillion transition" title="Thoát về sảnh">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <div class="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div id="hud-progress-bar" class="h-full bg-gradient-to-r from-cyan-400 to-gold transition-all duration-300" style="width: ${
              t.playMode === "stage" ? (t.progressCount / Math.max(1, t.targetTotal)) * 100 : 100
            }%"></div>
          </div>
        </div>

        <div id="arcade-panda-sprite" class="arcade-panda-warrior pointer-events-none">
          ${
            t.gameMode === "blade"
              ? this.getPandaInGameWarriorSvg(t.isPandaThrowing)
              : this.getPandaInGameScholarSvg(t.isPandaThrowing)
          }
        </div>

        <div id="arcade-dynamic-layer" class="absolute inset-0 pointer-events-none z-20 overflow-hidden"></div>
        <div id="arcade-floating-container" class="absolute inset-0 pointer-events-none z-30 overflow-hidden"></div>

        <div id="arcade-input-container" class="arcade-input-dock mt-auto w-full px-1.5 sm:px-3 pb-1 sm:pb-2 z-35 flex justify-center">
          <div class="arcade-typing-bar-interactive ${isBrush ? "mode-brush" : "mode-blade"} flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 rounded-xl sm:rounded-2xl w-full max-w-lg shadow-2xl">
            <div id="arcade-target-badge" class="arcade-target-badge flex items-center gap-1 px-2 py-1 rounded-lg ${
              isBrush
                ? "bg-amber-500/20 border border-amber-400/40 text-amber-300"
                : "bg-sky-500/20 border border-sky-400/40 text-sky-300"
            } shrink-0 select-none whitespace-nowrap cursor-pointer" title="Mục tiêu hạ chữ">
              <span class="text-xs">🎯</span>
              <span id="brush-target-char" class="hanzi text-sm sm:text-base font-black text-white whitespace-nowrap leading-none tracking-wide">
                ${t.targetFallingWord ? escapeAttr(t.targetFallingWord.word.hanzi) : "---"}
              </span>
            </div>

            <input
              id="arcade-virtual-input"
              type="text"
              inputmode="text"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              enterkeyhint="go"
              placeholder="${isBrush ? "Gõ pinyin/chữ Hán/Space..." : "Gõ pinyin (vd: nihao)..."}"
              value="${escapeAttr(t.currentInput || "")}"
              class="bg-transparent border-none outline-none ${
                isBrush ? "text-amber-300" : "text-sky-300"
              } font-bold font-mono text-sm sm:text-base flex-1 min-w-0 placeholder:text-paper/40 placeholder:font-sans placeholder:text-xs"
            />

            <button
              id="arcade-clear-input-btn"
              type="button"
              class="${t.currentInput ? "" : "hidden"} p-1 rounded-lg text-paper/40 hover:text-white transition shrink-0"
              title="Xóa chữ"
            >
              <i data-lucide="x" class="w-3.5 h-3.5"></i>
            </button>

            ${
              isBrush
                ? `<button id="brush-btn-strike" type="button" class="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-ink font-extrabold px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm shadow-md transition flex items-center gap-1 shrink-0 active:scale-95 whitespace-nowrap" title="Hạ chữ mục tiêu (Space/Enter)">
                    <span>Hạ chữ</span>
                    <i data-lucide="zap" class="w-3 h-3"></i>
                  </button>`
                : `<button id="blade-btn-shoot" type="button" class="bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-ink font-extrabold px-2.5 sm:px-3 py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm shadow-md transition flex items-center gap-1 shrink-0 active:scale-95 whitespace-nowrap" title="Phóng phi đao (Enter)">
                    <span>Phóng</span>
                    <i data-lucide="zap" class="w-3 h-3"></i>
                  </button>`
            }
          </div>
        </div>

        ${
          t.isPaused
            ? `<div class="absolute inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                <div class="dict-card-dark p-6 sm:p-8 max-w-sm w-full text-center space-y-4 animate-scale-up">
                  <i data-lucide="pause-circle" class="w-12 h-12 text-gold mx-auto opacity-80"></i>
                  <h3 class="text-xl font-bold text-paper">Game đang tạm dừng</h3>
                  <p class="text-xs text-paper/60">Nghỉ tay một chút và tiếp tục rèn phản xạ nhé!</p>
                  <div class="flex gap-2.5 pt-2">
                    <button type="button" id="pause-btn-resume" class="flex-1 py-2.5 rounded-xl bg-gold hover:bg-gold/90 text-ink font-bold text-sm shadow-md transition">
                      Tiếp tục chơi
                    </button>
                    <button type="button" id="pause-btn-quit" class="flex-1 py-2.5 rounded-xl glass hover:border-vermillion/50 text-paper text-sm transition">
                      Về sảnh
                    </button>
                  </div>
                </div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  renderFrame(t) {
    const layer = document.getElementById("arcade-dynamic-layer");
    if (!layer || !t) return;

    const hudScore = document.getElementById("hud-score");
    if (hudScore) hudScore.textContent = String(t.score);
    const hudProgress = document.getElementById("hud-progress");
    if (hudProgress) {
      hudProgress.textContent =
        t.playMode === "stage" ? `${t.progressCount} / ${t.targetTotal}` : `${t.progressCount} từ`;
    }
    const hudBar = document.getElementById("hud-progress-bar");
    if (hudBar && t.playMode === "stage") {
      hudBar.style.width = `${(t.progressCount / Math.max(1, t.targetTotal)) * 100}%`;
    }

    const brushCharEl = document.getElementById("brush-target-char");
    if (brushCharEl) {
      brushCharEl.textContent = t.targetFallingWord ? t.targetFallingWord.word.hanzi : "---";
    }

    const currentInputNoTone = normalizePinyinRaw((t.currentInput || "").trim());
    let wordsHtml = "";

    for (const fw of t.fallingWords) {
      const pinyinNoTone = normalizePinyinRaw(fw.word.pinyin);
      const isMatchedPrefix =
        currentInputNoTone.length > 0 && pinyinNoTone.startsWith(currentInputNoTone);
      const isTarget = t.targetFallingWord && t.targetFallingWord.id === fw.id;

      wordsHtml += `
        <div class="arcade-falling-word ${isMatchedPrefix ? "is-prefix-matched" : ""} ${
          isTarget ? "is-primary-target" : ""
        }" style="left: ${fw.x}%; top: ${fw.y}px;">
          ${t.showPinyin ? `<span class="falling-pinyin">${escapeAttr(fw.word.pinyin)}</span>` : ""}
          <span class="falling-hanzi">${escapeAttr(fw.word.hanzi)}</span>
        </div>
      `;
    }

    let projectilesHtml = "";
    for (const p of t.projectiles) {
      const curX = p.startX + (p.targetX - p.startX) * p.progress;
      const curY = p.startY + (p.targetY - p.startY) * p.progress;
      const angle = Math.atan2(p.targetY - p.startY, (p.targetX - p.startX) * 7) * (180 / Math.PI);

      if (p.type === "blade") {
        projectilesHtml += `<div class="arcade-blade-projectile" style="left: ${curX}%; top: ${curY}px; transform: rotate(${angle}deg);"></div>`;
      } else {
        projectilesHtml += `<div class="arcade-brush-projectile" style="left: ${curX}%; top: ${curY}px;"></div>`;
      }
    }

    layer.innerHTML = wordsHtml + projectilesHtml;
  }

  spawnFloatingScoreTag(xPct, yPx, text, color) {
    const container =
      document.getElementById("arcade-floating-container") ||
      document.getElementById("arcade-play-arena");
    if (!container) return;

    const tagEl = document.createElement("div");
    tagEl.className = "arcade-floating-tag";
    tagEl.style.left = `${Math.max(10, Math.min(90, xPct))}%`;
    tagEl.style.top = `${Math.max(15, yPx)}px`;
    tagEl.style.color = color;

    const span = document.createElement("span");
    span.className =
      "text-xs sm:text-sm font-black drop-shadow-md font-mono px-2.5 py-1 rounded-full bg-slate-900/85 border border-white/20 whitespace-nowrap";
    span.textContent = text;
    tagEl.appendChild(span);
    container.appendChild(tagEl);

    let isRemoved = false;
    const cleanup = () => {
      if (isRemoved) return;
      isRemoved = true;
      if (tagEl.parentNode) tagEl.remove();
    };
    tagEl.addEventListener("animationend", cleanup, { once: true });
    setTimeout(cleanup, 900);
  }

  _renderEndGame(container, t) {
    const isVictory = t.screen === "victory";

    container.innerHTML = `
      <div class="arcade-container flex items-center justify-center p-4 sm:p-6 relative animate-fade-in">
        <div class="arcade-moon"></div>
        <div class="arcade-snowground-back"></div>
        <div class="arcade-snowground"></div>

        <div class="dict-card-dark p-6 sm:p-8 max-w-lg w-full text-center relative z-30 shadow-2xl space-y-5 animate-scale-up border ${
          isVictory ? "border-gold/50" : "border-vermillion/50"
        }">
          <div class="seal hanzi text-3xl mx-auto mb-1 ${
            isVictory ? "bg-gold text-ink" : "bg-vermillion text-white"
          }">
            ${isVictory ? "胜" : "败"}
          </div>

          <div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-paper">
              ${isVictory ? "Chiến Thắng Tuyệt Vời!" : "Trận Chiến Kết Thúc!"}
            </h2>
            <p class="text-xs text-paper/60 mt-1 uppercase tracking-wider font-semibold">
              ${isVictory ? `Đã hạ gục trọn vẹn ${t.targetTotal} chữ rơi` : "Đã hết 3 mạng sống"}
            </p>
          </div>

          <div class="grid grid-cols-3 gap-2 py-4 border-y border-white/10">
            <div class="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
              <p class="text-[10px] uppercase text-paper/40 font-semibold">Điểm số</p>
              <p class="text-xl sm:text-2xl font-black text-gold mt-0.5">${t.score}</p>
            </div>
            <div class="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
              <p class="text-[10px] uppercase text-paper/40 font-semibold">Đã hạ gục</p>
              <p class="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">${t.clearedWords.length}</p>
            </div>
            <div class="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
              <p class="text-[10px] uppercase text-paper/40 font-semibold">Kỷ lục Combo</p>
              <p class="text-xl sm:text-2xl font-black text-orange-400 mt-0.5">🔥 ${t.maxCombo}</p>
            </div>
          </div>

          ${
            t.missedWords.length
              ? `
              <div class="text-left space-y-2 max-h-36 overflow-y-auto pr-1">
                <p class="text-[11px] uppercase tracking-wider text-vermillion font-bold">
                  Các từ bị lọt cần ôn lại (${t.missedWords.length}):
                </p>
                <div class="space-y-1.5">
                  ${t.missedWords
                    .slice(0, 6)
                    .map(
                      (w) => `
                      <div class="bg-white/[0.02] p-2 rounded-lg border border-white/5 flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2">
                          <span class="hanzi text-sm font-bold text-paper">${escapeAttr(w.hanzi)}</span>
                          <span class="font-mono text-gold">${escapeAttr(w.pinyin)}</span>
                          <span class="text-paper/60">${escapeAttr(w.meaning)}</span>
                        </div>
                        <button type="button" class="flash-speaker-btn w-6 h-6 shrink-0" data-arcade-speak="${escapeAttr(w.hanzi)}" title="Nghe">
                          <i data-lucide="volume-2" class="w-3 h-3 text-gold"></i>
                        </button>
                      </div>
                    `
                    )
                    .join("")}
                </div>
              </div>`
              : `<p class="text-xs text-emerald-400 font-semibold">Phản xạ chuẩn xác 100%! Không bỏ lọt bất kỳ từ vựng nào.</p>`
          }

          <div class="grid grid-cols-2 gap-3 pt-2">
            <button type="button" id="endgame-btn-replay" class="py-2.5 rounded-xl bg-gold hover:bg-gold/90 text-ink font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Chơi lại</span>
            </button>
            <button type="button" id="endgame-btn-lobby" class="py-2.5 rounded-xl glass hover:border-gold/50 text-paper font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-1.5">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
              <span>Về sảnh game</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
