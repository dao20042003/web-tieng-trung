/**
 * HSK Lexis – Pure-Hanzi 20-Question Quiz View (js/views/quizView.js)
 * - Tách bạch hoàn toàn pha "answering" (thuần Hán tự, không lộ Pinyin/nghĩa) và pha "explained"
 * - Thuần tầng hiển thị, không gọi localStorage hay tự gắn listener
 */

import { escapeAttr, createTopicSelectHtml } from "./viewUtils.js";

export class QuizView {
  _highlightAnswerInSentence(fullCn, answer) {
    if (!fullCn || !answer) return escapeAttr(fullCn || "");
    const idx = fullCn.indexOf(answer);
    if (idx === -1) return escapeAttr(fullCn);
    const before = escapeAttr(fullCn.slice(0, idx));
    const after = escapeAttr(fullCn.slice(idx + answer.length));
    return `${before}<span class="text-gold font-bold underline underline-offset-4 decoration-gold/60">${escapeAttr(answer)}</span>${after}`;
  }

  _renderAnsweringChoicesHtml(choiceHanziList) {
    return choiceHanziList
      .map((hanzi, idx) => {
        const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
        const safeAttr = escapeAttr(hanzi || "");
        return `
          <button type="button" data-choice="${safeAttr}" class="hanzi-choice-btn">
            <span class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold shrink-0 text-paper/80">${letter}</span>
            <div class="flex-1 min-w-0">
              <span class="hanzi text-2xl sm:text-3xl font-medium text-paper">${safeAttr}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  _renderExplainedChoicesHtml(choiceHanziList, answerState, explanation) {
    return choiceHanziList
      .map((hanzi, idx) => {
        const letter = ["A", "B", "C", "D"][idx] || String(idx + 1);
        const detail = explanation.choicesByHanzi?.[hanzi] || { hanzi, pinyin: "", meaning: "" };
        let btnClass = "hanzi-choice-btn";
        if (hanzi === explanation.answer) {
          btnClass += answerState.isCorrect ? " is-correct" : " flash-correct";
        } else if (hanzi === answerState.selectedHanzi && !answerState.isCorrect) {
          btnClass += " is-wrong";
        }

        return `
          <button type="button" class="${btnClass}" disabled>
            <span class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold shrink-0 text-paper/80">${letter}</span>
            <div class="flex-1 min-w-0">
              <span class="hanzi text-2xl sm:text-3xl font-medium text-paper">${escapeAttr(hanzi)}</span>
              <div class="text-[11px] text-paper/55 mt-0.5 animate-fade-in">
                <span class="text-gold font-medium">${escapeAttr(detail.pinyin)}</span>${
                  detail.meaning ? ` · <span>${escapeAttr(detail.meaning)}</span>` : ""
                }
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  _renderExplanationBannerHtml(answerState, explanation, isLastQuestion) {
    const speakText = escapeAttr(
      explanation.type === "cloze" ? explanation.fullCn : explanation.targetWord.hanzi
    );

    return `
      <div class="mt-6 pt-5 border-t border-white/10 animate-fade-in" data-quiz-phase="explained">
        <div class="rounded-2xl p-4 border transition ${
          answerState.isCorrect
            ? "border-emerald-500/50 bg-emerald-500/10"
            : "border-vermillion/50 bg-vermillion/10"
        }">
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <i data-lucide="${answerState.isCorrect ? "check-circle" : "alert-circle"}" class="w-5 h-5 ${
                answerState.isCorrect ? "text-emerald-400" : "text-vermillion"
              }"></i>
              <span class="text-sm font-bold ${
                answerState.isCorrect ? "text-emerald-400" : "text-vermillion"
              }">
                ${
                  answerState.isCorrect
                    ? "Chính xác!"
                    : `Chưa đúng! Đáp án đúng: ${escapeAttr(explanation.answer)}`
                }
              </span>
            </div>

            <button
              id="quiz-btn-speak-explain"
              type="button"
              data-speak-explain="${speakText}"
              class="glass px-3 py-1 rounded-xl text-xs text-gold hover:border-gold/50 transition flex items-center gap-1"
            >
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
              <span>Nghe lại</span>
            </button>
          </div>

          <div class="mt-2 text-left">
            ${
              explanation.type === "cloze"
                ? `<p class="hanzi text-xl font-medium text-paper">${this._highlightAnswerInSentence(explanation.fullCn, explanation.answer)}</p>
                   <p class="text-xs text-gold font-medium mt-1">${escapeAttr(explanation.sentencePinyin)}</p>
                   <p class="text-xs text-paper/80 mt-0.5">${escapeAttr(explanation.sentenceVietnamese)}</p>`
                : `<div class="flex items-baseline gap-2">
                     <span class="hanzi text-3xl font-bold text-gold">${escapeAttr(explanation.targetWord.hanzi)}</span>
                     <span class="text-sm font-semibold text-gold/90">${escapeAttr(explanation.targetWord.pinyin)}</span>
                   </div>
                   <p class="text-xs text-paper/80 mt-1">${escapeAttr(explanation.targetWord.meaning)}</p>`
            }
          </div>

          <button id="quiz-btn-next" type="button" class="w-full mt-4 bg-vermillion hover:bg-vermillion/90 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition">
            <span>${isLastQuestion ? "Hoàn thành & Xem kết quả" : "Câu tiếp theo"}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }

  render(
    container,
    {
      quiz = null,
      quizType = "cloze",
      topics = [],
      selectedTopic = "all",
      isHsk4 = false,
      levelName = "HSK 1",
    } = {}
  ) {
    if (!container) return;

    if (!quiz || !quiz.items.length) {
      container.innerHTML = `<div class="max-w-md mx-auto glass-card rounded-3xl p-8 text-center text-paper/50">Không đủ dữ liệu câu hỏi cho cấp độ này.</div>`;
      return;
    }

    if (quiz.done) {
      const pct = Math.round((quiz.correct / quiz.items.length) * 100);
      let evaluation = "Cần rèn luyện thêm khả năng nhận diện chữ Hán nhé.";
      let evalColor = "text-vermillion";
      if (pct >= 90) {
        evaluation = "Xuất sắc! Khả năng nhận diện mặt chữ Hán tuyệt vời!";
        evalColor = "text-emerald-400";
      } else if (pct >= 70) {
        evaluation = "Khá tốt! Bạn đã nắm vững chữ Hán của cấp độ này.";
        evalColor = "text-gold";
      } else if (pct >= 50) {
        evaluation = "Đạt mức cơ bản, hãy ôn tập thêm để phản xạ nhạy bén hơn.";
        evalColor = "text-amber-300";
      }

      container.innerHTML = `
        <div class="max-w-xl mx-auto glass-card rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden">
          <div class="seal hanzi text-2xl mx-auto mb-3">测</div>
          <h2 class="text-2xl font-bold">Hoàn thành Trắc nghiệm Hán tự!</h2>
          <p class="text-xs text-paper/50 mt-1 uppercase tracking-wider">${escapeAttr(levelName)} · ${quiz.items.length} câu hỏi</p>

          <div class="my-6 py-5 border-y border-white/10 flex justify-around items-center">
            <div>
              <p class="text-xs text-paper/50">Đúng</p>
              <p class="text-3xl font-bold mt-1 text-gold">${quiz.correct} / ${quiz.items.length}</p>
            </div>
            <div class="h-10 w-px bg-white/10"></div>
            <div>
              <p class="text-xs text-paper/50">Độ chính xác</p>
              <p class="text-3xl font-bold mt-1 text-emerald-400">${pct}%</p>
            </div>
          </div>

          <p class="text-sm font-medium ${evalColor} mb-6">${evaluation}</p>

          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button id="quiz-btn-retry" type="button" class="flex-1 bg-vermillion/90 hover:bg-vermillion text-white rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Làm lượt mới
            </button>
            ${
              quiz.wrongList.length > 0
                ? `<button id="quiz-btn-review" type="button" class="flex-1 glass-card border-amber-500/40 text-amber-300 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition">
                    <i data-lucide="book-marked" class="w-4 h-4"></i> Ôn lại ${quiz.wrongList.length} câu sai
                  </button>`
                : ""
            }
          </div>
        </div>
      `;
      return;
    }

    const q = quiz.items[quiz.index];
    const isExplained = quiz.phase === "explained" && Boolean(quiz.explanation);
    const progressPct = Math.round(((quiz.index + 1) / quiz.items.length) * 100);
    const isLastQuestion = quiz.index + 1 >= quiz.items.length;

    container.innerHTML = `
      <div class="max-w-2xl mx-auto" data-quiz-state="${quiz.phase}">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          ${createTopicSelectHtml({ topics, selectedTopic, isHsk4, extraClass: "text-xs py-1.5" })}

          <div class="flex rounded-xl glass p-0.5 border border-white/10 text-xs">
            <button type="button" data-type="cloze" class="quiz-type-btn px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
              quizType === "cloze"
                ? "bg-white/15 text-white font-medium shadow-sm"
                : "text-paper/60 hover:text-paper"
            }">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
              <span>Điền câu Hán tự</span>
            </button>
            <button type="button" data-type="listen" class="quiz-type-btn px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
              quizType === "listen"
                ? "bg-white/15 text-white font-medium shadow-sm"
                : "text-paper/60 hover:text-paper"
            }">
              <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
              <span>Nghe chọn Hán tự</span>
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs text-paper/60 mb-2">
          <span>Câu ${quiz.index + 1} / ${quiz.items.length}</span>
          <span class="text-gold font-medium">${quiz.correct} câu đúng</span>
        </div>
        <div class="progress-bar mb-5">
          <span style="width: ${progressPct}%"></span>
        </div>

        <div class="glass-card rounded-3xl p-6 sm:p-8 relative">
          <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
            <span class="text-xs uppercase tracking-wider text-gold/80 font-bold">
              ${q.type === "cloze" ? "Điền từ vào câu chữ Hán" : "Nghe âm thanh và chọn chữ Hán"}
            </span>
            <span class="text-[11px] text-paper/45 font-medium">
              ${isExplained ? "Đã mở giải thích" : "Thuần chữ Hán"}
            </span>
          </div>

          ${
            q.type === "cloze"
              ? `<div class="py-6 px-2 text-center">
                  <div class="hanzi text-2xl sm:text-3xl font-medium leading-relaxed text-paper">
                    ${escapeAttr(q.promptCn).replace(
                      /\[ ____ \]|____/g,
                      `<span class="inline-block px-3 py-0.5 mx-1 border-b-2 border-dashed border-gold text-gold font-bold">____</span>`
                    )}
                  </div>
                </div>`
              : `<div class="py-6 flex flex-col items-center justify-center text-center">
                  <button id="quiz-speaker-big" type="button" class="listening-speaker-btn hover:scale-105 active:scale-95 transition" title="Bấm để nghe phát âm">
                    <i data-lucide="volume-2" class="w-12 h-12 text-gold"></i>
                  </button>
                  <p class="text-xs text-paper/50 mt-3">Bấm vào biểu tượng loa để nghe phát âm</p>
                </div>`
          }

          <div class="grid sm:grid-cols-2 gap-3 mt-4">
            ${
              isExplained
                ? this._renderExplainedChoicesHtml(
                    q.choiceHanziList,
                    quiz.answerState,
                    quiz.explanation
                  )
                : this._renderAnsweringChoicesHtml(q.choiceHanziList)
            }
          </div>

          ${
            isExplained
              ? this._renderExplanationBannerHtml(
                  quiz.answerState,
                  quiz.explanation,
                  isLastQuestion
                )
              : ""
          }
        </div>
      </div>
    `;
  }
}
