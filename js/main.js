/**
 * HSK Lexis – ES Module Application Bootstrapper (js/main.js)
 * Kiến trúc MVC (Model – View – Controller) chuẩn ES Modules (<script type="module">)
 */

import { HSK_LEVELS, HSK1_TOPICS, HSK1_VOCAB } from "./data/hsk1.js";
import { HSK2_TOPICS, HSK2_VOCAB } from "./data/hsk2.js";
import { HSK3_TOPICS, HSK3_VOCAB } from "./data/hsk3.js";
import { HSK4_LESSONS } from "./data/hsk4.js";
import { SENTENCE_DATA } from "./data/sentences.js";
import { GRAMMAR_PARTS, GRAMMAR_DATA, GRAMMAR_COMPARISONS } from "./data/grammar.js";
import { READING_DATA } from "./data/reading.js";
import * as dictionaryMeta from "./data/dictionary.js";

import { StorageModel, normalizeSearchKeyword } from "./models/storage.js";
import { VocabModel } from "./models/vocabModel.js";
import { StudyModel } from "./models/studyModel.js";

import { HandwritingCanvasManager } from "./views/viewUtils.js";
import { HomeView } from "./views/homeView.js";
import { ListView } from "./views/listView.js";
import { FlashcardView } from "./views/flashcardView.js";
import { QuizView } from "./views/quizView.js";
import { ListeningView } from "./views/listeningView.js";
import { SentenceView } from "./views/sentenceView.js";
import { GrammarView } from "./views/grammarView.js";
import { ReadingView } from "./views/readingView.js";
import { DictionaryView } from "./views/dictionaryView.js";
import { TypingView } from "./views/typingView.js";

import { AppController } from "./controllers/appController.js";

function bootstrapApp() {
  // 1. Khởi tạo tầng Model
  const storage = new StorageModel({
    defaultLevelIds: HSK_LEVELS.filter((l) => l.enabled).map((l) => l.id),
  });

  const vocabModel = new VocabModel({
    levels: HSK_LEVELS,
    hsk1Topics: HSK1_TOPICS,
    hsk1Vocab: HSK1_VOCAB,
    hsk2Topics: HSK2_TOPICS,
    hsk2Vocab: HSK2_VOCAB,
    hsk3Topics: HSK3_TOPICS,
    hsk3Vocab: HSK3_VOCAB,
    hsk4Lessons: HSK4_LESSONS,
    sentences: SENTENCE_DATA,
    grammarParts: GRAMMAR_PARTS,
    grammarData: GRAMMAR_DATA,
    grammarComparisons: GRAMMAR_COMPARISONS,
    readingData: READING_DATA,
    dictionaryMeta,
    storage,
  });

  const studyModel = new StudyModel({
    vocabModel,
    storage,
  });

  // 2. Khởi tạo tầng View
  const canvasManager = new HandwritingCanvasManager();
  const views = {
    home: new HomeView(),
    list: new ListView(),
    flashcard: new FlashcardView(),
    quiz: new QuizView(),
    listening: new ListeningView(),
    sentence: new SentenceView(),
    grammar: new GrammarView(),
    reading: new ReadingView(),
    dictionary: new DictionaryView({ canvasManager }),
    typing: new TypingView(),
  };

  // 3. Khởi tạo & chạy Controller
  const controller = new AppController({
    storage,
    vocabModel,
    studyModel,
    views,
  });

  controller.init();

  if (typeof window !== "undefined") {
    window.HSKLexis = {
      storage,
      vocabModel,
      studyModel,
      views,
      controller,
      normalizeSearchKeyword,
    };
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp);
} else {
  bootstrapApp();
}
