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
  {
    id: "hsk4-lesson-4",
    name: "Bài 4: Cách xếp chỗ ngồi trên bàn ăn (Trang 054)",
    cn: "第四课 · 中国餐桌上的座位安排",
    words: [
      { hanzi: "随意", pinyin: "suíyì", pos: "tt.", meaning: "tuỳ ý, thoải mái" },
      { hanzi: "正式", pinyin: "zhèngshì", pos: "tt.", meaning: "chính thức, trang trọng" },
      { hanzi: "普通", pinyin: "pǔtōng", pos: "tt.", meaning: "thông thường, bình thường" },
      { hanzi: "重视", pinyin: "zhòngshì", pos: "đgt.", meaning: "coi trọng, chú trọng, trọng thị" },
      { hanzi: "座位", pinyin: "zuòwèi", pos: "dt.", meaning: "chỗ ngồi" },
      { hanzi: "安排", pinyin: "ānpái", pos: "đgt.", meaning: "sắp xếp, bố trí" },
      { hanzi: "按照", pinyin: "ànzhào", pos: "giới.", meaning: "theo, căn cứ" },
      { hanzi: "年龄", pinyin: "niánlíng", pos: "dt.", meaning: "tuổi, độ tuổi" },
      { hanzi: "面对", pinyin: "miànduì", pos: "đgt.", meaning: "đối diện, hướng về" },
      { hanzi: "主人", pinyin: "zhǔrén", pos: "dt.", meaning: "chủ nhà, chủ" },
      { hanzi: "等", pinyin: "děng", pos: "giới.", meaning: "đợi đến, chờ đến khi" },
      { hanzi: "尊重", pinyin: "zūnzhòng", pos: "đgt.", meaning: "tôn trọng" },
    ],
    passages: [
      {
        id: "hsk4-l4-p4",
        title: "Bài khóa 4 (课文 4 — Trang 054): Cách xếp chỗ ngồi trên bàn ăn của người Trung Quốc",
        page: "054",
        context: "中国餐桌上的座位安排",
        contextVi: "Cách xếp chỗ ngồi trên bàn ăn của người Trung Quốc",
        lines: [
          {
            speaker: "",
            hanzi: "今天吃饭的时候，大家坐得比较随意。李文告诉白家月，在中国，正式聚餐和普通聚餐不同，正式聚餐时人们比较重视座位的安排，比如可以按照年龄大小来安排，年龄比较大的客人往往会坐在中间或者面对门口的座位。大家坐下时，主人会请客人先坐。如果聚餐时有老人，年轻人要等老人坐下后再坐。白家月听后觉得很有意思，她认为这么做是照顾客人、尊重老人的表现。",
            pinyin: "Jīntiān chīfàn de shíhou, dàjiā zuò de bǐjiào suíyì. Lǐ Wén gàosu Bái Jiāyuè, zài Zhōngguó, zhèngshì jùcān hé pǔtōng jùcān bù tóng, zhèngshì jùcān shí rénmen bǐjiào zhòngshì zuòwèi de ānpái, bǐrú kěyǐ ànzhào niánlíng dàxiǎo lái ānpái, niánlíng bǐjiào dà de kèrén wǎngwǎng huì zuò zài zhōngjiān huòzhě miànduì ménkǒu de zuòwèi. Dàjiā zuòxià shí, zhǔrén huì qǐng kèrén xiān zuò. Rúguǒ jùcān shí yǒu lǎorén, niánqīngrén yào děng lǎorén zuòxià hòu zài zuò. Bái Jiāyuè tīng hòu juéde hěn yǒu yìsi, tā rènwéi zhème zuò shì zhàogù kèrén, zūnzhòng lǎorén de biǎoxiàn.",
            vi: "Hôm nay khi ăn cơm, mọi người ngồi khá thoải mái. Lý Văn nói với Bạch Gia Nguyệt rằng ở Trung Quốc, tiệc tụ họp chính thức khác với tụ họp thông thường. Khi tụ họp chính thức, mọi người khá coi trọng việc sắp xếp chỗ ngồi, ví dụ có thể sắp xếp theo tuổi tác lớn nhỏ, khách lớn tuổi thường ngồi ở giữa hoặc chỗ ngồi đối diện cửa ra vào. Khi mọi người ngồi xuống, chủ nhà sẽ mời khách ngồi trước. Nếu buổi tụ họp có người lớn tuổi, người trẻ phải đợi người lớn tuổi ngồi xuống rồi mới ngồi. Bạch Gia Nguyệt nghe xong thấy rất thú vị, cô ấy cho rằng làm như vậy là biểu hiện của việc quan tâm khách và tôn trọng người lớn tuổi.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "D",
            answerText: "年龄大的客人 — Khách lớn tuổi",
          },
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "老人 — Người lớn tuổi",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-6",
    name: "Bài 6: Khám bệnh ở Trung Quốc (Trang 060–066)",
    cn: "第六课 · 在中国看病",
    words: [
      { hanzi: "咳嗽", pinyin: "késou", pos: "đgt.", meaning: "ho" },
      { hanzi: "咳", pinyin: "ké", pos: "đgt.", meaning: "ho" },
      { hanzi: "厉害", pinyin: "lìhai", pos: "tt.", meaning: "dữ dội, nặng, ghê gớm" },
      { hanzi: "严重", pinyin: "yánzhòng", pos: "tt.", meaning: "nghiêm trọng, nặng" },
      { hanzi: "赶快", pinyin: "gǎnkuài", pos: "phó.", meaning: "nhanh chóng, mau lên" },
      { hanzi: "陪", pinyin: "péi", pos: "đgt.", meaning: "đi cùng, tháp tùng" },
      { hanzi: "翻译", pinyin: "fānyì", pos: "đgt./dt.", meaning: "phiên dịch, dịch; người phiên dịch" },
      { hanzi: "护士", pinyin: "hùshi", pos: "dt.", meaning: "điều dưỡng, hộ lí" },
      { hanzi: "表", pinyin: "biǎo", pos: "dt.", meaning: "biểu mẫu, bảng" },
      { hanzi: "性别", pinyin: "xìngbié", pos: "dt.", meaning: "giới tính" },
      { hanzi: "国籍", pinyin: "guójí", pos: "dt.", meaning: "quốc tịch" },
      { hanzi: "家庭", pinyin: "jiātíng", pos: "dt.", meaning: "gia đình" },
      { hanzi: "地址", pinyin: "dìzhǐ", pos: "dt.", meaning: "địa chỉ" },
      { hanzi: "挂号", pinyin: "guàhào", pos: "đgt.", meaning: "lấy số, đăng kí (khám bệnh)" },
      { hanzi: "排队", pinyin: "páiduì", pos: "đgt.", meaning: "xếp hàng" },
      { hanzi: "大厅", pinyin: "dàtīng", pos: "dt.", meaning: "đại sảnh, sảnh lớn" },
      { hanzi: "通", pinyin: "tōng", pos: "đgt.", meaning: "thông, hiểu, thông thạo" },
      { hanzi: "过程", pinyin: "guòchéng", pos: "dt.", meaning: "quá trình" },
      { hanzi: "部", pinyin: "bù", pos: "dt.", meaning: "bộ, phòng, ban, quầy, bộ phận" },
      { hanzi: "收费", pinyin: "shōufèi", pos: "đgt.", meaning: "thu phí" },
      { hanzi: "情况", pinyin: "qíngkuàng", pos: "dt.", meaning: "tình hình, tình trạng" },
      { hanzi: "好", pinyin: "hǎo", pos: "đgt.", meaning: "để, để mà (biểu thị mục đích)" },
      { hanzi: "治疗", pinyin: "zhìliáo", pos: "đgt.", meaning: "điều trị, chữa trị" },
      { hanzi: "步", pinyin: "bù", pos: "dt.", meaning: "bước" },
    ],
    passages: [
      {
        id: "hsk4-l6-p1",
        title: "Bài khóa 1 (课文 1 — Trang 060): Bạch Gia Nguyệt nằm trên giường gọi điện cho Lý Văn",
        page: "060",
        context: "白家月躺在床上给李文打电话",
        contextVi: "Bạch Gia Nguyệt nằm trên giường gọi điện cho Lý Văn",
        lines: [
          {
            speaker: "白家月",
            hanzi: "喂，李文，我身体不舒服。",
            pinyin: "Wèi, Lǐ Wén, wǒ shēntǐ bù shūfu.",
            vi: "Alô, Lý Văn, cơ thể tớ không khỏe.",
          },
          {
            speaker: "李文",
            hanzi: "你怎么了？听你的声音，好像感冒了。",
            pinyin: "Nǐ zěnme le? Tīng nǐ de shēngyīn, hǎoxiàng gǎnmào le.",
            vi: "Cậu làm sao thế? Nghe giọng cậu, giống bị cảm rồi.",
          },
          {
            speaker: "白家月",
            hanzi: "对，我还发烧，一直咳嗽，咳得很厉害。",
            pinyin: "Duì, wǒ hái fāshāo, yīzhí késou, ké de hěn lìhai.",
            vi: "Đúng vậy, tớ còn bị sốt, ho liên tục, ho rất dữ dội.",
          },
          {
            speaker: "李文",
            hanzi: "那挺严重的，最好赶快去医院检查一下。",
            pinyin: "Nà tǐng yánzhòng de, zuìhǎo gǎnkuài qù yīyuàn jiǎnchá yīxià.",
            vi: "Thế cũng khá nghiêm trọng đấy, tốt nhất mau chóng đến bệnh viện kiểm tra một chút.",
          },
          {
            speaker: "白家月",
            hanzi: "我也这么想，不过我来中国后还没去过医院，不知道怎么在中国的医院看病。",
            pinyin: "Wǒ yě zhème xiǎng, bùguò wǒ lái Zhōngguó hòu hái méi qù guò yīyuàn, bù zhīdào zěnme zài Zhōngguó de yīyuàn kànbìng.",
            vi: "Tớ cũng nghĩ vậy, nhưng từ sau khi đến Trung Quốc tớ chưa đi bệnh viện lần nào, không biết khám bệnh ở bệnh viện Trung Quốc như thế nào.",
          },
          {
            speaker: "李文",
            hanzi: "没关系，我陪你一起去，还能帮你翻译。你在家等一下，我现在就去接你。",
            pinyin: "Méi guānxi, wǒ péi nǐ yīqǐ qù, hái néng bāng nǐ fānyì. Nǐ zài jiā děng yīxià, wǒ xiànzài jiù qù jiē nǐ.",
            vi: "Không sao, tớ đi cùng cậu, còn có thể giúp cậu phiên dịch. Cậu đợi ở nhà một lát, tớ đến đón cậu ngay bây giờ.",
          },
          {
            speaker: "白家月",
            hanzi: "太好了！有你陪着，我就放心多了。",
            pinyin: "Tài hǎo le! Yǒu nǐ péizhe, wǒ jiù fàngxīn duō le.",
            vi: "Tốt quá! Có cậu đi cùng, tớ yên tâm hơn nhiều rồi.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "在家休息 — Nghỉ ngơi ở nhà",
          },
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "不知道怎么看病 — Không biết khám bệnh như thế nào",
          },
        ],
      },
      {
        id: "hsk4-l6-p2",
        title: "Bài khóa 2 (课文 2 — Trang 062): Lý Văn giúp Bạch Gia Nguyệt làm thủ tục khám bệnh",
        page: "062",
        context: "李文帮白家月办看病手续",
        contextVi: "Lý Văn giúp Bạch Gia Nguyệt làm thủ tục khám bệnh",
        lines: [
          {
            speaker: "李文",
            hanzi: "护士，您好，我的这位外国朋友生病了，第一次来这里看病，需要怎么做？",
            pinyin: "Hùshi, nín hǎo, wǒ de zhè wèi wàiguó péngyou shēngbìng le, dì-yī cì lái zhèlǐ kànbìng, xūyào zěnme zuò?",
            vi: "Chào điều dưỡng/hộ lí, người bạn nước ngoài này của tôi bị ốm, lần đầu tiên đến đây khám bệnh, cần phải làm thế nào ạ?",
          },
          {
            speaker: "护士",
            hanzi: "请在这张表上写上病人的姓名、性别、国籍、年龄、电话号码和家庭地址。",
            pinyin: "Qǐng zài zhè zhāng biǎo shàng xiě shàng bìngrén de xìngmíng, xìngbié, guójí, niánlíng, diànhuà hàomǎ hé jiātíng dìzhǐ.",
            vi: "Xin hãy điền vào tờ biểu mẫu này họ tên, giới tính, quốc tịch, tuổi tác, số điện thoại và địa chỉ gia đình của bệnh nhân.",
          },
          {
            speaker: "李文",
            hanzi: "我写好了，您看看，这样可以吗？",
            pinyin: "Wǒ xiě hǎo le, nín kànkan, zhèyàng kěyǐ ma?",
            vi: "Tôi điền xong rồi, bà xem giúp, thế này được chưa ạ?",
          },
          {
            speaker: "护士",
            hanzi: "没问题，您拿着病人的护照去挂号吧。",
            pinyin: "Méi wèntí, nín názhe bìngrén de hùzhào qù guàhào ba.",
            vi: "Không vấn đề gì, anh cầm hộ chiếu của bệnh nhân đi lấy số/đăng kí khám nhé.",
          },
          {
            speaker: "李文",
            hanzi: "家月，我去排队挂号，你先在大厅休息，别着急。",
            pinyin: "Jiāyuè, wǒ qù páiduì guàhào, nǐ xiān zài dàtīng xiūxi, bié zháojí.",
            vi: "Gia Nguyệt, tớ đi xếp hàng lấy số, cậu nghỉ ở đại sảnh trước đi, đừng lo lắng.",
          },
          {
            speaker: "白家月",
            hanzi: "好的，真是太谢谢你了！",
            pinyin: "Hǎo de, zhēn shì tài xièxie nǐ le!",
            vi: "Được, thực sự cảm ơn cậu nhiều lắm!",
          },
          {
            speaker: "李文",
            hanzi: "你跟我有什么好客气的。",
            pinyin: "Nǐ gēn wǒ yǒu shénme hǎo kèqi de.",
            vi: "Cậu với tớ có gì mà khách sáo.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "D",
            answerText: "在表上写病人的信息 — Điền thông tin bệnh nhân lên biểu mẫu",
          },
          {
            question: "Câu hỏi (2)",
            answer: "A",
            answerText: "挂号 — Đi lấy số khám bệnh",
          },
        ],
      },
      {
        id: "hsk4-l6-p4",
        title: "Bài khóa 4 (课文 4 — Trang 066): Người nước ngoài lần đầu khám bệnh ở Trung Quốc",
        page: "066",
        context: "外国人第一次在中国看病",
        contextVi: "Người nước ngoài lần đầu khám bệnh ở Trung Quốc",
        lines: [
          {
            speaker: "",
            hanzi: "外国人第一次在中国看病，可能会担心语言不通，或者觉得看病的过程和自己的国家不同。其实，这些问题都有办法解决。有的医院有国际部，那里的医生一般会说英文，交流比较方便，但是国际部的收费比较高。如果没有特别需要，可以选择普通部，用简单的中文和医生交流。在中国看病要先挂号，然后再去找医生。医生会问病人的情况，有时还会做一些检查，好给出合适的治疗方法。只要按照医生说的一步一步来，一般都可以顺利得到治疗。",
            pinyin: "Wàiguórén dì-yī cì zài Zhōngguó kànbìng, kěnéng huì dānxīn yǔyán bù tōng, huòzhě juéde kànbìng de guòchéng hé zìjǐ de guójiā bù tóng. Qíshí, zhèxiē wèntí dōu yǒu bànfǎ jiějué. Yǒude yīyuàn yǒu guójìbù, nàlǐ de yīshēng yībān huì shuō Yīngwén, jiāoliú bǐjiào fāngbiàn, dànshì guójìbù de shōufèi bǐjiào gāo. Rúguǒ méiyǒu tèbié xūyào, kěyǐ xuǎnzé pǔtōngbù, yòng jiǎndān de Zhōngwén hé yīshēng jiāoliú. Zài Zhōngguó kànbìng yào xiān guàhào, ránhòu zài qù zhǎo yīshēng. Yīshēng huì wèn bìngrén de qíngkuàng, yǒushí hái huì zuò yīxiē jiǎnchá, hǎo gěichū héshì de zhìliáo fāngfǎ. Zhǐyào ànzhào yīshēng shuō de yī bù yī bù lái, yībān dōu kěyǐ shùnlì dédào zhìliáo.",
            vi: "Người nước ngoài lần đầu tiên đến khám bệnh ở Trung Quốc có thể sẽ lo lắng bất đồng ngôn ngữ, hoặc cảm thấy quy trình khám bệnh khác với nước mình. Thực ra những vấn đề này đều có cách giải quyết. Một số bệnh viện có khoa quốc tế, bác sĩ ở đó thường nói được tiếng Anh, giao lưu khá thuận tiện, nhưng phí của khoa quốc tế khá cao. Nếu không có nhu cầu đặc biệt, có thể chọn khoa thông thường, dùng tiếng Trung đơn giản giao lưu với bác sĩ. Ở Trung Quốc khám bệnh phải lấy số trước, sau đó mới đi gặp bác sĩ. Bác sĩ sẽ hỏi tình hình của bệnh nhân, đôi khi còn làm một số kiểm tra, để đưa ra phương pháp điều trị phù hợp. Chỉ cần làm theo từng bước bác sĩ nói, nhìn chung đều có thể thuận lợi được điều trị.",
          },
        ],
        questions: [
          {
            question: "Trả lời câu hỏi (1)",
            answer: "可能会担心语言不通，或者觉得看病的过程和自己的国家不同。",
            answerText: "Có thể lo lắng bất đồng ngôn ngữ, hoặc cảm thấy quy trình khám bệnh khác với nước mình.",
          },
          {
            question: "Trả lời câu hỏi (2)",
            answer: "要先挂号，然后再去找医生。医生会问病人的情况，有时还会做一些检查，好给出合适的治疗方法，最后按照医生说的一步一步来。",
            answerText: "Phải lấy số trước, sau đó mới gặp bác sĩ. Bác sĩ hỏi tình hình bệnh nhân, đôi khi làm thêm kiểm tra để đưa ra phương pháp điều trị phù hợp, rồi làm theo từng bước bác sĩ hướng dẫn.",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-7",
    name: "Bài 7: Công việc & Điều tra thị trường (Trang 072–078)",
    cn: "第七课 · 工作与市场调查",
    words: [
      { hanzi: "打扰", pinyin: "dǎrǎo", pos: "đgt.", meaning: "làm phiền, quấy rầy" },
      { hanzi: "市场", pinyin: "shìchǎng", pos: "dt.", meaning: "thị trường, chợ" },
      { hanzi: "调查", pinyin: "diàochá", pos: "đgt.", meaning: "điều tra, khảo sát" },
      { hanzi: "计划", pinyin: "jìhuà", pos: "dt./đgt.", meaning: "kế hoạch; lên kế hoạch" },
      { hanzi: "内容", pinyin: "nèiróng", pos: "dt.", meaning: "nội dung" },
      { hanzi: "改", pinyin: "gǎi", pos: "đgt.", meaning: "sửa, đổi, chỉnh sửa" },
      { hanzi: "细心", pinyin: "xìxīn", pos: "tt.", meaning: "tỉ mỉ, cẩn thận, chu đáo" },
      { hanzi: "客户", pinyin: "kèhù", pos: "dt.", meaning: "khách hàng" },
      { hanzi: "真正", pinyin: "zhēnzhèng", pos: "tt./phó.", meaning: "thật sự, đích thực, thực sự" },
      { hanzi: "想法", pinyin: "xiǎngfǎ", pos: "dt.", meaning: "ý kiến, suy nghĩ" },
      { hanzi: "任务", pinyin: "rènwù", pos: "dt.", meaning: "nhiệm vụ" },
      { hanzi: "及时", pinyin: "jíshí", pos: "phó./tt.", meaning: "kịp thời, ngay lúc, đúng lúc" },
      { hanzi: "出差", pinyin: "chūchāi", pos: "đgt.", meaning: "đi công tác" },
      { hanzi: "经验", pinyin: "jīngyàn", pos: "dt.", meaning: "kinh nghiệm" },
      { hanzi: "采访", pinyin: "cǎifǎng", pos: "đgt.", meaning: "phỏng vấn" },
      { hanzi: "产品", pinyin: "chǎnpǐn", pos: "dt.", meaning: "sản phẩm" },
      { hanzi: "看法", pinyin: "kànfǎ", pos: "dt.", meaning: "cách nhìn, quan điểm" },
      { hanzi: "提前", pinyin: "tíqián", pos: "đgt.", meaning: "trước hạn, trước thời hạn, sớm hơn dự kiến" },
      { hanzi: "便于", pinyin: "biànyú", pos: "đgt.", meaning: "tiện cho, thuận tiện để" },
      { hanzi: "既然", pinyin: "jìrán", pos: "liên.", meaning: "đã... thì, vì đã" },
      { hanzi: "谈", pinyin: "tán", pos: "đgt.", meaning: "bàn, nói, thương lượng" },
      { hanzi: "笔", pinyin: "bǐ", pos: "lượng.", meaning: "khoản, món, vụ, mối (dùng cho khoản tiền, giao dịch)" },
      { hanzi: "生意", pinyin: "shēngyi", pos: "dt.", meaning: "việc làm ăn, kinh doanh" },
      { hanzi: "困难", pinyin: "kùnnan", pos: "dt./tt.", meaning: "khó khăn" },
      { hanzi: "优点", pinyin: "yōudiǎn", pos: "dt.", meaning: "ưu điểm" },
      { hanzi: "缺点", pinyin: "quēdiǎn", pos: "dt.", meaning: "khuyết điểm, nhược điểm" },
      { hanzi: "实际", pinyin: "shíjì", pos: "tt./dt.", meaning: "thực tế, hiện thực" },
      { hanzi: "效果", pinyin: "xiàoguǒ", pos: "dt.", meaning: "hiệu quả, kết quả" },
      { hanzi: "点", pinyin: "diǎn", pos: "dt.", meaning: "điểm" },
      { hanzi: "一下", pinyin: "yíxià", pos: "phó.", meaning: "ngay lập tức, bỗng nhiên" },
      { hanzi: "份", pinyin: "fèn", pos: "lượng.", meaning: "phần, suất, bản" },
      { hanzi: "积累", pinyin: "jīlěi", pos: "đgt.", meaning: "tích lũy" },
      { hanzi: "使", pinyin: "shǐ", pos: "đgt.", meaning: "làm cho, khiến cho" },
      { hanzi: "进入", pinyin: "jìnrù", pos: "đgt.", meaning: "bước vào, đi vào" },
      { hanzi: "社会", pinyin: "shèhuì", pos: "dt.", meaning: "xã hội" },
      { hanzi: "管理", pinyin: "guǎnlǐ", pos: "đgt.", meaning: "quản lí" },
      { hanzi: "基础", pinyin: "jīchǔ", pos: "dt.", meaning: "nền tảng, cơ sở" },
      { hanzi: "能力", pinyin: "nénglì", pos: "dt.", meaning: "năng lực, khả năng" },
      { hanzi: "今后", pinyin: "jīnhòu", pos: "dt.", meaning: "từ nay về sau, sau này" },
    ],
    passages: [
      {
        id: "hsk4-l7-p1",
        title: "Bài khóa 1 (课文 1 — Trang 072): Đồng nghiệp báo cáo công việc cho Vương Nhất Tuyết",
        page: "072",
        context: "同事向王一雪汇报市场调查计划",
        contextVi: "Đồng nghiệp báo cáo kế hoạch điều tra thị trường cho Vương Nhất Tuyết",
        lines: [
          {
            speaker: "同事",
            hanzi: "经理，打扰您一下。市场调查的计划书我昨天发到您邮箱了。在内容方面，您觉得有需要改的吗？",
            pinyin: "Jīnglǐ, dǎrǎo nín yīxià. Shìchǎng diàochá de jìhuàshū wǒ zuótiān fā dào nín yóuxiāng le. Zài nèiróng fāngmiàn, nín juéde yǒu xūyào gǎi de ma?",
            vi: "Quản lí, làm phiền chị một chút. Bản kế hoạch điều tra thị trường hôm qua em đã gửi vào hộp thư của chị rồi ạ. Về mặt nội dung, chị thấy có chỗ nào cần sửa không?",
          },
          {
            speaker: "王一雪",
            hanzi: "我看过了，写得不错，就是调查的地点只有超市，不太够。",
            pinyin: "Wǒ kàn guò le, xiě de bùcuò, jiùshì diàochá de dìdiǎn zhǐyǒu chāoshì, bù tài gòu.",
            vi: "Tôi xem qua rồi, viết khá tốt, chỉ có điều điểm điều tra chỉ có siêu thị, không đủ lắm.",
          },
          {
            speaker: "同事",
            hanzi: "好的，那我再加一些网店。",
            pinyin: "Hǎo de, nà wǒ zài jiā yīxiē wǎngdiàn.",
            vi: "Vâng ạ, vậy em thêm một số cửa hàng trực tuyến nữa.",
          },
          {
            speaker: "王一雪",
            hanzi: "行。做调查的时候要细心，注意了解客户真正的想法。",
            pinyin: "Xíng. Zuò diàochá de shíhou yào xìxīn, zhùyì liǎojiě kèhù zhēnzhèng de xiǎngfǎ.",
            vi: "Được. Khi làm điều tra phải tỉ mỉ, chú ý tìm hiểu suy nghĩ thật sự của khách hàng.",
          },
          {
            speaker: "同事",
            hanzi: "明白了，我会认真准备，按时完成任务。",
            pinyin: "Míngbai le, wǒ huì rènzhēn zhǔnbèi, ànshí wánchéng rènwù.",
            vi: "Rõ rồi ạ, em sẽ chuẩn bị nghiêm túc, hoàn thành nhiệm vụ đúng hạn.",
          },
          {
            speaker: "王一雪",
            hanzi: "嗯，如果遇到什么问题，及时跟我联系。",
            pinyin: "Ńg, rúguǒ yùdào shénme wèntí, jíshí gēn wǒ liánxì.",
            vi: "Ừ, nếu gặp vấn đề gì, liên hệ với tôi kịp thời.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "D",
            answerText: "调查的计划 — Kế hoạch điều tra",
          },
          {
            question: "Câu hỏi (2)",
            answer: "A",
            answerText: "网店 — Cửa hàng trực tuyến",
          },
        ],
      },
      {
        id: "hsk4-l7-p2",
        title: "Bài khóa 2 (课文 2 — Trang 074): Đồng nghiệp hỏi ý kiến của Dương Đồng Lạc",
        page: "074",
        context: "同事向杨同乐请教出差做市场调查的经验",
        contextVi: "Đồng nghiệp hỏi kinh nghiệm đi công tác làm điều tra thị trường của Dương Đồng Lạc",
        lines: [
          {
            speaker: "同事",
            hanzi: "杨哥，经理让我下周去上海出差，做市场调查，你有这方面的经验吗？",
            pinyin: "Yáng gē, jīnglǐ ràng wǒ xià zhōu qù Shànghǎi chūchāi, zuò shìchǎng diàochá, nǐ yǒu zhè fāngmiàn de jīngyàn ma?",
            vi: "Anh Dương, quản lí bảo tuần sau em đi Thượng Hải công tác, làm điều tra thị trường, anh có kinh nghiệm về mặt này không ạ?",
          },
          {
            speaker: "杨同乐",
            hanzi: "你要去几天？主要调查什么内容？",
            pinyin: "Nǐ yào qù jǐ tiān? Zhǔyào diàochá shénme nèiróng?",
            vi: "Cậu định đi mấy ngày? Chủ yếu điều tra nội dung gì?",
          },
          {
            speaker: "同事",
            hanzi: "去四天，打算采访一些客户，了解他们对新产品的看法。",
            pinyin: "Qù sì tiān, dǎsuàn cǎifǎng yīxiē kèhù, liǎojiě tāmen duì xīn chǎnpǐn de kànfǎ.",
            vi: "Đi bốn ngày, định phỏng vấn một số khách hàng, tìm hiểu cách nhìn của họ đối với sản phẩm mới.",
          },
          {
            speaker: "杨同乐",
            hanzi: "那你要提前准备好问题，便于和客户交流。",
            pinyin: "Nà nǐ yào tíqián zhǔnbèi hǎo wèntí, biànyú hé kèhù jiāoliú.",
            vi: "Vậy cậu phải chuẩn bị câu hỏi trước, để thuận tiện giao lưu với khách hàng.",
          },
          {
            speaker: "同事",
            hanzi: "好的，我已经准备了一些问题。",
            pinyin: "Hǎo de, wǒ yǐjīng zhǔnbèi le yīxiē wèntí.",
            vi: "Vâng ạ, em đã chuẩn bị một số câu hỏi rồi.",
          },
          {
            speaker: "杨同乐",
            hanzi: "很好。既然出差时间不长，就要安排好时间，多获得有用的信息。",
            pinyin: "Hěn hǎo. Jìrán chūchāi shíjiān bù cháng, jiù yào ānpái hǎo shíjiān, duō huòdé yǒuyòng de xìnxī.",
            vi: "Tốt lắm. Đã đi công tác không lâu, thì phải sắp xếp thời gian hợp lí, thu thập nhiều thông tin hữu ích.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "出差 — Đi công tác",
          },
          {
            question: "Câu hỏi (2)",
            answer: "C",
            answerText: "要问的问题 — Những câu hỏi cần hỏi",
          },
        ],
      },
      {
        id: "hsk4-l7-p3",
        title: "Bài khóa 3 (课文 3 — Trang 076): Giới thiệu sản phẩm phù hợp từng nhóm khách hàng",
        page: "076",
        context: "针对不同客户介绍产品",
        contextVi: "Giới thiệu sản phẩm phù hợp từng nhóm khách hàng",
        lines: [
          {
            speaker: "",
            hanzi: "前段时间，杨同乐的同事谈成了一笔不错的生意。刚开始，这位同事也遇到了一些困难。拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。杨同乐告诉她，这是因为她介绍的方式都一样。其实，不同年龄、不同性别的客户对产品的关注点是不一样的。于是，这位同事又认真地进行了几次市场调查，了解不同客户的想法。后来她在面对不同客户时，能根据他们的情况介绍产品，效果一下就好了很多。",
            pinyin: "Qián duàn shíjiān, Yáng Tónglè de tóngshì tánchéng le yī bǐ bùcuò de shēngyi. Gāng kāishǐ, zhè wèi tóngshì yě yùdào le yīxiē kùnnan. Ná hé kèhù jiāoliú lái shuō, suīrán tā néng bǎ chǎnpǐn de yōuquēdiǎn shuō de hěn qīngchu, dàn shíjì xiàoguǒ bìng bù lǐxiǎng. Yáng Tónglè gàosu tā, zhè shì yīnwèi tā jièshào de fāngshì dōu yīyàng. Qíshí, bù tóng niánlíng, bù tóng xìngbié de kèhù duì chǎnpǐn de guānzhùdiǎn shì bù yīyàng de. Yúshì, zhè wèi tóngshì yòu rènzhēn de jìnxíng le jǐ cì shìchǎng diàochá, liǎojiě bù tóng kèhù de xiǎngfǎ. Hòulái tā zài miànduì bù tóng kèhù shí, néng gēnjù tāmen de qíngkuàng jièshào chǎnpǐn, xiàoguǒ yīxià jiù hǎo le hěn duō.",
            vi: "Trước đây một thời gian, đồng nghiệp của Dương Đồng Lạc đã thương lượng thành công một mối làm ăn khá tốt. Lúc mới bắt đầu, đồng nghiệp này cũng gặp một số khó khăn. Lấy việc giao lưu với khách hàng làm ví dụ, tuy cô ấy có thể nói rất rõ ưu khuyết điểm của sản phẩm, nhưng hiệu quả thực tế lại không lí tưởng. Dương Đồng Lạc nói với cô ấy rằng đây là vì cách giới thiệu của cô lần nào cũng giống nhau. Thực ra, khách hàng ở các độ tuổi khác nhau, giới tính khác nhau có điểm quan tâm đối với sản phẩm không giống nhau. Thế là đồng nghiệp này lại làm nghiêm túc vài lần điều tra thị trường, tìm hiểu suy nghĩ của các khách hàng khác nhau. Sau này khi đối mặt với khách hàng khác nhau, cô có thể giới thiệu sản phẩm căn cứ theo tình hình của họ, hiệu quả lập tức tốt lên nhiều.",
          },
        ],
        questions: [
          {
            question: "Trả lời câu hỏi (1)",
            answer: "跟客户交流时，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想，因为她介绍的方式都一样。",
            answerText: "Khi giao lưu với khách hàng, tuy nói rõ được ưu khuyết điểm của sản phẩm nhưng hiệu quả thực tế không lí tưởng vì cách giới thiệu lần nào cũng giống nhau.",
          },
          {
            question: "Trả lời câu hỏi (2)",
            answer: "她又认真地进行了几次市场调查，了解不同客户的想法；后来在面对不同客户时，能根据他们的情况介绍产品。",
            answerText: "Cô lại làm nghiêm túc vài lần điều tra thị trường để hiểu suy nghĩ của từng nhóm khách hàng; sau đó khi gặp khách hàng khác nhau thì giới thiệu sản phẩm theo tình hình của họ.",
          },
        ],
      },
      {
        id: "hsk4-l7-p4",
        title: "Bài khóa 4 (课文 4 — Trang 078): Chuyển việc, tích lũy kinh nghiệm & cơ hội phát triển",
        page: "078",
        context: "换工作、积累经验与发展机会",
        contextVi: "Chuyển việc, tích lũy kinh nghiệm & cơ hội phát triển",
        lines: [
          {
            speaker: "",
            hanzi: "有的年轻人经常换工作，总觉得下一份工作会更好。但是，适应新工作往往需要比较长的时间。如果总是换工作，不但很难积累经验，还可能会使自己的发展受到影响。我认为，年轻人刚进入社会时，不能只关心工资的高低，更要重视学习。比如，学习课本中没有的专业知识，了解公司的管理方式，学会和同事有效交流，等等。只有把这些基础打好，提高工作能力，今后才会有更好的发展机会。",
            pinyin: "Yǒude niánqīngrén jīngcháng huàn gōngzuò, zǒng juéde xià yī fèn gōngzuò huì gèng hǎo. Dànshì, shìyìng xīn gōngzuò wǎngwǎng xūyào bǐjiào cháng de shíjiān. Rúguǒ zǒngshì huàn gōngzuò, bùdàn hěn nán jīlěi jīngyàn, hái kěnéng huì shǐ zìjǐ de fāzhǎn shòudào yǐngxiǎng. Wǒ rènwéi, niánqīngrén gāng jìnrù shèhuì shí, bù néng zhǐ guānxīn gōngzī de gāodī, gèng yào zhòngshì xuéxí. Bǐrú, xuéxí kèběn zhōng méiyǒu de zhuānyè zhīshi, liǎojiě gōngsī de guǎnlǐ fāngshì, xuéhuì hé tóngshì yǒuxiào jiāoliú, děngděng. Zhǐyǒu bǎ zhèxiē jīchǔ dǎhǎo, tígāo gōngzuò nénglì, jīnhòu cái huì yǒu gèng hǎo de fāzhǎn jīhuì.",
            vi: "Có người trẻ thường xuyên đổi việc, luôn cảm thấy công việc tiếp theo sẽ tốt hơn. Tuy nhiên, thích nghi với công việc mới thường cần thời gian khá dài. Nếu lúc nào cũng đổi việc, không những rất khó tích lũy kinh nghiệm, còn có thể khiến sự phát triển của bản thân bị ảnh hưởng. Tôi cho rằng khi người trẻ mới bước vào xã hội, không thể chỉ quan tâm mức lương cao thấp, càng phải coi trọng việc học hỏi. Ví dụ, học kiến thức chuyên môn không có trong sách giáo khoa, tìm hiểu phương thức quản lí của công ty, học cách giao lưu hiệu quả với đồng nghiệp, v.v. Chỉ có xây dựng tốt những nền tảng này, nâng cao năng lực làm việc, sau này mới có cơ hội phát triển tốt hơn.",
          },
        ],
        questions: [
          {
            question: "Trả lời câu hỏi (1)",
            answer: "因为适应新工作往往需要比较长的时间；如果总是换工作，不但很难积累经验，还可能会使自己的发展受到影响。",
            answerText: "Vì thích nghi công việc mới mất khá nhiều thời gian; nếu lúc nào cũng đổi việc thì không những khó tích lũy kinh nghiệm mà còn có thể làm ảnh hưởng đến sự phát triển của bản thân.",
          },
          {
            question: "Trả lời câu hỏi (2)",
            answer: "刚进入社会时不要只关心工资的高低，要重视学习（如专业知识、公司管理方式、与同事有效交流等），把这些基础打好，提高工作能力。",
            answerText: "Khi mới bước vào xã hội không chỉ quan tâm lương cao thấp mà coi trọng việc học hỏi như kiến thức chuyên môn, cách quản lí của công ty, giao lưu hiệu quả với đồng nghiệp..., xây dựng tốt nền tảng và nâng cao năng lực làm việc.",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-topic-office",
    name: "Chủ đề Công sở: Bộ phận, Chức vụ & Văn phòng phẩm",
    cn: "职场专题 · 公司部门与办公用品",
    words: [
      { hanzi: "部门", pinyin: "bùmén", pos: "dt.", meaning: "Phòng ban, bộ phận" },
      { hanzi: "人事部", pinyin: "rénshì bù", pos: "dt.", meaning: "Phòng Nhân sự" },
      { hanzi: "行政部", pinyin: "xíngzhèng bù", pos: "dt.", meaning: "Phòng Hành chính" },
      { hanzi: "财务部", pinyin: "cáiwù bù", pos: "dt.", meaning: "Phòng Tài chính" },
      { hanzi: "会计部", pinyin: "kuàijì bù", pos: "dt.", meaning: "Phòng Kế toán" },
      { hanzi: "销售部", pinyin: "xiāoshòu bù", pos: "dt.", meaning: "Phòng Kinh doanh / Bán hàng" },
      { hanzi: "业务部", pinyin: "yèwù bù", pos: "dt.", meaning: "Phòng Kinh doanh / Nghiệp vụ" },
      { hanzi: "采购部", pinyin: "cǎigòu bù", pos: "dt.", meaning: "Phòng Thu mua / Mua hàng" },
      { hanzi: "品质管理部", pinyin: "pǐnzhì guǎnlǐ bù", pos: "dt.", meaning: "Phòng Quản lý chất lượng (QC)" },
      { hanzi: "品管部", pinyin: "pǐnguǎn bù", pos: "dt.", meaning: "Phòng Quản lý chất lượng (gọi tắt)" },
      { hanzi: "技术部", pinyin: "jìshù bù", pos: "dt.", meaning: "Phòng Kỹ thuật" },
      { hanzi: "仓库", pinyin: "cāngkù", pos: "dt.", meaning: "Kho" },
      { hanzi: "老板", pinyin: "lǎobǎn", pos: "dt.", meaning: "Ông chủ" },
      { hanzi: "经理", pinyin: "jīnglǐ", pos: "dt.", meaning: "Giám đốc, quản lý" },
      { hanzi: "领导", pinyin: "lǐngdǎo", pos: "dt.", meaning: "Lãnh đạo" },
      { hanzi: "部长", pinyin: "bùzhǎng", pos: "dt.", meaning: "Bộ trưởng / Trưởng phòng" },
      { hanzi: "主任", pinyin: "zhǔrèn", pos: "dt.", meaning: "Trưởng phòng / Chủ nhiệm" },
      { hanzi: "组长", pinyin: "zǔzhǎng", pos: "dt.", meaning: "Tổ trưởng" },
      { hanzi: "员工", pinyin: "yuángōng", pos: "dt.", meaning: "Nhân viên" },
      { hanzi: "职工", pinyin: "zhígōng", pos: "dt.", meaning: "Công nhân viên" },
      { hanzi: "文员", pinyin: "wényuán", pos: "dt.", meaning: "Nhân viên văn phòng" },
      { hanzi: "办公室职员", pinyin: "bàngōngshì zhíyuán", pos: "dt.", meaning: "Nhân viên văn phòng" },
      { hanzi: "同事", pinyin: "tóngshì", pos: "dt.", meaning: "Đồng nghiệp" },
      { hanzi: "办公用品", pinyin: "bàngōng yòngpǐn", pos: "dt.", meaning: "Đồ dùng văn phòng" },
      { hanzi: "笔", pinyin: "bǐ", pos: "dt.", meaning: "Bút (nói chung)" },
      { hanzi: "圆珠笔", pinyin: "yuánzhūbǐ", pos: "dt.", meaning: "Bút bi" },
      { hanzi: "铅笔", pinyin: "qiānbǐ", pos: "dt.", meaning: "Bút chì" },
      { hanzi: "橡皮", pinyin: "xiàngpí", pos: "dt.", meaning: "Cục tẩy" },
      { hanzi: "修正带", pinyin: "xiūzhèngdài", pos: "dt.", meaning: "Bút xóa kéo" },
      { hanzi: "涂改液", pinyin: "túgǎiyè", pos: "dt.", meaning: "Bút xóa nước" },
      { hanzi: "纸", pinyin: "zhǐ", pos: "dt.", meaning: "Giấy" },
      { hanzi: "笔记本", pinyin: "bǐjìběn", pos: "dt.", meaning: "Sổ tay, vở ghi chép" },
      { hanzi: "文件", pinyin: "wénjiàn", pos: "dt.", meaning: "Tài liệu, văn kiện" },
      { hanzi: "合同", pinyin: "hétong", pos: "dt.", meaning: "Hợp đồng" },
      { hanzi: "报告", pinyin: "bàogào", pos: "dt.", meaning: "Báo cáo" },
      { hanzi: "表格", pinyin: "biǎogé", pos: "dt.", meaning: "Bảng biểu, mẫu đơn" },
      { hanzi: "文件夹", pinyin: "wénjiànjiā", pos: "dt.", meaning: "Bìa kẹp hồ sơ" },
      { hanzi: "订书机", pinyin: "dìngshūjī", pos: "dt.", meaning: "Máy dập ghim" },
      { hanzi: "信封", pinyin: "xìnfēng", pos: "dt.", meaning: "Phong bì" },
      { hanzi: "电脑", pinyin: "diànnǎo", pos: "dt.", meaning: "Máy tính" },
      { hanzi: "打印机", pinyin: "dǎyìnjī", pos: "dt.", meaning: "Máy in" },
      { hanzi: "复印机", pinyin: "fùyìnjī", pos: "dt.", meaning: "Máy photocopy" },
      { hanzi: "U盘", pinyin: "U pán", pos: "dt.", meaning: "USB" },
      { hanzi: "插座", pinyin: "chāzuò", pos: "dt.", meaning: "Ổ cắm điện" },
      { hanzi: "插线板", pinyin: "chāxiànbǎn", pos: "dt.", meaning: "Ổ cắm điện nối dài" },
      { hanzi: "办公室", pinyin: "bàngōngshì", pos: "dt.", meaning: "Văn phòng" },
      { hanzi: "桌子", pinyin: "zhuōzi", pos: "dt.", meaning: "Bàn" },
      { hanzi: "椅子", pinyin: "yǐzi", pos: "dt.", meaning: "Ghế" },
      { hanzi: "柜子", pinyin: "guìzi", pos: "dt.", meaning: "Tủ" },
      { hanzi: "文件柜", pinyin: "wénjiànguì", pos: "dt.", meaning: "Tủ đựng tài liệu" },
      { hanzi: "书架", pinyin: "shūjià", pos: "dt.", meaning: "Giá sách, kệ" },
      { hanzi: "白板", pinyin: "báibǎn", pos: "dt.", meaning: "Bảng trắng" },
      { hanzi: "空调", pinyin: "kōngtiáo", pos: "dt.", meaning: "Máy điều hòa" },
    ],
    passages: [],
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
