# HSK Lexis · Nền tảng Học từ vựng & Ngữ pháp HSK 3.0

- **Live Demo (GitHub Pages):** https://dao20042003.github.io/web-tieng-trung/

## Kiến trúc MVC (ES Modules)

```text
weblotrung/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── main.js                     # Khởi tạo dữ liệu, Models, Views & AppController
    ├── lucide.min.js               # Bộ icon SVG offline
    ├── data/                       # Tầng dữ liệu gốc (100% ES Module exports)
    │   ├── hsk1.js                 # HSK 1 (318 từ, 12 chủ đề) & danh mục cấp độ
    │   ├── hsk2.js                 # HSK 2 (205 từ, 10 chủ đề)
    │   ├── hsk3.js                 # HSK 3 (492 từ theo bài, kèm câu ví dụ song ngữ)
    │   ├── hsk3-extended.js        # Kho lưu trữ mở rộng HSK 3.0 (973 từ theo chủ đề)
    │   ├── hsk4.js                 # HSK 4 (891 từ: Bài 1–20 + Chuyên đề Công xưởng, 72 bài khóa)
    │   ├── sentences.js            # 588 câu mẫu ngữ pháp HSK 1–4
    │   ├── grammar.js              # 70 cấu trúc ngữ pháp & 10 cặp so sánh dễ nhầm
    │   ├── reading.js              # 48 bài đọc hiểu & điền từ HSK 1–4
    │   └── dictionary.js           # 24 bộ thủ, từ khóa hot, âm Hán Việt & mẫu viết tay
    ├── models/                     # Tầng Model (Logic dữ liệu & lưu trữ an toàn)
    │   ├── storage.js              # localStorage an toàn (progress_hsk_{level}, export/import JSON)
    │   ├── vocabModel.js           # Chỉ mục O(1), lọc từ, tìm kiếm, ngữ pháp, đọc hiểu & custom HSK 4
    │   └── studyModel.js           # State riêng cho Quiz 20 câu không trùng, Nghe, Đặt câu, Viết tay
    ├── views/                      # Tầng View (Thuần DOM & DocumentFragment, không gọi localStorage)
    │   ├── viewUtils.js            # Helpers hiển thị & HandwritingCanvasManager (Pointer Events)
    │   ├── homeView.js             # Màn hình Chủ đề / Bài học & Thống kê KPI
    │   ├── listView.js             # Học từ vựng (phân trang 45 từ/chunk) & Bài khóa HSK 4
    │   ├── flashcardView.js        # Flashcard lật 3D (mặt trước ẩn Pinyin tuyệt đối)
    │   ├── quizView.js             # Trắc nghiệm 20 câu thuần chữ Hán (tách pha answering/explained)
    │   ├── listeningView.js        # Luyện nghe phản xạ đa tốc độ (0.8x / 1.0x / 1.2x)
    │   ├── sentenceView.js         # Luyện đặt câu ngữ pháp (bố cục an toàn bàn phím ảo mobile)
    │   ├── grammarView.js          # 70 cấu trúc ngữ pháp & bảng so sánh
    │   ├── readingView.js          # Luyện đọc hiểu & điền từ đoạn văn
    │   ├── dictionaryView.js       # Từ điển thông minh, Khung tập viết 米字格 & Bảng vẽ viết tay
    │   └── typingView.js           # Mini-game 2D "Thần Bút & Phi Đao" 60FPS
    └── controllers/
        └── appController.js        # State tập trung, Event Delegation 1 lần & chuẩn hóa TTS zh-CN
```

## Hướng dẫn chạy cục bộ (Local HTTP Server)

Ứng dụng sử dụng chuẩn `<script type="module" src="js/main.js">`, do đó cần mở qua **Local HTTP Server** (không mở trực tiếp bằng giao thức `file://` để tránh chính sách chặn CORS của trình duyệt):

1. **VS Code Live Server (Khuyên dùng):**
   - Nhấn chuột phải vào `index.html` → chọn **Open with Live Server** (`http://127.0.0.1:5500`).
2. **Node.js (`npx`):**
   ```bash
   npx serve . -l 8080
   ```
3. **Python 3:**
   ```bash
   python -m http.server 8080
   ```
