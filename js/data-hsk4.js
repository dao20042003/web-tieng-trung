// ============================================================
// HSK 4 – Dữ liệu từ vựng & bài khóa theo từng bài học
// Giáo trình New HSK 4 Thượng (新HSK教程 4上)
// Kiến trúc mở: Chỉ cần thêm object bài mới vào HSK4_LESSONS
// ============================================================

const HSK4_CUSTOM_STORAGE_KEY = "custom_hsk4_data";

/**
 * Danh sách bài học HSK 4 (Cách 2: Dán thêm object bài mới trực tiếp vào đây mỗi ngày)
 * Cấu trúc mỗi bài:
 * {
 *   id: "hsk4-lesson-4",
 *   name: "Bài 4: Tên bài",
 *   cn: "第四课",
 *   words: [ { hanzi: "...", pinyin: "...", pos: "...", meaning: "..." }, ... ],
 *   passages: [ ... ] // tùy chọn
 * }
 */
const HSK4_LESSONS = [
  {
    id: "hsk4-lesson-1",
    name: "Bài 1: Nhập học & Học tập",
    cn: "第一课 · 入学与学习",
    words: [
      { hanzi: "签证", pinyin: "qiānzhèng", pos: "dt.", meaning: "thị thực, visa" },
      { hanzi: "入学", pinyin: "rùxué", pos: "đgt.", meaning: "nhập học" },
      { hanzi: "通知", pinyin: "tōngzhī", pos: "đgt./dt.", meaning: "thông báo, giấy thông báo" },
      { hanzi: "证件", pinyin: "zhèngjiàn", pos: "dt.", meaning: "giấy tờ, chứng từ" },
      { hanzi: "材料", pinyin: "cáiliào", pos: "dt.", meaning: "hồ sơ, tài liệu, vật liệu" },
      { hanzi: "证", pinyin: "zhèng", pos: "dt.", meaning: "giấy chứng nhận, thẻ" },
      { hanzi: "任何", pinyin: "rènhé", pos: "đt.", meaning: "bất kì, bất cứ" },
      { hanzi: "食堂", pinyin: "shítáng", pos: "dt.", meaning: "nhà ăn" },
      { hanzi: "座", pinyin: "zuò", pos: "lượng.", meaning: "ngọn, toà (dùng cho núi, toà nhà...)" },
      { hanzi: "申请", pinyin: "shēnqǐng", pos: "đgt.", meaning: "xin, làm đơn xin, đăng kí" },
      { hanzi: "奖学金", pinyin: "jiǎngxuéjīn", pos: "dt.", meaning: "học bổng" },
      { hanzi: "表现", pinyin: "biǎoxiàn", pos: "đgt.", meaning: "thể hiện, biểu hiện, cư xử" },
      { hanzi: "获得", pinyin: "huòdé", pos: "đgt.", meaning: "giành được, đạt được" },
      { hanzi: "要是", pinyin: "yàoshi", pos: "liên.", meaning: "nếu, giả sử" },
      { hanzi: "减轻", pinyin: "jiǎnqīng", pos: "đgt.", meaning: "giảm bớt, làm nhẹ đi" },
      { hanzi: "经济", pinyin: "jīngjì", pos: "dt.", meaning: "kinh tế" },
      { hanzi: "压力", pinyin: "yālì", pos: "dt.", meaning: "áp lực" },
      { hanzi: "加油", pinyin: "jiāyóu", pos: "đgt.", meaning: "cố gắng, nỗ lực, cố lên" },
      { hanzi: "随着", pinyin: "suízhe", pos: "giới.", meaning: "cùng với, theo đà" },
      { hanzi: "课程", pinyin: "kèchéng", pos: "dt.", meaning: "khoá học, chương trình học" },
      { hanzi: "专业", pinyin: "zhuānyè", pos: "dt./tt.", meaning: "chuyên ngành, chuyên nghiệp, ngành học" },
      { hanzi: "本科", pinyin: "běnkē", pos: "dt.", meaning: "chương trình đại học (hệ chính quy)" },
      { hanzi: "硕士", pinyin: "shuòshì", pos: "dt.", meaning: "thạc sĩ" },
      { hanzi: "研究生", pinyin: "yánjiūshēng", pos: "dt.", meaning: "học viên cao học, nghiên cứu sinh" },
      { hanzi: "博士", pinyin: "bóshì", pos: "dt.", meaning: "tiến sĩ" },
      { hanzi: "研究", pinyin: "yánjiū", pos: "đgt.", meaning: "nghiên cứu, tìm hiểu sâu" },
      { hanzi: "活动", pinyin: "huódòng", pos: "dt./đgt.", meaning: "hoạt động, vận động, đi lại" },
      { hanzi: "通过", pinyin: "tōngguò", pos: "giới./đgt.", meaning: "thông qua, qua, đi qua, được duyệt" },
      { hanzi: "交流", pinyin: "jiāoliú", pos: "đgt.", meaning: "giao lưu, trao đổi" },
      { hanzi: "适应", pinyin: "shìyìng", pos: "đgt.", meaning: "thích ứng, thích nghi" },
      { hanzi: "将来", pinyin: "jiānglái", pos: "dt.", meaning: "tương lai, sau này" },
      { hanzi: "国际", pinyin: "guójì", pos: "tt./dt.", meaning: "quốc tế" },
      { hanzi: "当", pinyin: "dāng", pos: "đgt.", meaning: "làm, đảm nhiệm" },
      { hanzi: "教育", pinyin: "jiàoyù", pos: "dt./đgt.", meaning: "giáo dục, dạy dỗ" },
      { hanzi: "成为", pinyin: "chéngwéi", pos: "đgt.", meaning: "trở thành" },
      { hanzi: "教师", pinyin: "jiàoshī", pos: "dt.", meaning: "giáo viên, nhà giáo" },
      { hanzi: "贸易", pinyin: "màoyì", pos: "dt.", meaning: "thương mại, mậu dịch" },
      { hanzi: "方面", pinyin: "fāngmiàn", pos: "dt.", meaning: "phương diện, khía cạnh, mặt" },
      { hanzi: "知识", pinyin: "zhīshi", pos: "dt.", meaning: "kiến thức, tri thức" },
      { hanzi: "另", pinyin: "lìng", pos: "dt.", meaning: "khác, riêng" },
    ],
    passages: [],
  },
  {
    id: "hsk4-lesson-2",
    name: "Bài 2: 租到了合适的房子",
    cn: "第二课 · 租到了合适的房子",
    words: [
      { hanzi: "房东", pinyin: "fángdōng", pos: "dt.", meaning: "chủ nhà" },
      { hanzi: "出租", pinyin: "chūzū", pos: "đgt.", meaning: "cho thuê" },
      { hanzi: "房租", pinyin: "fángzū", pos: "dt.", meaning: "tiền thuê nhà" },
      { hanzi: "收拾", pinyin: "shōushi", pos: "đgt.", meaning: "dọn dẹp, thu xếp" },
      { hanzi: "租", pinyin: "zū", pos: "đgt.", meaning: "thuê" },
      { hanzi: "嗯", pinyin: "ǹg", pos: "ct.", meaning: "ừ, vâng (biểu thị đồng ý)" },
      { hanzi: "亮", pinyin: "liàng", pos: "tt./đgt.", meaning: "sáng, chiếu sáng" },
      { hanzi: "就是", pinyin: "jiùshì", pos: "trợ.", meaning: "thường dùng với \"了\" ở cuối câu để nhấn mạnh, khẳng định điều vừa nói" },
      { hanzi: "种", pinyin: "zhòng", pos: "đgt.", meaning: "trồng" },
      { hanzi: "周围", pinyin: "zhōuwéi", pos: "dt.", meaning: "xung quanh, chung quanh" },
      { hanzi: "不过", pinyin: "búguò", pos: "liên.", meaning: "nhưng, tuy nhiên, có điều (là)" },
      { hanzi: "毕业", pinyin: "bìyè", pos: "đgt.", meaning: "tốt nghiệp" },
      { hanzi: "恐怕", pinyin: "kǒngpà", pos: "phó.", meaning: "e rằng, sợ rằng, có lẽ" },
      { hanzi: "热闹", pinyin: "rènao", pos: "đgt./tt./dt.", meaning: "vui, náo nhiệt, ồn ào; (cảnh) náo nhiệt" },
      { hanzi: "入住", pinyin: "rùzhù", pos: "đgt.", meaning: "dọn vào ở" },
      { hanzi: "日记", pinyin: "rìjì", pos: "dt.", meaning: "nhật kí" },
      { hanzi: "顺利", pinyin: "shùnlì", pos: "tt.", meaning: "thuận lợi, suôn sẻ" },
      { hanzi: "并", pinyin: "bìng", pos: "liên./phó.", meaning: "và, hơn nữa; thực ra, hoàn toàn (không)" },
      { hanzi: "客厅", pinyin: "kètīng", pos: "dt.", meaning: "phòng khách" },
      { hanzi: "台", pinyin: "tái", pos: "lượng.", meaning: "cái, chiếc (dùng cho máy móc, thiết bị...), cỗ" },
      { hanzi: "厨房", pinyin: "chúfáng", pos: "dt.", meaning: "nhà bếp" },
      { hanzi: "平常", pinyin: "píngcháng", pos: "dt./tt.", meaning: "ngày thường; bình thường" },
      { hanzi: "基本上", pinyin: "jīběnshàng", pos: "phó.", meaning: "về cơ bản, đại thể" },
      { hanzi: "整个", pinyin: "zhěnggè", pos: "tt.", meaning: "toàn bộ, cả" },
      { hanzi: "毛巾", pinyin: "máojīn", pos: "dt.", meaning: "khăn mặt, khăn bông" },
      { hanzi: "建议", pinyin: "jiànyì", pos: "dt./đgt.", meaning: "đề nghị, kiến nghị, lời khuyên" },
      { hanzi: "查看", pinyin: "chákàn", pos: "đgt.", meaning: "tra, tra xem" },
      { hanzi: "信息", pinyin: "xìnxī", pos: "dt.", meaning: "tin tức, thông tin" },
      { hanzi: "查找", pinyin: "cházhǎo", pos: "đgt.", meaning: "tìm kiếm, tra tìm" },
      { hanzi: "接着", pinyin: "jiēzhe", pos: "phó./đgt.", meaning: "tiếp đó, tiếp theo" },
      { hanzi: "同时", pinyin: "tóngshí", pos: "liên./dt.", meaning: "đồng thời, cùng lúc" },
      { hanzi: "位置", pinyin: "wèizhì", pos: "dt.", meaning: "vị trí" },
      { hanzi: "价格", pinyin: "jiàgé", pos: "dt.", meaning: "giá cả" },
      { hanzi: "理想", pinyin: "lǐxiǎng", pos: "tt./dt.", meaning: "lí tưởng, ước mơ" },
      { hanzi: "由于", pinyin: "yóuyú", pos: "liên./giới.", meaning: "bởi vì, do, vì" },
      { hanzi: "工资", pinyin: "gōngzī", pos: "dt.", meaning: "tiền lương" },
      { hanzi: "感", pinyin: "gǎn", pos: "h tố.", meaning: "cảm giác, cảm nhận" },
    ],
    passages: [],
  },
  {
    id: "hsk4-lesson-3",
    name: "Bài 3: Đời sống số & Bảo mật (Trang 024–030)",
    cn: "第三课 · 数字生活与信息安全",
    words: [
      { hanzi: "十字路口", pinyin: "shízì lùkǒu", pos: "dt.", meaning: "ngã tư" },
      { hanzi: "直接", pinyin: "zhíjiē", pos: "tt.", meaning: "trực tiếp, thẳng" },
      { hanzi: "转", pinyin: "zhuǎn", pos: "đgt.", meaning: "rẽ, quay, chuyển" },
      { hanzi: "正好", pinyin: "zhènghǎo", pos: "phó./tt.", meaning: "vừa hay, vừa đúng lúc, vừa vặn, vừa đủ" },
      { hanzi: "熟悉", pinyin: "shúxī", pos: "đgt.", meaning: "quen, thông thạo, hiểu rõ, am hiểu" },
      { hanzi: "正", pinyin: "zhèng", pos: "tt.", meaning: "chính, ngay, thẳng" },
      { hanzi: "目的地", pinyin: "mùdìdì", pos: "dt.", meaning: "điểm đến, nơi cần đến" },
      { hanzi: "下载", pinyin: "xiàzǎi", pos: "đgt.", meaning: "tải xuống, tải về" },
      { hanzi: "进行", pinyin: "jìnxíng", pos: "đgt.", meaning: "tiến hành, thực hiện" },
      { hanzi: "支付", pinyin: "zhīfù", pos: "đgt.", meaning: "chi trả, thanh toán" },
      { hanzi: "软件", pinyin: "ruǎnjiàn", pos: "dt.", meaning: "phần mềm, ứng dụng" },
      { hanzi: "不仅", pinyin: "bùjǐn", pos: "liên.", meaning: "không chỉ... (mà còn...)" },
      { hanzi: "扫码", pinyin: "sǎomǎ", pos: "đgt.", meaning: "quét mã QR" },
      { hanzi: "结账", pinyin: "jiézhàng", pos: "đgt.", meaning: "thanh toán, trả tiền" },
      { hanzi: "购物", pinyin: "gòuwù", pos: "đgt.", meaning: "mua sắm, mua hàng" },
      { hanzi: "订", pinyin: "dìng", pos: "đgt.", meaning: "đặt, đặt mua, đặt trước" },
      { hanzi: "快递", pinyin: "kuàidì", pos: "dt.", meaning: "chuyển phát nhanh, hàng giao nhanh" },
      { hanzi: "现金", pinyin: "xiànjīn", pos: "dt.", meaning: "tiền mặt" },
      { hanzi: "网购", pinyin: "wǎnggòu", pos: "đgt.", meaning: "mua hàng trực tuyến, mua sắm online" },
      { hanzi: "寄", pinyin: "jì", pos: "đgt.", meaning: "gửi (thư, hàng)" },
      { hanzi: "等", pinyin: "děng", pos: "trợ.", meaning: "v.v., vân vân (có thể lặp lại thành \"等等\")" },
      { hanzi: "货", pinyin: "huò", pos: "dt.", meaning: "hàng, hàng hoá" },
      { hanzi: "甚至", pinyin: "shènzhì", pos: "liên.", meaning: "thậm chí" },
      { hanzi: "改变", pinyin: "gǎibiàn", pos: "đgt.", meaning: "thay đổi, biến đổi" },
      { hanzi: "手指", pinyin: "shǒuzhǐ", pos: "dt.", meaning: "ngón tay" },
      { hanzi: "乱", pinyin: "luàn", pos: "phó./tt.", meaning: "bừa bãi, tuỳ tiện, lộn xộn" },
      { hanzi: "管", pinyin: "guǎn", pos: "đgt.", meaning: "quản, kiểm soát, quản lí" },
      { hanzi: "提供", pinyin: "tígōng", pos: "đgt.", meaning: "cung cấp" },
      { hanzi: "身份证", pinyin: "shēnfènzhèng", pos: "dt.", meaning: "thẻ căn cước" },
      { hanzi: "个人", pinyin: "gèrén", pos: "dt.", meaning: "cá nhân (người)" },
      { hanzi: "能否", pinyin: "néngfǒu", pos: "đgt.", meaning: "có thể... hay không" },
      { hanzi: "保护", pinyin: "bǎohù", pos: "đgt.", meaning: "bảo vệ" },
      { hanzi: "于是", pinyin: "yúshì", pos: "liên.", meaning: "thế là, vì vậy" },
      { hanzi: "密码", pinyin: "mìmǎ", pos: "dt.", meaning: "mật khẩu" },
      { hanzi: "随便", pinyin: "suíbiàn", pos: "tt./đgt./liên.", meaning: "tuỳ tiện, cầu thả" },
      { hanzi: "技术", pinyin: "jìshù", pos: "dt.", meaning: "kĩ thuật, công nghệ" },
      { hanzi: "法律", pinyin: "fǎlǜ", pos: "dt.", meaning: "luật, pháp luật" },
      { hanzi: "手段", pinyin: "shǒuduàn", pos: "dt.", meaning: "thủ đoạn, biện pháp, phương cách" },
      { hanzi: "保证", pinyin: "bǎozhèng", pos: "đgt./dt.", meaning: "bảo đảm, sự bảo đảm, lời hứa" },
      { hanzi: "网络", pinyin: "wǎngluò", pos: "dt.", meaning: "mạng, mạng internet" },
    ],
    passages: [
      {
        id: "hsk4-l3-p1",
        title: "Bài khóa 1 (课文 1 — Trang 024): Hỏi đường đi Khu dân cư Hoa Viên",
        page: "024",
        context: "一天，陈天中从学校出来迷路了，就向一位同学问路。",
        contextVi: "Một ngày nọ, Trần Thiên Trung từ trường đi ra bị lạc đường, liền hỏi đường một bạn học.",
        lines: [
          {
            speaker: "陈天中",
            hanzi: "请问，花园小区怎么走？",
            pinyin: "Qǐngwèn, Huāyuán xiǎoqū zěnme zǒu?",
            vi: "Cho hỏi, Khu dân cư Hoa Viên đi thế nào ạ?",
          },
          {
            speaker: "同学",
            hanzi: "你往前走，到十字路口不要过马路，直接右转就到小区门口了。正好我也去那边，一起走吧。",
            pinyin: "Nǐ wǎng qián zǒu, dào shízì lùkǒu bùyào guò mǎlù, zhíjiē yòuzhuǎn jiù dào xiǎoqū ménkǒu le. Zhènghǎo wǒ yě qù nàbiān, yīqǐ zǒu ba.",
            vi: "Bạn đi thẳng về phía trước, tới ngã tư đừng qua đường, rẽ phải trực tiếp là tới cổng khu dân cư rồi. Vừa hay mình cũng đi đằng đó, cùng đi nhé.",
          },
          {
            speaker: "陈天中",
            hanzi: "好的。我刚来中国，不熟悉路。北京真是太大了。",
            pinyin: "Hǎo de. Wǒ gāng lái Zhōngguó, bù shúxī lù. Běijīng zhēn shì tài dà le.",
            vi: "Vâng ạ. Tôi mới đến Trung Quốc, chưa quen đường. Bắc Kinh đúng là rộng lớn quá.",
          },
          {
            speaker: "同学",
            hanzi: "北京大是大，不过这边的路基本上都是正南正北、正东正西的，很好找。你也可以用手机地图，很容易就能找到目的地。",
            pinyin: "Běijīng dà shì dà, bùguò zhèbiān de lù jīběn shàng dōu shì zhèngnán zhèngběi, zhèngdōng zhèng xī de, hěn hǎo zhǎo. Nǐ yě kěyǐ yòng shǒujī dìtú, hěn róngyì jiù néng zhǎodào mùdìdì.",
            vi: "Bắc Kinh rộng thì có rộng thật, nhưng đường xá bên này cơ bản đều là chính Nam chính Bắc, chính Đông chính Tây, rất dễ tìm. Bạn cũng có thể dùng bản đồ trên điện thoại, rất dễ là có thể tìm thấy điểm đến.",
          },
          {
            speaker: "陈天中",
            hanzi: "嗯，不过很多中文地名我还不认识。",
            pinyin: "Ńg, bùguò hěn duō Zhōngwén dìmíng wǒ hái bù rènshi.",
            vi: "Ừm, nhưng nhiều địa danh tiếng Trung tôi vẫn chưa nhận biết được.",
          },
          {
            speaker: "同学",
            hanzi: "没关系，你很快就会熟悉的。",
            pinyin: "Méi guānxi, nǐ hěn kuài jiù huì shúxī de.",
            vi: "Không sao đâu, bạn sẽ nhanh chóng quen thôi.",
          },
        ],
        questions: [
          {
            question: "(1) 陈天中到十字路口后，应该怎么走？",
            answer: "B",
            answerText: "向右转 — Rẽ phải",
          },
          {
            question: "(2) 为了找到目的地，同学建议陈天中：",
            answer: "C",
            answerText: "用手机地图 — Dùng bản đồ điện thoại",
          },
        ],
      },
      {
        id: "hsk4-l3-p2",
        title: "Bài khóa 2 (课文 2 — Trang 026): Tải ứng dụng, thanh toán QR & mua sắm online",
        page: "026",
        context: "中午下课后，白家月和陈天中在学校食堂相遇，两人边吃饭边聊天儿。",
        contextVi: "Sau giờ học buổi trưa, Bạch Gia Nguyệt và Trần Thiên Trung gặp nhau ở căng tin trường, hai người vừa ăn cơm vừa trò chuyện.",
        lines: [
          {
            speaker: "陈天中",
            hanzi: "前两天和李文喝咖啡时，他帮我下载了微信和支付宝，教我认识里边的汉字，还教我用手机进行支付。",
            pinyin: "Qián liǎng tiān hé Lǐ Wén hē kāfēi shí, tā bāng wǒ xiàzǎi le Wēixìn hé Zhīfùbǎo, jiāo wǒ rènshi lǐbiān de Hànzì, hái jiāo wǒ yòng shǒujī jìnxíng zhīfù.",
            vi: "Hai hôm trước lúc uống cà phê với Lý Văn, cậu ấy giúp mình tải WeChat và Alipay, dạy mình nhận mặt chữ Hán bên trong, còn dạy mình dùng điện thoại để thanh toán.",
          },
          {
            speaker: "白家月",
            hanzi: "他也教了我怎么用这两个软件。",
            pinyin: "Tā yě jiāo le wǒ zěnme yòng zhè liǎng gè ruǎnjiàn.",
            vi: "Cậu ấy cũng dạy mình cách dùng hai phần mềm này.",
          },
          {
            speaker: "陈天中",
            hanzi: "现在我不仅会扫码结账，还会用手机在网上购物了。昨天我就在网上订了一台电脑，今天下午一点送到。",
            pinyin: "Xiànzài wǒ bùjǐn huì sǎomǎ jiézhàng, hái huì yòng shǒujī zài wǎngshàng gòuwù le. Zuótiān wǒ jiù zài wǎngshàng dìng le yī tái diànnǎo, jīntiān xiàwǔ yī diǎn sòngdào.",
            vi: "Bây giờ mình không chỉ biết quét mã thanh toán mà còn biết dùng điện thoại mua sắm trên mạng rồi. Hôm qua mình vừa đặt mua một chiếc máy tính trên mạng, 1 giờ chiều nay sẽ giao tới.",
          },
          {
            speaker: "白家月",
            hanzi: "学会了这些，我们在中国生活真是方便了不少。",
            pinyin: "Xuéhuì le zhèxiē, wǒmen zài Zhōngguó shēnghuó zhēn shì fāngbiàn le bù shǎo.",
            vi: "Học được những thứ này, cuộc sống của chúng ta ở Trung Quốc đúng là tiện lợi hơn không ít.",
          },
          {
            speaker: "陈天中",
            hanzi: "对。快递员要到了，我得马上回去！家月，明天见！",
            pinyin: "Duì. Kuàidìyuán yào dào le, wǒ děi mǎshàng huíqù! Jiāyuè, míngtiān jiàn!",
            vi: "Đúng vậy. Nhân viên chuyển phát sắp tới rồi, mình phải về ngay đây! Gia Nguyệt, mai gặp nhé!",
          },
          {
            speaker: "白家月",
            hanzi: "好的，天中，再见。",
            pinyin: "Hǎo de, Tiānzhōng, zàijiàn.",
            vi: "Được, Thiên Trung, tạm biệt.",
          },
        ],
        questions: [
          {
            question: "(1) 李文帮陈天中下载了什么软件？",
            answer: "D",
            answerText: "微信和支付宝 — WeChat và Alipay",
          },
          {
            question: "(2) 陈天中为什么着急回去？",
            answer: "C",
            answerText: "快递员快到了 — Nhân viên chuyển phát nhanh sắp tới",
          },
        ],
      },
      {
        id: "hsk4-l3-p3",
        title: "Bài khóa 3 (课文 3 — Trang 028): Trải nghiệm cuộc sống mới & mua sắm trực tuyến",
        page: "028",
        context: "生活新体验",
        contextVi: "Những trải nghiệm mới trong cuộc sống",
        lines: [
          {
            speaker: "",
            hanzi: "白家月和陈天中刚到北京时就发现，中国人在饭馆或超市结账时，几乎都用手机支付，只有他们用现金结账。",
            pinyin: "Bái Jiāyuè hé Chén Tiānzhōng gāng dào Běijīng shí jiù fāxiàn, Zhōngguórén zài fànguǎn huò chāoshì jiézhàng shí, jīhū dōu yòng shǒujī zhīfù, zhǐyǒu tāmen yòng xiànjīn jiézhàng.",
            vi: "Bạch Gia Nguyệt và Trần Thiên Trung khi mới đến Bắc Kinh đã phát hiện ra rằng người Trung Quốc khi thanh toán ở quán ăn hoặc siêu thị gần như đều dùng điện thoại để trả tiền, chỉ có họ là dùng tiền mặt để thanh toán.",
          },
          {
            speaker: "",
            hanzi: "在李文的帮助下，白家月和陈天中也都会了用手机支付、网购、寄快递等等。在中国网购，不仅选择多、价格不高，而且送货很快，很多留学生甚至改变了自己的购物习惯。不过，由于网购太方便了，动动手指就能买到想要的东西，他们也开始担心自己在网购时会乱花钱。怎么才能管住自己不乱花钱呢？",
            pinyin: "Zài Lǐ Wén de bāngzhù xià, Bái Jiāyuè hé Chén Tiānzhōng yě dōu huì le yòng shǒujī zhīfù, wǎnggòu, jì kuàidì děngděng. Zài Zhōngguó wǎnggòu, bùjǐn xuǎnzé duō, jiàgé bù gāo, érqiě sònghuò hěn kuài, hěn duō liúxuéshēng shènzhì gǎibiàn le zìjǐ de gòuwù xíguàn. Bùguò, yóuyú wǎnggòu tài fāngbiàn le, dòngdong shǒuzhǐ jiù néng mǎidào xiǎngyào de dōngxi, tāmen yě kāishǐ dānxīn zìjǐ zài wǎnggòu shí huì luàn huāqián. Zěnme cáinéng guǎnzhù zìjǐ bù luàn huāqián ne?",
            vi: "Dưới sự giúp đỡ của Lý Văn, Bạch Gia Nguyệt và Trần Thiên Trung cũng đều biết dùng điện thoại thanh toán, mua sắm online, gửi chuyển phát nhanh, v.v. Mua sắm online ở Trung Quốc không chỉ nhiều lựa chọn, giá cả không cao mà giao hàng còn rất nhanh, nhiều du học sinh thậm chí đã thay đổi thói quen mua sắm của mình. Tuy nhiên, bởi vì mua sắm online quá tiện lợi, cử động ngón tay một chút là có thể mua được món đồ mình muốn, họ cũng bắt đầu lo lắng bản thân sẽ tiêu tiền bừa bãi khi mua sắm online. Làm thế nào mới có thể kiểm soát bản thân không tiêu tiền bừa bãi đây?",
          },
        ],
        questions: [
          {
            question: "(1) 白家月和陈天中发现中国人在饭馆吃饭有什么习惯？",
            answer: "B",
            answerText: "用手机支付 — Thanh toán bằng điện thoại",
          },
          {
            question: "(2) 根据课文，留学生网购时会担心什么？",
            answer: "A",
            answerText: "乱花钱 — Tiêu tiền bừa bãi",
          },
        ],
      },
      {
        id: "hsk4-l3-p4",
        title: "Bài khóa 4 (课文 4 — Trang 030): Bảo vệ thông tin cá nhân khi dùng điện thoại",
        page: "030",
        context: "用手机时如何保护个人信息",
        contextVi: "Bảo vệ thông tin cá nhân như thế nào khi dùng điện thoại",
        lines: [
          {
            speaker: "",
            hanzi: "网上购物或者订票时，我们经常需要提供姓名、手机号、身份证号等个人信息。在提供这些信息时，我们也会担心：我的个人信息能否得到保护？于是，有人在网上说出了自己的担心，很快就有新人给出了一些建议。比如，别把密码随便告诉别人，不在网上发自己的车票、机票信息……",
            pinyin: "Wǎngshàng gòuwù huòzhě dìngpiào shí, wǒmen jīngcháng xūyào tígōng xìngmíng, shǒujīhào, shēnfènzhènghào děng gèrén xìnxī. Zài tígōng zhèxiē xìnxī shí, wǒmen yě huì dānxīn: wǒ de gèrén xìnxī néngfǒu dédào bǎohù? Yúshì, yǒurén zài wǎngshàng shuōchū le zìjǐ de dānxīn, hěn kuài jiù yǒurén gěichū le yīxiē jiànyì. Bǐrú, bié bǎ mìmǎ suíbiàn gàosu biérén, bù zài wǎngshàng fā zìjǐ de chēpiào, jīpiào xìnxī……",
            vi: "Khi mua sắm online hoặc đặt vé, chúng ta thường xuyên cần cung cấp thông tin cá nhân như họ tên, số điện thoại, số thẻ căn cước... Khi cung cấp những thông tin này, chúng ta cũng sẽ lo lắng: thông tin cá nhân của mình có thể được bảo vệ hay không? Thế là có người đã nói ra nỗi lo của mình trên mạng, rất nhanh liền có người đưa ra một số lời khuyên. Ví dụ như đừng tùy tiện nói mật khẩu cho người khác, không đăng thông tin vé tàu, vé máy bay của mình lên mạng...",
          },
          {
            speaker: "",
            hanzi: "现在，很多国家也通过技术、法律等手段来保证个人信息安全。比如中国的网络安全法、个人信息保护法等就很好地保护了人们的个人信息。",
            pinyin: "Xiànzài, hěn duō guójiā yě tōngguò jìshù, fǎlǜ děng shǒuduàn lái bǎozhèng gèrén xìnxī ānquán. Bǐrú Zhōngguó de Wǎngluò Ānquán Fǎ, Gèrén Xìnxī Bǎohù Fǎ děng jiù hěn hǎo de bǎohù le rénmen de gèrén xìnxī.",
            vi: "Hiện nay, rất nhiều quốc gia cũng thông qua các biện pháp như kỹ thuật, pháp luật... để bảo đảm an toàn thông tin cá nhân. Ví dụ như Luật An ninh mạng, Luật Bảo vệ thông tin cá nhân của Trung Quốc đã bảo vệ rất tốt thông tin cá nhân của mọi người.",
          },
        ],
        questions: [
          {
            question: "(1) 网上购物或者订票时，经常需要提供哪些信息？",
            answer: "D",
            answerText: "以上都需要 — Tất cả các thông tin trên đều cần",
          },
          {
            question: "(2) 下列哪项不是课文中的建议？",
            answer: "C",
            answerText: "不在咖啡馆收发邮件 — Không gửi/nhận email ở quán cà phê",
          },
        ],
      },
    ],
  },
];

let HSK4_TOPICS = [];
let HSK4_VOCAB = [];

/**
 * Quản lý dữ liệu mở HSK 4 (gộp dữ liệu gốc HSK4_LESSONS + custom_hsk4_data từ localStorage)
 */
const HSK4Store = (() => {
  function readCustomData() {
    try {
      const raw = localStorage.getItem(HSK4_CUSTOM_STORAGE_KEY);
      if (!raw) return { lessons: [] };
      const parsed = JSON.parse(raw);
      return {
        lessons: Array.isArray(parsed.lessons) ? parsed.lessons : [],
      };
    } catch (e) {
      console.warn("[HSK4Store] Lỗi đọc custom_hsk4_data:", e);
      return { lessons: [] };
    }
  }

  function writeCustomData(data) {
    try {
      localStorage.setItem(HSK4_CUSTOM_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("[HSK4Store] Lỗi lưu custom_hsk4_data:", e);
      return false;
    }
  }

  function getMergedLessons() {
    const custom = readCustomData();
    const map = new Map();

    // 1. Nạp bài gốc từ HSK4_LESSONS
    HSK4_LESSONS.forEach((lesson) => {
      map.set(lesson.id, {
        id: lesson.id,
        name: lesson.name,
        cn: lesson.cn || "",
        words: Array.isArray(lesson.words) ? lesson.words.map((w) => ({ ...w })) : [],
        passages: Array.isArray(lesson.passages) ? lesson.passages.map((p) => ({ ...p })) : [],
        isCustom: false,
      });
    });

    // 2. Gộp thêm dữ liệu tùy chỉnh (bài mới hoặc từ bổ sung vào bài cũ)
    custom.lessons.forEach((cLesson) => {
      if (!cLesson || !cLesson.id) return;
      if (map.has(cLesson.id)) {
        const target = map.get(cLesson.id);
        if (Array.isArray(cLesson.words)) {
          target.words = target.words.concat(cLesson.words.map((w) => ({ ...w, isCustom: true })));
        }
        if (Array.isArray(cLesson.passages)) {
          target.passages = target.passages.concat(cLesson.passages);
        }
      } else {
        map.set(cLesson.id, {
          id: cLesson.id,
          name: cLesson.name || cLesson.id,
          cn: cLesson.cn || "自选课程",
          words: Array.isArray(cLesson.words) ? cLesson.words.map((w) => ({ ...w, isCustom: true })) : [],
          passages: Array.isArray(cLesson.passages) ? cLesson.passages : [],
          isCustom: true,
        });
      }
    });

    return Array.from(map.values());
  }

  function sync() {
    const mergedLessons = getMergedLessons();
    const nextTopics = [];
    const nextVocab = [];
    let nextId = 20001;

    mergedLessons.forEach((lesson) => {
      const words = lesson.words || [];
      nextTopics.push({
        id: lesson.id,
        level: 4,
        name: lesson.name,
        cn: lesson.cn || "",
        count: words.length,
        hasPassages: Boolean(lesson.passages && lesson.passages.length),
        isCustom: Boolean(lesson.isCustom),
      });

      words.forEach((w) => {
        const id = w.id != null ? w.id : nextId++;
        nextVocab.push({
          id,
          level: 4,
          topicId: lesson.id,
          lessonId: lesson.id,
          lessonTitle: lesson.name,
          hanzi: (w.hanzi || "").trim(),
          pinyin: (w.pinyin || "").trim(),
          pos: (w.pos || "").trim(),
          meaning: (w.meaning || "").trim(),
          isCustom: Boolean(w.isCustom),
        });
      });
    });

    HSK4_TOPICS = nextTopics;
    HSK4_VOCAB = nextVocab;

    // Đồng bộ vào TOPICS toàn cục
    if (typeof TOPICS !== "undefined") {
      for (let i = TOPICS.length - 1; i >= 0; i--) {
        if (TOPICS[i].level === 4) TOPICS.splice(i, 1);
      }
      HSK4_TOPICS.forEach((t) => TOPICS.push(t));
    }

    // Đồng bộ vào VOCAB_DATA toàn cục
    if (typeof VOCAB_DATA !== "undefined") {
      for (let i = VOCAB_DATA.length - 1; i >= 0; i--) {
        if (VOCAB_DATA[i].level === 4) VOCAB_DATA.splice(i, 1);
      }
      HSK4_VOCAB.forEach((w) => VOCAB_DATA.push(w));
    }

    // Cập nhật tổng số từ trong HSK_LEVELS
    if (typeof HSK_LEVELS !== "undefined") {
      const hsk4Lvl = HSK_LEVELS.find((l) => l.id === 4);
      if (hsk4Lvl) hsk4Lvl.totalWords = HSK4_VOCAB.length;
    }

    // Làm mới chỉ mục DataStore
    if (typeof DataStore !== "undefined" && typeof DataStore.invalidateVocabIndex === "function") {
      DataStore.invalidateVocabIndex();
    }

    return { lessons: mergedLessons, vocabCount: HSK4_VOCAB.length };
  }

  /**
   * Phân tích chuỗi nhập nhanh:
   * - Hỗ trợ JSON (mảng từ vựng hoặc object bài học { lessonTitle, words, passages })
   * - Hỗ trợ từng dòng: "Hán tự | Pinyin | Từ loại | Nghĩa" (hoặc bỏ qua Từ loại: "Hán tự | Pinyin | Nghĩa")
   */
  function parseInput(rawText) {
    const trimmed = (rawText || "").trim();
    if (!trimmed) return { words: [], passages: [], lessonTitle: null, lessonCn: null };

    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const words = parsed
          .filter((item) => item && item.hanzi)
          .map((item) => ({
            hanzi: String(item.hanzi).trim(),
            pinyin: String(item.pinyin || "").trim(),
            pos: String(item.pos || "").trim(),
            meaning: String(item.meaning || "").trim(),
          }));
        return { words, passages: [], lessonTitle: null, lessonCn: null };
      }
      if (parsed && typeof parsed === "object") {
        const words = Array.isArray(parsed.words)
          ? parsed.words
              .filter((item) => item && item.hanzi)
              .map((item) => ({
                hanzi: String(item.hanzi).trim(),
                pinyin: String(item.pinyin || "").trim(),
                pos: String(item.pos || "").trim(),
                meaning: String(item.meaning || "").trim(),
              }))
          : [];
        const passages = Array.isArray(parsed.passages) ? parsed.passages : [];
        return {
          words,
          passages,
          lessonTitle: parsed.lessonTitle || parsed.name || null,
          lessonCn: parsed.cn || null,
        };
      }
    }

    // Định dạng văn bản: Hán tự | Pinyin | Từ loại | Nghĩa
    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const words = [];
    for (const line of lines) {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length >= 2 && parts[0]) {
        if (parts.length >= 4) {
          words.push({ hanzi: parts[0], pinyin: parts[1], pos: parts[2], meaning: parts.slice(3).join(" | ") });
        } else if (parts.length === 3) {
          words.push({ hanzi: parts[0], pinyin: parts[1], pos: "", meaning: parts[2] });
        } else {
          words.push({ hanzi: parts[0], pinyin: "", pos: "", meaning: parts[1] });
        }
      }
    }
    return { words, passages: [], lessonTitle: null, lessonCn: null };
  }

  /**
   * Thêm từ mới / bài mới vào HSK 4 và lưu localStorage
   */
  function appendData({ targetLessonId, newLessonTitle, newLessonCn, words = [], passages = [] }) {
    if ((!words || !words.length) && (!passages || !passages.length)) {
      throw new Error("Không có từ vựng hoặc bài khóa hợp lệ để thêm.");
    }

    const custom = readCustomData();
    let lessonId = targetLessonId;

    if (!lessonId || lessonId === "__new__") {
      const existingCount = getMergedLessons().length;
      lessonId = `hsk4-lesson-custom-${Date.now()}`;
      const title = (newLessonTitle || "").trim() || `Bài ${existingCount + 1}`;
      custom.lessons.push({
        id: lessonId,
        name: title,
        cn: (newLessonCn || "").trim() || "每日补充",
        words,
        passages,
      });
    } else {
      let existingCustom = custom.lessons.find((l) => l.id === lessonId);
      if (!existingCustom) {
        const builtIn = HSK4_LESSONS.find((l) => l.id === lessonId);
        existingCustom = {
          id: lessonId,
          name: builtIn ? builtIn.name : lessonId,
          cn: builtIn ? builtIn.cn : "",
          words: [],
          passages: [],
        };
        custom.lessons.push(existingCustom);
      }
      existingCustom.words = (existingCustom.words || []).concat(words);
      existingCustom.passages = (existingCustom.passages || []).concat(passages);
    }

    writeCustomData(custom);
    const result = sync();
    return { lessonId, addedWords: words.length, addedPassages: passages.length, ...result };
  }

  function clearCustomData() {
    localStorage.removeItem(HSK4_CUSTOM_STORAGE_KEY);
    return sync();
  }

  function getPassages(lessonId) {
    const merged = getMergedLessons();
    if (!lessonId || lessonId === "all") {
      return merged.flatMap((l) => (l.passages || []).map((p) => ({ ...p, lessonId: l.id, lessonName: l.name })));
    }
    const found = merged.find((l) => l.id === lessonId);
    return found && Array.isArray(found.passages)
      ? found.passages.map((p) => ({ ...p, lessonId: found.id, lessonName: found.name }))
      : [];
  }

  return {
    getLessons: getMergedLessons,
    getPassages,
    parseInput,
    appendData,
    clearCustomData,
    hasCustomData: () => readCustomData().lessons.length > 0,
    sync,
  };
})();

if (typeof window !== "undefined") {
  window.HSK4Store = HSK4Store;
}

// Khởi chạy đồng bộ ngay khi nạp script
HSK4Store.sync();
