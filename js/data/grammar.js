// ============================================================
// HSK Lexis – Hệ thống Ngữ pháp tiếng Trung (70 cấu trúc trọng tâm & Bảng so sánh)
// ============================================================

export const GRAMMAR_PARTS = [
  { id: "part1", name: "Phần 1: Trật tự từ & Câu cơ bản", short: "Trật tự từ & Câu hỏi" },
  { id: "part2", name: "Phần 2: Cấu trúc so sánh", short: "So sánh" },
  { id: "part3", name: "Phần 3: Hành động đồng thời & Liên kết", short: "Liên kết câu" },
  { id: "part4", name: "Phần 4: Điều kiện, Giả định & Nhân quả", short: "Điều kiện & Nhân quả" },
  { id: "part5", name: "Phần 5: Câu chữ 把, 被 & Sai khiến", short: "把 / 被 / Sai khiến" },
  { id: "part6", name: "Phần 6: Các loại bổ ngữ & Trợ từ động thái", short: "Bổ ngữ & 了/着/过" },
  { id: "part7", name: "Phần 7: Phó từ thời gian & Tần suất", short: "Thời gian & Tần suất" },
  { id: "part8", name: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định", short: "Phạm vi & Mức độ" },
  { id: "part9", name: "Phần 9: Năng nguyện & Câu đặc biệt", short: "Câu đặc biệt" },
  { id: "part10", name: "Phần 10: Khẩu ngữ & Biểu đạt số lượng", short: "Khẩu ngữ & Số lượng" },
];

export const GRAMMAR_DATA = [
  // ── Phần 1: Trật tự từ & Câu cơ bản (1–5) ──
  {
    id: 1,
    partId: "part1",
    part: "Phần 1: Trật tự từ & Câu cơ bản",
    title: "1. Trật tự từ cơ bản trong câu tiếng Trung",
    meaning: "Chủ ngữ + Thời gian + Địa điểm + Động từ + Tân ngữ",
    formula: "S + (Thời gian) + 在 + Địa điểm + V + O",
    note: "Thời gian và địa điểm luôn đứng TRƯỚC động từ (khác với tiếng Việt thường đặt ở cuối câu).",
    grammarTags: ["在", "明天", "今天", "早上"],
    examples: [
      { zh: "我明天在学校学习汉语。", pinyin: "Wǒ míngtiān zài xuéxiào xuéxí Hànyǔ.", vi: "Ngày mai tôi học tiếng Hán ở trường." },
      { zh: "他早上七点起床。", pinyin: "Tā zǎoshang qī diǎn qǐchuáng.", vi: "Anh ấy thức dậy lúc 7 giờ sáng." }
    ]
  },
  {
    id: 2,
    partId: "part1",
    part: "Phần 1: Trật tự từ & Câu cơ bản",
    title: "2. Định ngữ và trợ từ kết cấu 的",
    meaning: "Thành phần bổ nghĩa (định ngữ) đứng trước danh từ trung tâm",
    formula: "Định ngữ (Đại từ / Tính từ / Cụm V-O) + 的 + Danh từ",
    note: "Mối quan hệ thân thuộc gần gũi (như 我爸爸, 我朋友) có thể lược bỏ 的.",
    grammarTags: ["的"],
    examples: [
      { zh: "这是我新买的中文书。", pinyin: "Zhè shì wǒ xīn mǎi de Zhōngwén shū.", vi: "Đây là cuốn sách tiếng Trung tôi mới mua." },
      { zh: "他写的字很漂亮。", pinyin: "Tā xiě de zì hěn piàoliang.", vi: "Chữ anh ấy viết rất đẹp." }
    ]
  },
  {
    id: 3,
    partId: "part1",
    part: "Phần 1: Trật tự từ & Câu cơ bản",
    title: "3. Câu chữ 是 (Phán đoán / Định danh)",
    meaning: "Là / Không phải là",
    formula: "S + 是 / 不是 + Danh từ / Cụm danh từ",
    note: "Không dùng 是 trước tính từ (sai: 我是很高 → đúng: 我很高).",
    grammarTags: ["是", "不是"],
    examples: [
      { zh: "我是越南留学生。", pinyin: "Wǒ shì Yuènán liúxuéshēng.", vi: "Tôi là du học sinh Việt Nam." },
      { zh: "他不是医生，他是老师。", pinyin: "Tā bú shì yīshēng, tā shì lǎoshī.", vi: "Anh ấy không phải bác sĩ, anh ấy là giáo viên." }
    ]
  },
  {
    id: 4,
    partId: "part1",
    part: "Phần 1: Trật tự từ & Câu cơ bản",
    title: "4. Câu chữ 有 / 没有 (Sở hữu & Tồn tại)",
    meaning: "Có / Không có",
    formula: "A + 有 / 没有 + B",
    note: "Phủ định của 有 luôn là 没有 (không bao giờ dùng 不有). Khi biểu thị tồn tại: Địa điểm + 有 + Vật.",
    grammarTags: ["有", "没有"],
    examples: [
      { zh: "桌子上有一本词典。", pinyin: "Zhuōzi shang yǒu yì běn cídiǎn.", vi: "Trên bàn có một quyển từ điển." },
      { zh: "今天我没有时间。", pinyin: "Jīntiān wǒ méiyǒu shíjiān.", vi: "Hôm nay tôi không có thời gian." }
    ]
  },
  {
    id: 5,
    partId: "part1",
    part: "Phần 1: Trật tự từ & Câu cơ bản",
    title: "5. Các dạng câu hỏi cơ bản (吗 / 呢 / Đại từ nghi vấn)",
    meaning: "Hỏi Có/Không, hỏi tỉnh lược và hỏi thông tin cụ thể",
    formula: "Câu trần thuật + 吗？ | A + 呢？ | S + V + 什么/谁/哪儿/几/多少/怎么？",
    note: "Câu đã có đại từ nghi vấn (什么, 谁, 哪儿, 怎么...) thì KHÔNG thêm 吗 ở cuối câu.",
    grammarTags: ["吗", "呢", "什么", "怎么", "谁", "哪儿"],
    examples: [
      { zh: "你吃过中国菜吗？", pinyin: "Nǐ chī guò Zhōngguó cài ma?", vi: "Bạn đã từng ăn món Trung Quốc chưa?" },
      { zh: "你周末打算做什么？", pinyin: "Nǐ zhōumò dǎsuàn zuò shénme?", vi: "Cuối tuần bạn dự định làm gì?" }
    ]
  },

  // ── Phần 2: Cấu trúc so sánh (6–12) ──
  {
    id: 6,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "6. 比 – So sánh hơn",
    meaning: "A hơn B về mức độ hoặc tính chất",
    formula: "A + 比 + B + Tính từ / (Động từ tâm lý) + (一点儿 / 得多 / Cụm số lượng)",
    note: "Không dùng phó từ 很, 非常 trước tính từ trong câu 比. Có thể dùng 更 hoặc 还 để nhấn mạnh.",
    grammarTags: ["比"],
    examples: [
      { zh: "他比我高。", pinyin: "Tā bǐ wǒ gāo.", vi: "Anh ấy cao hơn tôi." },
      { zh: "那件衣服比这件贵得多。", pinyin: "Nà jiàn yīfu bǐ zhè jiàn guì de duō.", vi: "Bộ quần áo kia đắt hơn bộ này nhiều." }
    ]
  },
  {
    id: 7,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "7. 没有 – So sánh kém hơn (không bằng)",
    meaning: "A không ... bằng B",
    formula: "A + 没有 + B + (那么/这么) + Tính từ",
    note: "Là dạng phủ định phổ biến nhất của câu so sánh hơn 比.",
    grammarTags: ["没有"],
    examples: [
      { zh: "我的个子没有他高。", pinyin: "Wǒ de gèzi méiyǒu tā gāo.", vi: "Chiều cao của tôi không cao bằng anh ấy." },
      { zh: "昨天的考试没有今天的难。", pinyin: "Zuótiān de kǎoshì méiyǒu jīntiān de nán.", vi: "Bài thi hôm qua không khó bằng hôm nay." }
    ]
  },
  {
    id: 8,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "8. 跟……一样 – So sánh ngang bằng",
    meaning: "A giống như B / A ... như B",
    formula: "A + 跟 / 和 + B + (不)一样 + (Tính từ)",
    note: "Phủ định đặt 不 trước 一样: A 跟 B 不一样.",
    grammarTags: ["跟……一样", "一样"],
    examples: [
      { zh: "这件衣服的颜色跟那件一样。", pinyin: "Zhè jiàn yīfu de yánsè gēn nà jiàn yíyàng.", vi: "Màu sắc của chiếc áo này giống chiếc kia." },
      { zh: "他跑得跟我一样快。", pinyin: "Tā pǎo de gēn wǒ yíyàng kuài.", vi: "Anh ấy chạy nhanh như tôi." }
    ]
  },
  {
    id: 9,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "9. 不比 – Phủ định so sánh hơn (không hơn)",
    meaning: "A không hơn B (có thể ngang bằng hoặc kém hơn)",
    formula: "A + 不比 + B + Tính từ",
    note: "Khác với 没有 (chắc chắn kém hơn), 不比 chỉ bác bỏ nhận định A hơn B.",
    grammarTags: ["不比"],
    examples: [
      { zh: "他不比我聪明，只是更努力。", pinyin: "Tā bù bǐ wǒ cōngming, zhǐshì gèng nǔlì.", vi: "Anh ấy không thông minh hơn tôi, chỉ là chăm chỉ hơn." }
    ]
  },
  {
    id: 10,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "10. 越来越 – Ngày càng...",
    meaning: "Biểu thị mức độ thay đổi tăng dần theo thời gian",
    formula: "S + 越来越 + Tính từ / Động từ tâm lý + (了)",
    note: "Không thêm 很 hoặc 非常 giữa 越来越 và tính từ.",
    grammarTags: ["越来越"],
    examples: [
      { zh: "天气越来越冷了。", pinyin: "Tiānqì yuèláiyuè lěng le.", vi: "Thời tiết ngày càng lạnh rồi." },
      { zh: "他的汉语说得越来越流利。", pinyin: "Tā de Hànyǔ shuō de yuèláiyuè liúlì.", vi: "Tiếng Hán của anh ấy nói ngày càng lưu loát." }
    ]
  },
  {
    id: 11,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "11. 越……越…… – Càng... càng...",
    meaning: "Sự biến đổi của vế sau tỷ lệ thuận theo vế trước",
    formula: "越 + A + 越 + B",
    note: "A và B có thể có chủ ngữ giống hoặc khác nhau (S1 越 A，S2 越 B).",
    grammarTags: ["越……越"],
    examples: [
      { zh: "雨越下越大。", pinyin: "Yǔ yuè xià yuè dà.", vi: "Mưa càng rơi càng to." },
      { zh: "汉语越学越有意思。", pinyin: "Hànyǔ yuè xué yuè yǒuyìsi.", vi: "Tiếng Hán càng học càng thú vị." }
    ]
  },
  {
    id: 12,
    partId: "part2",
    part: "Phần 2: Cấu trúc so sánh",
    title: "12. 多 / 少 + Động từ – Làm nhiều/ít hơn",
    meaning: "Khuyên nhủ hoặc biểu thị làm việc gì đó nhiều hơn / ít đi",
    formula: "多 / 少 + Động từ + (O)",
    note: "Thường dùng trong câu cầu khiến, lời khuyên sức khỏe hoặc học tập.",
    grammarTags: ["多", "少"],
    examples: [
      { zh: "天气变冷了，多穿衣服吧。", pinyin: "Tiānqì biàn lěng le, duō chuān yīfu ba.", vi: "Thời tiết trở lạnh rồi, mặc nhiều áo vào nhé." },
      { zh: "医生让我少喝咖啡。", pinyin: "Yīshēng ràng wǒ shǎo hē kāfēi.", vi: "Bác sĩ bảo tôi uống ít cà phê lại." }
    ]
  },

  // ── Phần 3: Hành động đồng thời & Liên kết (13–19) ──
  {
    id: 13,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "13. 一边……一边…… – Vừa... vừa...",
    meaning: "Hai hành động diễn ra đồng thời cùng một lúc",
    formula: "S + 一边 + V1 + 一边 + V2",
    note: "Chỉ dùng với động từ hành động có thể thực hiện song song.",
    grammarTags: ["一边……一边", "一边"],
    examples: [
      { zh: "我们一边吃饭一边聊天儿。", pinyin: "Wǒmen yìbiān chīfàn yìbiān liáotiānr.", vi: "Chúng tôi vừa ăn cơm vừa trò chuyện." },
      { zh: "他喜欢一边听音乐一边做作业。", pinyin: "Tā xǐhuan yìbiān tīng yīnyuè yìbiān zuò zuòyè.", vi: "Anh ấy thích vừa nghe nhạc vừa làm bài tập." }
    ]
  },
  {
    id: 14,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "14. 又……又…… – Vừa... vừa... (tính chất)",
    meaning: "Kết hợp hai tính chất hoặc trạng thái cùng tồn tại",
    formula: "S + 又 + Adj1 / V1 + 又 + Adj2 / V2",
    note: "Hai tính từ thường cùng mang sắc thái tích cực hoặc cùng tiêu cực.",
    grammarTags: ["又……又"],
    examples: [
      { zh: "这个西瓜又大又甜。", pinyin: "Zhè ge xīguā yòu dà yòu tián.", vi: "Quả dưa hấu này vừa to vừa ngọt." },
      { zh: "这家饭馆的菜又便宜又好吃。", pinyin: "Zhè jiā fànguǎn de cài yòu piányi yòu hǎochī.", vi: "Món ăn của nhà hàng này vừa rẻ vừa ngon." }
    ]
  },
  {
    id: 15,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "15. 一会儿……一会儿…… – Lúc thì... lúc thì...",
    meaning: "Hai hành động hoặc trạng thái thay đổi liên tục trong thời gian ngắn",
    formula: "S + 一会儿 + V1/Adj1 + 一会儿 + V2/Adj2",
    note: "Khác với 一边……一边…… (cùng lúc), 一会儿……一会儿…… là luân phiên nối tiếp.",
    grammarTags: ["一会儿……一会儿", "一会儿"],
    examples: [
      { zh: "小猫一会儿跳上沙发，一会儿跑去花园。", pinyin: "Xiǎomāo yíhuìr tiào shàng shāfā, yíhuìr pǎo qù huāyuán.", vi: "Chú mèo lúc thì nhảy lên sofa, lúc thì chạy ra vườn." }
    ]
  },
  {
    id: 16,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "16. 不但……而且…… – Không những... mà còn...",
    meaning: "Câu phức tăng tiến",
    formula: "(S) 不但……，而且……",
    note: "Nếu hai vế cùng chủ ngữ, đặt S trước 不但. Nếu khác chủ ngữ, đặt S1 sau 不但 và S2 sau 而且.",
    grammarTags: ["不但……而且", "不但", "而且"],
    examples: [
      { zh: "他不但会说英语，而且会说汉语。", pinyin: "Tā búdàn huì shuō Yīngyǔ, érqiě huì shuō Hànyǔ.", vi: "Anh ấy không những biết nói tiếng Anh mà còn biết nói tiếng Hán." }
    ]
  },
  {
    id: 17,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "17. 除了……以外…… – Ngoài... ra",
    meaning: "Bao gồm thêm (还/也) hoặc loại trừ (都)",
    formula: "除了 + A + (以外)，S + 还/也/都 + ...",
    note: "Có 还/也 = ngoài A ra còn thêm; có 都 = trừ A ra thì tất cả đều...",
    grammarTags: ["除了……以外", "除了"],
    examples: [
      { zh: "除了汉语以外，我还学习英语。", pinyin: "Chúle Hànyǔ yǐwài, wǒ hái xuéxí Yīngyǔ.", vi: "Ngoài tiếng Hán ra, tôi còn học tiếng Anh." },
      { zh: "除了他以外，大家都去过长城。", pinyin: "Chúle tā yǐwài, dàjiā dōu qù guò Chángchéng.", vi: "Trừ anh ấy ra, mọi người đều đã từng đi Vạn Lý Trường Thành." }
    ]
  },
  {
    id: 18,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "18. 先……再 / 然后…… – Trước tiên... sau đó...",
    meaning: "Trình tự thời gian giữa các hành động",
    formula: "先 + V1，再 / 然后 + V2",
    note: "再 dùng cho việc chưa xảy ra (dự định); 然后 dùng được cả quá khứ lẫn tương lai.",
    grammarTags: ["先……然后", "先……再", "然后"],
    examples: [
      { zh: "我先做完作业，然后再看电视。", pinyin: "Wǒ xiān zuòwán zuòyè, ránhòu zài kàn diànshì.", vi: "Tôi làm xong bài tập trước, rồi sau đó mới xem TV." }
    ]
  },
  {
    id: 19,
    partId: "part3",
    part: "Phần 3: Hành động đồng thời & Liên kết",
    title: "19. 一方面……另一方面…… – Một mặt... mặt khác...",
    meaning: "Trình bày hai khía cạnh song song của một vấn đề",
    formula: "一方面……，另一方面……",
    note: "Thường dùng khi phân tích nguyên nhân, ưu nhược điểm.",
    grammarTags: ["一方面……另一方面", "一方面"],
    examples: [
      { zh: "运动一方面能锻炼身体，另一方面能让人开心。", pinyin: "Yùndòng yìfāngmiàn néng duànliàn shēntǐ, lìng yìfāngmiàn néng ràng rén kāixīn.", vi: "Vận động một mặt giúp rèn luyện sức khỏe, mặt khác giúp con người vui vẻ." }
    ]
  },

  // ── Phần 4: Điều kiện, Giả định & Nhân quả (20–26) ──
  {
    id: 20,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "20. 如果……就…… – Nếu... thì...",
    meaning: "Câu điều kiện giả định",
    formula: "如果 + (Giả thiết)，就 + (Kết quả)",
    note: "Nếu vế sau có chủ ngữ S2, 就 phải đứng SAU chủ ngữ S2 (S2 + 就 + ...).",
    grammarTags: ["如果……就", "如果"],
    examples: [
      { zh: "如果明天下雨，我就不去爬山了。", pinyin: "Rúguǒ míngtiān xiàyǔ, wǒ jiù bú qù páshān le.", vi: "Nếu ngày mai trời mưa, tôi sẽ không đi leo núi nữa." }
    ]
  },
  {
    id: 21,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "21. ……的话，就…… – Nếu như... thì...",
    meaning: "Đưa ra giả thiết đặt 的话 ở cuối vế điều kiện",
    formula: "(要是/如果) + Mệnh đề + 的话，就……",
    note: "Thường dùng trong khẩu ngữ tự nhiên, có thể lược bỏ 如果 ở đầu câu.",
    grammarTags: ["的话"],
    examples: [
      { zh: "你有时间的话，就来我家玩吧。", pinyin: "Nǐ yǒu shíjiān dehuà, jiù lái wǒ jiā wán ba.", vi: "Nếu bạn có thời gian thì đến nhà tôi chơi nhé." }
    ]
  },
  {
    id: 22,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "22. 只要……就…… – Chỉ cần... là...",
    meaning: "Điều kiện đủ: chỉ cần đáp ứng A thì chắc chắn có kết quả B",
    formula: "只要 + A，就 + B",
    note: "Phân biệt với 只有……才…… (điều kiện cần/duy nhất).",
    grammarTags: ["只要……就", "只要"],
    examples: [
      { zh: "只要努力学习，就一定能提高成绩。", pinyin: "Zhǐyào nǔlì xuéxí, jiù yídìng néng tígāo chéngjì.", vi: "Chỉ cần chăm chỉ học tập thì nhất định có thể nâng cao thành tích." }
    ]
  },
  {
    id: 23,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "23. 只有……才…… – Chỉ có... mới...",
    meaning: "Điều kiện duy nhất / điều kiện cần",
    formula: "只有 + A，才 + B",
    note: "Bắt buộc đi với 才 (không đi với 就).",
    grammarTags: ["只有……才", "只有"],
    examples: [
      { zh: "只有坚持锻炼，身体才能健康。", pinyin: "Zhǐyǒu jiānchí duànliàn, shēntǐ cái néng jiànkāng.", vi: "Chỉ có kiên trì tập luyện thì cơ thể mới khỏe mạnh." }
    ]
  },
  {
    id: 24,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "24. 虽然……但是…… – Tuy... nhưng...",
    meaning: "Câu phức chuyển ngoặt (nhượng bộ)",
    formula: "虽然 + A，但是 + B",
    note: "Không bao giờ dùng chung 虽然 và 但是 với chữ 但 mà bỏ cả hai? Có thể lược một vế nhưng KHÔNG dùng chung với 可是 cùng lúc.",
    grammarTags: ["虽然……但是", "虽然", "但是"],
    examples: [
      { zh: "虽然天气很冷，但是他还是出去跑步。", pinyin: "Suīrán tiānqì hěn lěng, dànshì tā háishi chūqù pǎobù.", vi: "Tuy rằng trời rất lạnh, nhưng anh ấy vẫn ra ngoài chạy bộ." },
      { zh: "虽然这件衣服很贵，但是很漂亮。", pinyin: "Suīrán zhè jiàn yīfu hěn guì, dànshì hěn piàoliang.", vi: "Mặc dù chiếc áo này rất đắt, nhưng rất đẹp." }
    ]
  },
  {
    id: 25,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "25. 因为……所以…… – Bởi vì... cho nên...",
    meaning: "Câu phức nhân quả",
    formula: "因为 + Nguyên nhân，所以 + Kết quả",
    note: "Có thể dùng riêng 因为 hoặc 所以, nhưng khi dùng cặp thì đặt 因为 trước nguyên nhân.",
    grammarTags: ["因为……所以", "因为", "所以"],
    examples: [
      { zh: "因为下雨，所以我们没去公园。", pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒmen méi qù gōngyuán.", vi: "Bởi vì trời mưa, cho nên chúng tôi không đi công viên." },
      { zh: "因为身体不舒服，所以他请假了。", pinyin: "Yīnwèi shēntǐ bù shūfu, suǒyǐ tā qǐngjià le.", vi: "Vì người không khỏe, nên anh ấy đã xin nghỉ phép." }
    ]
  },
  {
    id: 26,
    partId: "part4",
    part: "Phần 4: Điều kiện, Giả định & Nhân quả",
    title: "26. 为了…… – Để / Vì mục đích...",
    meaning: "Biểu thị mục đích của hành động",
    formula: "为了 + Mục đích，S + V...",
    note: "为了 + mục đích luôn đứng trước hành động thực hiện mục đích đó.",
    grammarTags: ["为了"],
    examples: [
      { zh: "为了学好汉语，他每天都练习说。", pinyin: "Wèile xuéhǎo Hànyǔ, tā měitiān dōu liànxí shuō.", vi: "Để học tốt tiếng Hán, ngày nào anh ấy cũng luyện nói." }
    ]
  },

  // ── Phần 5: Câu chữ 把, 被 & Sai khiến (27–31) ──
  {
    id: 27,
    partId: "part5",
    part: "Phần 5: Câu chữ 把, 被 & Sai khiến",
    title: "27. Câu chữ 把 (Xử lý đối tượng)",
    meaning: "Đem / lấy đối tượng xác định thực hiện tác động làm thay đổi trạng thái hoặc vị trí",
    formula: "S + 把 + O + V + Thành phần khác (了 / 完 / 在... / 给...)",
    note: "Động từ trong câu 把 KHÔNG thể đứng trơ trọi một mình mà phải có bổ ngữ hoặc 了/着 đi kèm. Phó từ phủ định (不/没) và động từ năng nguyện đứng TRƯỚC 把.",
    grammarTags: ["把"],
    examples: [
      { zh: "我把作业做完了。", pinyin: "Wǒ bǎ zuòyè zuòwán le.", vi: "Tôi đã làm xong bài tập về nhà rồi." },
      { zh: "请把书放在桌子上。", pinyin: "Qǐng bǎ shū fàng zài zhuōzi shang.", vi: "Xin hãy để sách ở trên bàn." }
    ]
  },
  {
    id: 28,
    partId: "part5",
    part: "Phần 5: Câu chữ 把, 被 & Sai khiến",
    title: "28. Câu chữ 被 (Câu bị động)",
    meaning: "Chủ ngữ chịu tác động của hành động (bị / được)",
    formula: "S (Chịu tác động) + 被 + (Tác nhân) + V + Thành phần khác",
    note: "Tác nhân sau 被 có thể lược bỏ nếu không cần nêu rõ. Phủ định và động từ năng nguyện đứng TRƯỚC 被.",
    grammarTags: ["被"],
    examples: [
      { zh: "我的自行车被弟弟骑走了。", pinyin: "Wǒ de zìxíngchē bèi dìdi qízǒu le.", vi: "Xe đạp của tôi bị em trai đạp đi rồi." },
      { zh: "蛋糕被大家吃完了。", pinyin: "Dàngāo bèi dàjiā chīwán le.", vi: "Bánh kem đã bị mọi người ăn hết rồi." }
    ]
  },
  {
    id: 29,
    partId: "part5",
    part: "Phần 5: Câu chữ 把, 被 & Sai khiến",
    title: "29. Câu bị động khẩu ngữ với 叫 / 让",
    meaning: "Bị / để (ai đó làm gì) trong giao tiếp thân mật",
    formula: "S + 叫 / 让 + Tác nhân + V + Thành phần khác",
    note: "Khác với 被, sau 叫 và 让 BẮT BUỘC phải có tác nhân gây ra hành động.",
    grammarTags: ["叫", "让"],
    examples: [
      { zh: "我的书让小王借走了。", pinyin: "Wǒ de shū ràng Xiǎo Wáng jièzǒu le.", vi: "Sách của tôi bị Tiểu Vương mượn mất rồi." }
    ]
  },
  {
    id: 30,
    partId: "part5",
    part: "Phần 5: Câu chữ 把, 被 & Sai khiến",
    title: "30. Giới từ 给 (Làm gì cho ai)",
    meaning: "Dành cho / làm giúp ai đó",
    formula: "S + 给 + Đối tượng + V + O",
    note: "Khi 给 làm bổ ngữ kết quả (V + 给 + O) thì mang nghĩa chuyển giao đến cho ai.",
    grammarTags: ["给"],
    examples: [
      { zh: "我给妈妈买了一件大衣。", pinyin: "Wǒ gěi māma mǎi le yí jiàn dàyī.", vi: "Tôi mua cho mẹ một chiếc áo khoác dài." },
      { zh: "我把照片发给他了。", pinyin: "Wǒ bǎ zhàopiàn fā gěi tā le.", vi: "Tôi đã gửi bức ảnh cho anh ấy rồi." }
    ]
  },
  {
    id: 31,
    partId: "part5",
    part: "Phần 5: Câu chữ 把, 被 & Sai khiến",
    title: "31. Giới từ 对 / 向 (Đối với / Hướng về)",
    meaning: "Biểu thị đối tượng tiếp nhận thái độ hoặc hướng hành động",
    formula: "S + 对 / 向 + Đối tượng + Adj / V",
    note: "对 thường dùng với cảm xúc, thái độ (对……感兴趣, 对身体好); 向 dùng với hướng hành động (向老师问好).",
    grammarTags: ["对", "向", "感兴趣"],
    examples: [
      { zh: "我对中国文化很感兴趣。", pinyin: "Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.", vi: "Tôi rất có hứng thú với văn hóa Trung Quốc." }
    ]
  },

  // ── Phần 6: Các loại bổ ngữ & Trợ từ động thái (32–40) ──
  {
    id: 32,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "32. Bổ ngữ trạng thái (đánh giá) với 得",
    meaning: "Đánh giá mức độ, trạng thái của hành động",
    formula: "V + 得 + (很 / 不) + Tính từ  |  V + O + V + 得 + Tính từ",
    note: "Nếu động từ có tân ngữ, phải lặp lại động từ hoặc đưa tân ngữ lên đầu câu trước khi thêm 得.",
    grammarTags: ["得", "跑得", "起得"],
    examples: [
      { zh: "他跑得比我快。", pinyin: "Tā pǎo de bǐ wǒ kuài.", vi: "Anh ấy chạy nhanh hơn tôi." },
      { zh: "她汉语说得很清楚。", pinyin: "Tā Hànyǔ shuō de hěn qīngchu.", vi: "Cô ấy nói tiếng Hán rất rõ ràng." }
    ]
  },
  {
    id: 33,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "33. Bổ ngữ khả năng (V + 得 / 不 + Bổ ngữ)",
    meaning: "Có khả năng / không có khả năng đạt được kết quả hoặc xu hướng",
    formula: "V + 得 / 不 + Kết quả / Xu hướng",
    note: "Dùng để diễn đạt điều kiện khách quan hoặc năng lực (nhìn thấy nổi, làm hết nổi, hiểu nổi).",
    grammarTags: ["看得懂", "听得懂", "买得到", "吃不完", "进不去"],
    examples: [
      { zh: "黑板上的字我看不清楚。", pinyin: "Hēibǎn shang de zì wǒ kàn bù qīngchu.", vi: "Chữ trên bảng đen tôi nhìn không rõ." },
      { zh: "作业太多了，今天写不完。", pinyin: "Zuòyè tài duō le, jīntiān xiě bù wán.", vi: "Bài tập nhiều quá, hôm nay viết không hết." }
    ]
  },
  {
    id: 34,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "34. Bổ ngữ kết quả (完 / 好 / 到 / 见 / 懂 / 清楚)",
    meaning: "Biểu thị kết quả của hành động",
    formula: "V + 完 / 好 / 到 / 见 / 懂 / 清楚 + (了)",
    note: "Phủ định của bổ ngữ kết quả luôn dùng 没(有) + V + Kết quả (không dùng 不).",
    grammarTags: ["做完", "看完", "做好", "收到", "听到", "看见", "听懂"],
    examples: [
      { zh: "我已经买好机票了。", pinyin: "Wǒ yǐjīng mǎi hǎo jīpiào le.", vi: "Tôi đã mua xong vé máy bay rồi." },
      { zh: "我收到你的邮件了。", pinyin: "Wǒ shōudào nǐ de yóujiàn le.", vi: "Tôi nhận được email của bạn rồi." }
    ]
  },
  {
    id: 35,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "35. Bổ ngữ xu hướng đơn (来 / 去)",
    meaning: "Hướng chuyển động về phía người nói (来) hay ra xa người nói (去)",
    formula: "V (进/出/上/下/回/过/起) + 来 / 去",
    note: "Nếu có tân ngữ chỉ địa điểm, đặt địa điểm TRƯỚC 来/去 (回家来, 进教室去).",
    grammarTags: ["进去", "进来", "出来", "出去", "回来", "上去"],
    examples: [
      { zh: "下雨了，我们快进去吧。", pinyin: "Xiàyǔ le, wǒmen kuài jìnqù ba.", vi: "Trời mưa rồi, chúng ta mau đi vào trong thôi." },
      { zh: "请把护照拿出来。", pinyin: "Qǐng bǎ hùzhào ná chūlái.", vi: "Xin hãy lấy hộ chiếu ra." }
    ]
  },
  {
    id: 36,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "36. Bổ ngữ xu hướng kép (起来 / 下去 / 出来)",
    meaning: "Xu hướng kép nghĩa đen và nghĩa mở rộng (bắt đầu, tiếp tục, nhận ra)",
    formula: "V + 起来 (bắt đầu/nhớ ra)  |  V + 下去 (tiếp tục)  |  V + 出来 (lộ ra/nhận ra)",
    note: "起来 thường chỉ trạng thái bắt đầu hoặc trông có vẻ (看起来); 下去 chỉ sự tiếp diễn.",
    grammarTags: ["看起来", "起来", "下去", "写下来", "拿出来"],
    examples: [
      { zh: "他看起来比我年轻。", pinyin: "Tā kànqilai bǐ wǒ niánqīng.", vi: "Nhìn anh ấy trẻ hơn tôi." },
      { zh: "请把你的名字写下来。", pinyin: "Qǐng bǎ nǐ de míngzi xiě xiàlai.", vi: "Xin hãy viết tên của bạn xuống." }
    ]
  },
  {
    id: 37,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "37. Bổ ngữ thời lượng (Khoảng thời gian)",
    meaning: "Hành động diễn ra trong bao lâu",
    formula: "S + V + (了) + Thời lượng + (的) + O",
    note: "Nếu có 了 ở cuối câu (V了 + Thời lượng + 了), nghĩa là hành động VẪN ĐANG tiếp diễn đến hiện tại.",
    grammarTags: ["三年", "半天", "一会儿", "小时"],
    examples: [
      { zh: "他在北京住了三年。", pinyin: "Tā zài Běijīng zhù le sān nián.", vi: "Anh ấy đã sống ở Bắc Kinh ba năm." },
      { zh: "我等了半天，他才来。", pinyin: "Wǒ děng le bàntiān, tā cái lái.", vi: "Tôi đợi nửa ngày rồi anh ấy mới tới." }
    ]
  },
  {
    id: 38,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "38. Bổ ngữ động lượng (次 / 遍 / 回)",
    meaning: "Số lần thực hiện hành động",
    formula: "S + V + (了/过) + Số từ + 次 / 遍 / 回 + (O)",
    note: "次 nhấn mạnh số lần; 遍 nhấn mạnh quá trình từ đầu đến cuối; 回 dùng nhiều trong khẩu ngữ.",
    grammarTags: ["两次", "一次", "一遍", "次"],
    examples: [
      { zh: "我去过两次北京。", pinyin: "Wǒ qù guò liǎng cì Běijīng.", vi: "Tôi đã từng đi Bắc Kinh hai lần." },
      { zh: "请把这篇文章看一遍。", pinyin: "Qǐng bǎ zhè piān wénzhāng kàn yíbiàn.", vi: "Xin hãy đọc qua bài viết này một lượt." }
    ]
  },
  {
    id: 39,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "39. Trợ từ động thái 着 và 过",
    meaning: "着: trạng thái đang duy trì | 过: từng trải qua trong quá khứ",
    formula: "V + 着 (trạng thái tiếp diễn)  |  V + 过 (đã từng, phủ định: 没 + V + 过)",
    note: "着 nhấn mạnh trạng thái tĩnh đang giữ nguyên (穿 + 着, 开 + 着); 过 nhấn mạnh kinh nghiệm quá khứ.",
    grammarTags: ["去过", "吃过", "看过", "听过", "学过", "着"],
    examples: [
      { zh: "他穿着一件黄色的大衣。", pinyin: "Tā chuān zhe yí jiàn huángsè de dàyī.", vi: "Anh ấy đang mặc một chiếc áo khoác màu vàng." },
      { zh: "我从来没去过那里。", pinyin: "Wǒ cónglái méi qù guò nàli.", vi: "Tôi từ trước tới nay chưa từng đến đó." }
    ]
  },
  {
    id: 40,
    partId: "part6",
    part: "Phần 6: Các loại bổ ngữ & Trợ từ động thái",
    title: "40. Trợ từ 了 (了1 hoàn thành & 了2 biến đổi)",
    meaning: "了1 sau động từ chỉ hoàn thành; 了2 cuối câu chỉ sự thay đổi trạng thái",
    formula: "S + V + 了 + O (hoàn thành)  |  Câu + 了 (biến đổi / sắp xảy ra)",
    note: "Phủ định của hành động đã xảy ra là 没(有) + V (BỎ 了).",
    grammarTags: ["了", "快要"],
    examples: [
      { zh: "他买了一辆新车。", pinyin: "Tā mǎi le yí liàng xīn chē.", vi: "Anh ấy đã mua một chiếc xe hơi mới." },
      { zh: "火车快要开了。", pinyin: "Huǒchē kuài yào kāi le.", vi: "Tàu hỏa sắp chạy rồi." }
    ]
  },

  // ── Phần 7: Phó từ thời gian & Tần suất (41–49) ──
  {
    id: 41,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "41. Phó từ 就 (Sớm, nhanh, thuận lợi)",
    meaning: "Hành động xảy ra sớm hơn dự kiến hoặc diễn ra ngay lập tức",
    formula: "S + Thời gian + 就 + V + (了)",
    note: "Thường mang cảm giác nhanh chóng, dễ dàng.",
    grammarTags: ["就"],
    examples: [
      { zh: "他八点就到公司了。", pinyin: "Tā bā diǎn jiù dào gōngsī le.", vi: "8 giờ anh ấy đã tới công ty rồi (rất sớm)." }
    ]
  },
  {
    id: 42,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "42. Phó từ 才 (Muộn, chậm, khó khăn mới đạt được)",
    meaning: "Mãi đến lúc đó mới xảy ra (muộn hơn dự kiến)",
    formula: "S + Thời gian + 才 + V (KHÔNG dùng 了 ở cuối câu)",
    note: "Khác với 就, cuối câu có 才 thường không đi kèm 了.",
    grammarTags: ["才"],
    examples: [
      { zh: "他晚上十点才回家。", pinyin: "Tā wǎnshang shí diǎn cái huí jiā.", vi: "Tối 10 giờ anh ấy mới về nhà." }
    ]
  },
  {
    id: 43,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "43. Phó từ 刚 / 刚刚 (Vừa mới)",
    meaning: "Hành động vừa xảy ra trước thời điểm nói không lâu",
    formula: "S + 刚 / 刚刚 + V",
    note: "刚 / 刚刚 là phó từ, luôn đứng sau chủ ngữ và trước động từ.",
    grammarTags: ["刚刚", "刚"],
    examples: [
      { zh: "他刚刚离开了办公室。", pinyin: "Tā gānggāng líkāi le bàngōngshì.", vi: "Anh ấy vừa mới rời khỏi văn phòng." }
    ]
  },
  {
    id: 44,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "44. Danh từ thời gian 刚才 (Vừa nãy)",
    meaning: "Chỉ khoảng thời gian vừa mới trôi qua (cách đây ít phút)",
    formula: "刚才 + S + V  |  S + 刚才 + V",
    note: "刚才 là danh từ chỉ thời gian, có thể đứng trước hoặc sau chủ ngữ và có thể dùng trong câu phủ định (刚才没去).",
    grammarTags: ["刚才"],
    examples: [
      { zh: "刚才刮风了，现在好多了。", pinyin: "Gāngcái guāfēng le, xiànzài hǎo duō le.", vi: "Vừa nãy nổi gió rồi, giờ đỡ hơn nhiều rồi." }
    ]
  },
  {
    id: 45,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "45. Phó từ 一直 (Luôn luôn, suốt, đi thẳng)",
    meaning: "Hành động duy trì liên tục không gián đoạn hoặc hướng thẳng",
    formula: "S + 一直 + V / Adj",
    note: "Thường kết hợp với động từ hoặc chỉ phương hướng (一直往前走).",
    grammarTags: ["一直"],
    examples: [
      { zh: "他一直住在上海。", pinyin: "Tā yìzhí zhù zài Shànghǎi.", vi: "Anh ấy vẫn luôn sống ở Thượng Hải." }
    ]
  },
  {
    id: 46,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "46. 已经……了 (Đã... rồi)",
    meaning: "Hành động hoặc trạng thái đã hoàn thành / đã đạt được",
    formula: "S + 已经 + V / Adj + 了",
    note: "Có thể kết hợp với 过: 已经 + V + 过 + 了.",
    grammarTags: ["已经"],
    examples: [
      { zh: "我已经吃过早饭了。", pinyin: "Wǒ yǐjīng chī guò zǎofàn le.", vi: "Tôi đã ăn bữa sáng rồi." }
    ]
  },
  {
    id: 47,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "47. Phó từ 还 (Vẫn, còn, hơn nữa)",
    meaning: "Trạng thái tiếp tục không đổi, hoặc bổ sung thêm",
    formula: "S + 还 + (没) + V / Adj",
    note: "还没 + V + (呢): vẫn chưa làm gì.",
    grammarTags: ["还", "还是"],
    examples: [
      { zh: "十一点了，他还在工作。", pinyin: "Shíyī diǎn le, tā hái zài gōngzuò.", vi: "11 giờ rồi mà anh ấy vẫn đang làm việc." }
    ]
  },
  {
    id: 48,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "48. Phó từ 再 (Lại - chưa xảy ra)",
    meaning: "Lặp lại hành động trong tương lai hoặc điều kiện chưa diễn ra",
    formula: "S + 再 + V (tương lai / câu cầu khiến)",
    note: "Dùng cho tương lai hoặc sau khi làm việc khác (先...再...).",
    grammarTags: ["再"],
    examples: [
      { zh: "明天我再来找你。", pinyin: "Míngtiān wǒ zài lái zhǎo nǐ.", vi: "Ngày mai tôi lại đến tìm bạn." }
    ]
  },
  {
    id: 49,
    partId: "part7",
    part: "Phần 7: Phó từ thời gian & Tần suất",
    title: "49. Phó từ 又 (Lại - đã xảy ra)",
    meaning: "Lặp lại hành động đã xảy ra rồi hoặc mang tính quy luật",
    formula: "S + 又 + V + 了",
    note: "Phân biệt: 又 (đã xảy ra) vs 再 (chưa xảy ra).",
    grammarTags: ["又"],
    examples: [
      { zh: "昨天刚下雨，今天又下了。", pinyin: "Zuótiān gāng xiàyǔ, jīntiān yòu xià le.", vi: "Hôm qua vừa mưa, hôm nay lại mưa rồi." }
    ]
  },

  // ── Phần 8: Phó từ phạm vi, Mức độ & Phủ định (50–58) ──
  {
    id: 50,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "50. Phó từ 也 (Cũng)",
    meaning: "Biểu thị sự tương đồng với vế trước",
    formula: "S + 也 + V / Adj",
    note: "也 luôn đứng trước động từ/tính từ và đứng sau chủ ngữ (sai: 也我喜欢 → đúng: 我也喜欢).",
    grammarTags: ["也"],
    examples: [
      { zh: "他也喜欢踢足球。", pinyin: "Tā yě xǐhuan tī zúqiú.", vi: "Anh ấy cũng thích đá bóng." }
    ]
  },
  {
    id: 51,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "51. Phó từ 都 (Đều / Tất cả)",
    meaning: "Bao quát toàn bộ chủ thể số nhiều đứng trước nó",
    formula: "S (Số nhiều) + 都 + V / Adj",
    note: "Phủ định toàn phần: 都不 / 都没有; phủ định bộ phận: 不都 / 不都是.",
    grammarTags: ["都"],
    examples: [
      { zh: "我们都是大学生。", pinyin: "Wǒmen dōu shì dàxuéshēng.", vi: "Chúng tôi đều là sinh viên đại học." },
      { zh: "他来的比我们都早。", pinyin: "Tā lái de bǐ wǒmen dōu zǎo.", vi: "Anh ấy đến sớm hơn tất cả chúng tôi." }
    ]
  },
  {
    id: 52,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "52. Phó từ 只 (Chỉ)",
    meaning: "Giới hạn phạm vi hành động hoặc số lượng",
    formula: "S + 只 + V + (O)",
    note: "只 là phó từ nên đứng trước động từ, không đứng trực tiếp trước danh từ.",
    grammarTags: ["只", "只是"],
    examples: [
      { zh: "我只喝了一杯咖啡。", pinyin: "Wǒ zhǐ hē le yì bēi kāfēi.", vi: "Tôi chỉ uống một cốc cà phê." }
    ]
  },
  {
    id: 53,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "53. Phó từ mức độ (很 / 非常 / 特别 / 挺)",
    meaning: "Rất, vô cùng, đặc biệt, khá là",
    formula: "S + 很 / 非常 / 特别 / 挺 + Adj / Động từ tâm lý",
    note: "Trong tiếng Trung, câu vị ngữ tính từ thường cần 很 làm từ đệm ngay cả khi không mang nghĩa nhấn mạnh 'rất'. 挺……的 hay dùng trong khẩu ngữ.",
    grammarTags: ["很", "非常", "特别", "挺"],
    examples: [
      { zh: "这个小区的环境挺好的。", pinyin: "Zhè ge xiǎoqū de huánjìng tǐng hǎo de.", vi: "Môi trường của khu dân cư này khá tốt." }
    ]
  },
  {
    id: 54,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "54. 一点儿 vs 有点儿 (Một chút vs Hơi)",
    meaning: "一点儿: sau Adj/V (ít về lượng) | 有点儿: trước Adj (hơi, thường không hài lòng)",
    formula: "V + (一)点儿 + N  |  Adj + 一点儿  ||  有点儿 + Adj",
    note: "Không dùng 有点儿 sau động từ/tính từ, và không dùng 一点儿 trước tính từ.",
    grammarTags: ["一点儿", "有点儿", "一些"],
    examples: [
      { zh: "这件衣服有点儿贵。", pinyin: "Zhè jiàn yīfu yǒudiǎnr guì.", vi: "Bộ quần áo này hơi đắt một chút." },
      { zh: "车站比机场近一些。", pinyin: "Chēzhàn bǐ jīchǎng jìn yìxiē.", vi: "Bến xe gần hơn sân bay một chút." }
    ]
  },
  {
    id: 55,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "55. Phủ định 不 vs 没(有)",
    meaning: "不: hiện tại, tương lai, thói quen, tính chất | 没: quá khứ, sở hữu",
    formula: "S + 不 + V / Adj  ||  S + 没(有) + V (bỏ 了)",
    note: "Động từ tâm lý (知道, 喜欢, 认识) và trạng thái thường dùng 不; hành động đã xảy ra dùng 没.",
    grammarTags: ["不", "没"],
    examples: [
      { zh: "我昨天没去图书馆。", pinyin: "Wǒ zuótiān méi qù túshūguǎn.", vi: "Hôm qua tôi không đi thư viện." }
    ]
  },
  {
    id: 56,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "56. Phó từ tần suất (总是 / 常常 / 经常 / 一般)",
    meaning: "Luôn luôn, thường xuyên, thông thường",
    formula: "S + 总是 / 常常 / 经常 / 一般 + V",
    note: "总是 mang nghĩa 'lúc nào cũng thế' (tần suất cao nhất, đôi khi hàm ý phàn nàn nhẹ).",
    grammarTags: ["总是", "常常", "经常", "一般"],
    examples: [
      { zh: "他总是迟到。", pinyin: "Tā zǒngshì chídào.", vi: "Anh ấy lúc nào cũng đi muộn." }
    ]
  },
  {
    id: 57,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "57. 差不多 & 几乎 (Gần như, xấp xỉ)",
    meaning: "Biểu thị sự ước lượng gần đạt đến mức nào đó",
    formula: "S + 差不多 / 几乎 + V / Adj / Số lượng",
    note: "差不多 có thể làm vị ngữ (这两个差不多); 几乎 chỉ làm phó từ đứng trước V/Adj.",
    grammarTags: ["差不多", "几乎"],
    examples: [
      { zh: "我几乎每天都锻炼身体。", pinyin: "Wǒ jīhū měitiān dōu duànliàn shēntǐ.", vi: "Hầu như ngày nào tôi cũng tập thể dục." }
    ]
  },
  {
    id: 58,
    partId: "part8",
    part: "Phần 8: Phó từ phạm vi, Mức độ & Phủ định",
    title: "58. Phó từ 终于 (Cuối cùng thì)",
    meaning: "Kết quả mong đợi sau thời gian dài chờ đợi hoặc nỗ lực",
    formula: "S + 终于 + V + 了",
    note: "Thường mang sắc thái vui mừng hoặc nhẹ nhõm khi kết quả xuất hiện.",
    grammarTags: ["终于"],
    examples: [
      { zh: "等了半天，公共汽车终于来了。", pinyin: "Děng le bàntiān, gōnggòng qìchē zhōngyú lái le.", vi: "Đợi mãi nửa ngày, xe buýt cuối cùng cũng tới rồi." }
    ]
  },

  // ── Phần 9: Năng nguyện & Câu đặc biệt (59–65) ──
  {
    id: 59,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "59. Động từ năng nguyện 会 / 能 / 可以",
    meaning: "Biết qua học tập (会), có khả năng (能), được phép (可以)",
    formula: "S + 会 / 能 / 可以 + V + O",
    note: "会 còn mang nghĩa 'sẽ' (phỏng đoán tương lai: 明天会下雨).",
    grammarTags: ["会", "能", "可以"],
    examples: [
      { zh: "我会说一点儿汉语。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Hán." }
    ]
  },
  {
    id: 60,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "60. Động từ năng nguyện 应该 / 必须",
    meaning: "Nên (khuyên nhủ) vs Bắt buộc phải",
    formula: "S + 应该 / 必须 + V + O",
    note: "Phủ định của 必须 là 不必 / 不用 (không cần), KHÔNG dùng 不必须.",
    grammarTags: ["应该", "必须"],
    examples: [
      { zh: "我们应该多帮助别人。", pinyin: "Wǒmen yīnggāi duō bāngzhù biérén.", vi: "Chúng ta nên giúp đỡ người khác nhiều hơn." }
    ]
  },
  {
    id: 61,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "61. Cấu trúc nhấn mạnh 是……的",
    meaning: "Nhấn mạnh thời gian, địa điểm, cách thức, mục đích của việc ĐÃ xảy ra",
    formula: "S + 是 + (Thời gian / Địa điểm / Cách thức) + V + 的",
    note: "Phủ định: S + 不是 + ... + V + 的 (không bỏ 是).",
    grammarTags: ["是……的", "怎么……的"],
    examples: [
      { zh: "我是坐飞机来北京的。", pinyin: "Wǒ shì zuò fēijī lái Běijīng de.", vi: "Tôi đi máy bay đến Bắc Kinh đấy." }
    ]
  },
  {
    id: 62,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "62. Câu kiêm ngữ (兼语句: 请 / 让 / 叫 + Ai + Làm gì)",
    meaning: "Tân ngữ của động từ 1 đồng thời là chủ ngữ của động từ 2",
    formula: "S + V1 (请/让/叫/帮助) + O (người) + V2 + (O2)",
    note: "Ví dụ: 老师让我们复习生词 (Cô giáo bảo chúng tôi ôn tập từ mới).",
    grammarTags: ["请", "让", "帮助"],
    examples: [
      { zh: "妈妈让我多喝水。", pinyin: "Māma ràng wǒ duō hē shuǐ.", vi: "Mẹ bảo tôi uống nhiều nước hơn." }
    ]
  },
  {
    id: 63,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "63. Câu song tân ngữ (双宾语句)",
    meaning: "Động từ mang đồng thời hai tân ngữ (tân ngữ gián tiếp chỉ người + tân ngữ trực tiếp chỉ vật)",
    formula: "S + V (给/送/教/问/借/还/告诉) + O1 (người) + O2 (vật)",
    note: "Người luôn đứng trước vật.",
    grammarTags: ["告诉", "送", "教", "借"],
    examples: [
      { zh: "他教我汉语。", pinyin: "Tā jiāo wǒ Hànyǔ.", vi: "Anh ấy dạy tôi tiếng Hán." },
      { zh: "朋友送给我一份礼物。", pinyin: "Péngyou sòng gěi wǒ yí fèn lǐwù.", vi: "Bạn tặng cho tôi một món quà." }
    ]
  },
  {
    id: 64,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "64. Câu liên động (连动句)",
    meaning: "Một chủ ngữ thực hiện liên tiếp hai hành động (hành động 1 là phương thức/mục đích cho hành động 2)",
    formula: "S + V1 + (O1) + V2 + (O2)",
    note: "Thường gặp với 去/来 + làm gì, hoặc phương tiện + đi đâu (坐高铁去上海).",
    grammarTags: ["坐", "去", "来"],
    examples: [
      { zh: "他坐高铁去北京出差。", pinyin: "Tā zuò gāotiě qù Běijīng chūchāi.", vi: "Anh ấy đi tàu cao tốc tới Bắc Kinh công tác." }
    ]
  },
  {
    id: 65,
    partId: "part9",
    part: "Phần 9: Năng nguyện & Câu đặc biệt",
    title: "65. Câu trùng động (重动句)",
    meaning: "Lặp lại động từ để vừa nêu tân ngữ vừa bổ sung thời lượng hoặc đánh giá",
    formula: "S + V + O + V + 得 + Adj / Thời lượng",
    note: "Dùng khi động từ vừa có tân ngữ vừa có bổ ngữ trạng thái hoặc thời lượng.",
    grammarTags: ["说汉语", "写字", "跑步"],
    examples: [
      { zh: "他说汉语说得很好。", pinyin: "Tā shuō Hànyǔ shuō de hěn hǎo.", vi: "Anh ấy nói tiếng Hán rất giỏi." }
    ]
  },

  // ── Phần 10: Khẩu ngữ & Biểu đạt số lượng (66–70) ──
  {
    id: 66,
    partId: "part10",
    part: "Phần 10: Khẩu ngữ & Biểu đạt số lượng",
    title: "66. V + 着 + V2 (Làm gì trong trạng thái đang làm gì)",
    meaning: "Hành động V1 ở trạng thái duy trì làm nền cho hành động V2",
    formula: "S + V1 + 着 + (O1) + V2 + (O2)",
    note: "Ví dụ: 笑着说 (cười nói), 站着等 (đứng đợi), 听着音乐学习.",
    grammarTags: ["着"],
    examples: [
      { zh: "他笑着回答了我的问题。", pinyin: "Tā xiào zhe huídá le wǒ de wèntí.", vi: "Anh ấy vừa cười vừa trả lời câu hỏi của tôi." }
    ]
  },
  {
    id: 67,
    partId: "part10",
    part: "Phần 10: Khẩu ngữ & Biểu đạt số lượng",
    title: "67. 都……了 (Đã... rồi mà...)",
    meaning: "Nhấn mạnh mức độ hoặc thời gian đã trễ/nhiều (thường kèm ngữ khí ngạc nhiên hoặc nhắc nhở)",
    formula: "都 + Thời gian / Tuổi / Số lượng + 了",
    note: "Ở đây 都 không mang nghĩa 'đều' mà mang nghĩa 'đã... rồi'.",
    grammarTags: ["都……了"],
    examples: [
      { zh: "都十二点了，快睡觉吧。", pinyin: "Dōu shí'èr diǎn le, kuài shuìjiào ba.", vi: "Đã 12 giờ rồi đấy, mau đi ngủ đi." }
    ]
  },
  {
    id: 68,
    partId: "part10",
    part: "Phần 10: Khẩu ngữ & Biểu đạt số lượng",
    title: "68. 不是……吗？ (Chẳng phải là... sao?)",
    meaning: "Câu hỏi tu từ nhấn mạnh sự thật mà người nghe hẳn đã biết",
    formula: "S + 不是 + ... + 吗？",
    note: "Dùng để nhắc lại hoặc biểu thị sự ngạc nhiên.",
    grammarTags: ["不是……吗"],
    examples: [
      { zh: "你不是说今天不来吗？", pinyin: "Nǐ bú shì shuō jīntiān bù lái ma?", vi: "Chẳng phải bạn nói hôm nay không đến sao?" }
    ]
  },
  {
    id: 69,
    partId: "part10",
    part: "Phần 10: Khẩu ngữ & Biểu đạt số lượng",
    title: "69. 怎样 / 怎么 + V (Làm như thế nào)",
    meaning: "Hỏi phương pháp, cách thức thực hiện",
    formula: "S + 怎样 / 怎么 + V + (O)？",
    note: "怎样 trang trọng hơn một chút và có thể đứng cuối câu làm vị ngữ (怎么样).",
    grammarTags: ["怎样", "怎么"],
    examples: [
      { zh: "这个问题应该怎样解决？", pinyin: "Zhè ge wèntí yīnggāi zěnyàng jiějué?", vi: "Vấn đề này nên giải quyết như thế nào?" }
    ]
  },
  {
    id: 70,
    partId: "part10",
    part: "Phần 10: Khẩu ngữ & Biểu đạt số lượng",
    title: "70. Biểu đạt số lượng & Ước lượng (几 / 多 / 左右 / 以上)",
    meaning: "Cách nói số lượng ước chừng và phạm vi",
    formula: "Số từ + Lượng từ + 多  |  Số + 左右 (khoảng)  |  Số + 以上/以下 (trở lên/xuống)",
    note: "多 đứng sau lượng từ nếu số < 10 (三个多小时), đứng trước lượng từ nếu số tròn chục (二十多个人).",
    grammarTags: ["以上", "左右", "多"],
    examples: [
      { zh: "这里有二十多个留学生。", pinyin: "Zhèlǐ yǒu èrshí duō ge liúxuéshēng.", vi: "Ở đây có hơn hai mươi du học sinh." },
      { zh: "十八岁以上的人可以参加。", pinyin: "Shíbā suì yǐshàng de rén kěyǐ cānjiā.", vi: "Người từ 18 tuổi trở lên có thể tham gia." }
    ]
  }
];

// Phần 11: Bảng so sánh các cặp cấu trúc dễ nhầm
export const GRAMMAR_COMPARISONS = [
  {
    id: "cmp_1",
    pair: "就 vs 才",
    itemA: { label: "就", desc: "Xảy ra SỚM, nhanh, thuận lợi hơn dự kiến. Cuối câu thường có 了.", example: "他八点就来了。(8 giờ đã tới - sớm)" },
    itemB: { label: "才", desc: "Xảy ra MUỘN, chậm, khó khăn mới đạt được. Cuối câu KHÔNG có 了.", example: "他十点才来。(10 giờ mới tới - muộn)" }
  },
  {
    id: "cmp_2",
    pair: "刚 / 刚刚 vs 刚才",
    itemA: { label: "刚 / 刚刚 (Phó từ)", desc: "Đứng SAU chủ ngữ, TRƯỚC động từ. Không dùng phủ định.", example: "他刚刚离开办公室。" },
    itemB: { label: "刚才 (Danh từ thời gian)", desc: "Có thể đứng TRƯỚC hoặc SAU chủ ngữ. Dùng được phủ định.", example: "刚才他没在办公室。" }
  },
  {
    id: "cmp_3",
    pair: "再 vs 又",
    itemA: { label: "再", desc: "Lặp lại hành động CHƯA xảy ra (tương lai, dự định, lời khuyên).", example: "明天我再来。" },
    itemB: { label: "又", desc: "Lặp lại hành động ĐÃ xảy ra rồi hoặc theo quy luật.", example: "今天他又迟到了。" }
  },
  {
    id: "cmp_4",
    pair: "一点儿 vs 有点儿",
    itemA: { label: "一点儿", desc: "Đứng SAU động từ / tính từ (mang nghĩa số lượng ít, so sánh nhẹ).", example: "请说慢一点儿。 / 喝一点儿茶。" },
    itemB: { label: "有点儿", desc: "Đứng TRƯỚC tính từ (hơi..., thường hàm ý chê hoặc chưa ưng ý).", example: "这件衣服有点儿贵。" }
  },
  {
    id: "cmp_5",
    pair: "只要……就…… vs 只有……才……",
    itemA: { label: "只要……就……", desc: "Điều kiện ĐỦ (Chỉ cần A là sẽ B).", example: "只要努力，就能成功。" },
    itemB: { label: "只有……才……", desc: "Điều kiện CẦN / DUY NHẤT (Chỉ có A thì mới B).", example: "只有坚持，才能成功。" }
  },
  {
    id: "cmp_6",
    pair: "会 vs 能 vs 可以",
    itemA: { label: "会", desc: "Biết kỹ năng thông qua học tập; hoặc dự đoán 'sẽ'.", example: "我会说汉语。" },
    itemB: { label: "能 / 可以", desc: "能: có năng lực/điều kiện thực hiện. 可以: được phép, có thể.", example: "这里可以拍照吗？" }
  },
  {
    id: "cmp_7",
    pair: "不 vs 没(有)",
    itemA: { label: "不", desc: "Phủ định hiện tại, tương lai, thói quen, ý muốn, tính chất.", example: "我明天不去。 / 他不胖。" },
    itemB: { label: "没(有)", desc: "Phủ định hành động ĐÃ qua (bỏ 了) và phủ định sở hữu.", example: "我昨天没去。 / 我没有钱。" }
  },
  {
    id: "cmp_8",
    pair: "次 vs 遍",
    itemA: { label: "次", desc: "Chỉ số lần lặp lại nói chung.", example: "我去过两次北京。" },
    itemB: { label: "遍", desc: "Chỉ số lần thực hiện TRỌN VẸN từ đầu đến cuối.", example: "请把课文读一遍。" }
  },
  {
    id: "cmp_9",
    pair: "把 vs 被",
    itemA: { label: "把 (Chủ động xử lý)", desc: "Chủ ngữ tác động làm thay đổi tân ngữ.", example: "我把作业做完了。" },
    itemB: { label: "被 (Bị động)", desc: "Chủ ngữ chịu tác động từ người/vật khác.", example: "蛋糕被大家吃完了。" }
  },
  {
    id: "cmp_10",
    pair: "还是 vs 或者",
    itemA: { label: "还是", desc: "Dùng trong CÂU HỎI lựa chọn (hoặc 'vẫn còn').", example: "你喝茶还是喝咖啡？" },
    itemB: { label: "或者", desc: "Dùng trong CÂU TRẦN THUẬT (hoặc là).", example: "今天或者明天都可以。" }
  }
];
