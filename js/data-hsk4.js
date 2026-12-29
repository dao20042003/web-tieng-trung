// ============================================================
// HSK 4 – Dữ liệu từ vựng & bài khóa theo từng bài học
// Giáo trình New HSK 4 Tập 1 & Tập 2 (新HSK教程 4上 & 4下 — Bài 1 đến Bài 20)
// Kèm Chuyên đề mở rộng: Tiếng Trung Công xưởng & Sản xuất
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
      { hanzi: "签证", pinyin: "qiānzhèng", pos: "dt.", meaning: "thị thực, visa", examples: [{ zh: "我已经办好去中国的签证了。", pinyin: "Wǒ yǐjīng bànhǎo qù Zhōngguó de qiānzhèng le.", vi: "Tôi đã làm xong visa đi Trung Quốc rồi." }] },
      { hanzi: "入学", pinyin: "rùxué", pos: "đgt.", meaning: "nhập học", examples: [{ zh: "新生下周一办理入学手续。", pinyin: "Xīnshēng xià zhōuyī bànlǐ rùxué shǒuxù.", vi: "Tân sinh viên làm thủ tục nhập học vào thứ hai tuần tới." }] },
      { hanzi: "通知", pinyin: "tōngzhī", pos: "đgt./dt.", meaning: "thông báo, giấy thông báo", examples: [{ zh: "学校发来了入学通知书。", pinyin: "Xuéxiào fālái le rùxué tōngzhīshū.", vi: "Nhà trường đã gửi giấy báo nhập học tới rồi." }] },
      { hanzi: "证件", pinyin: "zhèngjiàn", pos: "dt.", meaning: "giấy tờ, chứng từ", examples: [{ zh: "办理手续时请带好个人证件。", pinyin: "Bànlǐ shǒuxù shí qǐng dài hǎo gèrén zhèngjiàn.", vi: "Khi làm thủ tục xin hãy mang theo giấy tờ cá nhân." }] },
      { hanzi: "材料", pinyin: "cáiliào", pos: "dt.", meaning: "hồ sơ, tài liệu, vật liệu", examples: [{ zh: "申请奖学金需要准备哪些材料？", pinyin: "Shēnqǐng jiǎngxuéjīn xūyào zhǔnbèi nǎxiē cáiliào?", vi: "Xin học bổng cần chuẩn bị những hồ sơ nào?" }] },
      { hanzi: "证", pinyin: "zhèng", pos: "dt.", meaning: "giấy chứng nhận, thẻ", examples: [{ zh: "进图书馆要出示学生证。", pinyin: "Jìn túshūguǎn yào chūshì xuéshēngzhèng.", vi: "Vào thư viện phải xuất trình thẻ sinh viên." }] },
      { hanzi: "任何", pinyin: "rènhé", pos: "đt.", meaning: "bất kì, bất cứ", examples: [{ zh: "有任何问题都可以随时问我。", pinyin: "Yǒu rènhé wèntí dōu kěyǐ suíshí wèn wǒ.", vi: "Có bất kỳ vấn đề gì đều có thể hỏi tôi bất cứ lúc nào." }] },
      { hanzi: "食堂", pinyin: "shítáng", pos: "dt.", meaning: "nhà ăn", examples: [{ zh: "学校食堂的菜既便宜又好吃。", pinyin: "Xuéxiào shítáng de cài jì piányi yòu hǎochī.", vi: "Món ăn ở nhà ăn trường vừa rẻ vừa ngon." }] },
      { hanzi: "座", pinyin: "zuò", pos: "lượng.", meaning: "ngọn, toà (dùng cho núi, toà nhà...)", examples: [{ zh: "这座教学楼共有八层。", pinyin: "Zhè zuò jiàoxuélóu gòng yǒu bā céng.", vi: "Tòa nhà học này có tổng cộng tám tầng." }] },
      { hanzi: "申请", pinyin: "shēnqǐng", pos: "đgt.", meaning: "xin, làm đơn xin, đăng kí", examples: [{ zh: "他正在申请这所大学的奖学金。", pinyin: "Tā zhèngzài shēnqǐng zhè suǒ dàxué de jiǎngxuéjīn.", vi: "Anh ấy đang nộp đơn xin học bổng của trường đại học này." }] },
      { hanzi: "奖学金", pinyin: "jiǎngxuéjīn", pos: "dt.", meaning: "học bổng", examples: [{ zh: "她今年获得了全额奖学金。", pinyin: "Tā jīnnián huòdé le quán'é jiǎngxuéjīn.", vi: "Năm nay cô ấy đã giành được học bổng toàn phần." }] },
      { hanzi: "表现", pinyin: "biǎoxiàn", pos: "đgt.", meaning: "thể hiện, biểu hiện, cư xử", examples: [{ zh: "他在课堂上的表现非常优秀。", pinyin: "Tā zài kètáng shàng de biǎoxiàn fēicháng yōuxiù.", vi: "Biểu hiện của anh ấy trên lớp vô cùng xuất sắc." }] },
      { hanzi: "获得", pinyin: "huòdé", pos: "đgt.", meaning: "giành được, đạt được", examples: [{ zh: "我们队在比赛中获得了第一名。", pinyin: "Wǒmen duì zài bǐsài zhōng huòdé le dì-yī míng.", vi: "Đội chúng tôi đã giành được giải nhất trong cuộc thi." }] },
      { hanzi: "要是", pinyin: "yàoshi", pos: "liên.", meaning: "nếu, giả sử", examples: [{ zh: "要是明天不下雨，我们就去爬山。", pinyin: "Yàoshi míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", vi: "Nếu ngày mai trời không mưa, chúng ta sẽ đi leo núi." }] },
      { hanzi: "减轻", pinyin: "jiǎnqīng", pos: "đgt.", meaning: "giảm bớt, làm nhẹ đi", examples: [{ zh: "奖学金减轻了家庭的经济负担。", pinyin: "Jiǎngxuéjīn jiǎnqīngle jiātíng de jīngjì fùdān.", vi: "Học bổng đã giảm bớt gánh nặng kinh tế cho gia đình." }] },
      { hanzi: "经济", pinyin: "jīngjì", pos: "dt.", meaning: "kinh tế", examples: [{ zh: "近年来这个国家经济发展很快。", pinyin: "Jìnnián lái zhège guójiā jīngjì fāzhǎn hěn kuài.", vi: "Những năm gần đây kinh tế nước này phát triển rất nhanh." }] },
      { hanzi: "压力", pinyin: "yālì", pos: "dt.", meaning: "áp lực", examples: [{ zh: "最近工作压力有点儿大。", pinyin: "Zuìjìn gōngzuò yālì yǒudiǎnr dà.", vi: "Gần đây áp lực công việc hơi lớn một chút." }] },
      { hanzi: "加油", pinyin: "jiāyóu", pos: "đgt.", meaning: "cố gắng, nỗ lực, cố lên", examples: [{ zh: "快要考试了，大家一起加油吧！", pinyin: "Kuài yào kǎoshì le, dàjiā yìqǐ jiāyóu ba!", vi: "Sắp thi rồi, mọi người cùng cố lên nhé!" }] },
      { hanzi: "随着", pinyin: "suízhe", pos: "giới.", meaning: "cùng với, theo đà", examples: [{ zh: "随着科技的发展，生活越来越方便。", pinyin: "Suízhe kējì de fāzhǎn, shēnghuó yuèláiyuè fāngbiàn.", vi: "Cùng với sự phát triển của công nghệ, cuộc sống ngày càng tiện lợi." }] },
      { hanzi: "课程", pinyin: "kèchéng", pos: "dt.", meaning: "khoá học, chương trình học", examples: [{ zh: "这个学期的课程安排得很合理。", pinyin: "Zhège xuéqī de kèchéng ānpái de hěn hélǐ.", vi: "Chương trình học kỳ này sắp xếp rất hợp lý." }] },
      { hanzi: "专业", pinyin: "zhuānyè", pos: "dt./tt.", meaning: "chuyên ngành, chuyên nghiệp, ngành học", examples: [{ zh: "你在大学学的是什么专业？", pinyin: "Nǐ zài dàxué xué de shì shénme zhuānyè?", vi: "Bạn học chuyên ngành gì ở đại học?" }] },
      { hanzi: "本科", pinyin: "běnkē", pos: "dt.", meaning: "chương trình đại học (hệ chính quy)", examples: [{ zh: "我本科毕业后想继续读研。", pinyin: "Wǒ běnkē bìyè hòu xiǎng jìxù dúyán.", vi: "Sau khi tốt nghiệp đại học hệ chính quy tôi muốn học tiếp cao học." }] },
      { hanzi: "硕士", pinyin: "shuòshì", pos: "dt.", meaning: "thạc sĩ", examples: [{ zh: "她去年拿到了硕士学位。", pinyin: "Tā qùnián nádào le shuòshì xuéwèi.", vi: "Năm ngoái cô ấy đã nhận được bằng thạc sĩ." }] },
      { hanzi: "研究生", pinyin: "yánjiūshēng", pos: "dt.", meaning: "học viên cao học, nghiên cứu sinh", examples: [{ zh: "我哥哥在北京读研究生。", pinyin: "Wǒ gēge zài Běijīng dú yánjiūshēng.", vi: "Anh trai tôi đang học cao học ở Bắc Kinh." }] },
      { hanzi: "博士", pinyin: "bóshì", pos: "dt.", meaning: "tiến sĩ", examples: [{ zh: "王老师是一位心理学博士。", pinyin: "Wáng lǎoshī shì yí wèi xīnlǐxué bóshì.", vi: "Thầy Vương là một tiến sĩ tâm lý học." }] },
      { hanzi: "研究", pinyin: "yánjiū", pos: "đgt.", meaning: "nghiên cứu, tìm hiểu sâu", examples: [{ zh: "他专门研究中国古代历史。", pinyin: "Tā zhuānmén yánjiū Zhōngguó gǔdài lìshǐ.", vi: "Anh ấy chuyên nghiên cứu lịch sử Trung Quốc cổ đại." }] },
      { hanzi: "活动", pinyin: "huódòng", pos: "dt./đgt.", meaning: "hoạt động, vận động, đi lại", examples: [{ zh: "学校经常组织课外活动。", pinyin: "Xuéxiào jīngcháng zǔzhī kèwài huódòng.", vi: "Nhà trường thường xuyên tổ chức các hoạt động ngoại khóa." }] },
      { hanzi: "通过", pinyin: "tōngguò", pos: "giới./đgt.", meaning: "thông qua, qua, đi qua, được duyệt", examples: [{ zh: "他顺利通过了HSK四级考试。", pinyin: "Tā shùnlì tōngguò le HSK sì jí kǎoshì.", vi: "Anh ấy đã thuận lợi thi đỗ kỳ thi HSK 4." }] },
      { hanzi: "交流", pinyin: "jiāoliú", pos: "đgt.", meaning: "giao lưu, trao đổi", examples: [{ zh: "我们经常用汉语和朋友交流。", pinyin: "Wǒmen jīngcháng yòng Hànyǔ hé péngyou jiāoliú.", vi: "Chúng tôi thường xuyên dùng tiếng Trung giao lưu với bạn bè." }] },
      { hanzi: "适应", pinyin: "shìyìng", pos: "đgt.", meaning: "thích ứng, thích nghi", examples: [{ zh: "我已经完全适应这里的生活了。", pinyin: "Wǒ yǐjīng wánquán shìyìng zhèlǐ de shēnghuó le.", vi: "Tôi đã hoàn toàn thích nghi với cuộc sống ở đây rồi." }] },
      { hanzi: "将来", pinyin: "jiānglái", pos: "dt.", meaning: "tương lai, sau này", examples: [{ zh: "将来我想从事国际贸易工作。", pinyin: "Jiānglái wǒ xiǎng cóngshì guójì màoyì gōngzuò.", vi: "Sau này tôi muốn làm công việc thương mại quốc tế." }] },
      { hanzi: "国际", pinyin: "guójì", pos: "tt./dt.", meaning: "quốc tế", examples: [{ zh: "她学习的是国际关系专业。", pinyin: "Tā xuéxí de shì guójì guānxi zhuānyè.", vi: "Ngành cô ấy học là quan hệ quốc tế." }] },
      { hanzi: "当", pinyin: "dāng", pos: "đgt.", meaning: "làm, đảm nhiệm", examples: [{ zh: "毕业后她想当一名汉语教师。", pinyin: "Bìyè hòu tā xiǎng dāng yì míng Hànyǔ jiàoshī.", vi: "Sau khi tốt nghiệp cô ấy muốn làm một giáo viên tiếng Trung." }] },
      { hanzi: "教育", pinyin: "jiàoyù", pos: "dt./đgt.", meaning: "giáo dục, dạy dỗ", examples: [{ zh: "家庭教育对孩子的成长很重要。", pinyin: "Jiātíng jiàoyù duì háizi de chéngzhǎng hěn zhòngyào.", vi: "Giáo dục gia đình rất quan trọng đối với sự trưởng thành của trẻ." }] },
      { hanzi: "成为", pinyin: "chéngwéi", pos: "đgt.", meaning: "trở thành", examples: [{ zh: "他努力学习，终于成为一名医生。", pinyin: "Tā nǔlì xuéxí, zhōngyú chéngwéi yì míng yīshēng.", vi: "Anh ấy chăm chỉ học tập, cuối cùng đã trở thành một bác sĩ." }] },
      { hanzi: "教师", pinyin: "jiàoshī", pos: "dt.", meaning: "giáo viên, nhà giáo", examples: [{ zh: "这所大学有很多优秀的教师。", pinyin: "Zhè suǒ dàxué yǒu hěn duō yōuxiù de jiàoshī.", vi: "Trường đại học này có rất nhiều giảng viên xuất sắc." }] },
      { hanzi: "贸易", pinyin: "màoyì", pos: "dt.", meaning: "thương mại, mậu dịch", examples: [{ zh: "这家公司主要做国际贸易。", pinyin: "Zhè jiā gōngsī zhǔyào zuò guójì màoyì.", vi: "Công ty này chủ yếu làm thương mại quốc tế." }] },
      { hanzi: "方面", pinyin: "fāngmiàn", pos: "dt.", meaning: "phương diện, khía cạnh, mặt", examples: [{ zh: "在口语方面，他还需要多练习。", pinyin: "Zài kǒuyǔ fāngmiàn, tā hái xūyào duō liànxí.", vi: "Về mặt khẩu ngữ, anh ấy vẫn cần luyện tập thêm." }] },
      { hanzi: "知识", pinyin: "zhīshi", pos: "dt.", meaning: "kiến thức, tri thức", examples: [{ zh: "多读书能丰富我们的知识。", pinyin: "Duō dúshū néng fēngfù wǒmen de zhīshi.", vi: "Đọc nhiều sách giúp làm phong phú kiến thức của chúng ta." }] },
      { hanzi: "另", pinyin: "lìng", pos: "dt.", meaning: "khác, riêng", examples: [{ zh: "关于这件事，我们另找时间再谈。", pinyin: "Guānyú zhè jiàn shì, wǒmen lìng zhǎo shíjiān zài tán.", vi: "Về việc này, chúng ta tìm thời gian khác bàn tiếp nhé." }] },
    ],
    passages: [],
  },
  {
    id: "hsk4-lesson-2",
    name: "Bài 2: 租到了合适的房子",
    cn: "第二课 · 租到了合适的房子",
    words: [
      { hanzi: "房东", pinyin: "fángdōng", pos: "dt.", meaning: "chủ nhà", examples: [{ zh: "我们的房东非常热情好客。", pinyin: "Wǒmen de fángdōng fēicháng rèqíng hàokè.", vi: "Chủ nhà của chúng tôi vô cùng nhiệt tình hiếu khách." }] },
      { hanzi: "出租", pinyin: "chūzū", pos: "đgt.", meaning: "cho thuê", examples: [{ zh: "这套房子打算下个月出租。", pinyin: "Zhè tào fángzi dǎsuàn xià gè yuè chūzū.", vi: "Căn nhà này dự định tháng sau sẽ cho thuê." }] },
      { hanzi: "房租", pinyin: "fángzū", pos: "dt.", meaning: "tiền thuê nhà", examples: [{ zh: "这里的房租每个月三千元。", pinyin: "Zhèlǐ de fángzū měi gè yuè sānqiān yuán.", vi: "Tiền thuê nhà ở đây mỗi tháng 3.000 tệ." }] },
      { hanzi: "收拾", pinyin: "shōushi", pos: "đgt.", meaning: "dọn dẹp, thu xếp", examples: [{ zh: "我正在收拾行李准备搬家。", pinyin: "Wǒ zhèngzài shōushi xíngli zhǔnbèi bānjiā.", vi: "Tôi đang thu xếp hành lý chuẩn bị chuyển nhà." }] },
      { hanzi: "租", pinyin: "zū", pos: "đgt.", meaning: "thuê", examples: [{ zh: "我在学校附近租了一间房。", pinyin: "Wǒ zài xuéxiào fùjìn zūle yì jiān fáng.", vi: "Tôi đã thuê một căn phòng gần trường." }] },
      { hanzi: "嗯", pinyin: "ǹg", pos: "ct.", meaning: "ừ, vâng (biểu thị đồng ý)", examples: [{ zh: "嗯，你的这个建议很不错。", pinyin: "Ǹg, nǐ de zhège jiànyì hěn búcuò.", vi: "Ừ, đề nghị này của bạn rất hay đấy." }] },
      { hanzi: "亮", pinyin: "liàng", pos: "tt./đgt.", meaning: "sáng, chiếu sáng", examples: [{ zh: "这间客厅的窗户很大，房间很亮。", pinyin: "Zhè jiān kètīng de chuānghu hěn dà, fángjiān hěn liàng.", vi: "Cửa sổ phòng khách này rất to, phòng rất sáng." }] },
      { hanzi: "就是", pinyin: "jiùshì", pos: "trợ.", meaning: "thường dùng với \"了\" ở cuối câu để nhấn mạnh, khẳng định điều vừa nói", examples: [{ zh: "这套房子位置很好，就是房租贵了一点。", pinyin: "Zhè tào fángzi wèizhì hěn hǎo, jiùshì fángzū guìle yìdiǎn.", vi: "Căn nhà này vị trí rất tốt, chỉ có điều tiền thuê hơi đắt một chút." }] },
      { hanzi: "种", pinyin: "zhòng", pos: "đgt.", meaning: "trồng", examples: [{ zh: "爷爷在院子里种了很多花草。", pinyin: "Yéye zài yuànzi lǐ zhòngle hěn duō huācǎo.", vi: "Ông nội trồng rất nhiều hoa cỏ trong sân." }] },
      { hanzi: "周围", pinyin: "zhōuwéi", pos: "dt.", meaning: "xung quanh, chung quanh", examples: [{ zh: "小区周围的交通十分方便。", pinyin: "Xiǎoqū zhōuwéi de jiāotōng shífēn fāngbiàn.", vi: "Giao thông xung quanh khu dân cư vô cùng thuận tiện." }] },
      { hanzi: "不过", pinyin: "búguò", pos: "liên.", meaning: "nhưng, tuy nhiên, có điều (là)", examples: [{ zh: "房间不大，不过收拾得很干净。", pinyin: "Fángjiān bú dà, búguò shōushi de hěn gānjìng.", vi: "Phòng không lớn, nhưng mà dọn dẹp rất sạch sẽ." }] },
      { hanzi: "毕业", pinyin: "bìyè", pos: "đgt.", meaning: "tốt nghiệp", examples: [{ zh: "毕业以后我打算留在这座城市工作。", pinyin: "Bìyè yǐhòu wǒ dǎsuàn liú zài zhè zuò chéngshì gōngzuò.", vi: "Sau khi tốt nghiệp tôi dự định ở lại thành phố này làm việc." }] },
      { hanzi: "恐怕", pinyin: "kǒngpà", pos: "phó.", meaning: "e rằng, sợ rằng, có lẽ", examples: [{ zh: "天这么阴，恐怕一会儿要下雨。", pinyin: "Tiān zhème yīn, kǒngpà yíhuìr yào xiàyǔ.", vi: "Trời âm u thế này, e rằng lát nữa sẽ mưa." }] },
      { hanzi: "热闹", pinyin: "rènao", pos: "đgt./tt./dt.", meaning: "vui, náo nhiệt, ồn ào; (cảnh) náo nhiệt", examples: [{ zh: "春节的大街上非常热闹。", pinyin: "Chūnjié de dàjiē shàng fēicháng rènao.", vi: "Trên đường phố dịp Tết vô cùng náo nhiệt." }] },
      { hanzi: "入住", pinyin: "rùzhù", pos: "đgt.", meaning: "dọn vào ở", examples: [{ zh: "我们下周就可以正式入住了。", pinyin: "Wǒmen xià zhōu jiù kěyǐ zhèngshì rùzhù le.", vi: "Tuần sau chúng tôi có thể chính thức dọn vào ở rồi." }] },
      { hanzi: "日记", pinyin: "rìjì", pos: "dt.", meaning: "nhật kí", examples: [{ zh: "她每天晚上都有写日记的习惯。", pinyin: "Tā měitiān wǎnshang dōu yǒu xiě rìjì de xíguàn.", vi: "Mỗi tối cô ấy đều có thói quen viết nhật ký." }] },
      { hanzi: "顺利", pinyin: "shùnlì", pos: "tt.", meaning: "thuận lợi, suôn sẻ", examples: [{ zh: "祝你这次面试一切顺利！", pinyin: "Zhù nǐ zhè cì miànshì yíqiè shùnlì!", vi: "Chúc buổi phỏng vấn lần này của bạn mọi việc suôn sẻ!" }] },
      { hanzi: "并", pinyin: "bìng", pos: "liên./phó.", meaning: "và, hơn nữa; thực ra, hoàn toàn (không)", examples: [{ zh: "这套房子的价格并不贵。", pinyin: "Zhè tào fángzi de jiàgé bìng bú guì.", vi: "Giá của căn nhà này thực ra không hề đắt." }] },
      { hanzi: "客厅", pinyin: "kètīng", pos: "dt.", meaning: "phòng khách", examples: [{ zh: "客厅里摆着一张舒适的沙发。", pinyin: "Kètīng lǐ bǎizhe yì zhāng shūshì de shāfā.", vi: "Trong phòng khách đặt một chiếc ghế sofa êm ái." }] },
      { hanzi: "台", pinyin: "tái", pos: "lượng.", meaning: "cái, chiếc (dùng cho máy móc, thiết bị...), cỗ", examples: [{ zh: "客厅里有一台大电视。", pinyin: "Kètīng lǐ yǒu yì tái dà diànshì.", vi: "Trong phòng khách có một chiếc tivi lớn." }] },
      { hanzi: "厨房", pinyin: "chúfáng", pos: "dt.", meaning: "nhà bếp", examples: [{ zh: "我喜欢在干净的厨房里做饭。", pinyin: "Wǒ xǐhuan zài gānjìng de chúfáng lǐ zuòfàn.", vi: "Tôi thích nấu cơm trong căn bếp sạch sẽ." }] },
      { hanzi: "平常", pinyin: "píngcháng", pos: "dt./tt.", meaning: "ngày thường; bình thường", examples: [{ zh: "平常我都是自己做晚饭。", pinyin: "Píngcháng wǒ dōu shì zìjǐ zuò wǎnfàn.", vi: "Ngày thường tôi toàn tự nấu bữa tối." }] },
      { hanzi: "基本上", pinyin: "jīběnshàng", pos: "phó.", meaning: "về cơ bản, đại thể", examples: [{ zh: "搬家的东西基本上都收拾好了。", pinyin: "Bānjiā de dōngxi jīběnshàng dōu shōushi hǎo le.", vi: "Đồ đạc chuyển nhà về cơ bản đều đã thu dọn xong." }] },
      { hanzi: "整个", pinyin: "zhěnggè", pos: "tt.", meaning: "toàn bộ, cả", examples: [{ zh: "整个上午我都在打扫房间。", pinyin: "Zhěnggè shàngwǔ wǒ dōu zài dǎsǎo fángjiān.", vi: "Cả buổi sáng tôi đều dọn dẹp phòng." }] },
      { hanzi: "毛巾", pinyin: "máojīn", pos: "dt.", meaning: "khăn mặt, khăn bông", examples: [{ zh: "这条新毛巾非常柔软。", pinyin: "Zhè tiáo xīn máojīn fēicháng róuruǎn.", vi: "Chiếc khăn mặt mới này rất mềm mại." }] },
      { hanzi: "建议", pinyin: "jiànyì", pos: "dt./đgt.", meaning: "đề nghị, kiến nghị, lời khuyên", examples: [{ zh: "谢谢你给我提出了这么好的建议。", pinyin: "Xièxie nǐ gěi wǒ tíchūle zhème hǎo de jiànyì.", vi: "Cảm ơn bạn đã đưa ra cho tôi lời khuyên hay như vậy." }] },
      { hanzi: "查看", pinyin: "chákàn", pos: "đgt.", meaning: "tra, tra xem", examples: [{ zh: "请打开手机查看一下最新通知。", pinyin: "Qǐng dǎkāi shǒujī chákàn yíxià zuìxīn tōngzhī.", vi: "Xin hãy mở điện thoại xem qua thông báo mới nhất." }] },
      { hanzi: "信息", pinyin: "xìnxī", pos: "dt.", meaning: "tin tức, thông tin", examples: [{ zh: "网上的租房信息有很多。", pinyin: "Wǎngshàng de zūfáng xìnxī yǒu hěn duō.", vi: "Thông tin thuê nhà trên mạng có rất nhiều." }] },
      { hanzi: "查找", pinyin: "cházhǎo", pos: "đgt.", meaning: "tìm kiếm, tra tìm", examples: [{ zh: "我在网上查找了很多租房资料。", pinyin: "Wǒ zài wǎngshàng cházhǎole hěn duō zūfáng zīliào.", vi: "Tôi đã tìm kiếm rất nhiều thông tin thuê nhà trên mạng." }] },
      { hanzi: "接着", pinyin: "jiēzhe", pos: "phó./đgt.", meaning: "tiếp đó, tiếp theo", examples: [{ zh: "我先扫地，接着再擦桌子。", pinyin: "Wǒ xiān sǎodì, jiēzhe zài cā zhuōzi.", vi: "Tôi quét nhà trước, tiếp đó rồi lau bàn." }] },
      { hanzi: "同时", pinyin: "tóngshí", pos: "liên./dt.", meaning: "đồng thời, cùng lúc", examples: [{ zh: "工作和学习可以同时进行。", pinyin: "Gōngzuò hé xuéxí kěyǐ tóngshí jìnxíng.", vi: "Công việc và học tập có thể tiến hành cùng lúc." }] },
      { hanzi: "位置", pinyin: "wèizhì", pos: "dt.", meaning: "vị trí", examples: [{ zh: "这个小区的位置离地铁站很近。", pinyin: "Zhège xiǎoqū de wèizhì lí dìtiězhàn hěn jìn.", vi: "Vị trí khu dân cư này rất gần ga tàu điện ngầm." }] },
      { hanzi: "价格", pinyin: "jiàgé", pos: "dt.", meaning: "giá cả", examples: [{ zh: "这家商店的衣服价格很合理。", pinyin: "Zhè jiā shāngdiàn de yīfu jiàgé hěn hélǐ.", vi: "Giá quần áo ở cửa hàng này rất hợp lý." }] },
      { hanzi: "理想", pinyin: "lǐxiǎng", pos: "tt./dt.", meaning: "lí tưởng, ước mơ", examples: [{ zh: "我终于租到了理想的房子。", pinyin: "Wǒ zhōngyú zūdào le lǐxiǎng de fángzi.", vi: "Cuối cùng tôi cũng thuê được căn nhà lý tưởng." }] },
      { hanzi: "由于", pinyin: "yóuyú", pos: "liên./giới.", meaning: "bởi vì, do, vì", examples: [{ zh: "由于时间紧张，我们得快点儿出发。", pinyin: "Yóuyú shíjiān jǐnzhāng, wǒmen děi kuàidiǎnr chūfā.", vi: "Do thời gian gấp gáp, chúng ta phải xuất phát nhanh lên." }] },
      { hanzi: "工资", pinyin: "gōngzī", pos: "dt.", meaning: "tiền lương", examples: [{ zh: "每个月十号公司发工资。", pinyin: "Měi gè yuè shí hào gōngsī fā gōngzī.", vi: "Ngày 10 hàng tháng công ty phát lương." }] },
      { hanzi: "感", pinyin: "gǎn", pos: "h tố.", meaning: "cảm giác, cảm nhận", examples: [{ zh: "住在这里让我很有安全感。", pinyin: "Zhù zài zhèlǐ ràng wǒ hěn yǒu ānquángǎn.", vi: "Sống ở đây cho tôi cảm giác rất an toàn." }] },
    ],
    passages: [],
  },
  {
    id: "hsk4-lesson-3",
    name: "Bài 3: Đời sống số & Bảo mật (Trang 024–030)",
    cn: "第三课 · 数字生活与信息安全",
    words: [
      { hanzi: "十字路口", pinyin: "shízì lùkǒu", pos: "dt.", meaning: "ngã tư", examples: [{ zh: "在前面的十字路口往左转。", pinyin: "Zài qiánmiàn de shízì lùkǒu wǎng zuǒ zhuǎn.", vi: "Ở ngã tư phía trước rẽ trái." }] },
      { hanzi: "直接", pinyin: "zhíjiē", pos: "tt.", meaning: "trực tiếp, thẳng", examples: [{ zh: "坐这路公交车可以直接到机场。", pinyin: "Zuò zhè lù gōngjiāochē kěyǐ zhíjiē dào jīchǎng.", vi: "Đi tuyến xe buýt này có thể đến thẳng sân bay." }] },
      { hanzi: "转", pinyin: "zhuǎn", pos: "đgt.", meaning: "rẽ, quay, chuyển", examples: [{ zh: "往前走两百米再向右转。", pinyin: "Wǎng qián zǒu liǎngbǎi mǐ zài xiàng yòu zhuǎn.", vi: "Đi thẳng hai trăm mét rồi rẽ phải." }] },
      { hanzi: "正好", pinyin: "zhènghǎo", pos: "phó./tt.", meaning: "vừa hay, vừa đúng lúc, vừa vặn, vừa đủ", examples: [{ zh: "我正想找你，你就来了，真正好！", pinyin: "Wǒ zhèng xiǎng zhǎo nǐ, nǐ jiù lái le, zhēn zhènghǎo!", vi: "Tôi đang định tìm bạn thì bạn lại tới, thật đúng lúc!" }] },
      { hanzi: "熟悉", pinyin: "shúxī", pos: "đgt.", meaning: "quen, thông thạo, hiểu rõ, am hiểu", examples: [{ zh: "我对这一带的路非常熟悉。", pinyin: "Wǒ duì zhè yídài de lù fēicháng shúxī.", vi: "Tôi rất quen thuộc đường sá khu vực này." }] },
      { hanzi: "正", pinyin: "zhèng", pos: "tt.", meaning: "chính, ngay, thẳng", examples: [{ zh: "超市就在学校的正对面。", pinyin: "Chāoshì jiù zài xuéxiào de zhèng duìmiàn.", vi: "Siêu thị ở ngay chính diện trường học." }] },
      { hanzi: "目的地", pinyin: "mùdìdì", pos: "dt.", meaning: "điểm đến, nơi cần đến", examples: [{ zh: "再过二十分钟我们就到目的地了。", pinyin: "Zài guò èrshí fēnzhōng wǒmen jiù dào mùdìdì le.", vi: "Hai mươi phút nữa là chúng ta đến điểm đến rồi." }] },
      { hanzi: "下载", pinyin: "xiàzǎi", pos: "đgt.", meaning: "tải xuống, tải về", examples: [{ zh: "请先下载这个学习软件。", pinyin: "Qǐng xiān xiàzǎi zhège xuéxí ruǎnjiàn.", vi: "Xin hãy tải ứng dụng học tập này về trước." }] },
      { hanzi: "进行", pinyin: "jìnxíng", pos: "đgt.", meaning: "tiến hành, thực hiện", examples: [{ zh: "考试将在下周一上午进行。", pinyin: "Kǎoshì jiāng zài xià zhōuyī shàngwǔ jìnxíng.", vi: "Kỳ thi sẽ được tiến hành vào sáng thứ hai tuần tới." }] },
      { hanzi: "支付", pinyin: "zhīfù", pos: "đgt.", meaning: "chi trả, thanh toán", examples: [{ zh: "现在买东西用手机支付很方便。", pinyin: "Xiànzài mǎi dōngxi yòng shǒujī zhīfù hěn fāngbiàn.", vi: "Bây giờ mua đồ thanh toán bằng điện thoại rất tiện." }] },
      { hanzi: "软件", pinyin: "ruǎnjiàn", pos: "dt.", meaning: "phần mềm, ứng dụng", examples: [{ zh: "这款地图软件非常实用。", pinyin: "Zhè kuǎn dìtú ruǎnjiàn fēicháng shíyòng.", vi: "Phần mềm bản đồ này vô cùng thiết thực." }] },
      { hanzi: "不仅", pinyin: "bùjǐn", pos: "liên.", meaning: "không chỉ... (mà còn...)", examples: [{ zh: "网购不仅方便，而且价格实惠。", pinyin: "Wǎnggòu bùjǐn fāngbiàn, érqiě jiàgé shíhuì.", vi: "Mua sắm online không chỉ tiện lợi mà giá cả còn phải chăng." }] },
      { hanzi: "扫码", pinyin: "sǎomǎ", pos: "đgt.", meaning: "quét mã QR", examples: [{ zh: "在超市结账时直接扫码就行了。", pinyin: "Zài chāoshì jiézhàng shí zhíjiē sǎomǎ jiù xíng le.", vi: "Lúc thanh toán ở siêu thị chỉ cần quét mã là được." }] },
      { hanzi: "结账", pinyin: "jiézhàng", pos: "đgt.", meaning: "thanh toán, trả tiền", examples: [{ zh: "服务员，请帮我们结账。", pinyin: "Fúwùyuán, qǐng bāng wǒmen jiézhàng.", vi: "Phục vụ ơi, tính tiền giúp chúng tôi với." }] },
      { hanzi: "购物", pinyin: "gòuwù", pos: "đgt.", meaning: "mua sắm, mua hàng", examples: [{ zh: "周末妈妈喜欢去商场购物。", pinyin: "Zhōumò māma xǐhuan qù shāngchǎng gòuwù.", vi: "Cuối tuần mẹ thích đi trung tâm thương mại mua sắm." }] },
      { hanzi: "订", pinyin: "dìng", pos: "đgt.", meaning: "đặt, đặt mua, đặt trước", examples: [{ zh: "我在网上订了一张高铁票。", pinyin: "Wǒ zài wǎngshàng dìngle yì zhāng gāotiěpiào.", vi: "Tôi đã đặt một tấm vé tàu cao tốc trên mạng." }] },
      { hanzi: "快递", pinyin: "kuàidì", pos: "dt.", meaning: "chuyển phát nhanh, hàng giao nhanh", examples: [{ zh: "你买的快递今天下午就到了。", pinyin: "Nǐ mǎi de kuàidì jīntiān xiàwǔ jiù dào le.", vi: "Đơn chuyển phát nhanh bạn mua chiều nay sẽ tới." }] },
      { hanzi: "现金", pinyin: "xiànjīn", pos: "dt.", meaning: "tiền mặt", examples: [{ zh: "我身上只带了一点儿现金。", pinyin: "Wǒ shēnshang zhǐ dàile yìdiǎnr xiànjīn.", vi: "Trong người tôi chỉ mang theo một ít tiền mặt." }] },
      { hanzi: "网购", pinyin: "wǎnggòu", pos: "đgt.", meaning: "mua hàng trực tuyến, mua sắm online", examples: [{ zh: "年轻人越来越喜欢网购了。", pinyin: "Niánqīngrén yuèláiyuè xǐhuan wǎnggòu le.", vi: "Giới trẻ ngày càng thích mua sắm trực tuyến." }] },
      { hanzi: "寄", pinyin: "jì", pos: "đgt.", meaning: "gửi (thư, hàng)", examples: [{ zh: "我给老家的父母寄了些礼物。", pinyin: "Wǒ gěi lǎojiā de fùmǔ jìle xiē lǐwù.", vi: "Tôi đã gửi chút quà về quê cho bố mẹ." }] },
      { hanzi: "等", pinyin: "děng", pos: "trợ.", meaning: "v.v., vân vân (có thể lặp lại thành \"等等\")", examples: [{ zh: "超市里有苹果、香蕉、西瓜等水果。", pinyin: "Chāoshì lǐ yǒu píngguǒ, xiāngjiāo, xīguā děng shuǐguǒ.", vi: "Trong siêu thị có táo, chuối, dưa hấu v.v." }] },
      { hanzi: "货", pinyin: "huò", pos: "dt.", meaning: "hàng, hàng hoá", examples: [{ zh: "这家网店发货速度很快。", pinyin: "Zhè jiā wǎngdiàn fāhuò sùdù hěn kuài.", vi: "Cửa hàng online này giao hàng rất nhanh." }] },
      { hanzi: "甚至", pinyin: "shènzhì", pos: "liên.", meaning: "thậm chí", examples: [{ zh: "他中文说得很好，甚至会写毛笔字。", pinyin: "Tā Zhōngwén shuō de hěn hǎo, shènzhì huì xiě máobǐzì.", vi: "Anh ấy nói tiếng Trung rất tốt, thậm chí còn biết viết thư pháp." }] },
      { hanzi: "改变", pinyin: "gǎibiàn", pos: "đgt.", meaning: "thay đổi, biến đổi", examples: [{ zh: "互联网改变了人们的生活方式。", pinyin: "Hùliánwǎng gǎibiànle rénmen de shēnghuó fāngshì.", vi: "Internet đã thay đổi phương thức sống của con người." }] },
      { hanzi: "手指", pinyin: "shǒuzhǐ", pos: "dt.", meaning: "ngón tay", examples: [{ zh: "只需要动动手指就能买到东西。", pinyin: "Zhǐ xūyào dòngdong shǒuzhǐ jiù néng mǎidào dōngxi.", vi: "Chỉ cần chạm ngón tay là có thể mua được đồ." }] },
      { hanzi: "乱", pinyin: "luàn", pos: "phó./tt.", meaning: "bừa bãi, tuỳ tiện, lộn xộn", examples: [{ zh: "房间里太乱了，快收拾一下吧。", pinyin: "Fángjiān lǐ tài luàn le, kuài shōushi yíxià ba.", vi: "Trong phòng bừa bộn quá, mau dọn dẹp một chút đi." }] },
      { hanzi: "管", pinyin: "guǎn", pos: "đgt.", meaning: "quản, kiểm soát, quản lí", examples: [{ zh: "自己的事情应该自己管好。", pinyin: "Zìjǐ de shìqing yīnggāi zìjǐ guǎnhǎo.", vi: "Việc của bản thân nên tự mình quản lý cho tốt." }] },
      { hanzi: "提供", pinyin: "tígōng", pos: "đgt.", meaning: "cung cấp", examples: [{ zh: "这家宾馆提供免费早餐。", pinyin: "Zhè jiā bīnguǎn tígōng miǎnfèi zǎocān.", vi: "Khách sạn này cung cấp bữa sáng miễn phí." }] },
      { hanzi: "身份证", pinyin: "shēnfènzhèng", pos: "dt.", meaning: "thẻ căn cước", examples: [{ zh: "住酒店需要出示身份证。", pinyin: "Zhù jiǔdiàn xūyào chūshì shēnfènzhèng.", vi: "Ở khách sạn cần xuất trình thẻ căn cước." }] },
      { hanzi: "个人", pinyin: "gèrén", pos: "dt.", meaning: "cá nhân (người)", examples: [{ zh: "不要随便在网上留下个人信息。", pinyin: "Búyào suíbiàn zài wǎngshàng liúxià gèrén xìnxī.", vi: "Đừng tùy tiện để lại thông tin cá nhân trên mạng." }] },
      { hanzi: "能否", pinyin: "néngfǒu", pos: "đgt.", meaning: "có thể... hay không", examples: [{ zh: "请问明天您能否按时参加会议？", pinyin: "Qǐngwèn míngtiān nín néngfǒu ànshí cānjiā huìyì?", vi: "Xin hỏi ngày mai ngài có thể tham gia cuộc họp đúng giờ không?" }] },
      { hanzi: "保护", pinyin: "bǎohù", pos: "đgt.", meaning: "bảo vệ", examples: [{ zh: "我们要学会保护自己的信息安全。", pinyin: "Wǒmen yào xuéhuì bǎohù zìjǐ de xìnxī ānquán.", vi: "Chúng ta cần học cách bảo vệ an toàn thông tin của bản thân." }] },
      { hanzi: "于是", pinyin: "yúshì", pos: "liên.", meaning: "thế là, vì vậy", examples: [{ zh: "他没带伞，于是只好打车回家。", pinyin: "Tā méi dài sǎn, yúshì zhǐhǎo dǎchē huíjiā.", vi: "Anh ấy không mang ô, thế là đành gọi taxi về nhà." }] },
      { hanzi: "密码", pinyin: "mìmǎ", pos: "dt.", meaning: "mật khẩu", examples: [{ zh: "银行卡的密码千万不要告诉别人。", pinyin: "Yínhángkǎ de mìmǎ qiānwàn búyào gàosu biérén.", vi: "Mật khẩu thẻ ngân hàng tuyệt đối đừng nói cho người khác." }] },
      { hanzi: "随便", pinyin: "suíbiàn", pos: "tt./đgt./liên.", meaning: "tuỳ tiện, cầu thả", examples: [{ zh: "陌生的网站不要随便点进去。", pinyin: "Mòshēng de wǎngzhàn búyào suíbiàn diǎn jìnqù.", vi: "Trang web lạ đừng tùy tiện bấm vào." }] },
      { hanzi: "技术", pinyin: "jìshù", pos: "dt.", meaning: "kĩ thuật, công nghệ", examples: [{ zh: "现代信息技术发展得真快。", pinyin: "Xiàndài xìnxī jìshù fāzhǎn de zhēn kuài.", vi: "Công nghệ thông tin hiện đại phát triển nhanh thật." }] },
      { hanzi: "法律", pinyin: "fǎlǜ", pos: "dt.", meaning: "luật, pháp luật", examples: [{ zh: "每个人都应该遵守国家法律。", pinyin: "Měi gè rén dōu yīnggāi zūnshǒu guójiā fǎlǜ.", vi: "Mỗi người đều nên tuân thủ pháp luật quốc gia." }] },
      { hanzi: "手段", pinyin: "shǒuduàn", pos: "dt.", meaning: "thủ đoạn, biện pháp, phương cách", examples: [{ zh: "我们要通过合法的手段解决问题。", pinyin: "Wǒmen yào tōngguò héfǎ de shǒuduàn jiějué wèntí.", vi: "Chúng ta cần giải quyết vấn đề thông qua biện pháp hợp pháp." }] },
      { hanzi: "保证", pinyin: "bǎozhèng", pos: "đgt./dt.", meaning: "bảo đảm, sự bảo đảm, lời hứa", examples: [{ zh: "我保证明天一定把作业交齐。", pinyin: "Wǒ bǎozhèng míngtiān yídìng bǎ zuòyè jiāoqí.", vi: "Tôi bảo đảm ngày mai nhất định sẽ nộp đủ bài tập." }] },
      { hanzi: "网络", pinyin: "wǎngluò", pos: "dt.", meaning: "mạng, mạng internet", examples: [{ zh: "使用网络时要注意信息安全。", pinyin: "Shǐyòng wǎngluò shí yào zhùyì xìnxī ānquán.", vi: "Khi sử dụng mạng internet cần chú ý an toàn thông tin." }] },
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
    name: "Bài 4: Đi lại & Dịch vụ tiện ích (Trang 036–042)",
    cn: "第四课 · 出行与便利服务",
    words: [
      { hanzi: "啊", pinyin: "ā", pos: "ct.", meaning: "à, ồ, ô", examples: [{ zh: "啊，原来今天不用上课！", pinyin: "Ā, yuánlái jīntiān bú yòng shàngkè!", vi: "À, hóa ra hôm nay không phải đi học!" }] },
      { hanzi: "停", pinyin: "tíng", pos: "đgt.", meaning: "dừng, ngừng, đỗ (xe)", examples: [{ zh: "公共汽车在前面的车站停了下来。", pinyin: "Gōnggòng qìchē zài qiánmiàn de chēzhàn tíngle xiàlái.", vi: "Xe buýt dừng lại ở trạm phía trước." }] },
      { hanzi: "交", pinyin: "jiāo", pos: "đgt.", meaning: "giao, nộp, đóng (tiền)", examples: [{ zh: "月底之前别忘了交房租。", pinyin: "Yuèdǐ zhīqián bié wàngle jiāo fángzū.", vi: "Trước cuối tháng đừng quên đóng tiền thuê nhà." }] },
      { hanzi: "费", pinyin: "fèi", pos: "dt./đgt.", meaning: "phí, tiền phí, tốn, hao", examples: [{ zh: "这个月的水电费一共两百元。", pinyin: "Zhège yuè de shuǐdiànfèi yígòng liǎngbǎi yuán.", vi: "Tiền điện nước tháng này tổng cộng 200 tệ." }] },
      { hanzi: "信号", pinyin: "xìnhào", pos: "dt.", meaning: "tín hiệu, sóng", examples: [{ zh: "电梯里手机没有信号。", pinyin: "Diàntī lǐ shǒujī méiyǒu xìnhào.", vi: "Trong thang máy điện thoại không có sóng." }] },
      { hanzi: "感谢", pinyin: "gǎnxiè", pos: "đgt.", meaning: "cảm ơn, cảm tạ", examples: [{ zh: "非常感谢您这段时间的照顾。", pinyin: "Fēicháng gǎnxiè nín zhè duàn shíjiān de zhàogù.", vi: "Vô cùng cảm ơn sự chăm sóc của ngài trong thời gian qua." }] },
      { hanzi: "联系", pinyin: "liánxì", pos: "đgt.", meaning: "liên hệ, liên lạc", examples: [{ zh: "有什么事请随时和我联系。", pinyin: "Yǒu shénme shì qǐng suíshí hé wǒ liánxì.", vi: "Có việc gì xin hãy liên hệ với tôi bất cứ lúc nào." }] },
      { hanzi: "方式", pinyin: "fāngshì", pos: "dt.", meaning: "cách, phương thức", examples: [{ zh: "请留下你的联系方式。", pinyin: "Qǐng liúxià nǐ de liánxì fāngshì.", vi: "Xin hãy để lại phương thức liên hệ của bạn." }] },
      { hanzi: "客气", pinyin: "kèqi", pos: "đgt./tt.", meaning: "khách sáo, lịch sự, lễ phép, nhã nhặn", examples: [{ zh: "大家这么熟了，就不用客气了。", pinyin: "Dàjiā zhème shú le, jiù bú yòng kèqi le.", vi: "Mọi người quen nhau thế rồi, không cần khách sáo nữa đâu." }] },
      { hanzi: "剩", pinyin: "shèng", pos: "đgt.", meaning: "còn lại, dư ra", examples: [{ zh: "冰箱里只剩两个苹果了。", pinyin: "Bīngxiāng lǐ zhǐ shèng liǎng gè píngguǒ le.", vi: "Trong tủ lạnh chỉ còn lại hai quả táo thôi." }] },
      { hanzi: "提", pinyin: "tí", pos: "đgt.", meaning: "mang, xách", examples: [{ zh: "他手里提着两大袋水果。", pinyin: "Tā shǒulǐ tízhe liǎng dà dài shuǐguǒ.", vi: "Trong tay anh ấy đang xách hai túi lớn hoa quả." }] },
      { hanzi: "袋子", pinyin: "dàizi", pos: "dt.", meaning: "túi, bao", examples: [{ zh: "去超市买东西最好自己带袋子。", pinyin: "Qù chāoshì mǎi dōngxi zuìhǎo zìjǐ dài dàizi.", vi: "Đi siêu thị mua đồ tốt nhất tự mang theo túi." }] },
      { hanzi: "重", pinyin: "zhòng", pos: "tt./đgt.", meaning: "nặng, trọng lượng", examples: [{ zh: "这个箱子这么重，里面装了什么？", pinyin: "Zhège xiāngzi zhème zhòng, lǐmiàn zhuāngle shénme?", vi: "Cái va-li này nặng thế, bên trong đựng gì vậy?" }] },
      { hanzi: "算", pinyin: "suàn", pos: "đgt.", meaning: "coi như, xem như, tính là", examples: [{ zh: "这点小事不算什么，别放在心上。", pinyin: "Zhè diǎn xiǎoshì bú suàn shénme, bié fàng zài xīnshang.", vi: "Chút chuyện nhỏ này không tính là gì đâu, đừng để bụng." }] },
      { hanzi: "再说", pinyin: "zàishuō", pos: "liên.", meaning: "hơn nữa, vả lại", examples: [{ zh: "外面下雨了，再说时间也不早了。", pinyin: "Wàimiàn xiàyǔ le, zàishuō shíjiān yě bù zǎo le.", vi: "Ngoài trời mưa rồi, vả lại thời gian cũng không còn sớm nữa." }] },
      { hanzi: "之间", pinyin: "zhījiān", pos: "dt.", meaning: "giữa, khoảng giữa", examples: [{ zh: "同事之间应该互相帮助。", pinyin: "Tóngshì zhījiān yīnggāi hùxiāng bāngzhù.", vi: "Giữa các đồng nghiệp nên giúp đỡ lẫn nhau." }] },
      { hanzi: "互相", pinyin: "hùxiāng", pos: "phó.", meaning: "lẫn nhau", examples: [{ zh: "我们互相学习，共同进步。", pinyin: "Wǒmen hùxiāng xuéxí, gòngtóng jìnbù.", vi: "Chúng ta học hỏi lẫn nhau, cùng nhau tiến bộ." }] },
      { hanzi: "辛苦", pinyin: "xīnkǔ", pos: "đgt./tt.", meaning: "làm khổ, làm phiền, vất vả", examples: [{ zh: "今天加班这么晚，你辛苦了！", pinyin: "Jīntiān jiābān zhème wǎn, nǐ xīnkǔ le!", vi: "Hôm nay tăng ca muộn thế, bạn vất vả rồi!" }] },
      { hanzi: "出行", pinyin: "chūxíng", pos: "đgt.", meaning: "đi lại, di chuyển", examples: [{ zh: "坐地铁出行既环保又快捷。", pinyin: "Zuò dìtiě chūxíng jì huánbǎo yòu kuàijié.", vi: "Đi lại bằng tàu điện ngầm vừa thân thiện môi trường vừa nhanh chóng." }] },
      { hanzi: "距离", pinyin: "jùlí", pos: "dt./đgt.", meaning: "khoảng cách, cự ly", examples: [{ zh: "我家到公司的距离不远。", pinyin: "Wǒ jiā dào gōngsī de jùlí bù yuǎn.", vi: "Khoảng cách từ nhà tôi đến công ty không xa." }] },
      { hanzi: "往往", pinyin: "wǎngwǎng", pos: "phó.", meaning: "thường, thường hay", examples: [{ zh: "周末商场里往往挤满了人。", pinyin: "Zhōumò shāngchǎng lǐ wǎngwǎng jǐmǎnle rén.", vi: "Cuối tuần trong trung tâm thương mại thường đông kín người." }] },
      { hanzi: "既", pinyin: "jì", pos: "phó.", meaning: "vừa... (vừa...), đã... (lại)", examples: [{ zh: "这家饭馆既便宜又干净。", pinyin: "Zhè jiā fànguǎn jì piányi yòu gānjìng.", vi: "Quán ăn này vừa rẻ vừa sạch sẽ." }] },
      { hanzi: "电动车", pinyin: "diàndòngchē", pos: "dt.", meaning: "xe điện, xe máy điện", examples: [{ zh: "骑电动车出行一定要戴头盔。", pinyin: "Qí diàndòngchē chūxíng yídìng yào dài tóukuī.", vi: "Đi xe điện ra ngoài nhất định phải đội mũ bảo hiểm." }] },
      { hanzi: "速度", pinyin: "sùdù", pos: "dt.", meaning: "tốc độ", examples: [{ zh: "高铁的运行速度非常快。", pinyin: "Gāotiě de yùnxíng sùdù fēicháng kuài.", vi: "Tốc độ chạy của tàu cao tốc vô cùng nhanh." }] },
      { hanzi: "充电", pinyin: "chōngdiàn", pos: "đgt.", meaning: "sạc điện, sạc pin", examples: [{ zh: "电动车需要每天晚上充电。", pinyin: "Diàndòngchē xūyào měitiān wǎnshang chōngdiàn.", vi: "Xe điện cần phải sạc pin mỗi tối." }] },
      { hanzi: "流行", pinyin: "liúxíng", pos: "đgt.", meaning: "thịnh hành, phổ biến", examples: [{ zh: "现在扫码支付非常流行。", pinyin: "Xiànzài sǎomǎ zhīfù fēicháng liúxíng.", vi: "Hiện nay thanh toán quét mã rất thịnh hành." }] },
      { hanzi: "省", pinyin: "shěng", pos: "đgt.", meaning: "tiết kiệm, đỡ, tránh", examples: [{ zh: "坐地铁可以省不少时间。", pinyin: "Zuò dìtiě kěyǐ shěng bù shǎo shíjiān.", vi: "Đi tàu điện ngầm có thể tiết kiệm được không ít thời gian." }] },
      { hanzi: "力气", pinyin: "lìqi", pos: "dt.", meaning: "sức, sức lực", examples: [{ zh: "搬这个大箱子花了我很大力气。", pinyin: "Bān zhège dà xiāngzi huāle wǒ hěn dà lìqi.", vi: "Khiêng cái va-li to này tốn của tôi rất nhiều sức lực." }] },
      { hanzi: "乘客", pinyin: "chéngkè", pos: "dt.", meaning: "hành khách", examples: [{ zh: "地铁上的乘客都非常有礼貌。", pinyin: "Dìtiě shàng de chéngkè dōu fēicháng yǒu lǐmào.", vi: "Hành khách trên tàu điện ngầm đều rất lịch sự." }] },
      { hanzi: "购买", pinyin: "gòumǎi", pos: "đgt.", meaning: "mua, mua sắm", examples: [{ zh: "您可以在网上提前购买门票。", pinyin: "Nín kěyǐ zài wǎngshàng tíqián gòumǎi ménpiào.", vi: "Ngài có thể mua vé vào cửa trước trên mạng." }] },
      { hanzi: "食物", pinyin: "shíwù", pos: "dt.", meaning: "thức ăn, đồ ăn", examples: [{ zh: "请勿把食物带进图书馆。", pinyin: "Qǐng wù bǎ shíwù dài jìn túshūguǎn.", vi: "Xin vui lòng không mang thức ăn vào thư viện." }] },
      { hanzi: "免费", pinyin: "miǎnfèi", pos: "đgt.", meaning: "miễn phí", examples: [{ zh: "这家咖啡馆提供免费无线网络。", pinyin: "Zhè jiā kāfēiguǎn tígōng miǎnfèi wúxiàn wǎngluò.", vi: "Quán cà phê này cung cấp wifi miễn phí." }] },
      { hanzi: "早餐", pinyin: "zǎocān", pos: "dt.", meaning: "bữa sáng", examples: [{ zh: "每天吃一顿营养丰富的早餐很重要。", pinyin: "Měitiān chī yí dùn yíngyǎng fēngfù de zǎocān hěn zhòngyào.", vi: "Mỗi ngày ăn một bữa sáng giàu dinh dưỡng rất quan trọng." }] },
      { hanzi: "来得及", pinyin: "láidejí", pos: "đgt.", meaning: "kịp, còn kịp", examples: [{ zh: "现在出发，八点前应该还来得及。", pinyin: "Xiànzài chūfā, bā diǎn qián yīnggāi hái láidejí.", vi: "Bây giờ xuất phát, trước 8 giờ chắc vẫn còn kịp." }] },
      { hanzi: "鲜花", pinyin: "xiānhuā", pos: "dt.", meaning: "hoa tươi", examples: [{ zh: "姐姐在客厅里放了一瓶鲜花。", pinyin: "Jiějie zài kètīng lǐ fàngle yì píng xiānhuā.", vi: "Chị gái đặt một bình hoa tươi trong phòng khách." }] },
      { hanzi: "顺便", pinyin: "shùnbiàn", pos: "phó.", meaning: "nhân tiện, tiện thể", examples: [{ zh: "你去超市时顺便帮我买瓶水吧。", pinyin: "Nǐ qù chāoshì shí shùnbiàn bāng wǒ mǎi píng shuǐ ba.", vi: "Lúc bạn đi siêu thị tiện thể mua giúp tôi chai nước nhé." }] },
      { hanzi: "心情", pinyin: "xīnqíng", pos: "dt.", meaning: "tâm trạng, tinh thần", examples: [{ zh: "今天天气晴朗，我的心情特别好。", pinyin: "Jīntiān tiānqì qínglǎng, wǒ de xīnqíng tèbié hǎo.", vi: "Hôm nay trời quang mây tạnh, tâm trạng tôi đặc biệt vui." }] },
      { hanzi: "更加", pinyin: "gèngjiā", pos: "phó.", meaning: "càng, càng thêm", examples: [{ zh: "有了高铁，城市之间的联系更加方便了。", pinyin: "Yǒule gāotiě, chéngshì zhījiān de liánxì gèngjiā fāngbiàn le.", vi: "Có tàu cao tốc, việc đi lại giữa các thành phố càng thêm thuận tiện." }] },
      { hanzi: "愉快", pinyin: "yúkuài", pos: "tt.", meaning: "vui vẻ", examples: [{ zh: "祝大家度过一个愉快的周末！", pinyin: "Zhù dàjiā dùguò yí gè yúkuài de zhōumò!", vi: "Chúc mọi người có một kỳ nghỉ cuối tuần vui vẻ!" }] },
    ],
    passages: [
      {
        id: "hsk4-l4-p1",
        title: "Bài khóa 1 (课文 1 — Trang 036): Trần Thiên Trung ở ga tàu điện ngầm",
        page: "036",
        context: "陈天中在地铁站",
        contextVi: "Trần Thiên Trung ở ga tàu điện ngầm",
        lines: [
          {
            speaker: "陈天中",
            hanzi: "啊，我的手机停机了！怎么办啊？",
            pinyin: "Ā, wǒ de shǒujī tíngjī le! Zěnme bàn a?",
            vi: "À, điện thoại của tớ bị ngừng dịch vụ rồi! Làm sao đây?",
          },
          {
            speaker: "路人",
            hanzi: "你好，你看上去很着急，需要帮忙吗？",
            pinyin: "Nǐ hǎo, nǐ kàn shàngqù hěn zháojí, xūyào bāngmáng ma?",
            vi: "Chào bạn, trông bạn có vẻ rất vội, cần giúp đỡ không?",
          },
          {
            speaker: "陈天中",
            hanzi: "我忘了交电话费，手机停机了。我没带现金，手机没有信号，上不了网，买不了地铁票了。",
            pinyin: "Wǒ wàng le jiāo diànhuàfèi, shǒujī tíngjī le. Wǒ méi dài xiànjīn, shǒujī méiyǒu xìnhào, shàngbuliǎo wǎng, mǎibuliǎo dìtiěpiào le.",
            vi: "Tớ quên đóng tiền điện thoại nên điện thoại bị ngừng dịch vụ. Tớ không mang tiền mặt, điện thoại không có sóng, không vào mạng được, không mua được vé tàu điện ngầm nữa rồi.",
          },
          {
            speaker: "路人",
            hanzi: "你要去哪儿？我帮你买张票。",
            pinyin: "Nǐ yào qù nǎr? Wǒ bāng nǐ mǎi zhāng piào.",
            vi: "Bạn muốn đi đâu? Mình mua giúp bạn một vé.",
          },
          {
            speaker: "陈天中",
            hanzi: "太感谢你了，我要去北京大学站。对了，能不能告诉我你的联系方式？我想把钱还给你。",
            pinyin: "Tài gǎnxiè nǐ le, wǒ yào qù Běijīng Dàxué zhàn. Duì le, néng bù néng gàosu wǒ nǐ de liánxì fāngshì? Wǒ xiǎng bǎ qián huán gěi nǐ.",
            vi: "Cảm ơn bạn nhiều lắm, mình muốn đi ga Đại học Bắc Kinh. À đúng rồi, có thể cho mình biết phương thức liên lạc của bạn không? Mình muốn trả lại tiền cho bạn.",
          },
          {
            speaker: "路人",
            hanzi: "别客气，很高兴能帮到你。",
            pinyin: "Bié kèqi, hěn gāoxìng néng bāngdào nǐ.",
            vi: "Đừng khách sáo, rất vui vì có thể giúp được bạn.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "C",
            answerText: "停机了 — Bị ngừng dịch vụ",
          },
          {
            question: "Câu hỏi (2)",
            answer: "D",
            answerText: "北京大学站 — Ga Đại học Bắc Kinh",
          },
        ],
      },
      {
        id: "hsk4-l4-p2",
        title: "Bài khóa 2 (课文 2 — Trang 038): Bạch Gia Nguyệt gặp hàng xóm ở dưới tòa nhà",
        page: "038",
        context: "白家月在楼下遇到邻居",
        contextVi: "Bạch Gia Nguyệt gặp hàng xóm ở dưới tòa nhà",
        lines: [
          {
            speaker: "白家月",
            hanzi: "阿姨，您怎么站在这儿不上楼？",
            pinyin: "Āyí, nín zěnme zhàn zài zhèr bù shànglóu?",
            vi: "Bác gái ơi, sao bác đứng đây mà không lên lầu?",
          },
          {
            speaker: "邻居",
            hanzi: "我开车去超市买了不少东西，刚拿过来了一些。我先休息一会儿，再去车里拿剩下的。",
            pinyin: "Wǒ kāichē qù chāoshì mǎi le bù shǎo dōngxi, gāng ná guòlái le yīxiē. Wǒ xiān xiūxi yīhuìr, zài qù chē lǐ ná shèngxià de.",
            vi: "Bác lái xe đi siêu thị mua không ít đồ, vừa mang lên đây được một ít. Bác nghỉ một lát rồi mới ra xe lấy phần còn lại.",
          },
          {
            speaker: "白家月",
            hanzi: "我正好要上楼，我帮您提上去吧。",
            pinyin: "Wǒ zhènghǎo yào shànglóu, wǒ bāng nín tí shàngqù ba.",
            vi: "Cháu cũng vừa hay định lên lầu, cháu xách giúp bác lên nhé.",
          },
          {
            speaker: "邻居",
            hanzi: "不用不用，这几个袋子太重了，我自己拿吧。",
            pinyin: "Bùyòng bùyòng, zhè jǐ gè dàizi tài zhòng le, wǒ zìjǐ ná ba.",
            vi: "Thôi thôi, mấy túi này nặng quá, để bác tự xách.",
          },
          {
            speaker: "白家月",
            hanzi: "没事，我提着这些东西就算锻炼身体了，再说邻居之间就是要互相帮助啊。",
            pinyin: "Méishì, wǒ tízhe zhèxiē dōngxi jiù suàn duànliàn shēntǐ le, zàishuō línjū zhījiān jiùshì yào hùxiāng bāngzhù a.",
            vi: "Không sao đâu ạ, cháu xách mấy đồ này coi như tập thể dục luôn, vả lại hàng xóm với nhau thì phải giúp đỡ lẫn nhau mà.",
          },
          {
            speaker: "邻居",
            hanzi: "谢谢家月！那就辛苦你了。",
            pinyin: "Xièxie Jiāyuè! Nà jiù xīnkǔ nǐ le.",
            vi: "Cảm ơn Gia Nguyệt nhé! Thế thì vất vả cho cháu rồi.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "上楼 — Lên lầu",
          },
          {
            question: "Câu hỏi (2)",
            answer: "D",
            answerText: "把东西提上楼 — Xách đồ lên lầu",
          },
        ],
      },
      {
        id: "hsk4-l4-p3",
        title: "Bài khóa 3 (课文 3 — Trang 040): Phương tiện di chuyển trong thành phố",
        page: "040",
        context: "城市里的出行方式",
        contextVi: "Phương tiện di chuyển trong thành phố",
        lines: [
          {
            speaker: "",
            hanzi: "在城市里，人们出行的方式越来越多。短距离出行时，骑自行车往往是人们常见的选择。白家月就很喜欢骑车去学校，她觉得这样既方便，又能锻炼身体，还能保护环境。除了骑自行车，人们还会选择骑电动车。电动车速度快，价格不高，充电也很方便，所以越来越流行。陈天中平时也骑自行车，不过为了省力气，他最近打算买一辆电动车。",
            pinyin: "Zài chéngshì lǐ, rénmen chūxíng de fāngshì yuèláiyuè duō. Duǎn jùlí chūxíng shí, qí zìxíngchē wǎngwǎng shì rénmen chángjiàn de xuǎnzé. Bái Jiāyuè jiù hěn xǐhuan qíchē qù xuéxiào, tā juéde zhèyàng jì fāngbiàn, yòu néng duànliàn shēntǐ, hái néng bǎohù huánjìng. Chúle qí zìxíngchē, rénmen hái huì xuǎnzé qí diàndòngchē. Diàndòngchē sùdù kuài, jiàgé bù gāo, chōngdiàn yě hěn fāngbiàn, suǒyǐ yuèláiyuè liúxíng. Chén Tiānzhōng píngshí yě qí zìxíngchē, bùguò wèile shěng lìqi, tā zuìjìn dǎsuàn mǎi yī liàng diàndòngchē.",
            vi: "Trong thành phố, phương thức đi lại của mọi người ngày càng nhiều. Khi di chuyển cự li ngắn, đi xe đạp thường là lựa chọn phổ biến của mọi người. Bạch Gia Nguyệt rất thích đạp xe đi học, cô ấy cảm thấy làm như vậy vừa tiện lợi, vừa có thể rèn luyện sức khỏe, còn có thể bảo vệ môi trường. Ngoài đạp xe đạp, mọi người cũng chọn đi xe máy điện. Xe máy điện tốc độ nhanh, giá cả không cao, sạc pin cũng rất tiện, nên ngày càng thịnh hành. Trần Thiên Trung bình thường cũng đạp xe đạp, nhưng để đỡ mất sức, gần đây anh ấy dự định mua một chiếc xe máy điện.",
          },
        ],
        questions: [
          {
            question: "Trắc nghiệm (2)",
            answer: "C",
            answerText: "电动车 — Xe máy điện",
          },
          {
            question: "Tự luận (1)",
            answer: "因为她觉得这样既方便，又能锻炼身体，还能保护环境。",
            answerText: "Vì cô ấy thấy làm như vậy vừa tiện lợi, vừa rèn luyện sức khỏe, lại bảo vệ môi trường.",
          },
          {
            question: "Tự luận (2)",
            answer: "因为电动车速度快，价格不高，充电也很方便。",
            answerText: "Vì xe máy điện tốc độ nhanh, giá cả không cao, sạc pin cũng rất tiện.",
          },
        ],
      },
      {
        id: "hsk4-l4-p4",
        title: "Bài khóa 4 (课文 4 — Trang 042): Dịch vụ tiện ích ở ga tàu điện ngầm Trung Quốc",
        page: "042",
        context: "中国地铁站的便利服务",
        contextVi: "Dịch vụ tiện ích ở ga tàu điện ngầm Trung Quốc",
        lines: [
          {
            speaker: "",
            hanzi: "在中国，乘客可以在不少地铁站里直接扫码购买食物和饮料，有的地铁站还提供免费借雨伞、发雨衣等服务。有些地铁站附近公司比较多，工作日站里还有早餐车，没来得及吃早饭的人在这里就能买到热包子和牛奶等，省了不少时间。有的地铁站里甚至还有鲜花店，乘客下班时可以顺便买花送给家人。这些小小的服务，不仅方便了人们的出行，也让人们的心情变得更加愉快。",
            pinyin: "Zài Zhōngguó, chéngkè kěyǐ zài bù shǎo dìtiězhàn lǐ zhíjiē sǎomǎ gòumǎi shíwù hé yǐnliào, yǒude dìtiězhàn hái tígōng miǎnfèi jiè yǔsǎn, fā yǔyī děng fúwù. Yǒuxiē dìtiězhàn fùjìn gōngsī bǐjiào duō, gōngzuòrì zhàn lǐ hái yǒu zǎocānchē, méi láidejí chī zǎofàn de rén zài zhèlǐ jiù néng mǎidào rè bāozi hé niúnǎi děng, shěng le bù shǎo shíjiān. Yǒude dìtiězhàn lǐ shènzhì hái yǒu xiānhuādiàn, chéngkè xiàbān shí kěyǐ shùnbiàn mǎi huā sònggěi jiārén. Zhèxiē xiǎoxiǎo de fúwù, bùjǐn fāngbiàn le rénmen de chūxíng, yě ràng dàjiā de xīnqíng biànde gèngjiā yúkuài.",
            vi: "Ở Trung Quốc, hành khách có thể quét mã trực tiếp để mua đồ ăn và thức uống ở không ít ga tàu điện ngầm, một số ga tàu điện ngầm còn cung cấp dịch vụ cho mượn ô miễn phí, phát áo mưa, v.v. Gần một số ga tàu điện ngầm có khá nhiều công ty, trong ga ngày làm việc còn có xe bán bữa sáng, người chưa kịp ăn sáng ở đây có thể mua được bánh bao nóng và sữa, tiết kiệm được không ít thời gian. Trong một số ga tàu điện ngầm thậm chí còn có cửa hàng hoa tươi, hành khách khi tan làm có thể tiện tay mua hoa tặng người nhà. Những dịch vụ nhỏ bé này không chỉ giúp việc đi lại của mọi người thuận tiện hơn mà còn làm cho tâm trạng của mọi người trở nên vui vẻ hơn.",
          },
        ],
        questions: [
          {
            question: "Gợi ý trả lời (1)",
            answer: "可以在站里直接扫码购买食物和饮料；有的提供免费借雨伞、发雨衣；工作日有早餐车；有的还有鲜花店。",
            answerText: "Có thể quét mã mua đồ ăn thức uống ngay tại ga; có nơi cho mượn ô, phát áo mưa miễn phí; ngày làm việc có xe bán bữa sáng; có nơi còn có cửa hàng hoa tươi.",
          },
          {
            question: "Gợi ý trả lời (2)",
            answer: "不仅方便了人们的出行，也让人们的心情变得更加愉快。",
            answerText: "Không chỉ giúp việc đi lại thuận tiện hơn mà còn làm tâm trạng mọi người trở nên vui vẻ hơn.",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-5",
    name: "Bài 5: “不怕辣” 和 “怕不辣” (Trang 048–054)",
    cn: "第五课 · “不怕辣”和“怕不辣”",
    words: [
      { hanzi: "至少", pinyin: "zhìshǎo", pos: "phó.", meaning: "ít nhất, chí ít, tối thiểu", examples: [{ zh: "从这里到机场至少要一个小时。", pinyin: "Cóng zhèlǐ dào jīchǎng zhìshǎo yào yí gè xiǎoshí.", vi: "Từ đây ra sân bay ít nhất mất một tiếng đồng hồ." }] },
      { hanzi: "中餐", pinyin: "zhōngcān", pos: "dt.", meaning: "món ăn Trung Quốc, ẩm thực Trung Hoa", examples: [{ zh: "中午我们一起去吃中餐吧。", pinyin: "Zhōngwǔ wǒmen yìqǐ qù chī zhōngcān ba.", vi: "Buổi trưa chúng ta cùng đi ăn đồ Trung nhé." }] },
      { hanzi: "专门", pinyin: "zhuānmén", pos: "phó./tt.", meaning: "riêng, đặc biệt, chuyên môn, chuyên biệt", examples: [{ zh: "我今天专门来看望你。", pinyin: "Wǒ jīntiān zhuānmén lái kànwàng nǐ.", vi: "Hôm nay tôi đặc biệt đến thăm bạn." }] },
      { hanzi: "煮", pinyin: "zhǔ", pos: "đgt.", meaning: "luộc, nấu, đun", examples: [{ zh: "水开了，可以下饺子煮了。", pinyin: "Shuǐ kāi le, kěyǐ xià jiǎozi zhǔ le.", vi: "Nước sôi rồi, có thể thả sủi cảo vào luộc rồi." }] },
      { hanzi: "油", pinyin: "yóu", pos: "dt.", meaning: "dầu, mỡ", examples: [{ zh: "炒菜的时候少放一点儿油更健康。", pinyin: "Chǎocài de shíhou shǎo fàng yìdiǎnr yóu gèng jiànkāng.", vi: "Lúc xào rau cho ít dầu một chút sẽ lành mạnh hơn." }] },
      { hanzi: "道", pinyin: "dào", pos: "lượng.", meaning: "món (dùng cho món ăn)", examples: [{ zh: "今天我学做了一道中国菜。", pinyin: "Jīntiān wǒ xué zuòle yí dào Zhōngguócài.", vi: "Hôm nay tôi học nấu được một món ăn Trung Quốc." }] },
      { hanzi: "熟", pinyin: "shú/shóu", pos: "tt.", meaning: "chín, quen, thân", examples: [{ zh: "米饭已经煮熟了，快盛出来吧。", pinyin: "Mǐfàn yǐjīng zhǔshú le, kuài chéng chūlái ba.", vi: "Cơm đã nấu chín rồi, mau xới ra đi." }] },
      { hanzi: "倒", pinyin: "dào", pos: "đgt.", meaning: "rót, đổ", examples: [{ zh: "请帮我倒一杯热茶。", pinyin: "Qǐng bāng wǒ dào yì bēi rèchá.", vi: "Làm ơn rót giúp tôi một tách trà nóng." }] },
      { hanzi: "辣椒", pinyin: "làjiāo", pos: "dt.", meaning: "ớt", examples: [{ zh: "四川菜里放了很多辣椒。", pinyin: "Sìchuāncài lǐ fàngle hěn duō làjiāo.", vi: "Trong món Tứ Xuyên cho rất nhiều ớt." }] },
      { hanzi: "辣", pinyin: "là", pos: "tt.", meaning: "cay", examples: [{ zh: "我不太能吃辣的菜。", pinyin: "Wǒ bú tài néng chī là de cài.", vi: "Tôi không ăn được món cay lắm." }] },
      { hanzi: "敢", pinyin: "gǎn", pos: "đgt.", meaning: "dám", examples: [{ zh: "这么辣的汤我可不敢喝。", pinyin: "Zhème là de tāng wǒ kě bù gǎn hē.", vi: "Canh cay thế này tôi không dám uống đâu." }] },
      { hanzi: "肚子", pinyin: "dùzi", pos: "dt.", meaning: "bụng, dạ dày", examples: [{ zh: "吃太多冷的东西容易肚子疼。", pinyin: "Chī tài duō lěng de dōngxi róngyì dùzi téng.", vi: "Ăn quá nhiều đồ lạnh dễ bị đau bụng." }] },
      { hanzi: "相同", pinyin: "xiāngtóng", pos: "tt.", meaning: "giống nhau", examples: [{ zh: "我和他的看法完全相同。", pinyin: "Wǒ hé tā de kànfǎ wánquán xiāngtóng.", vi: "Quan điểm của tôi và anh ấy hoàn toàn giống nhau." }] },
      { hanzi: "顺序", pinyin: "shùnxù", pos: "dt.", meaning: "thứ tự, trình tự", examples: [{ zh: "请大家按照顺序排队上车。", pinyin: "Qǐng dàjiā ànzhào shùnxù páiduì shàngchē.", vi: "Mời mọi người xếp hàng lên xe theo thứ tự." }] },
      { hanzi: "够", pinyin: "gòu", pos: "phó./đgt.", meaning: "thật là, khá, đủ", examples: [{ zh: "这些菜够我们四个人吃了。", pinyin: "Zhèxiē cài gòu wǒmen sì gè rén chī le.", vi: "Chỗ món này đủ cho bốn người chúng ta ăn rồi." }] },
      { hanzi: "不够", pinyin: "bùgòu", pos: "phó./đgt.", meaning: "chưa đủ, không đủ", examples: [{ zh: "时间不够了，我们抓紧点儿吧。", pinyin: "Shíjiān búgòu le, wǒmen zhuājǐn diǎnr ba.", vi: "Không đủ thời gian nữa rồi, chúng ta khẩn trương lên chút." }] },
      { hanzi: "达到", pinyin: "dádào", pos: "đgt.", meaning: "đạt tới, đạt được", examples: [{ zh: "经过努力，他终于达到了目标。", pinyin: "Jīngguò nǔlì, tā zhōngyú dádào le mùbiāo.", vi: "Sau bao nỗ lực, cuối cùng anh ấy đã đạt được mục tiêu." }] },
      { hanzi: "聚", pinyin: "jù", pos: "đgt.", meaning: "tụ, tụ họp", examples: [{ zh: "周末老同学们聚在一起聊天。", pinyin: "Zhōumò lǎo tóngxuémen jù zài yìqǐ liáotiān.", vi: "Cuối tuần các bạn học cũ tụ họp lại trò chuyện." }] },
      { hanzi: "午餐", pinyin: "wǔcān", pos: "dt.", meaning: "bữa trưa", examples: [{ zh: "今天午餐我吃了一碗牛肉面。", pinyin: "Jīntiān wǔcān wǒ chīle yì wǎn niúròumiàn.", vi: "Bữa trưa hôm nay tôi đã ăn một bát mì thịt bò." }] },
      { hanzi: "咸", pinyin: "xián", pos: "tt.", meaning: "mặn", examples: [{ zh: "这道菜味道有点儿咸了。", pinyin: "Zhè dào cài wèidào yǒudiǎnr xián le.", vi: "Món này vị hơi mặn một chút rồi." }] },
      { hanzi: "凉", pinyin: "liáng", pos: "tt.", meaning: "nguội, lạnh, mát", examples: [{ zh: "菜都凉了，热一下再吃吧。", pinyin: "Cài dōu liáng le, rè yíxià zài chī ba.", vi: "Thức ăn nguội hết rồi, hâm nóng lại rồi hãy ăn." }] },
      { hanzi: "酸", pinyin: "suān", pos: "tt.", meaning: "chua, ẹ, mỏi", examples: [{ zh: "这个橘子太酸了，我不太喜欢。", pinyin: "Zhège júzi tài suān le, wǒ bú tài xǐhuan.", vi: "Quả quýt này chua quá, tôi không thích lắm." }] },
      { hanzi: "汤", pinyin: "tāng", pos: "dt.", meaning: "canh, súp", examples: [{ zh: "饭前先喝一碗热汤对胃好。", pinyin: "Fànqián xiān hē yì wǎn rètāng duì wèi hǎo.", vi: "Trước bữa ăn uống một bát canh nóng tốt cho dạ dày." }] },
      { hanzi: "各", pinyin: "gè", pos: "phó./dt.", meaning: "mỗi, từng, mỗi người, các", examples: [{ zh: "聚餐时大家各付各的。", pinyin: "Jùcān shí dàjiā gè fù gè de.", vi: "Lúc đi ăn chung mọi người tự trả phần của mình." }] },
      { hanzi: "付", pinyin: "fù", pos: "đgt.", meaning: "trả, thanh toán", examples: [{ zh: "这顿饭一共多少钱，我来付吧。", pinyin: "Zhè dùn fàn yígòng duōshao qián, wǒ lái fù ba.", vi: "Bữa cơm này tổng cộng bao nhiêu tiền, để tôi trả cho." }] },
      { hanzi: "聚餐", pinyin: "jùcān", pos: "đgt.", meaning: "tụ họp ăn uống, dùng bữa, liên hoan", examples: [{ zh: "下周五晚上公司组织聚餐。", pinyin: "Xià zhōuwǔ wǎnshang gōngsī zǔzhī jùcān.", vi: "Tối thứ sáu tuần sau công ty tổ chức liên hoan." }] },
      { hanzi: "随意", pinyin: "suíyì", pos: "tt.", meaning: "tuỳ ý, thoải mái", examples: [{ zh: "今天大家就随便一点，不用太拘束。", pinyin: "Jīntiān dàjiā jiù suíyì yìdiǎn, búyòng tài jūshù.", vi: "Hôm nay mọi người cứ thoải mái một chút, không cần câu nệ." }] },
      { hanzi: "正式", pinyin: "zhèngshì", pos: "tt.", meaning: "chính thức, trang trọng", examples: [{ zh: "明天是正式上班的第一天。", pinyin: "Míngtiān shì zhèngshì shàngbān de dì-yī tiān.", vi: "Ngày mai là ngày đầu tiên đi làm chính thức." }] },
      { hanzi: "普通", pinyin: "pǔtōng", pos: "tt.", meaning: "thông thường, bình thường", examples: [{ zh: "这只是一家普通的家常菜馆。", pinyin: "Zhè zhǐ shì yì jiā pǔtōng de jiācháng càiguǎn.", vi: "Đây chỉ là một quán cơm gia đình bình thường." }] },
      { hanzi: "重视", pinyin: "zhòngshì", pos: "đgt.", meaning: "coi trọng, chú trọng, trọng thị", examples: [{ zh: "中国人非常重视传统节日。", pinyin: "Zhōngguórén fēicháng zhòngshì chuántǒng jiérì.", vi: "Người Trung Quốc rất coi trọng các ngày lễ truyền thống." }] },
      { hanzi: "座位", pinyin: "zuòwèi", pos: "dt.", meaning: "chỗ ngồi", examples: [{ zh: "请问这个座位有人坐吗？", pinyin: "Qǐngwèn zhège zuòwèi yǒu rén zuò ma?", vi: "Xin hỏi chỗ ngồi này có ai ngồi chưa?" }] },
      { hanzi: "安排", pinyin: "ānpái", pos: "đgt.", meaning: "sắp xếp, bố trí", examples: [{ zh: "主人把大家的座位安排得很妥当。", pinyin: "Zhǔrén bǎ dàjiā de zuòwèi ānpái de hěn tuǒdang.", vi: "Chủ nhà sắp xếp chỗ ngồi cho mọi người rất chu đáo." }] },
      { hanzi: "按照", pinyin: "ànzhào", pos: "giới.", meaning: "theo, căn cứ", examples: [{ zh: "请按照要求填写这张表格。", pinyin: "Qǐng ànzhào yāoqiú tiánxiě zhè zhāng biǎogé.", vi: "Xin hãy điền vào bảng biểu này theo đúng yêu cầu." }] },
      { hanzi: "年龄", pinyin: "niánlíng", pos: "dt.", meaning: "tuổi, độ tuổi", examples: [{ zh: "虽然他年龄不大，但是经验很丰富。", pinyin: "Suīrán tā niánlíng bú dà, dànshì jīngyàn hěn fēngfù.", vi: "Tuy tuổi anh ấy không lớn nhưng kinh nghiệm rất phong phú." }] },
      { hanzi: "面对", pinyin: "miànduì", pos: "đgt.", meaning: "đối diện, hướng về", examples: [{ zh: "面对困难时我们要保持冷静。", pinyin: "Miànduì kùnnan shí wǒmen yào bǎochí lěngjìng.", vi: "Khi đối mặt với khó khăn chúng ta cần giữ bình tĩnh." }] },
      { hanzi: "主人", pinyin: "zhǔrén", pos: "dt.", meaning: "chủ nhà, chủ", examples: [{ zh: "主人热情地招待了每一位客人。", pinyin: "Zhǔrén rèqíng de zhāodài le měi yí wèi kèrén.", vi: "Chủ nhà nhiệt tình tiếp đón từng vị khách." }] },
      { hanzi: "等", pinyin: "děng", pos: "giới.", meaning: "đợi đến, chờ đến khi", examples: [{ zh: "等大家都到齐了再开始点菜。", pinyin: "Děng dàjiā dōu dàoqí le zài kāishǐ diǎncài.", vi: "Đợi mọi người đến đủ rồi hãy bắt đầu gọi món." }] },
      { hanzi: "尊重", pinyin: "zūnzhòng", pos: "đgt.", meaning: "tôn trọng", examples: [{ zh: "我们应该尊重当地的风俗习惯。", pinyin: "Wǒmen yīnggāi zūnzhòng dāngdì de fēngsú xíguàn.", vi: "Chúng ta nên tôn trọng phong tục tập quán địa phương." }] },
    ],
    passages: [
      {
        id: "hsk4-l5-p1",
        title: "Bài khóa 1 (课文 1 — Trang 048): Ăn cơm ở nhà Lưu Minh và Vương Nhất Tuyết",
        page: "048",
        context: "在刘明和王一雪家吃饭",
        contextVi: "Ăn cơm ở nhà Lưu Minh và Vương Nhất Tuyết",
        lines: [
          {
            speaker: "刘明",
            hanzi: "家月，你来中国至少两个月了，习惯吃中餐了吗？",
            pinyin: "Jiāyuè, nǐ lái Zhōngguó zhìshǎo liǎng gè yuè le, xíguàn chī zhōngcān le ma?",
            vi: "Gia Nguyệt, cháu đến Trung Quốc ít nhất hai tháng rồi, quen ăn món Trung chưa?",
          },
          {
            speaker: "白家月",
            hanzi: "习惯了，而且我很喜欢吃中国菜。",
            pinyin: "Xíguàn le, érqiě wǒ hěn xǐhuan chī Zhōngguócài.",
            vi: "Quen rồi ạ, hơn nữa cháu rất thích ăn món Trung Quốc.",
          },
          {
            speaker: "王一雪",
            hanzi: "你还没吃过水煮鱼吧？这是我专门为你做的。",
            pinyin: "Nǐ hái méi chī guò shuǐzhǔyú ba? Zhè shì wǒ zhuānmén wèi nǐ zuò de.",
            vi: "Cháu chưa từng ăn cá nấu dầu cay Tứ Xuyên nhỉ? Đây là món cô làm riêng cho cháu đấy.",
          },
          {
            speaker: "白家月",
            hanzi: "看起来不像水煮鱼，更像“油煮鱼”。",
            pinyin: "Kàn qǐlái bù xiàng shuǐzhǔyú, gèng xiàng “yóuzhǔyú”.",
            vi: "Nhìn chẳng giống cá luộc, giống “cá nấu dầu” hơn ạ.",
          },
          {
            speaker: "王一雪",
            hanzi: "这道菜是先用水把鱼煮熟，最后再倒上辣椒油，其实只有最上面那一层是油。你尝尝，对你来说辣不辣？",
            pinyin: "Zhè dào cài shì xiān yòng shuǐ bǎ yú zhǔshú, zuìhòu zài dào shàng làjiāoyóu, qíshí zhǐyǒu zuì shàngmiàn nà yī céng shì yóu. Nǐ chángchang, duì nǐ láishuō là bù là?",
            vi: "Món này dùng nước nấu chín cá trước, sau đó mới đổ dầu ớt lên trên, thực ra chỉ có lớp trên cùng là dầu thôi. Cháu nếm thử xem, với cháu thì có cay không?",
          },
          {
            speaker: "白家月",
            hanzi: "辣是辣，但是非常好吃！",
            pinyin: "Là shì là, dànshì fēicháng hǎochī!",
            vi: "Cay thì cay thật, nhưng rất ngon ạ!",
          },
          {
            speaker: "王一雪",
            hanzi: "那你多吃点儿，不要客气。",
            pinyin: "Nà nǐ duō chī diǎnr, bùyào kèqi.",
            vi: "Thế thì cháu ăn thêm một chút đi, đừng khách sáo.",
          },
        ],
        questions: [
          {
            question: "Trắc nghiệm (1)",
            answer: "B",
            answerText: "两个月 — Hai tháng",
          },
          {
            question: "Trắc nghiệm (2)",
            answer: "D",
            answerText: "比较辣 — Khá cay",
          },
          {
            question: "Tự luận (1)",
            answer: "习惯了，而且她很喜欢吃中国菜。",
            answerText: "Quen rồi, hơn nữa cô ấy rất thích ăn món Trung Quốc.",
          },
          {
            question: "Tự luận (2)",
            answer: "先用水把鱼煮熟，最后再倒上辣椒油。",
            answerText: "Dùng nước nấu chín cá trước, sau đó mới đổ dầu ớt lên.",
          },
        ],
      },
      {
        id: "hsk4-l5-p2",
        title: "Bài khóa 2 (课文 2 — Trang 050): Trò chuyện về khẩu vị “不怕辣” và “怕不辣”",
        page: "050",
        context: "聊“不怕辣”和“怕不辣”",
        contextVi: "Trò chuyện về khẩu vị “不怕辣” và “怕不辣”",
        lines: [
          {
            speaker: "王一雪",
            hanzi: "我听李文说，你现在也爱吃辣了？",
            pinyin: "Wǒ tīng Lǐ Wén shuō, nǐ xiànzài yě ài chī là le?",
            vi: "Cô nghe Lý Văn nói, bây giờ cháu cũng thích ăn cay rồi à?",
          },
          {
            speaker: "白家月",
            hanzi: "是的，来中国以后，我越来越喜欢吃辣了。",
            pinyin: "Shì de, lái Zhōngguó yǐhòu, wǒ yuèláiyuè xǐhuan chī là le.",
            vi: "Vâng ạ, sau khi đến Trung Quốc, cháu càng lúc càng thích ăn cay.",
          },
          {
            speaker: "王一雪",
            hanzi: "我们以前不太敢吃辣，吃完可能会肚子不舒服，不过现在也慢慢适应了。",
            pinyin: "Wǒmen yǐqián bù tài gǎn chī là, chī wán kěnéng huì dùzi bù shūfu, bùguò xiànzài yě mànman shìyìng le.",
            vi: "Trước đây bọn cô không dám ăn cay lắm, ăn xong có thể bị đau bụng, nhưng bây giờ cũng dần thích nghi rồi.",
          },
          {
            speaker: "刘明",
            hanzi: "对，我们现在都不怕辣了。家月，你是“不怕辣”还是“怕不辣”？",
            pinyin: "Duì, wǒmen xiànzài dōu bù pà là le. Jiāyuè, nǐ shì “bù pà là” háishi “pà bù là”?",
            vi: "Đúng thế, bây giờ bọn anh đều “không sợ cay” rồi. Gia Nguyệt, cháu là “không sợ cay” hay “sợ không cay”?",
          },
          {
            speaker: "白家月",
            hanzi: "中文真有意思，相同的字，顺序一换，意思就变了。",
            pinyin: "Zhōngwén zhēn yǒu yìsi, xiāngtóng de zì, shùnxù yī huàn, yìsi jiù biàn le.",
            vi: "Tiếng Trung thú vị thật, cùng những chữ ấy, chỉ cần đổi thứ tự là ý nghĩa đã thay đổi.",
          },
          {
            speaker: "李文",
            hanzi: "你的中文水平够高的，这都听懂了！你说得对，“不怕辣”是说不怕吃辣的菜，“怕不辣”是担心菜还不够辣呢。",
            pinyin: "Nǐ de Zhōngwén shuǐpíng gòu gāo de, zhè dōu tīngdǒng le! Nǐ shuō de duì, “bù pà là” shì shuō bù pà chī là de cài, “pà bù là” shì dānxīn cài hái bùgòu là ne.",
            vi: "Tiếng Trung của cậu đủ trình độ đấy, mấy cái này đều nghe hiểu rồi! Cậu nói đúng đấy, “不怕辣” là không sợ ăn món cay, còn “怕不辣” là lo món ăn chưa đủ cay.",
          },
          {
            speaker: "白家月",
            hanzi: "我还达不到“怕不辣”的水平，甚至也不能算“不怕辣”，只是喜欢吃辣。",
            pinyin: "Wǒ hái dábudào “pà bù là” de shuǐpíng, shènzhì yě bù néng suàn “bù pà là”, zhǐshì xǐhuan chī là.",
            vi: "Tớ vẫn chưa đạt tới trình độ “sợ không cay” đâu, thậm chí cũng chưa thể tính là “không sợ cay”, chỉ là thích ăn cay thôi.",
          },
        ],
        questions: [
          {
            question: "Trắc nghiệm (1)",
            answer: "B",
            answerText: "现在能吃辣 — Bây giờ ăn được cay",
          },
          {
            question: "Trắc nghiệm (2)",
            answer: "B",
            answerText: "爱吃辣 — Thích ăn cay",
          },
          {
            question: "Tự luận (1)",
            answer: "以前不太敢吃辣，因为吃完可能会肚子不舒服。",
            answerText: "Trước đây không dám ăn cay lắm, vì ăn xong có thể bị đau bụng.",
          },
          {
            question: "Tự luận (2)",
            answer: "“不怕辣”是不怕吃辣的菜；“怕不辣”是担心菜还不够辣。",
            answerText: "“不怕辣” là không sợ ăn món cay; “怕不辣” là lo món ăn chưa đủ cay.",
          },
        ],
      },
      {
        id: "hsk4-l5-p3",
        title: "Bài khóa 3 (课文 3 — Trang 052): Tụ họp ăn trưa ở nhà hàng",
        page: "052",
        context: "周末在饭馆聚餐",
        contextVi: "Cuối tuần tụ họp ăn trưa ở nhà hàng",
        lines: [
          {
            speaker: "",
            hanzi: "周末，白家月、陈天中、李文和安妮聚在一起吃午餐。白家月想吃辣的，要了辣子鸡；陈天中爱吃甜的，想尝尝松鼠鳜鱼；李文更喜欢吃咸的，选了红烧羊肉和一道凉菜；安妮听说贵州酸汤很有名，点了酸汤米线。他们边吃边聊，非常愉快。结账时，李文想请客，但大家觉得还是各付各的更合适。于是，李文付完钱后，大家把钱转给了他，还笑着说下次再一起聚餐。",
            pinyin: "Zhōumò, Bái Jiāyuè, Chén Tiānzhōng, Lǐ Wén hé Ānnī jù zài yīqǐ chī wǔcān. Bái Jiāyuè xiǎng chī là de, yào le làzǐjī; Chén Tiānzhōng ài chī tián de, xiǎng chángchang sōngshǔ guìyú; Lǐ Wén gèng xǐhuan chī xián de, xuǎn le hóngshāo yángròu hé yī dào liángcài; Ānnī tīngshuō Guìzhōu suāntāng hěn yǒumíng, diǎn le suāntāng mǐxiàn. Tāmen biān chī biān liáo, fēicháng yúkuài. Jiézhàng shí, Lǐ Wén xiǎng qǐngkè, dàn dàjiā juéde háishi gè fù gè de gèng héshì. Yúshì, Lǐ Wén fù wán qián hòu, dàjiā bǎ qián zhuǎn gěi le tā, hái xiàozhe shuō xià cì zài yīqǐ jùcān.",
            vi: "Cuối tuần, Bạch Gia Nguyệt, Trần Thiên Trung, Lý Văn và Annie tụ họp ăn trưa cùng nhau. Bạch Gia Nguyệt muốn ăn món cay, gọi món gà chiên ớt cay; Trần Thiên Trung thích ăn món ngọt, muốn nếm thử món cá quế chiên xù; Lý Văn thích ăn món mặn, chọn thịt cừu kho và một món nộm/mát; Annie nghe nói bún canh chua Quý Châu rất nổi tiếng, gọi bún canh chua. Vừa ăn vừa trò chuyện, mọi người rất vui vẻ. Lúc thanh toán, Lý Văn muốn mời khách, nhưng mọi người cảm thấy vẫn là ai ăn món nấy trả tiền riêng thì hợp lí hơn. Thế là sau khi Lý Văn trả tiền, mọi người chuyển tiền lại cho anh ấy, còn cười nói lần sau tụ họp ăn uống tiếp.",
          },
        ],
        questions: [
          {
            question: "Trắc nghiệm (1)",
            answer: "B",
            answerText: "松鼠鳜鱼 — Cá quế chiên xù",
          },
          {
            question: "Trắc nghiệm (2)",
            answer: "C",
            answerText: "咸的 — Món mặn",
          },
          {
            question: "Tự luận (1)",
            answer: "点了辣子鸡，因为她想吃辣的。",
            answerText: "Gọi gà chiên ớt cay, vì cô ấy muốn ăn cay.",
          },
          {
            question: "Tự luận (2)",
            answer: "李文先付了钱，然后大家把钱转给了他（各付各的）。",
            answerText: "Lý Văn trả tiền trước, sau đó mọi người chuyển tiền lại cho anh ấy (ai nấy tự trả phần của mình).",
          },
        ],
      },
      {
        id: "hsk4-l5-p4",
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
      { hanzi: "咳嗽", pinyin: "késou", pos: "đgt.", meaning: "ho", examples: [{ zh: "他感冒了，一直在咳嗽。", pinyin: "Tā gǎnmào le, yìzhí zài késou.", vi: "Anh ấy bị cảm rồi, cứ ho suốt." }] },
      { hanzi: "咳", pinyin: "ké", pos: "đgt.", meaning: "ho", examples: [{ zh: "晚上咳得睡不着觉，快去看医生吧。", pinyin: "Wǎnshang ké de shuì bu zháo jiào, kuài qù kàn yīshēng ba.", vi: "Ban đêm ho đến mức không ngủ được, mau đi khám bác sĩ đi." }] },
      { hanzi: "厉害", pinyin: "lìhai", pos: "tt.", meaning: "dữ dội, nặng, ghê gớm", examples: [{ zh: "他今天咳嗽得特别厉害。", pinyin: "Tā jīntiān késou de tèbié lìhai.", vi: "Hôm nay anh ấy ho dữ dội lắm." }] },
      { hanzi: "严重", pinyin: "yánzhòng", pos: "tt.", meaning: "nghiêm trọng, nặng", examples: [{ zh: "幸好病情并不严重，吃点儿药就好了。", pinyin: "Xìnghǎo bìngqíng bìng bù yánzhòng, chī diǎnr yào jiù hǎo le.", vi: "May mà bệnh tình không nghiêm trọng, uống chút thuốc là khỏi." }] },
      { hanzi: "赶快", pinyin: "gǎnkuài", pos: "phó.", meaning: "nhanh chóng, mau lên", examples: [{ zh: "时间快到了，我们赶快出发吧。", pinyin: "Shíjiān kuài dào le, wǒmen gǎnkuài chūfā ba.", vi: "Sắp đến giờ rồi, chúng ta mau xuất phát thôi." }] },
      { hanzi: "陪", pinyin: "péi", pos: "đgt.", meaning: "đi cùng, tháp tùng", examples: [{ zh: "谢谢你陪我去医院看病。", pinyin: "Xièxie nǐ péi wǒ qù yīyuàn kànbìng.", vi: "Cảm ơn bạn đã đi cùng tôi tới bệnh viện khám bệnh." }] },
      { hanzi: "翻译", pinyin: "fānyì", pos: "đgt./dt.", meaning: "phiên dịch, dịch; người phiên dịch", examples: [{ zh: "你能帮我把这句话翻译成中文吗？", pinyin: "Nǐ néng bāng wǒ bǎ zhè jù huà fānyì chéng Zhōngwén ma?", vi: "Bạn có thể dịch giúp tôi câu này sang tiếng Trung không?" }] },
      { hanzi: "护士", pinyin: "hùshi", pos: "dt.", meaning: "điều dưỡng, hộ lí", examples: [{ zh: "护士姐姐正在给病人量体温。", pinyin: "Hùshi jiějie zhèngzài gěi bìngrén liáng tǐwēn.", vi: "Chị y tá đang đo thân nhiệt cho bệnh nhân." }] },
      { hanzi: "表", pinyin: "biǎo", pos: "dt.", meaning: "biểu mẫu, bảng", examples: [{ zh: "请先填写一下这张挂号表。", pinyin: "Qǐng xiān tiánxiě yíxià zhè zhāng guàhào biǎo.", vi: "Xin hãy điền qua tờ phiếu đăng ký khám này trước." }] },
      { hanzi: "性别", pinyin: "xìngbié", pos: "dt.", meaning: "giới tính", examples: [{ zh: "表上需要填写姓名、年龄和性别。", pinyin: "Biǎo shàng xūyào tiánxiě xìngmíng, niánlíng hé xìngbié.", vi: "Trên biểu mẫu cần điền họ tên, tuổi và giới tính." }] },
      { hanzi: "国籍", pinyin: "guójí", pos: "dt.", meaning: "quốc tịch", examples: [{ zh: "请问您的国籍是哪国？", pinyin: "Qǐngwèn nín de guójí shì nǎ guó?", vi: "Xin hỏi quốc tịch của ngài là nước nào?" }] },
      { hanzi: "家庭", pinyin: "jiātíng", pos: "dt.", meaning: "gia đình", examples: [{ zh: "他生长在一个幸福的家庭里。", pinyin: "Tā shēngzhǎng zài yí gè xìngfú de jiātíng lǐ.", vi: "Anh ấy lớn lên trong một gia đình hạnh phúc." }] },
      { hanzi: "地址", pinyin: "dìzhǐ", pos: "dt.", meaning: "địa chỉ", examples: [{ zh: "请把你的家庭地址发给我。", pinyin: "Qǐng bǎ nǐ de jiātíng dìzhǐ fā gěi wǒ.", vi: "Xin hãy gửi địa chỉ nhà của bạn cho tôi." }] },
      { hanzi: "挂号", pinyin: "guàhào", pos: "đgt.", meaning: "lấy số, đăng kí (khám bệnh)", examples: [{ zh: "去医院看病要先在大厅挂号。", pinyin: "Qù yīyuàn kànbìng yào xiān zài dàtīng guàhào.", vi: "Đi bệnh viện khám bệnh phải lấy số ở đại sảnh trước." }] },
      { hanzi: "排队", pinyin: "páiduì", pos: "đgt.", meaning: "xếp hàng", examples: [{ zh: "挂号处有很多人在排队。", pinyin: "Guàhàochù yǒu hěn duō rén zài páiduì.", vi: "Ở quầy lấy số có rất nhiều người đang xếp hàng." }] },
      { hanzi: "大厅", pinyin: "dàtīng", pos: "dt.", meaning: "đại sảnh, sảnh lớn", examples: [{ zh: "我在医院一楼大厅等你。", pinyin: "Wǒ zài yīyuàn yī lóu dàtīng děng nǐ.", vi: "Tôi đợi bạn ở sảnh tầng một bệnh viện." }] },
      { hanzi: "偶尔", pinyin: "ǒu'ěr", pos: "phó./tt.", meaning: "thỉnh thoảng, đôi khi, ngẫu nhiên", examples: [{ zh: "我平时很少喝咖啡，偶尔才喝一杯。", pinyin: "Wǒ píngshí hěn shǎo hē kāfēi, ǒu'ěr cái hē yì bēi.", vi: "Ngày thường tôi ít uống cà phê, thỉnh thoảng mới uống một cốc." }] },
      { hanzi: "身", pinyin: "shēn", pos: "dt./lượng.", meaning: "thân, mình, bộ", examples: [{ zh: "他穿了一身干净的运动服。", pinyin: "Tā chuānle yì shēn gānjìng de yùndòngfú.", vi: "Anh ấy mặc một bộ đồ thể thao sạch sẽ." }] },
      { hanzi: "结果", pinyin: "jiéguǒ", pos: "dt./liên.", meaning: "kết quả, kết quả (là)", examples: [{ zh: "检查结果明天上午才能出来。", pinyin: "Jiǎnchá jiéguǒ míngtiān shàngwǔ cái néng chūlái.", vi: "Kết quả kiểm tra sáng mai mới có." }] },
      { hanzi: "性", pinyin: "xìng", pos: "htố.", meaning: "tính, tính chất", examples: [{ zh: "网络安全的重要性越来越高。", pinyin: "Wǎngluò ānquán de zhòngyàoxìng yuèláiyuè gāo.", vi: "Tính quan trọng của an toàn mạng ngày càng cao." }] },
      { hanzi: "体温", pinyin: "tǐwēn", pos: "dt.", meaning: "nhiệt độ cơ thể", examples: [{ zh: "你的体温已经降到正常水平了。", pinyin: "Nǐ de tǐwēn yǐjīng jiàngdào zhèngcháng shuǐpíng le.", vi: "Thân nhiệt của bạn đã hạ xuống mức bình thường rồi." }] },
      { hanzi: "降", pinyin: "jiàng", pos: "đgt.", meaning: "hạ, giảm xuống", examples: [{ zh: "吃药以后，我的烧已经降下来了。", pinyin: "Chīyào yǐhòu, wǒ de shāo yǐjīng jiàng xiàlái le.", vi: "Sau khi uống thuốc, cơn sốt của tôi đã hạ xuống rồi." }] },
      { hanzi: "光", pinyin: "guāng", pos: "phó.", meaning: "chỉ, chỉ có", examples: [{ zh: "学外语不能光靠背单词，还要多说。", pinyin: "Xué wàiyǔ bù néng guāng kào bèi dāncí, hái yào duō shuō.", vi: "Học ngoại ngữ không thể chỉ dựa vào học thuộc từ vựng, còn phải nói nhiều." }] },
      { hanzi: "打针", pinyin: "dǎzhēn", pos: "đgt.", meaning: "tiêm, chích (thuốc)", examples: [{ zh: "医生说不用打针，吃药就行。", pinyin: "Yīshēng shuō búyòng dǎzhēn, chīyào jiù xíng.", vi: "Bác sĩ nói không cần tiêm, uống thuốc là được." }] },
      { hanzi: "有效", pinyin: "yǒuxiào", pos: "đgt.", meaning: "có hiệu quả, hữu hiệu", examples: [{ zh: "这种治疗方法非常有效。", pinyin: "Zhè zhǒng zhìliáo fāngfǎ fēicháng yǒuxiào.", vi: "Phương pháp điều trị này rất hiệu quả." }] },
      { hanzi: "按时", pinyin: "ànshí", pos: "phó.", meaning: "đúng giờ, đúng hẹn, đúng hạn", examples: [{ zh: "记得每天按时吃药，多喝热水。", pinyin: "Jìde měitiān ànshí chīyào, duō hē rèshuǐ.", vi: "Nhớ uống thuốc đúng giờ mỗi ngày và uống nhiều nước ấm." }] },
      { hanzi: "汗", pinyin: "hàn", pos: "dt.", meaning: "mồ hôi", examples: [{ zh: "跑完步以后他出了一身汗。", pinyin: "Pǎo wán bù yǐhòu tā chūle yì shēn hàn.", vi: "Chạy bộ xong anh ấy vã mồ hôi đầy người." }] },
      { hanzi: "醒", pinyin: "xǐng", pos: "đgt.", meaning: "tỉnh, thức giấc", examples: [{ zh: "今天早上我六点就醒了。", pinyin: "Jīntiān zǎoshang wǒ liù diǎn jiù xǐng le.", vi: "Sáng nay 6 giờ tôi đã tỉnh giấc rồi." }] },
      { hanzi: "感觉", pinyin: "gǎnjué", pos: "đgt./dt.", meaning: "cảm thấy, cảm giác", examples: [{ zh: "睡了一觉以后，我感觉好多了。", pinyin: "Shuìle yí jiào yǐhòu, wǒ gǎnjué hǎo duō le.", vi: "Ngủ một giấc xong, tôi cảm thấy đỡ hơn nhiều rồi." }] },
      { hanzi: "低", pinyin: "dī", pos: "tt.", meaning: "thấp", examples: [{ zh: "冬天早晚的气温比较低。", pinyin: "Dōngtiān zǎowǎn de qìwēn bǐjiào dī.", vi: "Mùa đông nhiệt độ sáng tối tương đối thấp." }] },
      { hanzi: "难受", pinyin: "nánshòu", pos: "tt.", meaning: "khó chịu, mệt mỏi", examples: [{ zh: "他发烧了，浑身都觉得很难受。", pinyin: "Tā fāshāo le, húnshēn dōu juéde hěn nánshòu.", vi: "Anh ấy bị sốt, cả người đều cảm thấy rất khó chịu." }] },
      { hanzi: "通", pinyin: "tōng", pos: "đgt.", meaning: "thông, hiểu, thông thạo", examples: [{ zh: "电话终于打通了。", pinyin: "Diànhuà zhōngyú dǎtōng le.", vi: "Điện thoại cuối cùng cũng gọi thông rồi." }] },
      { hanzi: "过程", pinyin: "guòchéng", pos: "dt.", meaning: "quá trình", examples: [{ zh: "看病的过程其实非常简单。", pinyin: "Kànbìng de guòchéng qíshí fēicháng jiǎndān.", vi: "Quá trình khám bệnh thực ra rất đơn giản." }] },
      { hanzi: "部", pinyin: "bù", pos: "dt.", meaning: "bộ, phòng, ban, quầy, bộ phận", examples: [{ zh: "他在公司的市场部工作。", pinyin: "Tā zài gōngsī de shìchǎngbù gōngzuò.", vi: "Anh ấy làm việc ở phòng thị trường của công ty." }] },
      { hanzi: "收费", pinyin: "shōufèi", pos: "đgt.", meaning: "thu phí", examples: [{ zh: "请到一楼收费处交费。", pinyin: "Qǐng dào yī lóu shōufèichù jiāofèi.", vi: "Xin mời xuống quầy thu phí tầng một để đóng tiền." }] },
      { hanzi: "情况", pinyin: "qíngkuàng", pos: "dt.", meaning: "tình hình, tình trạng", examples: [{ zh: "医生详细了解了病人的情况。", pinyin: "Yīshēng xiángxì liǎojiěle bìngrén de qíngkuàng.", vi: "Bác sĩ đã tìm hiểu kỹ tình trạng của bệnh nhân." }] },
      { hanzi: "好", pinyin: "hǎo", pos: "đgt.", meaning: "để, để mà (biểu thị mục đích)", examples: [{ zh: "你把地址发给我，我好去找你。", pinyin: "Nǐ bǎ dìzhǐ fā gěi wǒ, wǒ hǎo qù zhǎo nǐ.", vi: "Bạn gửi địa chỉ cho tôi, để tôi còn qua tìm bạn." }] },
      { hanzi: "治疗", pinyin: "zhìliáo", pos: "đgt.", meaning: "điều trị, chữa trị", examples: [{ zh: "经过一周的治疗，他已经康复了。", pinyin: "Jīngguò yì zhōu de zhìliáo, tā yǐjīng kāngfù le.", vi: "Sau một tuần điều trị, anh ấy đã bình phục rồi." }] },
      { hanzi: "步", pinyin: "bù", pos: "dt.", meaning: "bước", examples: [{ zh: "下一步我们该做什么呢？", pinyin: "Xià yí bù wǒmen gāi zuò shénme ne?", vi: "Bước tiếp theo chúng ta nên làm gì đây?" }] },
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
        id: "hsk4-l6-p3",
        title: "Bài khóa 3 (课文 3 — Trang 064): Bạch Gia Nguyệt đi khám bệnh và khỏi ốm",
        page: "064",
        context: "白家月去看病并好转",
        contextVi: "Bạch Gia Nguyệt đi khám bệnh và khỏi ốm",
        lines: [
          {
            speaker: "",
            hanzi: "下午白家月去看病了，她告诉医生，自己平时身体不错，偶尔才会生一次病。这次她病得很厉害，头也一直疼，身上一点儿力气都没有。医生给她做了检查，检查结果出来后，发现她得了比较严重的流行性感冒。医生告诉她，现在需要把体温降下来，光吃药恐怕不够，打针会更有效。医生还让她回家以后按时吃药，多喝水，多休息。晚上，白家月睡觉时出了一身汗。第二天醒来时，她感觉头不那么疼了，体温也低了一些，身体不那么难受了。",
            pinyin: "Xiàwǔ Bái Jiāyuè qù kànbìng le, tā gàosu yīshēng, zìjǐ píngshí shēntǐ bùcuò, ǒu'ěr cái huì shēng yī cì bìng. Zhè cì tā bìng de hěn lìhai, tóu yě yīzhí téng, shēnshang yīdiǎnr lìqi dōu méiyǒu. Yīshēng gěi tā zuò le jiǎnchá, jiǎnchá jiéguǒ chūlái hòu, fāxiàn tā dé le bǐjiào yánzhòng de liúxíngxìng gǎnmào. Yīshēng gàosu tā, xiànzài xūyào bǎ tǐwēn jiàng xiàlái, guāng chī yào kǒngpà bùgòu, dǎzhēn huì gèng yǒuxiào. Yīshēng hái ràng tā huíjiā yǐhòu ànshí chī yào, duō hē shuǐ, duō xiūxi. Wǎnshang, Bái Jiāyuè shuìjiào shí chū le yī shēn hàn. Dì-èr tiān xǐnglái shí, tā gǎnjué tóu bù nàme téng le, tǐwēn yě dī le yīxiē, shēntǐ bù nàme nánshòu le.",
            vi: "Buổi chiều Bạch Gia Nguyệt đi khám bệnh, cô ấy nói với bác sĩ rằng bình thường sức khỏe của mình khá tốt, thỉnh thoảng mới bị ốm một lần. Lần này cô ấy bị ốm rất nặng, đầu cũng đau liên tục, trên người chẳng có chút sức lực nào. Bác sĩ kiểm tra cho cô ấy, sau khi có kết quả kiểm tra, phát hiện cô ấy bị cúm mùa tương đối nặng. Bác sĩ nói với cô ấy rằng bây giờ cần hạ nhiệt độ cơ thể xuống, chỉ uống thuốc e rằng không đủ, tiêm sẽ hiệu quả hơn. Bác sĩ còn dặn cô ấy sau khi về nhà uống thuốc đúng giờ, uống nhiều nước, nghỉ ngơi nhiều. Buổi tối, khi ngủ Bạch Gia Nguyệt vã mồ hôi đầm đìa. Đến lúc tỉnh dậy vào ngày hôm sau, cô ấy cảm thấy đầu không đau lắm nữa, nhiệt độ cơ thể cũng hạ xuống một chút, cơ thể không còn khó chịu lắm nữa.",
          },
        ],
        questions: [
          {
            question: "Gợi ý trả lời (1)",
            answer: "她得了比较严重的流行性感冒。",
            answerText: "Cô ấy bị cúm mùa tương đối nặng.",
          },
          {
            question: "Gợi ý trả lời (2)",
            answer: "医生告诉她现在需要把体温降下来，光吃药恐怕不够，打针会更有效；还让她回家以后按时吃药，多喝水，多休息。",
            answerText: "Bác sĩ bảo cần hạ nhiệt độ cơ thể xuống, chỉ uống thuốc không đủ mà tiêm sẽ hiệu quả hơn; còn dặn về nhà uống thuốc đúng giờ, uống nhiều nước, nghỉ ngơi nhiều.",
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
      { hanzi: "打扰", pinyin: "dǎrǎo", pos: "đgt.", meaning: "làm phiền, quấy rầy", examples: [{ zh: "不好意思打扰您一下，请问经理在吗？", pinyin: "Bù hǎo yìsi dǎrǎo nín yíxià, qǐngwèn jīnglǐ zài ma?", vi: "Xin lỗi làm phiền ngài một chút, xin hỏi giám đốc có ở đây không?" }] },
      { hanzi: "市场", pinyin: "shìchǎng", pos: "dt.", meaning: "thị trường, chợ", examples: [{ zh: "我们需要先了解一下本地市场。", pinyin: "Wǒmen xūyào xiān liǎojiě yíxià běndì shìchǎng.", vi: "Chúng ta cần tìm hiểu qua thị trường địa phương trước." }] },
      { hanzi: "调查", pinyin: "diàochá", pos: "đgt.", meaning: "điều tra, khảo sát", examples: [{ zh: "他们正在做一份市场调查。", pinyin: "Tāmen zhèngzài zuò yí fèn shìchǎng diàochá.", vi: "Họ đang thực hiện một bản khảo sát thị trường." }] },
      { hanzi: "计划", pinyin: "jìhuà", pos: "dt./đgt.", meaning: "kế hoạch; lên kế hoạch", examples: [{ zh: "下个月的工作计划已经做好了。", pinyin: "Xià gè yuè de gōngzuò jìhuà yǐjīng zuòhǎo le.", vi: "Kế hoạch công việc tháng sau đã làm xong rồi." }] },
      { hanzi: "内容", pinyin: "nèiróng", pos: "dt.", meaning: "nội dung", examples: [{ zh: "这份报告的内容非常丰富。", pinyin: "Zhè fèn bàogào de nèiróng fēicháng fēngfù.", vi: "Nội dung của bản báo cáo này rất phong phú." }] },
      { hanzi: "改", pinyin: "gǎi", pos: "đgt.", meaning: "sửa, đổi, chỉnh sửa", examples: [{ zh: "这个方案还有几个地方需要改一下。", pinyin: "Zhège fāng'àn hái yǒu jǐ gè dìfang xūyào gǎi yíxià.", vi: "Phương án này vẫn còn mấy chỗ cần chỉnh sửa lại." }] },
      { hanzi: "细心", pinyin: "xìxīn", pos: "tt.", meaning: "tỉ mỉ, cẩn thận, chu đáo", examples: [{ zh: "做调查工作一定要细心认真。", pinyin: "Zuò diàochá gōngzuò yídìng yào xìxīn rènzhēn.", vi: "Làm công tác khảo sát nhất định phải tỉ mỉ và nghiêm túc." }] },
      { hanzi: "客户", pinyin: "kèhù", pos: "dt.", meaning: "khách hàng", examples: [{ zh: "满足客户的需求是我们最重要的任务。", pinyin: "Mǎnzú kèhù de xūqiú shì wǒmen zuì zhòngyào de rènwu.", vi: "Đáp ứng nhu cầu của khách hàng là nhiệm vụ quan trọng nhất của chúng tôi." }] },
      { hanzi: "真正", pinyin: "zhēnzhèng", pos: "tt./phó.", meaning: "thật sự, đích thực, thực sự", examples: [{ zh: "我们要了解消费者真正的想法。", pinyin: "Wǒmen yào liǎojiě xiāofèizhě zhēnzhèng de xiǎngfǎ.", vi: "Chúng ta cần hiểu suy nghĩ thực sự của người tiêu dùng." }] },
      { hanzi: "想法", pinyin: "xiǎngfǎ", pos: "dt.", meaning: "ý kiến, suy nghĩ", examples: [{ zh: "关于这个项目，你有什么好想法？", pinyin: "Guānyú zhège xiàngmù, nǐ yǒu shénme hǎo xiǎngfǎ?", vi: "Về dự án này, bạn có ý tưởng hay nào không?" }] },
      { hanzi: "任务", pinyin: "rènwù", pos: "dt.", meaning: "nhiệm vụ", examples: [{ zh: "我们提前完成了领导交给的任务。", pinyin: "Wǒmen tíqián wánchéngle lǐngdǎo jiāogěi de rènwù.", vi: "Chúng tôi đã hoàn thành trước thời hạn nhiệm vụ lãnh đạo giao." }] },
      { hanzi: "及时", pinyin: "jíshí", pos: "phó./tt.", meaning: "kịp thời, ngay lúc, đúng lúc", examples: [{ zh: "遇到问题要及时向大家反馈。", pinyin: "Yùdào wèntí yào jíshí xiàng dàjiā fǎnkuì.", vi: "Gặp vấn đề cần phản hồi kịp thời với mọi người." }] },
      { hanzi: "出差", pinyin: "chūchāi", pos: "đgt.", meaning: "đi công tác", examples: [{ zh: "爸爸下周要去上海出差三天。", pinyin: "Bàba xià zhōu yào qù Shànghǎi chūchāi sān tiān.", vi: "Tuần sau bố phải đi Thượng Hải công tác ba ngày." }] },
      { hanzi: "经验", pinyin: "jīngyàn", pos: "dt.", meaning: "kinh nghiệm", examples: [{ zh: "他在管理方面有丰富的工作经验。", pinyin: "Tā zài guǎnlǐ fāngmiàn yǒu fēngfù de gōngzuò jīngyàn.", vi: "Anh ấy có kinh nghiệm làm việc phong phú trong lĩnh vực quản lý." }] },
      { hanzi: "采访", pinyin: "cǎifǎng", pos: "đgt.", meaning: "phỏng vấn", examples: [{ zh: "记者正在采访这位著名运动员。", pinyin: "Jìzhě zhèngzài cǎifǎng zhè wèi zhùmíng yùndòngyuán.", vi: "Phóng viên đang phỏng vấn vận động viên nổi tiếng này." }] },
      { hanzi: "产品", pinyin: "chǎnpǐn", pos: "dt.", meaning: "sản phẩm", examples: [{ zh: "这款新产品的质量非常好。", pinyin: "Zhè kuǎn xīn chǎnpǐn de zhìliàng fēicháng hǎo.", vi: "Chất lượng của sản phẩm mới này rất tốt." }] },
      { hanzi: "看法", pinyin: "kànfǎ", pos: "dt.", meaning: "cách nhìn, quan điểm", examples: [{ zh: "每个人对这件事都有不同的看法。", pinyin: "Měi gè rén duì zhè jiàn shì dōu yǒu bùtóng de kànfǎ.", vi: "Mỗi người đều có quan điểm khác nhau về chuyện này." }] },
      { hanzi: "提前", pinyin: "tíqián", pos: "đgt.", meaning: "trước hạn, trước thời hạn, sớm hơn dự kiến", examples: [{ zh: "飞机提前十分钟降落了。", pinyin: "Fēijī tíqián shí fēnzhōng jiàngluò le.", vi: "Máy bay đã hạ cánh sớm hơn dự kiến mười phút." }] },
      { hanzi: "便于", pinyin: "biànyú", pos: "đgt.", meaning: "tiện cho, thuận tiện để", examples: [{ zh: "把资料整理好，便于以后查找。", pinyin: "Bǎ zīliào zhěnglǐ hǎo, biànyú yǐhòu cházhǎo.", vi: "Sắp xếp tài liệu gọn gàng để tiện tra cứu sau này." }] },
      { hanzi: "既然", pinyin: "jìrán", pos: "liên.", meaning: "đã... thì, vì đã", examples: [{ zh: "既然你已经决定了，我就支持你。", pinyin: "Jìrán nǐ yǐjīng juédìng le, wǒ jiù zhīchí nǐ.", vi: "Đã quyết định rồi thì tôi sẽ ủng hộ bạn." }] },
      { hanzi: "谈", pinyin: "tán", pos: "đgt.", meaning: "bàn, nói, thương lượng", examples: [{ zh: "下午我们要和客户谈一笔生意。", pinyin: "Xiàwǔ wǒmen yào hé kèhù tán yì bǐ shēngyi.", vi: "Chiều nay chúng tôi phải bàn một thương vụ làm ăn với khách hàng." }] },
      { hanzi: "笔", pinyin: "bǐ", pos: "lượng.", meaning: "khoản, món, vụ, mối (dùng cho khoản tiền, giao dịch)", examples: [{ zh: "公司刚刚谈成了一笔大生意。", pinyin: "Gōngsī gānggāng tánchéngle yì bǐ dà shēngyi.", vi: "Công ty vừa mới chốt được một thương vụ làm ăn lớn." }] },
      { hanzi: "生意", pinyin: "shēngyi", pos: "dt.", meaning: "việc làm ăn, kinh doanh", examples: [{ zh: "祝你的生意越来越红火！", pinyin: "Zhù nǐ de shēngyi yuèláiyuè hónghuǒ!", vi: "Chúc việc làm ăn của bạn ngày càng phát đạt!" }] },
      { hanzi: "困难", pinyin: "kùnnan", pos: "dt./tt.", meaning: "khó khăn", examples: [{ zh: "遇到困难时千万不要放弃。", pinyin: "Yùdào kùnnan shí qiānwàn búyào fàngqì.", vi: "Khi gặp khó khăn tuyệt đối đừng bỏ cuộc." }] },
      { hanzi: "优点", pinyin: "yōudiǎn", pos: "dt.", meaning: "ưu điểm", examples: [{ zh: "这款软件的优点是操作简单。", pinyin: "Zhè kuǎn ruǎnjiàn de yōudiǎn shì cāozuò jiǎndān.", vi: "Ưu điểm của phần mềm này là thao tác đơn giản." }] },
      { hanzi: "缺点", pinyin: "quēdiǎn", pos: "dt.", meaning: "khuyết điểm, nhược điểm", examples: [{ zh: "每个人都有自己的优点和缺点。", pinyin: "Měi gè rén dōu yǒu zìjǐ de yōudiǎn hé quēdiǎn.", vi: "Mỗi người đều có ưu điểm và nhược điểm của riêng mình." }] },
      { hanzi: "实际", pinyin: "shíjì", pos: "tt./dt.", meaning: "thực tế, hiện thực", examples: [{ zh: "计划一定要符合实际情况。", pinyin: "Jìhuà yídìng yào fúhé shíjì qíngkuàng.", vi: "Kế hoạch nhất định phải phù hợp với tình hình thực tế." }] },
      { hanzi: "效果", pinyin: "xiàoguǒ", pos: "dt.", meaning: "hiệu quả, kết quả", examples: [{ zh: "这种学习方法的效果非常明显。", pinyin: "Zhè zhǒng xuéxí fāngfǎ de xiàoguǒ fēicháng míngxiǎn.", vi: "Hiệu quả của phương pháp học này rất rõ rệt." }] },
      { hanzi: "点", pinyin: "diǎn", pos: "dt.", meaning: "điểm", examples: [{ zh: "你刚才说的这一点非常重要。", pinyin: "Nǐ gāngcái shuō de zhè yì diǎn fēicháng zhòngyào.", vi: "Điểm bạn vừa nói rất quan trọng." }] },
      { hanzi: "一下", pinyin: "yíxià", pos: "phó.", meaning: "ngay lập tức, bỗng nhiên", examples: [{ zh: "天气一下子变冷了很多。", pinyin: "Tiānqì yíxiàzi biàn lěng le hěn duō.", vi: "Thời tiết bỗng nhiên trở lạnh hơn hẳn." }] },
      { hanzi: "份", pinyin: "fèn", pos: "lượng.", meaning: "phần, suất, bản", examples: [{ zh: "我找到了一份很满意的工作。", pinyin: "Wǒ zhǎodào le yí fèn hěn mǎnyì de gōngzuò.", vi: "Tôi đã tìm được một công việc rất ưng ý." }] },
      { hanzi: "积累", pinyin: "jīlěi", pos: "đgt.", meaning: "tích lũy", examples: [{ zh: "学汉语需要平时多积累词汇。", pinyin: "Xué Hànyǔ xūyào píngshí duō jīlěi cíhuì.", vi: "Học tiếng Trung cần tích lũy từ vựng hàng ngày." }] },
      { hanzi: "使", pinyin: "shǐ", pos: "đgt.", meaning: "làm cho, khiến cho", examples: [{ zh: "这次实习使他积累了很多经验。", pinyin: "Zhè cì shíxí shǐ tā jīlěile hěn duō jīngyàn.", vi: "Đợt thực tập này khiến anh ấy tích lũy được nhiều kinh nghiệm." }] },
      { hanzi: "进入", pinyin: "jìnrù", pos: "đgt.", meaning: "bước vào, đi vào", examples: [{ zh: "大学毕业后他进入了这家大公司。", pinyin: "Dàxué bìyè hòu tā jìnrùle zhè jiā dà gōngsī.", vi: "Sau khi tốt nghiệp đại học anh ấy đã vào làm ở công ty lớn này." }] },
      { hanzi: "社会", pinyin: "shèhuì", pos: "dt.", meaning: "xã hội", examples: [{ zh: "大学生应该多参加社会实践活动。", pinyin: "Dàxuéshēng yīnggāi duō cānjiā shèhuì shíjiàn huódòng.", vi: "Sinh viên nên tham gia nhiều hoạt động thực tiễn xã hội." }] },
      { hanzi: "管理", pinyin: "guǎnlǐ", pos: "đgt.", meaning: "quản lí", examples: [{ zh: "他学会了如何更好地管理时间。", pinyin: "Tā xuéhuì le rúhé gèng hǎo de guǎnlǐ shíjiān.", vi: "Anh ấy đã học được cách quản lý thời gian tốt hơn." }] },
      { hanzi: "基础", pinyin: "jīchǔ", pos: "dt.", meaning: "nền tảng, cơ sở", examples: [{ zh: "学好拼音是学习汉语的基础。", pinyin: "Xuéhǎo pīnyīn shì xuéxí Hànyǔ de jīchǔ.", vi: "Học tốt phiên âm là nền tảng của việc học tiếng Trung." }] },
      { hanzi: "能力", pinyin: "nénglì", pos: "dt.", meaning: "năng lực, khả năng", examples: [{ zh: "她的组织能力和沟通能力都很强。", pinyin: "Tā de zǔzhī nénglì hé gōutōng nénglì dōu hěn qiáng.", vi: "Năng lực tổ chức và giao tiếp của cô ấy đều rất tốt." }] },
      { hanzi: "今后", pinyin: "jīnhòu", pos: "dt.", meaning: "từ nay về sau, sau này", examples: [{ zh: "今后我会更加努力地工作。", pinyin: "Jīnhòu wǒ huì gèngjiā nǔlì de gōngzuò.", vi: "Từ nay về sau tôi sẽ làm việc chăm chỉ hơn nữa." }] },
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
    id: "hsk4-lesson-8",
    name: "Bài 8: Thư giãn & Cân bằng công việc – cuộc sống (Trang 084–090)",
    cn: "第八课 · 放松与工作生活平衡",
    words: [
      { hanzi: "紧张", pinyin: "jǐnzhāng", pos: "tt.", meaning: "hồi hộp, căng thẳng", examples: [{ zh: "工作太紧张的时候，要学会适当休息。", pinyin: "Gōngzuò tài jǐnzhāng de shíhou, yào xuéhuì shìdàng xiūxi.", vi: "Khi công việc quá căng thẳng, cần học cách nghỉ ngơi hợp lý." }] },
      { hanzi: "放松", pinyin: "fàngsōng", pos: "đgt.", meaning: "thư giãn", examples: [{ zh: "周末听听音乐，能帮我们放松心情。", pinyin: "Zhōumò tīngting yīnyuè, néng bāng wǒmen fàngsōng xīnqíng.", vi: "Cuối tuần nghe chút nhạc có thể giúp chúng ta thư giãn tinh thần." }] },
      { hanzi: "呀", pinyin: "yā", pos: "ct.", meaning: "ơ, ồ", examples: [{ zh: "外面的风景真美呀！", pinyin: "Wàimiàn de fēngjǐng zhēn měi ya!", vi: "Phong cảnh bên ngoài đẹp thật đấy!" }] },
      { hanzi: "不管", pinyin: "bùguǎn", pos: "liên.", meaning: "bất kể, mặc dù", examples: [{ zh: "不管工作多忙，都要注意身体健康。", pinyin: "Bùguǎn gōngzuò duō máng, dōu yào zhùyì shēntǐ jiànkāng.", vi: "Bất kể công việc bận rộn thế nào cũng phải chú ý sức khỏe." }] },
      { hanzi: "郊区", pinyin: "jiāoqū", pos: "dt.", meaning: "vùng ngoại ô, ngoại thành", examples: [{ zh: "郊区的空气比市区新鲜得多。", pinyin: "Jiāoqū de kōngqì bǐ shìqū xīnxiān de duō.", vi: "Không khí ở vùng ngoại ô trong lành hơn nội thành nhiều." }] },
      { hanzi: "游玩", pinyin: "yóuwán", pos: "đgt.", meaning: "đi chơi, tham quan du ngoạn", examples: [{ zh: "假期我们全家人去郊区游玩。", pinyin: "Jiàqī wǒmen quán jiārén qù jiāoqū yóuwán.", vi: "Kỳ nghỉ cả nhà chúng tôi đi ngoại ô du ngoạn." }] },
      { hanzi: "主意", pinyin: "zhǔyi", pos: "dt.", meaning: "ý kiến, chủ ý, ý định", examples: [{ zh: "周末去爬山确实是个好主意。", pinyin: "Zhōumò qù páshān quèshí shì gè hǎo zhǔyi.", vi: "Cuối tuần đi leo núi quả thực là một ý kiến hay." }] },
      { hanzi: "外出", pinyin: "wàichū", pos: "đgt.", meaning: "đi ra ngoài", examples: [{ zh: "今天太阳很大，外出记得戴帽子。", pinyin: "Jīntiān tàiyáng hěn dà, wàichū jìde dài màozi.", vi: "Hôm nay nắng to lắm, ra ngoài nhớ đội mũ." }] },
      { hanzi: "戴", pinyin: "dài", pos: "đgt.", meaning: "đội, mang, đeo", examples: [{ zh: "他戴着一副黑色的眼镜。", pinyin: "Tā dàizhe yí fù hēisè de yǎnjìng.", vi: "Anh ấy đang đeo một cặp kính màu đen." }] },
      { hanzi: "帽子", pinyin: "màozi", pos: "dt.", meaning: "mũ", examples: [{ zh: "妹妹买了一顶漂亮的帽子。", pinyin: "Mèimei mǎile yì dǐng piàoliang de màozi.", vi: "Em gái đã mua một chiếc mũ xinh xắn." }] },
      { hanzi: "项目", pinyin: "xiàngmù", pos: "dt.", meaning: "dự án, hạng mục", examples: [{ zh: "这个新项目需要大家共同完成。", pinyin: "Zhège xīn xiàngmù xūyào dàjiā gòngtóng wánchéng.", vi: "Dự án mới này cần mọi người cùng nhau hoàn thành." }] },
      { hanzi: "加班", pinyin: "jiābān", pos: "đgt.", meaning: "làm thêm giờ, tăng ca", examples: [{ zh: "最近公司任务多，他经常加班。", pinyin: "Zuìjìn gōngsī rènwù duō, tā jīngcháng jiābān.", vi: "Dạo này công ty nhiều việc nên anh ấy thường xuyên tăng ca." }] },
      { hanzi: "熬夜", pinyin: "áoyè", pos: "đgt.", meaning: "thức đêm", examples: [{ zh: "经常熬夜对身体非常不好。", pinyin: "Jīngcháng áoyè duì shēntǐ fēicháng bù hǎo.", vi: "Thường xuyên thức đêm rất có hại cho sức khỏe." }] },
      { hanzi: "否则", pinyin: "fǒuzé", pos: "liên.", meaning: "nếu không, không thì", examples: [{ zh: "我们要早点出发，否则路上会堵车。", pinyin: "Wǒmen yào zǎodiǎn chūfā, fǒuzé lùshang huì dǔchē.", vi: "Chúng ta phải xuất phát sớm một chút, nếu không trên đường sẽ tắc xe." }] },
      { hanzi: "失去", pinyin: "shīqù", pos: "đgt.", meaning: "mất, đánh mất", examples: [{ zh: "不要因为害怕失败而失去机会。", pinyin: "Búyào yīnwèi hàipà shībài ér shīqù jīhuì.", vi: "Đừng vì sợ thất bại mà đánh mất cơ hội." }] },
      { hanzi: "值得", pinyin: "zhídé", pos: "đgt.", meaning: "xứng đáng", examples: [{ zh: "长城是一个非常值得参观的地方。", pinyin: "Chángchéng shì yí gè fēicháng zhídé cānguān de dìfang.", vi: "Vạn Lý Trường Thành là một nơi rất đáng để tham quan." }] },
      { hanzi: "暂停", pinyin: "zàntíng", pos: "đgt.", meaning: "tạm dừng, tạm ngừng", examples: [{ zh: "大家太累了，先暂停工作休息一下。", pinyin: "Dàjiā tài lèi le, xiān zàntíng gōngzuò xiūxi yíxià.", vi: "Mọi người mệt quá rồi, tạm dừng công việc nghỉ ngơi một lát." }] },
      { hanzi: "之后", pinyin: "zhīhòu", pos: "dt.", meaning: "sau đó, sau khi", examples: [{ zh: "下班之后我喜欢去健身房锻炼。", pinyin: "Xiàbān zhīhòu wǒ xǐhuan qù jiànshēnfáng duànliàn.", vi: "Sau khi tan làm tôi thích đến phòng tập rèn luyện." }] },
      { hanzi: "风景", pinyin: "fēngjǐng", pos: "dt.", meaning: "phong cảnh, cảnh quan", examples: [{ zh: "这里的自然风景美极了。", pinyin: "Zhèlǐ de zìrán fēngjǐng měi jíle.", vi: "Phong cảnh thiên nhiên ở đây đẹp tuyệt vời." }] },
      { hanzi: "效率", pinyin: "xiàolǜ", pos: "dt.", meaning: "hiệu suất, năng suất", examples: [{ zh: "休息好了，工作效率才会提高。", pinyin: "Xiūxi hǎo le, gōngzuò xiàolǜ cái huì tígāo.", vi: "Nghỉ ngơi tốt thì hiệu suất công việc mới nâng cao được." }] },
      { hanzi: "下降", pinyin: "xiàjiàng", pos: "đgt.", meaning: "giảm xuống, suy giảm", examples: [{ zh: "熬夜会让第二天的注意力下降。", pinyin: "Áoyè huì ràng dì-èr tiān de zhùyìlì xiàjiàng.", vi: "Thức đêm sẽ làm sự tập trung vào ngày hôm sau giảm xuống." }] },
      { hanzi: "相比", pinyin: "xiāngbǐ", pos: "đgt.", meaning: "so với, so sánh", examples: [{ zh: "和去年相比，今年的发展更快了。", pinyin: "Hé qùnián xiāngbǐ, jīnnián de fāzhǎn gèng kuài le.", vi: "So với năm ngoái, sự phát triển năm nay nhanh hơn nhiều." }] },
      { hanzi: "因此", pinyin: "yīncǐ", pos: "liên.", meaning: "vì thế, do đó", examples: [{ zh: "他平时很努力，因此成绩一直很好。", pinyin: "Tā píngshí hěn nǔlì, yīncǐ chéngjì yìzhí hěn hǎo.", vi: "Ngày thường anh ấy rất chăm chỉ, vì thế thành tích luôn rất tốt." }] },
      { hanzi: "提醒", pinyin: "tíxǐng", pos: "đgt.", meaning: "nhắc nhở", examples: [{ zh: "谢谢你提醒我明天要早起。", pinyin: "Xièxie nǐ tíxǐng wǒ míngtiān yào zǎoqǐ.", vi: "Cảm ơn bạn đã nhắc tôi ngày mai phải dậy sớm." }] },
      { hanzi: "与", pinyin: "yǔ", pos: "giới./liên.", meaning: "với, và", examples: [{ zh: "我们要学会工作与生活的平衡。", pinyin: "Wǒmen yào xuéhuì gōngzuò yǔ shēnghuó de pínghéng.", vi: "Chúng ta cần học cách cân bằng giữa công việc và cuộc sống." }] },
      { hanzi: "大自然", pinyin: "dàzìrán", pos: "dt.", meaning: "thiên nhiên", examples: [{ zh: "多亲近大自然能让人心情愉快。", pinyin: "Duō qīnjìn dàzìrán néng ràng rén xīnqíng yúkuài.", vi: "Gần gũi thiên nhiên nhiều hơn giúp con người vui vẻ hơn." }] },
      { hanzi: "美丽", pinyin: "měilì", pos: "tt.", meaning: "xinh đẹp, tươi đẹp", examples: [{ zh: "春天的公园到处都是美丽的鲜花。", pinyin: "Chūntiān de gōngyuán dàochù dōu shì měilì de xiānhuā.", vi: "Công viên mùa xuân khắp nơi đều là hoa tươi xinh đẹp." }] },
      { hanzi: "景色", pinyin: "jǐngsè", pos: "dt.", meaning: "cảnh sắc, phong cảnh", examples: [{ zh: "山顶上的景色真是太美了！", pinyin: "Shāndǐng shàng de jǐngsè zhēn shì tài měi le!", vi: "Cảnh sắc trên đỉnh núi thật sự quá đẹp!" }] },
      { hanzi: "首都", pinyin: "shǒudū", pos: "dt.", meaning: "thủ đô", examples: [{ zh: "北京是中国的首都。", pinyin: "Běijīng shì Zhōngguó de shǒudū.", vi: "Bắc Kinh là thủ đô của Trung Quốc." }] },
      { hanzi: "市区", pinyin: "shìqū", pos: "dt.", meaning: "khu vực nội thành", examples: [{ zh: "从郊区开车到市区大概四十分钟。", pinyin: "Cóng jiāoqū kāichē dào shìqū dàgài sìshí fēnzhōng.", vi: "Lái xe từ ngoại ô vào nội thành khoảng 40 phút." }] },
      { hanzi: "眼前", pinyin: "yǎnqián", pos: "dt.", meaning: "trước mắt", examples: [{ zh: "眼前的美景让大家忍不住拍起照来。", pinyin: "Yǎnqián de měijǐng ràng dàjiā rěnbuzhù pāiqǐ zhào lái.", vi: "Cảnh đẹp trước mắt khiến mọi người không nhịn được mà chụp ảnh." }] },
      { hanzi: "美景", pinyin: "měijǐng", pos: "dt.", meaning: "cảnh đẹp", examples: [{ zh: "我用相机记录下了沿途的美景。", pinyin: "Wǒ yòng xiàngjī jìlù xiàle yántú de měijǐng.", vi: "Tôi đã dùng máy ảnh ghi lại những cảnh đẹp dọc đường." }] },
      { hanzi: "参观", pinyin: "cānguān", pos: "đgt.", meaning: "tham quan", examples: [{ zh: "明天上午我们去参观故宫。", pinyin: "Míngtiān shàngwǔ wǒmen qù cānguān Gùgōng.", vi: "Sáng mai chúng tôi đi tham quan Cố Cung." }] },
      { hanzi: "景点", pinyin: "jǐngdiǎn", pos: "dt.", meaning: "điểm du lịch, thắng cảnh", examples: [{ zh: "这个城市有不少有名的历史景点。", pinyin: "Zhège chéngshì yǒu bù shǎo yǒumíng de lìshǐ jǐngdiǎn.", vi: "Thành phố này có không ít thắng cảnh lịch sử nổi tiếng." }] },
      { hanzi: "交通", pinyin: "jiāotōng", pos: "dt.", meaning: "giao thông", examples: [{ zh: "现在城市里的公共交通非常发达。", pinyin: "Xiànzài chéngshì lǐ de gōnggòng jiāotōng fēicháng fādá.", vi: "Hiện nay giao thông công cộng trong thành phố rất phát triển." }] },
      { hanzi: "乘坐", pinyin: "chéngzuò", pos: "đgt.", meaning: "đi (xe, tàu), ngồi (phương tiện)", examples: [{ zh: "去机场可以乘坐地铁或者机场大巴。", pinyin: "Qù jīchǎng kěyǐ chéngzuò dìtiě huòzhě jīchǎng dàbā.", vi: "Ra sân bay có thể đi tàu điện ngầm hoặc xe buýt sân bay." }] },
      { hanzi: "十分", pinyin: "shífēn", pos: "phó.", meaning: "rất, vô cùng", examples: [{ zh: "大家对这次旅游的安排十分满意。", pinyin: "Dàjiā duì zhè cì lǚyóu de ānpái shífēn mǎnyì.", vi: "Mọi người vô cùng hài lòng với lịch trình du lịch lần này." }] },
      { hanzi: "实际上", pinyin: "shíjìshàng", pos: "phó.", meaning: "thực tế là, trên thực tế", examples: [{ zh: "看起来很难，实际上做起来并不复杂。", pinyin: "Kànqǐlái hěn nán, shíjìshàng zuò qǐlái bìng bù fùzá.", vi: "Nhìn có vẻ khó, thực tế khi làm không hề phức tạp." }] },
      { hanzi: "长城", pinyin: "Chángchéng", pos: "dt.", meaning: "Trường Thành (Vạn Lý Trường Thành)", examples: [{ zh: "不到长城非好汉。", pinyin: "Bú dào Chángchéng fēi hǎohàn.", vi: "Chưa đến Trường Thành chưa phải hảo hán." }] },
      { hanzi: "故宫", pinyin: "Gùgōng", pos: "dt.", meaning: "Cố Cung", examples: [{ zh: "故宫每年都吸引着世界各地的游客。", pinyin: "Gùgōng měinián dōu xīyǐnzhe shìjiè gèdì de yóukè.", vi: "Cố Cung mỗi năm đều thu hút du khách từ khắp nơi trên thế giới." }] },
    ],
    passages: [
      {
        id: "hsk4-l8-p1",
        title: "Bài khóa 1 (课文 1 — Trang 084): Rủ nhau đi leo Trường Thành",
        page: "084",
        context: "不到长城非好汉",
        contextVi: "Chưa lên Trường Thành chưa phải anh hùng",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "“不到长城非好汉”",
            pinyin: "Bù dào Chángchéng fēi hǎohàn",
            vi: "Annie căng thẳng vì học tập nên rủ Bạch Gia Nguyệt đi chơi thư giãn. Gia Nguyệt cũng vừa hay muốn ra ngoài; hai người quyết định ngày mai đi leo Vạn Lý Trường Thành (“不到长城非好汉” – chưa lên Trường Thành chưa phải anh hùng).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "D",
            answerText: "正好也想出去 — Vừa hay cũng muốn ra ngoài",
          },
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "长城 — Trường Thành",
          },
        ],
      },
      {
        id: "hsk4-l8-p2",
        title: "Bài khóa 2 (课文 2 — Trang 086): Sức khỏe & tăng ca",
        page: "086",
        context: "亮红灯",
        contextVi: "Báo động đỏ về sức khỏe",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "“亮红灯”",
            pinyin: "liàng hóngdēng",
            vi: "Dương Đồng Lạc từng tham gia nhiều dự án, thường xuyên tăng ca, thức đêm khiến sức khỏe “báo động đỏ” (亮红灯). Sau đó anh bớt nhận dự án, biết tạm dừng và nghỉ ngơi hợp lý để làm việc nhanh hơn, tốt hơn; cuối tuần hay ra ngoại ô thư giãn.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "经常加班 — Thường xuyên tăng ca",
          },
          {
            question: "Câu hỏi (2)",
            answer: "C",
            answerText: "放松自己 — Thư giãn bản thân",
          },
        ],
      },
      {
        id: "hsk4-l8-p3",
        title: "Bài khóa 3 (课文 3 — Trang 088): Nghỉ ngơi để tăng hiệu suất",
        page: "088",
        context: "休息好了再工作，效率更高。",
        contextVi: "Nghỉ ngơi đầy đủ rồi mới làm việc, hiệu suất sẽ cao hơn.",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "休息好了再工作，效率更高。",
            pinyin: "Xiūxi hǎo le zài gōngzuò, xiàolǜ gèng gāo.",
            vi: "So với tăng ca liên tục khiến hiệu suất giảm sút và ảnh hưởng sức khỏe, nhiều người nhận ra nghỉ ngơi đầy đủ rồi mới làm việc sẽ có hiệu suất cao hơn.",
          },
        ],
        questions: [
          {
            question: "Gợi ý trả lời (1)",
            answer: "休息好了再工作，效率更高。",
            answerText: "Nghỉ ngơi đầy đủ rồi mới làm việc, hiệu suất cao hơn.",
          },
          {
            question: "Gợi ý trả lời (2)",
            answer: "周末时或者与朋友们去郊区游玩，或者在家里安安静静地看看书。",
            answerText: "Cuối tuần đi ngoại ô chơi với bạn bè, hoặc ở nhà yên tĩnh đọc sách.",
          },
        ],
      },
      {
        id: "hsk4-l8-p4",
        title: "Bài khóa 4 (课文 4 — Trang 090): Vui chơi cuối tuần ở Bắc Kinh",
        page: "090",
        context: "农家乐",
        contextVi: "Du lịch nhà vườn nông thôn",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "农家乐",
            pinyin: "nóngjiālè",
            vi: "Cuối tuần mọi người có thể đi dạo công viên nội thành, tham quan danh thắng (Trường Thành, Cố Cung), hoặc đi xe buýt/tự lái xe ra ngoại ô trải nghiệm 农家乐 (du lịch nhà vườn nông thôn – ăn, chơi, ở đều tiện lợi).",
          },
        ],
        questions: [],
      },
    ],
  },
  {
    id: "hsk4-lesson-9",
    name: "Bài 9: Tình yêu, Hôn nhân & Vun đắp tình cảm (Trang 096–102)",
    cn: "第九课 · 爱情、婚姻与经营感情",
    words: [
      { hanzi: "祝", pinyin: "zhù", pos: "đgt.", meaning: "chúc", examples: [{ zh: "祝你们新婚快乐，永远幸福！", pinyin: "Zhù nǐmen xīnhūn kuàilè, yǒngyuǎn xìngfú!", vi: "Chúc hai bạn tân hôn vui vẻ, mãi mãi hạnh phúc!" }] },
      { hanzi: "巧克力", pinyin: "qiǎokèlì", pos: "dt.", meaning: "sô-cô-la", examples: [{ zh: "他送给女朋友一盒巧克力。", pinyin: "Tā sòng gěi nǚpéngyou yì hé qiǎokèlì.", vi: "Anh ấy tặng bạn gái một hộp sô-cô-la." }] },
      { hanzi: "感动", pinyin: "gǎndòng", pos: "tt./đgt.", meaning: "xúc động, làm cảm động", examples: [{ zh: "他的真诚让我非常感动。", pinyin: "Tā de zhēnchéng ràng wǒ fēicháng gǎndòng.", vi: "Sự chân thành của anh ấy khiến tôi vô cùng xúc động." }] },
      { hanzi: "浪漫", pinyin: "làngmàn", pos: "tt.", meaning: "lãng mạn", examples: [{ zh: "他们在海边度过了一个浪漫的夜晚。", pinyin: "Tāmen zài hǎibiān dùguòle yí gè làngmàn de yèwǎn.", vi: "Họ đã có một buổi tối lãng mạn bên bờ biển." }] },
      { hanzi: "幽默", pinyin: "yōumò", pos: "tt.", meaning: "hài hước, hóm hỉnh, dí dỏm", examples: [{ zh: "他是一个非常幽默风趣的人。", pinyin: "Tā shì yí gè fēicháng yōumò fēngqù de rén.", vi: "Anh ấy là một người rất hài hước và dí dỏm." }] },
      { hanzi: "耐心", pinyin: "nàixīn", pos: "tt./dt.", meaning: "kiên nhẫn, sự kiên nhẫn", examples: [{ zh: "老师总是非常耐心地解答问题。", pinyin: "Lǎoshī zǒngshì fēicháng nàixīn de jiědá wèntí.", vi: "Thầy giáo luôn giải đáp câu hỏi một cách rất kiên nhẫn." }] },
      { hanzi: "吸引", pinyin: "xīyǐn", pos: "đgt.", meaning: "thu hút, hấp dẫn", examples: [{ zh: "她的阳光性格深深吸引了他。", pinyin: "Tā de yángguāng xìnggé shēnshēn xīyǐnle tā.", vi: "Tính cách cởi mở của cô ấy đã thu hút anh ấy sâu sắc." }] },
      { hanzi: "当时", pinyin: "dāngshí", pos: "dt.", meaning: "lúc đó, khi ấy", examples: [{ zh: "当时我们都在图书馆看书。", pinyin: "Dāngshí wǒmen dōu zài túshūguǎn kànshū.", vi: "Lúc đó chúng tôi đều đang đọc sách ở thư viện." }] },
      { hanzi: "错过", pinyin: "cuòguò", pos: "đgt.", meaning: "bỏ lỡ, để mất", examples: [{ zh: "这趟车要是错过了，就要等明天了。", pinyin: "Zhè tàng chē yàoshi cuòguò le, jiù yào děng míngtiān le.", vi: "Nếu bỏ lỡ chuyến xe này thì phải đợi ngày mai đấy." }] },
      { hanzi: "幸运", pinyin: "xìngyùn", pos: "tt./dt.", meaning: "may mắn, sự may mắn", examples: [{ zh: "能遇到这么多好朋友，我感到很幸运。", pinyin: "Néng yùdào zhème duō hǎo péngyou, wǒ gǎndào hěn xìngyùn.", vi: "Gặp được nhiều người bạn tốt như vậy, tôi cảm thấy rất may mắn." }] },
      { hanzi: "幸福", pinyin: "xìngfú", pos: "tt./dt.", meaning: "hạnh phúc, niềm hạnh phúc", examples: [{ zh: "一家人平安健康就是最大的幸福。", pinyin: "Yì jiā rén píng'ān jiànkāng jiùshì zuì dà de xìngfú.", vi: "Cả nhà bình an khỏe mạnh chính là niềm hạnh phúc lớn nhất." }] },
      { hanzi: "尽管", pinyin: "jǐnguǎn", pos: "liên.", meaning: "mặc dù, dù rằng", examples: [{ zh: "尽管性格不同，他们相处得却很好。", pinyin: "Jǐnguǎn xìnggé bùtóng, tāmen xiāngchǔ de què hěn hǎo.", vi: "Mặc dù tính cách khác nhau, họ vẫn hòa hợp rất tốt." }] },
      { hanzi: "性格", pinyin: "xìnggé", pos: "dt.", meaning: "tính cách", examples: [{ zh: "她性格开朗，大家都喜欢和她交朋友。", pinyin: "Tā xìnggé kāilǎng, dàjiā dōu xǐhuan hé tā jiāo péngyou.", vi: "Cô ấy tính cách cởi mở, ai cũng thích kết bạn với cô ấy." }] },
      { hanzi: "共同", pinyin: "gòngtóng", pos: "tt.", meaning: "chung, cùng", examples: [{ zh: "共同的爱好让他们走得更近了。", pinyin: "Gòngtóng de àihào ràng tāmen zǒu de gèng jìn le.", vi: "Sở thích chung khiến họ xích lại gần nhau hơn." }] },
      { hanzi: "责任", pinyin: "zérèn", pos: "dt.", meaning: "trách nhiệm", examples: [{ zh: "照顾好家人是我们共同的责任。", pinyin: "Zhàogù hǎo jiārén shì wǒmen gòngtóng de zérèn.", vi: "Chăm sóc tốt cho gia đình là trách nhiệm chung của chúng ta." }] },
      { hanzi: "相互", pinyin: "xiānghù", pos: "phó.", meaning: "lẫn nhau, qua lại", examples: [{ zh: "夫妻之间应该相互理解、相互支持。", pinyin: "Fūqī zhījiān yīnggāi xiānghù lǐjiě, xiānghù zhīchí.", vi: "Giữa vợ chồng nên thấu hiểu và ủng hộ lẫn nhau." }] },
      { hanzi: "理解", pinyin: "lǐjiě", pos: "đgt.", meaning: "hiểu, hiểu biết", examples: [{ zh: "谢谢你能理解我的难处。", pinyin: "Xièxie nǐ néng lǐjiě wǒ de nánchu.", vi: "Cảm ơn bạn đã hiểu cho nỗi khó khăn của tôi." }] },
      { hanzi: "支持", pinyin: "zhīchí", pos: "đgt.", meaning: "ủng hộ, hỗ trợ", examples: [{ zh: "无论你做什么决定，我都支持你。", pinyin: "Wúlùn nǐ zuò shénme juédìng, wǒ dōu zhīchí nǐ.", vi: "Dù bạn đưa ra quyết định gì, tôi đều ủng hộ bạn." }] },
      { hanzi: "印象", pinyin: "yìnxiàng", pos: "dt.", meaning: "ấn tượng", examples: [{ zh: "这座美丽的城市给我留下了深刻的印象。", pinyin: "Zhè zuò měilì de chéngshì gěi wǒ liúxiàle shēnkè de yìnxiàng.", vi: "Thành phố xinh đẹp này đã để lại cho tôi ấn tượng sâu sắc." }] },
      { hanzi: "实在", pinyin: "shízài", pos: "tt./phó.", meaning: "thật thà, đáng tin, quả thực", examples: [{ zh: "他这个人非常实在，说话算话。", pinyin: "Tā zhège rén fēicháng shízài, shuōhuà suànhuà.", vi: "Anh ấy là người rất thật thà, nói lời giữ lời." }] },
      { hanzi: "阳光", pinyin: "yángguāng", pos: "tt./dt.", meaning: "cởi mở, ánh nắng, ánh mặt trời", examples: [{ zh: "早上卧室里充满了温暖的阳光。", pinyin: "Zǎoshang wòshì lǐ chōngmǎnle wēnnuǎn de yángguāng.", vi: "Buổi sáng trong phòng ngủ tràn ngập ánh nắng ấm áp." }] },
      { hanzi: "负责", pinyin: "fùzé", pos: "tt./đgt.", meaning: "có trách nhiệm, phụ trách", examples: [{ zh: "王经理主要负责市场部的业务。", pinyin: "Wáng jīnglǐ zhǔyào fùzé shìchǎngbù de yèwù.", vi: "Giám đốc Vương chủ yếu phụ trách nghiệp vụ của phòng thị trường." }] },
      { hanzi: "积极", pinyin: "jījí", pos: "tt.", meaning: "tích cực", examples: [{ zh: "同学们都非常积极地参加校园活动。", pinyin: "Tóngxuémen dōu fēicháng jījí de cānjiā xiàoyuán huódòng.", vi: "Các bạn học đều rất tích cực tham gia hoạt động của trường." }] },
      { hanzi: "此", pinyin: "cǐ", pos: "đt.", meaning: "này, cái này", examples: [{ zh: "此事我已经和经理汇报过了。", pinyin: "Cǐ shì wǒ yǐjīng hé jīnglǐ huìbào guo le.", vi: "Việc này tôi đã báo cáo với giám đốc rồi." }] },
      { hanzi: "从此", pinyin: "cóngcǐ", pos: "phó.", meaning: "từ đó, kể từ đó", examples: [{ zh: "他们认识以后，从此成了好朋友。", pinyin: "Tāmen rènshi yǐhòu, cóngcǐ chéngle hǎo péngyou.", vi: "Sau khi quen nhau, từ đó họ trở thành bạn tốt." }] },
      { hanzi: "产生", pinyin: "chǎnshēng", pos: "đgt.", meaning: "nảy sinh, sinh ra", examples: [{ zh: "这次旅行让我对中国文化产生了浓厚的兴趣。", pinyin: "Zhè cì lǚxíng ràng wǒ duì Zhōngguó wénhuà chǎnshēngle nónghòu de xìngqù.", vi: "Chuyến du lịch này khiến tôi nảy sinh hứng thú sâu sắc với văn hóa Trung Quốc." }] },
      { hanzi: "爱情", pinyin: "àiqíng", pos: "dt.", meaning: "tình yêu", examples: [{ zh: "电影里的爱情故事十分感人。", pinyin: "Diànyǐng lǐ de àiqíng gùshi shífēn gǎnrén.", vi: "Câu chuyện tình yêu trong phim vô cùng cảm động." }] },
      { hanzi: "间", pinyin: "jiān", pos: "dt.", meaning: "giữa, khoảng giữa", examples: [{ zh: "人与人之间的信任非常重要。", pinyin: "Rén yǔ rén zhījiān de xìnrèn fēicháng zhòngyào.", vi: "Sự tin tưởng giữa người với người rất quan trọng." }] },
      { hanzi: "友情", pinyin: "yǒuqíng", pos: "dt.", meaning: "tình bạn", examples: [{ zh: "真正的友情不会因为时间而改变。", pinyin: "Zhēnzhèng de yǒuqíng bú huì yīnwèi shíjiān ér gǎibiàn.", vi: "Tình bạn chân chính sẽ không thay đổi theo thời gian." }] },
      { hanzi: "美好", pinyin: "měihǎo", pos: "tt.", meaning: "tốt đẹp, đẹp đẽ", examples: [{ zh: "大学四年是我人生中最美好的时光。", pinyin: "Dàxué sì nián shì wǒ rénshēng zhōng zuì měihǎo de shíguāng.", vi: "Bốn năm đại học là quãng thời gian tươi đẹp nhất cuộc đời tôi." }] },
      { hanzi: "人生", pinyin: "rénshēng", pos: "dt.", meaning: "cuộc đời, nhân sinh", examples: [{ zh: "人生中总会遇到各种各样的挑战。", pinyin: "Rénshēng zhōng zǒng huì yùdào gèzhǒng gèyàng de tiǎozhàn.", vi: "Trong cuộc đời luôn sẽ gặp phải đủ loại thử thách." }] },
      { hanzi: "精彩", pinyin: "jīngcǎi", pos: "tt.", meaning: "đặc sắc, tuyệt vời", examples: [{ zh: "昨晚的文艺表演非常精彩。", pinyin: "Zuówǎn de wényì biǎoyǎn fēicháng jīngcǎi.", vi: "Buổi biểu diễn văn nghệ tối qua vô cùng đặc sắc." }] },
      { hanzi: "感情", pinyin: "gǎnqíng", pos: "dt.", meaning: "tình cảm, cảm tình", examples: [{ zh: "我们一起工作了五年，感情很深。", pinyin: "Wǒmen yìqǐ gōngzuòle wǔ nián, gǎnqíng hěn shēn.", vi: "Chúng tôi làm việc cùng nhau năm năm rồi, tình cảm rất sâu đậm." }] },
      { hanzi: "深", pinyin: "shēn", pos: "tt.", meaning: "sâu, sâu sắc, gắn bó", examples: [{ zh: "夜已经很深了，快去休息吧。", pinyin: "Yè yǐjīng hěn shēn le, kuài qù xiūxi ba.", vi: "Đêm đã khuya lắm rồi, mau đi nghỉ đi." }] },
      { hanzi: "经营", pinyin: "jīngyíng", pos: "đgt.", meaning: "vun đắp, vun vén, kinh doanh", examples: [{ zh: "美好的婚姻需要两个人共同经营。", pinyin: "Měihǎo de hūnyīn xūyào liǎng gè rén gòngtóng jīngyíng.", vi: "Hôn nhân hạnh phúc cần hai người cùng nhau vun đắp." }] },
      { hanzi: "对方", pinyin: "duìfāng", pos: "dt.", meaning: "bên kia, đối phương", examples: [{ zh: "交流时要学会站在对方的角度思考。", pinyin: "Jiāoliú shí yào xuéhuì zhàn zài duìfāng de jiǎodù sīkǎo.", vi: "Khi giao tiếp cần học cách đứng ở góc độ của đối phương để suy nghĩ." }] },
      { hanzi: "感受", pinyin: "gǎnshòu", pos: "dt./đgt.", meaning: "cảm nhận, sự chấp nhận", examples: [{ zh: "请你谈谈参加这次活动的感受。", pinyin: "Qǐng nǐ tántan cānjiā zhè cì huódòng de gǎnshòu.", vi: "Mời bạn chia sẻ cảm nhận khi tham gia hoạt động lần này." }] },
      { hanzi: "尤其", pinyin: "yóuqí", pos: "phó.", meaning: "đặc biệt (là), nhất là", examples: [{ zh: "我喜欢吃水果，尤其是西瓜和芒果。", pinyin: "Wǒ xǐhuan chī shuǐguǒ, yóuqí shì xīguā hé mángguǒ.", vi: "Tôi thích ăn hoa quả, nhất là dưa hấu và xoài." }] },
      { hanzi: "日子", pinyin: "rìzi", pos: "dt.", meaning: "cuộc sống, tháng ngày", examples: [{ zh: "只要一家人在一起，日子就会越过越好。", pinyin: "Zhǐyào yì jiā rén zài yìqǐ, rìzi jiù huì yuè guò yuè hǎo.", vi: "Chỉ cần cả nhà ở bên nhau, cuộc sống sẽ ngày càng tốt đẹp hơn." }] },
      { hanzi: "从来", pinyin: "cónglái", pos: "phó.", meaning: "từ trước đến nay, xưa nay", examples: [{ zh: "他上班从来不迟到。", pinyin: "Tā shàngbān cónglái bù chídào.", vi: "Anh ấy đi làm xưa nay chưa bao giờ đến muộn." }] },
    ],
    passages: [
      {
        id: "hsk4-l9-p1",
        title: "Bài khóa 1 (课文 1 — Trang 096): Sinh nhật Bạch Gia Nguyệt",
        page: "096",
        context: "白家月的生日",
        contextVi: "Sinh nhật Bạch Gia Nguyệt",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "花和巧克力",
            pinyin: "huā hé qiǎokèlì",
            vi: "Lý Văn tặng hoa và sô-cô-la khiến Gia Nguyệt rất xúc động. Cô thấy Lý Văn tinh tế, lãng mạn, hài hước và kiên nhẫn.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "C",
            answerText: "花和巧克力 — Hoa và sô-cô-la",
          },
          {
            question: "Câu hỏi (2)",
            answer: "D",
            answerText: "特别幽默 — Đặc biệt hài hước",
          },
        ],
      },
      {
        id: "hsk4-l9-p2",
        title: "Bài khóa 2 (课文 2 — Trang 098): Hôn nhân của Vương Nhất Phi & Dương Đồng Lạc",
        page: "098",
        context: "相互理解与支持",
        contextVi: "Thấu hiểu và ủng hộ lẫn nhau",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "相互理解与支持",
            pinyin: "xiānghù lǐjiě yǔ zhīchí",
            vi: "Vương Nhất Tuyết và Lưu Minh vui vì hai người kết hôn hạnh phúc. Dù tính cách khác nhau nhưng họ có nhiều sở thích chung, Đồng Lạc tốt bụng và có trách nhiệm.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "C",
            answerText: "非常幸福 — Vô cùng hạnh phúc",
          },
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "相互理解与支持 — Thấu hiểu và ủng hộ lẫn nhau",
          },
        ],
      },
      {
        id: "hsk4-l9-p3",
        title: "Bài khóa 3 (课文 3 — Trang 100): Cơ duyên quen biết",
        page: "100",
        context: "一起出差",
        contextVi: "Cùng đi công tác",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "一起出差",
            pinyin: "yīqǐ chūchāi",
            vi: "Vương Nhất Tuyết ấn tượng tốt về Dương Đồng Lạc (thật thà, cởi mở, có trách nhiệm, tích cực). Hai người thân thiết hơn sau một lần đi công tác chung, rồi Nhất Tuyết giới thiệu em gái Vương Nhất Phi cho anh.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "一起出差 — Cùng đi công tác",
          },
        ],
      },
      {
        id: "hsk4-l9-p4",
        title: "Bài khóa 4 (课文 4 — Trang 102): 爱更需要经营 (Tình yêu càng cần được vun đắp)",
        page: "102",
        context: "爱更需要经营",
        contextVi: "Tình yêu càng cần được vun đắp",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "爱更需要经营",
            pinyin: "Ài gèng xūyào jīngyíng",
            vi: "Quan trọng là gặp đúng người vào đúng thời điểm, nhưng tình yêu càng cần vun đắp: quan tâm cảm nhận của đối phương, tôn trọng, thấu hiểu và ủng hộ nhau.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "C",
            answerText: "校园里 — Trong khuôn viên trường",
          },
          {
            question: "Câu hỏi (2)",
            answer: "D",
            answerText: "在合适的时间遇到合适的人 — Gặp đúng người vào đúng thời điểm",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-10",
    name: "Bài 10: 南方不懂北方的冷 (Khí hậu Nam – Bắc & Sống xanh) (Trang 108–115)",
    cn: "第十课 · 南方不懂北方的冷",
    words: [
      { hanzi: "小伙子", pinyin: "xiǎohuǒzi", pos: "dt.", meaning: "chàng trai, cậu thanh niên", examples: [{ zh: "这位小伙子非常热情，经常帮助老人。", pinyin: "Zhè wèi xiǎohuǒzi fēicháng rèqíng, jīngcháng bāngzhù lǎorén.", vi: "Chàng trai này rất nhiệt tình, thường xuyên giúp đỡ người già." }] },
      { hanzi: "气温", pinyin: "qìwēn", pos: "dt.", meaning: "nhiệt độ không khí", examples: [{ zh: "明天受冷空气影响，气温会下降。", pinyin: "Míngtiān shòu lěng kōngqì yǐngxiǎng, qìwēn huì xiàjiàng.", vi: "Ngày mai chịu ảnh hưởng của không khí lạnh, nhiệt độ sẽ giảm." }] },
      { hanzi: "零下", pinyin: "líng xià", pos: "", meaning: "dưới không độ, âm", examples: [{ zh: "北方的冬天经常降到零下十度。", pinyin: "Běifāng de dōngtiān jīngcháng jiàngdào líng xià shí dù.", vi: "Mùa đông ở miền Bắc thường xuống tới âm mười độ." }] },
      { hanzi: "度", pinyin: "dù", pos: "lượng.", meaning: "độ", examples: [{ zh: "今天最高气温二十五度。", pinyin: "Jīntiān zuìgāo qìwēn èrshíwǔ dù.", vi: "Nhiệt độ cao nhất hôm nay là 25 độ." }] },
      { hanzi: "冻", pinyin: "dòng", pos: "đgt.", meaning: "rét cóng, lạnh buốt", examples: [{ zh: "外边风太大，我的手都冻红了。", pinyin: "Wàibiān fēng tài dà, wǒ de shǒu dōu dòng hóng le.", vi: "Bên ngoài gió to quá, tay tôi lạnh cóng đỏ ửng cả lên." }] },
      { hanzi: "后悔", pinyin: "hòuhuǐ", pos: "đgt.", meaning: "hối hận, hối tiếc", examples: [{ zh: "我真后悔出门没多穿件大衣。", pinyin: "Wǒ zhēn hòuhuǐ chū mén méi duō chuān jiàn dàyī.", vi: "Tôi thật hối hận vì ra ngoài không mặc thêm áo khoác." }] },
      { hanzi: "就是", pinyin: "jiùshì", pos: "phó.", meaning: "đúng vậy, phải đó", examples: [{ zh: "就是啊，早知道就听你的建议了。", pinyin: "Jiùshì a, zǎo zhīdào jiù tīng nǐ de jiànyì le.", vi: "Đúng thế đấy, biết thế đã nghe lời khuyên của bạn rồi." }] },
      { hanzi: "温度", pinyin: "wēndù", pos: "dt.", meaning: "nhiệt độ", examples: [{ zh: "室内温度保持在二十六度最合适。", pinyin: "Shìnèi wēndù bǎochí zài èrshíliù dù zuì héshì.", vi: "Nhiệt độ trong phòng giữ ở 26 độ là thích hợp nhất." }] },
      { hanzi: "差别", pinyin: "chābié", pos: "dt.", meaning: "sự khác biệt, chênh lệch", examples: [{ zh: "南方和北方的气候有很大差别。", pinyin: "Nánfāng hé běifāng de qìhòu yǒu hěn dà chābié.", vi: "Khí hậu miền Nam và miền Bắc có sự khác biệt rất lớn." }] },
      { hanzi: "厚", pinyin: "hòu", pos: "tt.", meaning: "dày", examples: [{ zh: "这本词典很厚，内容非常全面。", pinyin: "Zhè běn cídiǎn hěn hòu, nèiróng fēicháng quánmiàn.", vi: "Quyển từ điển này rất dày, nội dung vô cùng đầy đủ." }] },
      { hanzi: "寒假", pinyin: "hánjià", pos: "dt.", meaning: "kỳ nghỉ đông", examples: [{ zh: "寒假期间我打算回老家过春节。", pinyin: "Hánjià qījiān wǒ dǎsuàn huí lǎojiā guò Chūnjié.", vi: "Trong kỳ nghỉ đông tôi dự định về quê đón Tết." }] },
      { hanzi: "暖和", pinyin: "nuǎnhuo", pos: "tt./đgt.", meaning: "ấm áp, sưởi ấm", examples: [{ zh: "房间里开了空调，非常暖和。", pinyin: "Fángjiān lǐ kāile kōngtiáo, fēicháng nuǎnhuo.", vi: "Trong phòng bật điều hòa nên rất ấm áp." }] },
      { hanzi: "低于", pinyin: "dīyú", pos: "đgt.", meaning: "thấp hơn", examples: [{ zh: "今天晚上的气温会低于零度。", pinyin: "Jīntiān wǎnshang de qìwēn huì dīyú líng dù.", vi: "Nhiệt độ tối nay sẽ xuống thấp hơn không độ." }] },
      { hanzi: "摄氏度", pinyin: "shèshìdù", pos: "lượng.", meaning: "độ C (độ Celsius)", examples: [{ zh: "水在零摄氏度时会结冰。", pinyin: "Shuǐ zài líng shèshìdù shí huì jiébīng.", vi: "Nước sẽ đóng băng ở 0 độ C." }] },
      { hanzi: "受不了", pinyin: "shòubuliǎo", pos: "đgt.", meaning: "không chịu được", examples: [{ zh: "这么热的天气真让人受不了。", pinyin: "Zhème rè de tiānqì zhēn ràng rén shòubuliǎo.", vi: "Thời tiết nóng thế này thật khiến người ta không chịu nổi." }] },
      { hanzi: "举办", pinyin: "jǔbàn", pos: "đgt.", meaning: "tổ chức, tiến hành", examples: [{ zh: "学校下周将举办一次文化交流活动。", pinyin: "Xuéxiào xià zhōu jiāng jǔbàn yí cì wénhuà jiāoliú huódòng.", vi: "Tuần sau trường học sẽ tổ chức một buổi giao lưu văn hóa." }] },
      { hanzi: "各种", pinyin: "gèzhǒng", pos: "dt.", meaning: "các loại, mọi loại", examples: [{ zh: "公园里种着各种各样的植物。", pinyin: "Gōngyuán lǐ zhòngzhe gèzhǒng gèyàng de zhíwù.", vi: "Trong công viên trồng đủ các loại thực vật." }] },
      { hanzi: "植物", pinyin: "zhíwù", pos: "dt.", meaning: "thực vật, cây cối", examples: [{ zh: "绿色植物能帮我们净化空气。", pinyin: "Lǜsè zhíwù néng bāng wǒmen jìnghuà kōngqì.", vi: "Cây xanh có thể giúp chúng ta làm sạch không khí." }] },
      { hanzi: "公里", pinyin: "gōnglǐ", pos: "lượng.", meaning: "ki-lô-mét (km)", examples: [{ zh: "从市区到机场大约三十公里。", pinyin: "Cóng shìqū dào jīchǎng dàyuē sānshí gōnglǐ.", vi: "Từ nội thành ra sân bay khoảng 30 km." }] },
      { hanzi: "气候", pinyin: "qìhòu", pos: "dt.", meaning: "khí hậu", examples: [{ zh: "这里的气候一年四季都很温和。", pinyin: "Zhèlǐ de qìhòu yì nián sìjì dōu hěn wēnhé.", vi: "Khí hậu ở đây bốn mùa quanh năm đều rất ôn hòa." }] },
      { hanzi: "而", pinyin: "ér", pos: "liên.", meaning: "nhưng, mà, và", examples: [{ zh: "北方冬天干燥，而南方比较湿润。", pinyin: "Běifāng dōngtiān gānzào, ér nánfāng bǐjiào shīrùn.", vi: "Mùa đông miền Bắc khô hanh, còn miền Nam tương đối ẩm ướt." }] },
      { hanzi: "此外", pinyin: "cǐwài", pos: "liên.", meaning: "ngoài ra", examples: [{ zh: "他会说中文，此外还会一点儿法语。", pinyin: "Tā huì shuō Zhōngwén, cǐwài hái huì yìdiǎnr Fǎyǔ.", vi: "Anh ấy biết nói tiếng Trung, ngoài ra còn biết một chút tiếng Pháp." }] },
      { hanzi: "方言", pinyin: "fāngyán", pos: "dt.", meaning: "phương ngữ, tiếng địa phương", examples: [{ zh: "中国的方言很多，有时候不太好懂。", pinyin: "Zhōngguó de fāngyán hěn duō, yǒushíhou bú tài hǎodǒng.", vi: "Phương ngữ Trung Quốc rất nhiều, đôi khi không dễ hiểu lắm." }] },
      { hanzi: "普通话", pinyin: "pǔtōnghuà", pos: "dt.", meaning: "tiếng phổ thông (Trung Quốc)", examples: [{ zh: "大家都说普通话，交流起来就方便多了。", pinyin: "Dàjiā dōu shuō pǔtōnghuà, jiāoliú qǐlái jiù fāngbiàn duō le.", vi: "Mọi người đều nói tiếng phổ thông thì giao tiếp sẽ thuận tiện hơn nhiều." }] },
      { hanzi: "较", pinyin: "jiào", pos: "phó.", meaning: "khá, tương đối", examples: [{ zh: "今年的冬天比往年较冷一些。", pinyin: "Jīnnián de dōngtiān bǐ wǎngnián jiào lěng yìxiē.", vi: "Mùa đông năm nay tương đối lạnh hơn mọi năm một chút." }] },
      { hanzi: "使用", pinyin: "shǐyòng", pos: "đgt.", meaning: "sử dụng, dùng", examples: [{ zh: "请正确使用办公室里的设备。", pinyin: "Qǐng zhèngquè shǐyòng bàngōngshì lǐ de shèbèi.", vi: "Xin hãy sử dụng đúng cách các thiết bị trong văn phòng." }] },
      { hanzi: "引起", pinyin: "yǐnqǐ", pos: "đgt.", meaning: "gây ra, dẫn đến", examples: [{ zh: "语言不通有时候会引起不必要的误会。", pinyin: "Yǔyán bù tōng yǒushíhou huì yǐnqǐ bú bìyào de wùhuì.", vi: "Bất đồng ngôn ngữ đôi khi sẽ gây ra những hiểu lầm không đáng có." }] },
      { hanzi: "误会", pinyin: "wùhuì", pos: "dt./đgt.", meaning: "sự hiểu lầm, hiểu lầm", examples: [{ zh: "你误会我的意思了，我不是那个意思。", pinyin: "Nǐ wùhuì wǒ de yìsi le, wǒ bú shì nàge yìsi.", vi: "Bạn hiểu lầm ý của tôi rồi, ý tôi không phải như vậy." }] },
      { hanzi: "亲爱", pinyin: "qīn'ài", pos: "tt.", meaning: "thân mến, thân yêu", examples: [{ zh: "亲爱的朋友们，欢迎来到我的家乡！", pinyin: "Qīn'ài de péngyoumen, huānyíng láidào wǒ de jiāxiāng!", vi: "Các bạn thân mến, chào mừng đến với quê hương của tôi!" }] },
      { hanzi: "再次", pinyin: "zàicì", pos: "phó.", meaning: "một lần nữa, lại lần nữa", examples: [{ zh: "再次感谢大家对我们的支持！", pinyin: "Zàicì gǎnxiè dàjiā duì wǒmen de zhīchí!", vi: "Một lần nữa xin cảm ơn sự ủng hộ của mọi người dành cho chúng tôi!" }] },
      { hanzi: "开展", pinyin: "kāizhǎn", pos: "đgt.", meaning: "triển khai, phát động", examples: [{ zh: "学校正在开展绿色环保活动。", pinyin: "Xuéxiào zhèngzài kāizhǎn lǜsè huánbǎo huódòng.", vi: "Nhà trường đang triển khai hoạt động sống xanh bảo vệ môi trường." }] },
      { hanzi: "绿色", pinyin: "lǜsè", pos: "tt.", meaning: "xanh, thân thiện với môi trường", examples: [{ zh: "我们提倡绿色出行，少开私家车。", pinyin: "Wǒmen tíchàng lǜsè chūxíng, shǎo kāi sījiāchē.", vi: "Chúng tôi khuyến khích đi lại xanh, hạn chế lái xe cá nhân." }] },
      { hanzi: "环保", pinyin: "huánbǎo", pos: "dt./tt.", meaning: "bảo vệ môi trường", examples: [{ zh: "使用环保袋能减少塑料垃圾。", pinyin: "Shǐyòng huánbǎodài néng jiǎnshǎo sùliào lājī.", vi: "Dùng túi thân thiện môi trường giúp giảm rác thải nhựa." }] },
      { hanzi: "拒绝", pinyin: "jùjué", pos: "đgt.", meaning: "từ chối, cự tuyệt", examples: [{ zh: "为了环保，我们要拒绝使用一次性筷子。", pinyin: "Wèile huánbǎo, wǒmen yào jùjué shǐyòng yícìxìng kuàizi.", vi: "Vì bảo vệ môi trường, chúng ta nên từ chối dùng đũa dùng một lần." }] },
      { hanzi: "浪费", pinyin: "làngfèi", pos: "đgt.", meaning: "lãng phí", examples: [{ zh: "不要浪费食物，吃多少点多少。", pinyin: "Búyào làngfèi shíwù, chī duōshao diǎn duōshao.", vi: "Đừng lãng phí thức ăn, ăn bao nhiêu gọi bấy nhiêu." }] },
      { hanzi: "节约", pinyin: "jiéyuē", pos: "đgt.", meaning: "tiết kiệm", examples: [{ zh: "我们要养成节约用水用电的好习惯。", pinyin: "Wǒmen yào yǎngchéng jiéyuē yòngshuǐ yòngdiàn de hǎo xíguàn.", vi: "Chúng ta cần rèn luyện thói quen tốt tiết kiệm điện nước." }] },
      { hanzi: "资源", pinyin: "zīyuán", pos: "dt.", meaning: "tài nguyên", examples: [{ zh: "水是地球上非常宝贵的自然资源。", pinyin: "Shuǐ shì dìqiú shàng fēicháng bǎoguì de zìrán zīyuán.", vi: "Nước là nguồn tài nguyên thiên nhiên vô cùng quý giá trên Trái Đất." }] },
      { hanzi: "光", pinyin: "guāng", pos: "tt.", meaning: "sạch, hết, không còn gì", examples: [{ zh: "今天桌上的菜被大家吃光了。", pinyin: "Jīntiān zhuō shàng de cài bèi dàjiā chīguāng le.", vi: "Thức ăn trên bàn hôm nay đã bị mọi người ăn sạch hết rồi." }] },
      { hanzi: "垃圾", pinyin: "lājī", pos: "dt.", meaning: "rác, rác thải", examples: [{ zh: "请把垃圾扔进垃圾桶里。", pinyin: "Qǐng bǎ lājī rēng jìn lājītǒng lǐ.", vi: "Xin hãy vứt rác vào trong thùng rác." }] },
      { hanzi: "分类", pinyin: "fēnlèi", pos: "đgt.", meaning: "phân loại", examples: [{ zh: "垃圾分类有利于资源的回收利用。", pinyin: "Lājī fēnlèi yǒulìyú zīyuán de huíshōu lìyòng.", vi: "Phân loại rác có lợi cho việc tái chế và sử dụng tài nguyên." }] },
      { hanzi: "日常", pinyin: "rìcháng", pos: "tt.", meaning: "thường ngày, hằng ngày", examples: [{ zh: "我们要在日常生活中坚持环保。", pinyin: "Wǒmen yào zài rìcháng shēnghuó zhōng jiānchí huánbǎo.", vi: "Chúng ta cần kiên trì bảo vệ môi trường trong cuộc sống thường ngày." }] },
    ],
    passages: [
      {
        id: "hsk4-l10-p1",
        title: "Bài khóa 1 (课文 1 — Trang 108): Miền Nam không hiểu cái lạnh miền Bắc",
        page: "108",
        context: "南方人不知道北方的冬天有多冷",
        contextVi: "Người miền Nam không biết mùa đông miền Bắc lạnh đến mức nào",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "零下二十几度",
            pinyin: "língxià èrshí jǐ dù",
            vi: "Chàng trai từ Quảng Châu đi công tác Cáp Nhĩ Tân bị rét cóng vì nhiệt độ xuống tới âm hơn 20 độ (-20°C). Lời khuyên: mùa đông đến miền Bắc (nhất là Đông Bắc) phải xem trước thời tiết và mặc áo dày.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "零下二十几度 — Âm hơn hai mươi độ",
          },
          {
            question: "Câu hỏi (2)",
            answer: "C",
            answerText: "南方人不知道北方的冬天有多冷 — Người miền Nam không biết mùa đông miền Bắc lạnh thế nào",
          },
        ],
      },
      {
        id: "hsk4-l10-p2",
        title: "Bài khóa 2 (课文 2 — Trang 110–111): Kế hoạch nghỉ đông & Cụm từ “有的是”",
        page: "110–111",
        context: "有的是",
        contextVi: "Cụm từ nhấn mạnh số lượng rất nhiều, dồi dào",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "我有的是厚衣服。",
            pinyin: "Wǒ yǒudeshì hòu yīfu.",
            vi: "Bạch Gia Nguyệt định đến Quảng Châu ăn Tết, ngắm hoa; Trần Thiên Trung định đến Cáp Nhĩ Tân ngắm tuyết. Ngữ pháp “有的是” nhấn mạnh số lượng rất nhiều, dồi dào (ví dụ: 我有的是厚衣服).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "A",
            answerText: "去广州看花 — Đi Quảng Châu ngắm hoa",
          },
          {
            question: "Câu hỏi (2)",
            answer: "B",
            answerText: "受不了那里的气温 — Không chịu được nhiệt độ ở đó",
          },
        ],
      },
      {
        id: "hsk4-l10-p3",
        title: "Bài khóa 3 (课文 3 — Trang 113): Quảng Châu vs. Cáp Nhĩ Tân & Tiếng phổ thông",
        page: "113",
        context: "“花城”与“冰城”",
        contextVi: "“Thành phố Hoa” và “Thành phố Băng”",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "三千多公里",
            pinyin: "sānqiān duō gōnglǐ",
            vi: "Cách nhau hơn 3.000 km: Quảng Châu (“花城”) ấm áp; Cáp Nhĩ Tân (“冰城”) mùa đông dài (tháng 10 đến tháng 3–4 năm sau), nhiều băng tuyết. Phương ngữ Cáp Nhĩ Tân giống tiếng phổ thông hơn Quảng Châu; người Trung Quốc học tiếng phổ thông từ nhỏ để giao tiếp thuận lợi, tránh hiểu lầm.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi (1)",
            answer: "B",
            answerText: "三千多公里 — Hơn ba nghìn ki-lô-mét",
          },
          {
            question: "Câu hỏi (2)",
            answer: "D",
            answerText: "哈尔滨冬天经常下雪 — Mùa đông Cáp Nhĩ Tân thường xuyên có tuyết rơi",
          },
        ],
      },
      {
        id: "hsk4-l10-p4",
        title: "Thông báo hoạt động (Trang 115): “绿色生活” (Sống xanh)",
        page: "115",
        context: "绿色生活",
        contextVi: "Sống xanh",
        lines: [
          {
            speaker: "Nội dung",
            hanzi: "绿色出行 · 拒绝浪费 · 垃圾分类",
            pinyin: "Lǜsè chūxíng · Jùjué làngfèi · Lājī fēnlèi",
            vi: "Gồm 3 nội dung chính: (1) 绿色出行 (Di chuyển xanh: gần đi bộ/xe đạp, xa đi xe buýt/tàu điện ngầm); (2) 拒绝浪费 (Từ chối lãng phí: tiết kiệm tài nguyên, dùng nước nhiều lần, tắt đèn khi đi, ăn sạch đĩa “光盘”); (3) 垃圾分类 (Phân loại rác: học kiến thức và phân loại rác từ việc nhỏ).",
          },
        ],
        questions: [],
      },
    ],
  },
  {
    id: "hsk4-lesson-11",
    name: "Bài 11: 活到老学到老 (Trang 002–009)",
    cn: "第十一课 · 活到老学到老",
    words: [
      { hanzi: "老年", pinyin: "lǎonián", pos: "dt.", meaning: "tuổi già, người già", examples: [{ zh: "许多老年人退休后依然坚持学习新知识。", pinyin: "Xǔduō lǎoniánrén tuìxiū hòu yīrán jiānchí xuéxí xīn zhīshi.", vi: "Nhiều người cao tuổi sau khi nghỉ hưu vẫn kiên trì học kiến thức mới." }] },
      { hanzi: "散步", pinyin: "sànbù", pos: "đgt.", meaning: "đi dạo, tản bộ", examples: [{ zh: "晚饭后爷爷喜欢去公园散步。", pinyin: "Wǎnfàn hòu yéye xǐhuan qù gōngyuán sànbù.", vi: "Sau bữa tối ông nội thích ra công viên đi dạo." }] },
      { hanzi: "丰富", pinyin: "fēngfù", pos: "tt.", meaning: "phong phú", examples: [{ zh: "读书让我们的业余生活更加丰富。", pinyin: "Dúshū ràng wǒmen de yèyú shēnghuó gèngjiā fēngfù.", vi: "Đọc sách giúp đời sống tinh thần lúc rảnh rỗi của chúng ta thêm phong phú." }] },
      { hanzi: "羡慕", pinyin: "xiànmù", pos: "đgt.", meaning: "ngưỡng mộ", examples: [{ zh: "大家都很羡慕他流利的汉语口语。", pinyin: "Dàjiā dōu hěn xiànmù tā liúlì de Hànyǔ kǒuyǔ.", vi: "Mọi người đều rất ngưỡng mộ khả năng nói tiếng Trung lưu loát của anh ấy." }] },
      { hanzi: "即使", pinyin: "jíshǐ", pos: "liên.", meaning: "ngay cả, dù cho", examples: [{ zh: "即使工作再忙，也要每天抽时间运动。", pinyin: "Jíshǐ gōngzuò zài máng, yě yào měitiān chōu shíjiān yùndòng.", vi: "Dù công việc có bận đến mấy cũng nên dành thời gian vận động mỗi ngày." }] },
      { hanzi: "活", pinyin: "huó", pos: "đgt./tt./dt.", meaning: "sống; sinh động; việc", examples: [{ zh: "常言道：“活到老，学到老。”", pinyin: "Chángyán dào: “Huó dào lǎo, xué dào lǎo.”", vi: "Tục ngữ có câu: “Sống đến già, học đến già.”" }] },
      { hanzi: "继续", pinyin: "jìxù", pos: "đgt.", meaning: "tiếp tục", examples: [{ zh: "休息十分钟后，我们继续上课。", pinyin: "Xiūxi shí fēnzhōng hòu, wǒmen jìxù shàngkè.", vi: "Nghỉ mười phút xong chúng ta tiếp tục học." }] },
      { hanzi: "网友", pinyin: "wǎngyǒu", pos: "dt.", meaning: "bạn trên mạng, cư dân mạng", examples: [{ zh: "很多网友在视频下面留言讨论。", pinyin: "Hěn duō wǎngyǒu zài shìpín xiàmiàn liúyán tǎolùn.", vi: "Rất nhiều cư dân mạng để lại bình luận thảo luận bên dưới video." }] },
      { hanzi: "无聊", pinyin: "wúliáo", pos: "tt.", meaning: "nhàm chán, vô vị, tẻ nhạt", examples: [{ zh: "周末一个人在家有时候会觉得无聊。", pinyin: "Zhōumò yí gè rén zài jiā yǒushíhou huì juéde wúliáo.", vi: "Cuối tuần ở nhà một mình đôi khi sẽ thấy buồn chán." }] },
      { hanzi: "太极拳", pinyin: "Tàijíquán", pos: "dtr.", meaning: "Thái Cực Quyền", examples: [{ zh: "每天早上公园里都有很多老人打太极拳。", pinyin: "Měitiān zǎoshang gōngyuán lǐ dōu yǒu hěn duō lǎorén dǎ Tàijíquán.", vi: "Mỗi buổi sáng trong công viên đều có rất nhiều cụ già tập Thái Cực Quyền." }] },
      { hanzi: "数字", pinyin: "shùzì", pos: "tt./dt.", meaning: "kĩ thuật số; chữ số", examples: [{ zh: "数字课堂让学生随时都能复习课程。", pinyin: "Shùzì kètáng ràng xuésheng suíshí dōu néng fùxí kèchéng.", vi: "Lớp học kĩ thuật số giúp học sinh có thể ôn bài bất cứ lúc nào." }] },
      { hanzi: "点名", pinyin: "diǎnmíng", pos: "đgt.", meaning: "điểm danh", examples: [{ zh: "上课前老师先用手机软件点名。", pinyin: "Shàngkè qián lǎoshī xiān yòng shǒujī ruǎnjiàn diǎnmíng.", vi: "Trước giờ học thầy giáo điểm danh bằng phần mềm điện thoại." }] },
      { hanzi: "教授", pinyin: "jiàoshòu", pos: "dt.", meaning: "giáo sư", examples: [{ zh: "这位大学教授讲课非常生动有趣。", pinyin: "Zhè wèi dàxué jiàoshòu jiǎngkè fēicháng shēngdòng yǒuqù.", vi: "Vị giáo sư đại học này giảng bài vô cùng sinh động và thú vị." }] },
      { hanzi: "线上", pinyin: "xiànshàng", pos: "dt.", meaning: "trực tuyến", examples: [{ zh: "你可以通过线上平台参加这次讲座。", pinyin: "Nǐ kěyǐ tōngguò xiànshàng píngtái cānjiā zhè cì jiǎngzuò.", vi: "Bạn có thể tham gia buổi tọa đàm này qua nền tảng trực tuyến." }] },
      { hanzi: "线下", pinyin: "xiànxià", pos: "dt.", meaning: "trực tiếp, ngoại tuyến", examples: [{ zh: "这门课结合了线上自学和线下讨论。", pinyin: "Zhè mén kè jiéhéle xiànshàng zìxué hé xiànxià tǎolùn.", vi: "Môn học này kết hợp giữa tự học trực tuyến và thảo luận trực tiếp." }] },
      { hanzi: "视频", pinyin: "shìpín", pos: "dt.", meaning: "video", examples: [{ zh: "没听懂的地方可以看教学视频再学一遍。", pinyin: "Méi tīngdǒng de dìfang kěyǐ kàn jiàoxué shìpín zài xué yí biàn.", vi: "Chỗ nào chưa hiểu có thể xem lại video bài giảng lần nữa." }] },
      { hanzi: "记录", pinyin: "jìlù", pos: "dt.", meaning: "bản ghi, biên bản, thư kí, kỉ lục", examples: [{ zh: "系统会自动保存大家的学习记录。", pinyin: "Xìtǒng huì zìdòng bǎocún dàjiā de xuéxí jìlù.", vi: "Hệ thống sẽ tự động lưu lại lịch sử học tập của mọi người." }] },
      { hanzi: "资料", pinyin: "zīliào", pos: "dt.", meaning: "tư liệu, tài liệu", examples: [{ zh: "老师把复习资料上传到了班级群里。", pinyin: "Lǎoshī bǎ fùxí zīliào shàngchuán dàole bānjí qún lǐ.", vi: "Thầy giáo đã tải tài liệu ôn tập lên nhóm lớp." }] },
      { hanzi: "自学", pinyin: "zìxué", pos: "đgt.", meaning: "tự học", examples: [{ zh: "他通过网上的免费课程自学编程。", pinyin: "Tā tōngguò wǎngshàng de miǎnfèi kèchéng zìxué biānchéng.", vi: "Anh ấy tự học lập trình qua các khóa học miễn phí trên mạng." }] },
      { hanzi: "口语", pinyin: "kǒuyǔ", pos: "dt.", meaning: "khẩu ngữ, môn nói", examples: [{ zh: "多跟中国人聊天儿能快速提高口语水平。", pinyin: "Duō gēn Zhōngguórén liáotiānr néng kuàisù tígāo kǒuyǔ shuǐpíng.", vi: "Trò chuyện nhiều với người Trung Quốc giúp nâng cao trình độ khẩu ngữ nhanh chóng." }] },
      { hanzi: "科技", pinyin: "kējì", pos: "dt.", meaning: "khoa học kĩ thuật", examples: [{ zh: "现代科技给教育带来了巨大的变化。", pinyin: "Xiàndài kējì gěi jiàoyù dàiláile jùdà de biànhuà.", vi: "Khoa học kĩ thuật hiện đại mang lại thay đổi to lớn cho giáo dục." }] },
      { hanzi: "获取", pinyin: "huòqǔ", pos: "đgt.", meaning: "thu được, lấy được, nắm bắt", examples: [{ zh: "互联网让我们获取知识变得更加容易。", pinyin: "Hùliánwǎng ràng wǒmen huòqǔ zhīshi biàn de gèngjiā róngyì.", vi: "Internet giúp việc tiếp nhận tri thức của chúng ta trở nên dễ dàng hơn." }] },
      { hanzi: "礼貌", pinyin: "lǐmào", pos: "dt./tt.", meaning: "lễ phép; lịch sự", examples: [{ zh: "这孩子从小就很有礼貌，见人就问好。", pinyin: "Zhè háizi cóngxiǎo jiù hěn yǒu lǐmào, jiàn rén jiù wènhǎo.", vi: "Đứa bé này từ nhỏ đã rất lễ phép, gặp ai cũng chào hỏi." }] },
      { hanzi: "打招呼", pinyin: "dǎ zhāohu", pos: "đgt.", meaning: "chào hỏi", examples: [{ zh: "早上遇到邻居时，他总是热情地打招呼。", pinyin: "Zǎoshang yùdào línjū shí, tā zǒngshì rèqíng de dǎ zhāohu.", vi: "Buổi sáng gặp hàng xóm, anh ấy luôn nhiệt tình chào hỏi." }] },
      { hanzi: "家长", pinyin: "jiāzhǎng", pos: "dt.", meaning: "phụ huynh", examples: [{ zh: "学校明天下午要开一次家长会。", pinyin: "Xuéxiào míngtiān xiàwǔ yào kāi yí cì jiāzhǎnghuì.", vi: "Chiều mai nhà trường sẽ tổ chức họp phụ huynh." }] },
      { hanzi: "成功", pinyin: "chénggōng", pos: "tt./đgt.", meaning: "thành công", examples: [{ zh: "坚持不懈是取得成功的关键。", pinyin: "Jiānchí búxiè shì qǔdé chénggōng de guānjiàn.", vi: "Kiên trì bền bỉ là chìa khóa để đạt được thành công." }] },
      { hanzi: "分数", pinyin: "fēnshù", pos: "dt.", meaning: "điểm số", examples: [{ zh: "教育孩子不能只看重考试分数。", pinyin: "Jiàoyù háizi bù néng zhǐ kànzhòng kǎoshì fēnshù.", vi: "Giáo dục con cái không thể chỉ coi trọng điểm số thi cử." }] },
      { hanzi: "目的", pinyin: "mùdì", pos: "dt.", meaning: "mục đích", examples: [{ zh: "学习的目的在于运用到实际生活中。", pinyin: "Xuéxí de mùdì zàiyú yùnyòng dào shíjì shēnghuó zhōng.", vi: "Mục đích của việc học nằm ở chỗ vận dụng vào đời sống thực tế." }] },
      { hanzi: "养成", pinyin: "yǎngchéng", pos: "đgt.", meaning: "hình thành, nuôi dưỡng", examples: [{ zh: "从小养成爱读书的好习惯非常重要。", pinyin: "Cóngxiǎo yǎngchéng ài dúshū de hǎo xíguàn fēicháng zhòngyào.", vi: "Hình thành thói quen tốt yêu đọc sách từ nhỏ là vô cùng quan trọng." }] },
      { hanzi: "留", pinyin: "liú", pos: "đgt.", meaning: "giữ lại, để lại, lưu", examples: [{ zh: "老师今天只留了一点儿课后作业。", pinyin: "Lǎoshī jīntiān zhǐ liúle yìdiǎnr kèhòu zuòyè.", vi: "Hôm nay cô giáo chỉ giao lại một ít bài tập về nhà." }] },
      { hanzi: "做法", pinyin: "zuòfǎ", pos: "dt.", meaning: "cách làm", examples: [{ zh: "大家都非常赞成王老师的这种做法。", pinyin: "Dàjiā dōu fēicháng zànchéng Wáng lǎoshī de zhè zhǒng zuòfǎ.", vi: "Mọi người đều rất tán thành cách làm này của thầy Vương." }] },
      { hanzi: "棒", pinyin: "bàng", pos: "tt.", meaning: "tuyệt vời, xuất sắc, giỏi", examples: [{ zh: "你这次演讲表现得太棒了！", pinyin: "Nǐ zhè cì yǎnjiǎng biǎoxiàn de tài bàng le!", vi: "Bài thuyết trình lần này của bạn thể hiện tuyệt vời quá!" }] },
      { hanzi: "一生", pinyin: "yìshēng", pos: "dt.", meaning: "cả đời, suốt đời", examples: [{ zh: "良好的阅读习惯能让人受益一生。", pinyin: "Liánghǎo de yuèdú xíguàn néng ràng rén shòuyì yìshēng.", vi: "Thói quen đọc sách tốt có thể giúp con người hưởng lợi suốt đời." }] },
      { hanzi: "快速", pinyin: "kuàisù", pos: "tt.", meaning: "nhanh chóng, tốc độ cao", examples: [{ zh: "社会正在快速发展，我们也要不断学习。", pinyin: "Shèhuì zhèngzài kuàisù fāzhǎn, wǒmen yě yào búduàn xuéxí.", vi: "Xã hội đang phát triển nhanh chóng, chúng ta cũng phải không ngừng học hỏi." }] },
      { hanzi: "优秀", pinyin: "yōuxiù", pos: "tt.", meaning: "giỏi, ưu tú, xuất sắc", examples: [{ zh: "她是一位非常优秀的青年律师。", pinyin: "Tā shì yí wèi fēicháng yōuxiù de qīngnián lǜshī.", vi: "Cô ấy là một luật sư trẻ vô cùng xuất sắc." }] },
      { hanzi: "律师", pinyin: "lǜshī", pos: "dt.", meaning: "luật sư", examples: [{ zh: "遇到法律问题可以向专业律师咨询。", pinyin: "Yùdào fǎlǜ wèntí kěyǐ xiàng zhuānyè lǜshī zīxún.", vi: "Gặp vấn đề pháp lý có thể tham vấn luật sư chuyên nghiệp." }] },
      { hanzi: "仍", pinyin: "réng", pos: "phó.", meaning: "vẫn", examples: [{ zh: "虽然已经七十多岁了，爷爷仍每天坚持读书。", pinyin: "Suīrán yǐjīng qīshí duō suì le, yéye réng měitiān jiānchí dúshū.", vi: "Tuy đã hơn 70 tuổi, ông nội vẫn kiên trì đọc sách mỗi ngày." }] },
      { hanzi: "准时", pinyin: "zhǔnshí", pos: "tt.", meaning: "đúng giờ", examples: [{ zh: "他每天早上八点准时到教室上课。", pinyin: "Tā měitiān zǎoshang bā diǎn zhǔnshí dào jiàoshì shàngkè.", vi: "Mỗi sáng 8 giờ anh ấy đều đến lớp học đúng giờ." }] },
      { hanzi: "网页", pinyin: "wǎngyè", pos: "dt.", meaning: "trang web", examples: [{ zh: "爷爷正在跟着教程学习制作网页。", pinyin: "Yéye zhèngzài gēnzhe jiàochéng xuéxí zhìzuò wǎngyè.", vi: "Ông nội đang học làm trang web theo tài liệu hướng dẫn." }] },
      { hanzi: "弹", pinyin: "tán", pos: "đgt.", meaning: "gảy, chơi (đàn)", examples: [{ zh: "妹妹从六岁起就开始学习弹钢琴。", pinyin: "Mèimei cóng liù suì qǐ jiù kāishǐ xuéxí tán gāngqín.", vi: "Em gái bắt đầu học chơi đàn piano từ năm lên sáu." }] },
      { hanzi: "钢琴", pinyin: "gāngqín", pos: "dt.", meaning: "đàn piano", examples: [{ zh: "这首钢琴曲听起来非常优美。", pinyin: "Zhè shǒu gāngqínqǔ tīng qǐlái fēicháng yōuměi.", vi: "Bản nhạc piano này nghe thật du dương." }] },
      { hanzi: "重新", pinyin: "chóngxīn", pos: "phó.", meaning: "lại, làm lại", examples: [{ zh: "没关系，写错了我们可以重新开始。", pinyin: "Méi guānxi, xiě cuò le wǒmen kěyǐ chóngxīn kāishǐ.", vi: "Không sao đâu, viết sai rồi chúng ta có thể bắt đầu lại." }] },
      { hanzi: "孔子", pinyin: "Kǒngzǐ", pos: "dtr.", meaning: "Khổng Tử", examples: [{ zh: "孔子是中国古代著名的思想家和教育家。", pinyin: "Kǒngzǐ shì Zhōngguó gǔdài zhùmíng de sīxiǎngjiā hé jiàoyùjiā.", vi: "Khổng Tử là nhà tư tưởng và nhà giáo dục nổi tiếng thời cổ đại Trung Quốc." }] },
    ],
    passages: [
      {
        id: "hsk4-l11-p1",
        title: "Bài khóa 1 (课文 1 — Trang 002): Đời sống học tập tuổi già",
        page: "002",
        context: "老年班学电脑",
        contextVi: "Người cao tuổi học máy tính ở lớp người già",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "活到老，学到老",
            pinyin: "Huó dào lǎo, xué dào lǎo",
            vi: "Người già ở công viên tập thể dục, đánh Thái Cực Quyền, tán gẫu; ông nội của Lý Văn đi học máy tính ở lớp dành cho người cao tuổi để cuộc sống thêm phong phú và không nhàm chán.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l11-p2",
        title: "Bài khóa 2 (课文 2 — Trang 004): Lớp học kĩ thuật số",
        page: "004",
        context: "数字化课堂与线上自学",
        contextVi: "Lớp học số hóa và tự học trực tuyến",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "线上视频与学习资料",
            pinyin: "Xiànshàng shìpín yǔ xuéxí zīliào",
            vi: "Lớp học số điểm danh bằng hình ảnh, có video ghi lại để xem lại, tự học và tra cứu tài liệu trên mạng thuận tiện hơn nhiều.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l11-p3",
        title: "Bài khóa 3 (课文 3 — Trang 006): Thay đổi quan niệm giáo dục con cái",
        page: "006",
        context: "养成良好的习惯",
        contextVi: "Rèn luyện thói quen tốt thay vì chỉ ép điểm số",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "不是只看分数，而是养成好习惯",
            pinyin: "Bú shì zhǐ kàn fēnshù, érshì yǎngchéng hǎo xíguàn",
            vi: "Vợ chồng Vương Nhất Tuyết thay đổi quan niệm giáo dục: từ chỗ ép điểm số chuyển sang giúp con hình thành thói quen tốt, tích cực vận động và đọc sách.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l11-p4",
        title: "Bài khóa 4 (课文 4 — Trang 008) & Ngữ pháp trọng tâm Bài 11",
        page: "008–009",
        context: "学而不厌 · 终身学习",
        contextVi: "Học không biết chán — Học tập suốt đời",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "学而不厌",
            pinyin: "Xué ér bú yàn",
            vi: "“学而不厌” (Khổng Tử, hơn 2.000 năm trước): luật sư vẫn không ngừng học luật mới, ông nội hơn 70 tuổi vẫn học làm trang web và chơi đàn piano.",
          },
          {
            speaker: "Ngữ pháp",
            hanzi: "就是……，也…… ｜ 不是……，而是…… ｜ 就是说",
            pinyin: "jiùshì..., yě... | bú shì..., érshì... | jiùshì shuō",
            vi: "Điểm ngữ pháp trọng tâm: (1) Câu ghép nhượng bộ “就是……，也……” (Dù cho..., cũng...); (2) Câu ghép đẳng lập “不是……，而是……” (Không phải..., mà là...); (3) Cụm từ cố định “就是说” (Có nghĩa là / nói cách khác).",
          },
        ],
        questions: [],
      },
    ],
  },
  {
    id: "hsk4-lesson-12",
    name: "Bài 12: 幸福的家庭 (Trang 014–021)",
    cn: "第十二课 · 幸福的家庭",
    words: [
      { hanzi: "毛衣", pinyin: "máoyī", pos: "dt.", meaning: "áo len", examples: [{ zh: "冬天快到了，我想给妈妈买一件新毛衣。", pinyin: "Dōngtiān kuài dào le, wǒ xiǎng gěi māma mǎi yí jiàn xīn máoyī.", vi: "Mùa đông sắp đến rồi, tôi muốn mua cho mẹ một chiếc áo len mới." }] },
      { hanzi: "样子", pinyin: "yàngzi", pos: "dt.", meaning: "kiểu dáng", examples: [{ zh: "这件毛衣的样子既好看又时尚。", pinyin: "Zhè jiàn máoyī de yàngzi jì hǎokàn yòu shíshàng.", vi: "Kiểu dáng chiếc áo len này vừa đẹp vừa thời trang." }] },
      { hanzi: "适合", pinyin: "shìhé", pos: "đgt.", meaning: "phù hợp, hợp", examples: [{ zh: "这种柔和的颜色非常适合老年人穿。", pinyin: "Zhè zhǒng róuhé de yánsè fēicháng shìhé lǎoniánrén chuān.", vi: "Màu sắc dịu nhẹ này rất hợp cho người lớn tuổi mặc." }] },
      { hanzi: "售货员", pinyin: "shòuhuòyuán", pos: "dt.", meaning: "nhân viên bán hàng", examples: [{ zh: "售货员热情地帮我挑选合适的尺码。", pinyin: "Shòuhuòyuán rèqíng de bāng wǒ tiāoxuǎn héshì de chǐmǎ.", vi: "Nhân viên bán hàng nhiệt tình giúp tôi chọn kích cỡ phù hợp." }] },
      { hanzi: "质量", pinyin: "zhìliàng", pos: "dt.", meaning: "chất lượng", examples: [{ zh: "这个牌子的衣服质量一直很不错。", pinyin: "Zhège páizi de yīfu zhìliàng yìzhí hěn búcuò.", vi: "Quần áo của thương hiệu này chất lượng trước nay đều rất tốt." }] },
      { hanzi: "强", pinyin: "qiáng", pos: "tt.", meaning: "hơn, mạnh", examples: [{ zh: "这件毛衣的质量比那件强多了。", pinyin: "Zhè jiàn máoyī de zhìliàng bǐ nà jiàn qiáng duō le.", vi: "Chất lượng chiếc áo len này tốt hơn chiếc kia nhiều." }] },
      { hanzi: "年底", pinyin: "niándǐ", pos: "dt.", meaning: "cuối năm", examples: [{ zh: "每到年底，各大商场都会打折促销。", pinyin: "Měi dào niándǐ, gè dà shāngchǎng dōu huì dǎzhé cùxiāo.", vi: "Mỗi dịp cuối năm, các trung tâm thương mại lớn đều giảm giá khuyến mãi." }] },
      { hanzi: "全", pinyin: "quán", pos: "tt./phó.", meaning: "toàn bộ; hoàn toàn", examples: [{ zh: "今天全场商品一律七折优惠。", pinyin: "Jīntiān quánchǎng shāngpǐn yílǜ qī zhé yōuhuì.", vi: "Hôm nay toàn bộ sản phẩm tại cửa hàng đều ưu đãi giảm còn 70%." }] },
      { hanzi: "打折", pinyin: "dǎzhé", pos: "đgt.", meaning: "giảm giá", examples: [{ zh: "趁着商场打折买冬装特别划算。", pinyin: "Chènzhe shāngchǎng dǎzhé mǎi dōngzhuāng tèbié huásuàn.", vi: "Tranh thủ lúc trung tâm thương mại giảm giá mua đồ đông rất hời." }] },
      { hanzi: "值", pinyin: "zhí", pos: "tt./đgt.", meaning: "đáng giá; có giá trị", examples: [{ zh: "花三百块钱买这件羊毛衫真的很值。", pinyin: "Huā sānbǎi kuài qián mǎi zhè jiàn yángmáoshān zhēn de hěn zhí.", vi: "Bỏ ba trăm tệ mua chiếc áo len lông cừu này thật sự rất đáng tiền." }] },
      { hanzi: "估计", pinyin: "gūjì", pos: "đgt.", meaning: "đoán", examples: [{ zh: "我估计妈妈一定会喜欢这件礼物。", pinyin: "Wǒ gūjì māma yídìng huì xǐhuan zhè jiàn lǐwù.", vi: "Tôi đoán chắc chắn mẹ sẽ thích món quà này." }] },
      { hanzi: "期", pinyin: "qī", pos: "lượng.", meaning: "kì, buổi (dùng cho việc theo đợt)", examples: [{ zh: "爷爷报名参加了这一期的老年大学。", pinyin: "Yéye bàomíng cānjiāle zhè yì qī de lǎonián dàxué.", vi: "Ông nội đã đăng ký tham gia khóa này của trường đại học người cao tuổi." }] },
      { hanzi: "听力", pinyin: "tīnglì", pos: "dt.", meaning: "thính lực, nghe, môn nghe", examples: [{ zh: "年纪大了，老人的听力难免会下降。", pinyin: "Niánjì dà le, lǎorén de tīnglì nánmiǎn huì xiàjiàng.", vi: "Tuổi cao rồi, thính lực của người già khó tránh khỏi bị suy giảm." }] },
      { hanzi: "烦", pinyin: "fán", pos: "tt./đgt.", meaning: "chán; phiền", examples: [{ zh: "遇到小事不要心烦，慢慢解决就好。", pinyin: "Yùdào xiǎoshì búyào xīnfán, mànman jiějué jiù hǎo.", vi: "Gặp chuyện nhỏ đừng phiền lòng, cứ từ từ giải quyết là được." }] },
      { hanzi: "脱", pinyin: "tuō", pos: "đgt.", meaning: "cởi, cởi ra", examples: [{ zh: "进屋后请把外套脱下来挂好。", pinyin: "Jìn wū hòu qǐng bǎ wàitào tuō xiàlái guà hǎo.", vi: "Sau khi vào phòng xin hãy cởi áo khoác ra rồi treo gọn lên." }] },
      { hanzi: "挂", pinyin: "guà", pos: "đgt.", meaning: "treo", examples: [{ zh: "脱下来的衣服要挂在衣柜里，别乱扔。", pinyin: "Tuō xiàlái de yīfu yào guà zài yīguì lǐ, bié luàn rēng.", vi: "Quần áo cởi ra phải treo vào tủ, đừng vứt lung tung." }] },
      { hanzi: "脾气", pinyin: "píqi", pos: "dt.", meaning: "tính khí", examples: [{ zh: "对家人说话要温柔，不要随便发脾气。", pinyin: "Duì jiārén shuōhuà yào wēnróu, búyào suíbiàn fā píqi.", vi: "Nói chuyện với người thân phải nhẹ nhàng, đừng tùy tiện nổi nóng." }] },
      { hanzi: "伤心", pinyin: "shāngxīn", pos: "tt.", meaning: "đau lòng, thương tâm, buồn", examples: [{ zh: "看到奶奶伤心的样子，小明后悔极了。", pinyin: "Kàndào nǎinai shāngxīn de yàngzi, Xiǎomíng hòuhuǐ jí le.", vi: "Nhìn dáng vẻ buồn bã của bà nội, Tiểu Minh hối hận vô cùng." }] },
      { hanzi: "批评", pinyin: "pīpíng", pos: "đgt.", meaning: "phê bình", examples: [{ zh: "爸爸严肃地批评了小明乱发脾气的行为。", pinyin: "Bàba yánsù de pīpíngle Xiǎomíng luàn fā píqi de xíngwéi.", vi: "Bố nghiêm khắc phê bình hành vi nóng nảy vô cớ của Tiểu Minh." }] },
      { hanzi: "道歉", pinyin: "dàoqiàn", pos: "đgt.", meaning: "xin lỗi", examples: [{ zh: "做错了事应该主动向对方道歉。", pinyin: "Zuò cuò le shì yīnggāi zhǔdòng xiàng duìfāng dàoqiàn.", vi: "Làm sai chuyện thì nên chủ động xin lỗi đối phương." }] },
      { hanzi: "老家", pinyin: "lǎojiā", pos: "dt.", meaning: "quê, quê nhà", examples: [{ zh: "每年春节我们全家都会回老家看望爷爷奶奶。", pinyin: "Měinián Chūnjié wǒmen quánjiā dōu huì huí lǎojiā kànwàng yéye nǎinai.", vi: "Mỗi dịp Tết Nguyên đán cả nhà tôi đều về quê thăm ông bà nội." }] },
      { hanzi: "自", pinyin: "zì", pos: "giới.", meaning: "từ, từ khi", examples: [{ zh: "这箱土鸡和新鲜蔬菜是自老家寄来的。", pinyin: "Zhè xiāng tǔjī hé xīnxiān shūcài shì zì lǎojiā jì lái de.", vi: "Thùng gà ta và rau tươi này được gửi lên từ quê nhà." }] },
      { hanzi: "父母", pinyin: "fùmǔ", pos: "dt.", meaning: "bố mẹ", examples: [{ zh: "无论走多远，父母永远最牵挂儿女。", pinyin: "Wúlùn zǒu duō yuǎn, fùmǔ yǒngyuǎn zuì qiānguà érnǚ.", vi: "Bất kể đi bao xa, cha mẹ mãi mãi là người lo lắng cho con cái nhất." }] },
      { hanzi: "父子", pinyin: "fùzǐ", pos: "dt.", meaning: "cha con", examples: [{ zh: "他们父子俩周末经常一起下象棋。", pinyin: "Tāmen fùzǐ liǎ zhōumò jīngcháng yìqǐ xià xiàngqí.", vi: "Hai cha con họ cuối tuần thường cùng nhau đánh cờ tướng." }] },
      { hanzi: "母子", pinyin: "mǔzǐ", pos: "dt.", meaning: "mẹ con", examples: [{ zh: "母子二人一见面就紧紧拥抱在一起。", pinyin: "Mǔzǐ èr rén yí jiànmiàn jiù jǐnjǐn yōngbào zài yìqǐ.", vi: "Hai mẹ con vừa gặp mặt đã ôm chặt lấy nhau." }] },
      { hanzi: "无论", pinyin: "wúlùn", pos: "liên.", meaning: "bất kể", examples: [{ zh: "无论工作多忙，周末我都会给父母打电话。", pinyin: "Wúlùn gōngzuò duō máng, zhōumò wǒ dōu huì gěi fùmǔ dǎ diànhuà.", vi: "Bất kể công việc bận thế nào, cuối tuần tôi đều gọi điện cho bố mẹ." }] },
      { hanzi: "条件", pinyin: "tiáojiàn", pos: "dt.", meaning: "điều kiện", examples: [{ zh: "现在家里的生活条件比以前好多了。", pinyin: "Xiànzài jiālǐ de shēnghuó tiáojiàn bǐ yǐqián hǎo duō le.", vi: "Điều kiện sống của gia đình hiện nay tốt hơn trước nhiều rồi." }] },
      { hanzi: "允许", pinyin: "yǔnxǔ", pos: "đgt.", meaning: "cho phép", examples: [{ zh: "如果条件允许，我们想接父母来城里同住。", pinyin: "Rúguǒ tiáojiàn yǔnxǔ, wǒmen xiǎng jiē fùmǔ lái chénglǐ tóngzhù.", vi: "Nếu điều kiện cho phép, chúng tôi muốn đón bố mẹ lên thành phố ở cùng." }] },
      { hanzi: "另外", pinyin: "lìngwài", pos: "phó./đt./liên.", meaning: "riêng; khác; ngoài ra", examples: [{ zh: "我给爸爸买了茶，另外还给妈妈买了毛衣。", pinyin: "Wǒ gěi bàba mǎile chá, lìngwài hái gěi māma mǎile máoyī.", vi: "Tôi mua trà cho bố, ngoài ra còn mua áo len cho mẹ." }] },
      { hanzi: "卫生", pinyin: "wèishēng", pos: "dt./tt.", meaning: "vệ sinh, y tế; hợp vệ sinh", examples: [{ zh: "周末全家人一起动手打扫房间卫生。", pinyin: "Zhōumò quánjiārén yìqǐ dòngshǒu dǎsǎo fángjiān wèishēng.", vi: "Cuối tuần cả gia đình cùng bắt tay dọn dẹp vệ sinh nhà cửa." }] },
      { hanzi: "母亲", pinyin: "mǔqīn", pos: "dt.", meaning: "mẹ", examples: [{ zh: "母亲亲手煲的鸡汤总是那么温暖。", pinyin: "Mǔqīn qīnshǒu bāo de jītāng zǒngshì nàme wēnnuǎn.", vi: "Món canh gà mẹ tự tay hầm lúc nào cũng ấm áp đến thế." }] },
      { hanzi: "待", pinyin: "dāi", pos: "đgt.", meaning: "ở lại, lưu lại", examples: [{ zh: "今年暑假我想在老家多待几天陪陪父母。", pinyin: "Jīnnián shǔjià wǒ xiǎng zài lǎojiā duō dāi jǐ tiān péipei fùmǔ.", vi: "Nghỉ hè năm nay tôi muốn ở lại quê thêm mấy ngày để bầu bạn với bố mẹ." }] },
      { hanzi: "将", pinyin: "jiāng", pos: "giới.", meaning: "dùng tương tự như “把”", examples: [{ zh: "请将脱下来的外套挂在门后的衣架上。", pinyin: "Qǐng jiāng tuō xiàlái de wàitào guà zài ménhòu de yījià shàng.", vi: "Xin hãy treo chiếc áo khoác vừa cởi lên mắc áo sau cửa." }] },
      { hanzi: "闻", pinyin: "wén", pos: "đgt.", meaning: "ngửi", examples: [{ zh: "一进家门我就闻到了鸡汤的香味。", pinyin: "Yí jìn jiāmén wǒ jiù wéndàole jītāng de xiāngwèi.", vi: "Vừa bước vào cửa nhà tôi đã ngửi thấy mùi thơm của canh gà." }] },
      { hanzi: "味道", pinyin: "wèidào", pos: "dt.", meaning: "mùi, vị, mùi vị", examples: [{ zh: "这道菜有家乡熟悉的味道。", pinyin: "Zhè dào cài yǒu jiāxiāng shúxī de wèidào.", vi: "Món ăn này mang hương vị thân thuộc của quê nhà." }] },
      { hanzi: "冷静", pinyin: "lěngjìng", pos: "tt.", meaning: "bình tĩnh", examples: [{ zh: "遇到矛盾时，双方都要先冷静下来。", pinyin: "Yùdào máodùn shí, shuāngfāng dōu yào xiān lěngjìng xiàlái.", vi: "Khi gặp mâu thuẫn, hai bên đều cần bình tĩnh lại trước." }] },
      { hanzi: "鼻子", pinyin: "bízi", pos: "dt.", meaning: "mũi", examples: [{ zh: "喝一口热汤，鼻子一下子就通气了。", pinyin: "Hē yì kǒu rètāng, bízi yíxiàzi jiù tōngqì le.", vi: "Uống một ngụm canh nóng, mũi lập tức thông thoáng ngay." }] },
      { hanzi: "父亲", pinyin: "fùqīn", pos: "dt.", meaning: "bố, cha", examples: [{ zh: "父亲虽然话不多，但一直默默关心着我们。", pinyin: "Fùqīn suīrán huà bù duō, dàn yìzhí mòmò guānxīnzhe wǒmen.", vi: "Cha tuy ít nói nhưng luôn âm thầm quan tâm chúng tôi." }] },
      { hanzi: "鲜", pinyin: "xiān", pos: "tt.", meaning: "tươi, tươi ngon", examples: [{ zh: "老家寄来的食材煮出来的汤特别鲜。", pinyin: "Lǎojiā jì lái de shícái zhǔ chūlái de tāng tèbié xiān.", vi: "Canh nấu từ nguyên liệu gửi từ quê lên ngọt tươi đặc biệt." }] },
      { hanzi: "暖", pinyin: "nuǎn", pos: "tt.", meaning: "ấm áp", examples: [{ zh: "家人的关心让我的心里暖暖的。", pinyin: "Jiārén de guānxīn ràng wǒ de xīnlǐ nuǎnnuǎn de.", vi: "Sự quan tâm của người thân khiến lòng tôi thấy thật ấm áp." }] },
      { hanzi: "勇敢", pinyin: "yǒnggǎn", pos: "tt.", meaning: "dũng cảm", examples: [{ zh: "承认错误并道歉也是一种勇敢的表现。", pinyin: "Chéngrèn cuòwù bìng dàoqiàn yě shì yì zhǒng yǒnggǎn de biǎoxiàn.", vi: "Thừa nhận sai lầm và xin lỗi cũng là một biểu hiện của sự dũng cảm." }] },
      { hanzi: "商量", pinyin: "shāngliang", pos: "đgt.", meaning: "bàn bạc, thương lượng", examples: [{ zh: "家里的事情大家坐下来好好商量。", pinyin: "Jiālǐ de shìqing dàjiā zuò xiàlái hǎohǎo shāngliang.", vi: "Việc trong nhà mọi người cùng ngồi xuống bàn bạc kỹ càng." }] },
    ],
    passages: [
      {
        id: "hsk4-l12-p1",
        title: "Bài khóa 1 (课文 1 — Trang 014): Mua áo len tặng mẹ dịp giảm giá cuối năm",
        page: "014",
        context: "年底全场七折",
        contextVi: "Cuối năm cửa hàng giảm giá còn 70%",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "全场七折",
            pinyin: "Quánchǎng qī zhé",
            vi: "Mua áo len cho mẹ nhân dịp cửa hàng cuối năm giảm giá còn 70% giá gốc (全场七折), kiểu dáng và chất lượng đều rất xứng đáng.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l12-p2",
        title: "Bài khóa 2 (课文 2 — Trang 016): Học cách kiểm soát tính khí & xin lỗi người thân",
        page: "016",
        context: "向奶奶道歉",
        contextVi: "Xin lỗi bà nội sau khi lỡ nóng nảy",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "冷静下来主动道歉",
            pinyin: "Lěngjìng xiàlái zhǔdòng dàoqiàn",
            vi: "Ông bà đi lớp thính lực; Tiểu Minh bị phê bình chuyện cởi/treo áo rồi nổi cáu với bà làm bà buồn, sau đó bình tĩnh lại và hứa chủ động xin lỗi bà.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l12-p3",
        title: "Bài khóa 3 (课文 3 — Trang 018): Quan tâm và đón bố mẹ lên chăm sóc",
        page: "018",
        context: "接父母一起住",
        contextVi: "Đón bố mẹ lên ở cùng để tiện chăm sóc",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "无论多忙都关心父母",
            pinyin: "Wúlùn duō máng dōu guānxīn fùmǔ",
            vi: "Dương Đồng Lạc đều đặn gọi điện về nhà cuối tuần; vợ chồng Lưu Minh và Vương Nhất Tuyết bàn bạc đón bố mẹ lên ở cùng để tiện chăm sóc.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l12-p4",
        title: "Bài khóa 4 (课文 4 — Trang 020) & Ngữ pháp trọng tâm Bài 12",
        page: "020–021",
        context: "儿行千里母担忧",
        contextVi: "Con đi ngàn dặm lòng mẹ lo âu",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "儿行千里母担忧",
            pinyin: "Ér xíng qiānlǐ mǔ dānyōu",
            vi: "Lâm Tinh Tinh hầm canh gà bố mẹ gửi lên từ quê nhà; câu “儿行千里母担忧” nói lên tấm lòng thương nhớ và sự lo lắng của cha mẹ dành cho con cái phương xa.",
          },
          {
            speaker: "Ngữ pháp",
            hanzi: "不是不/不能不/不得不 ｜ 无论……，都/也…… ｜ 为了……而……",
            pinyin: "bú shì bù / bù néng bù / bùdébù | wúlùn..., dōu/yě... | wèile... ér...",
            vi: "Điểm ngữ pháp trọng tâm: (1) Phủ định kép “不是不……”, “不能不……”, “不得不……” (nhấn mạnh khẳng định/bắt buộc); (2) Câu ghép điều kiện “无论……，都/也……” (Bất kể..., đều/cũng...); (3) Cấu trúc cố định “为了……而……” (Vì... mà...).",
          },
        ],
        questions: [],
      },
    ],
  },
  {
    id: "hsk4-lesson-13",
    name: "Bài 13: 美好的日子 (Trang 026–033)",
    cn: "第十三课 · 美好的日子",
    words: [
      { hanzi: "熊", pinyin: "xióng", pos: "dt.", meaning: "con gấu", examples: [{ zh: "野生动物园里有棕熊和黑熊。", pinyin: "Yěshēng dòngwùyuán lǐ yǒu zōngxióng hé hēixióng.", vi: "Trong vườn thú hoang dã có gấu nâu và gấu đen." }] },
      { hanzi: "老虎", pinyin: "lǎohǔ", pos: "dt.", meaning: "con hổ, con cọp", examples: [{ zh: "孩子们隔着安全玻璃看老虎。", pinyin: "Háizimen gézhe ānquán bōli kàn lǎohǔ.", vi: "Lũ trẻ nhìn hổ qua tấm kính an toàn." }] },
      { hanzi: "喊", pinyin: "hǎn", pos: "đgt.", meaning: "hét, gọi, kêu, gào", examples: [{ zh: "在动物园参观时千万不要大声喊叫。", pinyin: "Zài dòngwùyuán cānguān shí qiānwàn búyào dàshēng hǎnjiào.", vi: "Khi tham quan vườn thú tuyệt đối đừng la hét lớn tiếng." }] },
      { hanzi: "级", pinyin: "jí", pos: "lượng.", meaning: "cấp, bậc, hạng", examples: [{ zh: "东北虎是国家一级保护动物。", pinyin: "Dōngběihǔ shì guójiā yī jí bǎohù dòngwù.", vi: "Hổ Đông Bắc là động vật được bảo tồn cấp một quốc gia." }] },
      { hanzi: "树林", pinyin: "shùlín", pos: "dt.", meaning: "rừng cây, rừng", examples: [{ zh: "清晨的树林里空气格外清新。", pinyin: "Qīngchén de shùlín lǐ kōngqì géwài qīngxīn.", vi: "Không khí trong rừng cây buổi sớm mai đặc biệt trong lành." }] },
      { hanzi: "景区", pinyin: "jǐngqū", pos: "dt.", meaning: "khu thắng cảnh, khu du lịch", examples: [{ zh: "节假日期间景区里的游客非常多。", pinyin: "Jiéjiàrì qījiān jǐngqū lǐ de yóukè fēicháng duō.", vi: "Trong dịp nghỉ lễ du khách ở khu thắng cảnh rất đông." }] },
      { hanzi: "区", pinyin: "qū", pos: "dt.", meaning: "khu vực, khu", examples: [{ zh: "前面就是野生动物园的猛兽区了。", pinyin: "Qiánmiàn jiùshì yěshēng dòngwùyuán de měngshòu qū le.", vi: "Phía trước chính là khu thú dữ của vườn thú hoang dã." }] },
      { hanzi: "美", pinyin: "měi", pos: "tt.", meaning: "đẹp, đẹp đẽ", examples: [{ zh: "中秋节夜晚的月亮又圆又美。", pinyin: "Zhōngqiūjié yèwǎn de yuèliang yòu yuán yòu měi.", vi: "Trăng đêm Trung thu vừa tròn vừa đẹp." }] },
      { hanzi: "节假日", pinyin: "jiéjiàrì", pos: "dt.", meaning: "dịp lễ, ngày lễ và ngày nghỉ", examples: [{ zh: "每逢节假日，铁路工作人员都很忙碌。", pinyin: "Měiféng jiéjiàrì, tiělù gōngzuò rényuán dōu hěn mánglù.", vi: "Mỗi dịp lễ Tết, nhân viên ngành đường sắt đều rất bận rộn." }] },
      { hanzi: "千万", pinyin: "qiānwàn", pos: "phó.", meaning: "nhất định, nhất thiết (phải)", examples: [{ zh: "人多的时候千万要注意安全。", pinyin: "Rén duō de shíhou qiānwàn yào zhùyì ānquán.", vi: "Lúc đông người nhất định phải chú ý an toàn." }] },
      { hanzi: "开玩笑", pinyin: "kāi wánxiào", pos: "đgt.", meaning: "đùa, nói đùa, trêu đùa", examples: [{ zh: "我是跟你开玩笑的，别当真呀。", pinyin: "Wǒ shì gēn nǐ kāi wánxiào de, bié dàngzhēn ya.", vi: "Tôi nói đùa với bạn thôi, đừng tưởng thật nhé." }] },
      { hanzi: "东北虎", pinyin: "Dōngběihǔ", pos: "dtr.", meaning: "hổ Đông Bắc, hổ Siberia", examples: [{ zh: "我们今天在动物园看到了威风的东北虎。", pinyin: "Wǒmen jīntiān zài dòngwùyuán kàndàole wēifēng de Dōngběihǔ.", vi: "Hôm nay chúng tôi đã nhìn thấy hổ Đông Bắc đầy oai phong ở vườn thú." }] },
      { hanzi: "北京野生动物园", pinyin: "Běijīng Yěshēng Dòngwùyuán", pos: "dtr.", meaning: "Vườn động vật hoang dã Bắc Kinh", examples: [{ zh: "周末刘明一家去了北京野生动物园游玩。", pinyin: "Zhōumò Liú Míng yìjiā qùle Běijīng Yěshēng Dòngwùyuán yóuwán.", vi: "Cuối tuần gia đình Lưu Minh đã đi chơi ở Vườn động vật hoang dã Bắc Kinh." }] },
      { hanzi: "月饼", pinyin: "yuèbǐng", pos: "dt.", meaning: "bánh trung thu", examples: [{ zh: "中秋节全家人坐在一起吃月饼赏月。", pinyin: "Zhōngqiūjié quánjiārén zuò zài yìqǐ chī yuèbǐng shǎngyuè.", vi: "Tết Trung thu cả nhà ngồi quây quần ăn bánh trung thu và ngắm trăng." }] },
      { hanzi: "葡萄", pinyin: "pútao", pos: "dt.", meaning: "nho", examples: [{ zh: "这盘刚洗好的紫葡萄又大又甜。", pinyin: "Zhè pán gāng xǐ hǎo de zǐ pútao yòu dà yòu tián.", vi: "Đĩa nho tím vừa rửa xong này vừa to vừa ngọt." }] },
      { hanzi: "香", pinyin: "xiāng", pos: "tt.", meaning: "thơm", examples: [{ zh: "这壶新泡的绿茶闻起来真香。", pinyin: "Zhè hú xīn pào de lǜchá wén qǐlái zhēn xiāng.", vi: "Ấm trà xanh mới pha này ngửi thơm thật đấy." }] },
      { hanzi: "街道", pinyin: "jiēdào", pos: "dt.", meaning: "đường phố", examples: [{ zh: "节日的街道两旁挂满了红灯笼。", pinyin: "Jiérì de jiēdào liǎngpáng guàmǎnle hóng dēnglong.", vi: "Hai bên đường phố ngày lễ treo đầy đèn lồng đỏ." }] },
      { hanzi: "剧院", pinyin: "jùyuàn", pos: "dt.", meaning: "nhà hát", examples: [{ zh: "今晚大剧院有一场精彩的文艺演出。", pinyin: "Jīnwǎn dà jùyuàn yǒu yì chǎng jīngcǎi de wényì yǎnchū.", vi: "Tối nay ở nhà hát lớn có một buổi biểu diễn nghệ thuật đặc sắc." }] },
      { hanzi: "演出", pinyin: "yǎnchū", pos: "đgt.", meaning: "biểu diễn", examples: [{ zh: "演员们的精彩演出赢得了阵阵掌声。", pinyin: "Yǎnyuánmen de jīngcǎi yǎnchū yíngdéle zhènzhèn zhǎngshēng.", vi: "Màn biểu diễn xuất sắc của các diễn viên giành được từng tràng pháo tay." }] },
      { hanzi: "赶", pinyin: "gǎn", pos: "đgt.", meaning: "đúng lúc, đúng dịp, kip", examples: [{ zh: "今年的中秋节正好赶上爷爷的生日。", pinyin: "Jīnnián de Zhōngqiūjié zhènghǎo gǎnshàng yéye de shēngrì.", vi: "Tết Trung thu năm nay vừa khéo trùng vào sinh nhật ông nội." }] },
      { hanzi: "巧", pinyin: "qiǎo", pos: "tt.", meaning: "đúng dịp, trùng hợp", examples: [{ zh: "真是太巧了，我们坐的是同一趟高铁！", pinyin: "Zhēn shì tài qiǎo le, wǒmen zuò de shì tóng yí tàng gāotiě!", vi: "Thật trùng hợp quá, chúng ta đi cùng một chuyến tàu cao tốc!" }] },
      { hanzi: "中秋节", pinyin: "Zhōngqiūjié", pos: "dtr.", meaning: "tết Trung thu", examples: [{ zh: "中秋节是中国重要的传统团圆节日。", pinyin: "Zhōngqiūjié shì Zhōngguó zhòngyào de chuántǒng tuányuán jiérì.", vi: "Tết Trung thu là ngày lễ đoàn viên truyền thống quan trọng của Trung Quốc." }] },
      { hanzi: "加拿大", pinyin: "Jiānádà", pos: "dtr.", meaning: "Canada", examples: [{ zh: "她在加拿大留学时特别想念家乡的美食。", pinyin: "Tā zài Jiānádà liúxué shí tèbié xiǎngniàn jiāxiāng de měishí.", vi: "Khi du học ở Canada cô ấy đặc biệt nhớ món ngon quê nhà." }] },
      { hanzi: "之中", pinyin: "zhīzhōng", pos: "dt.", meaning: "trong, trong số/các, trong (trạng thái)", examples: [{ zh: "一家人沉浸在节日的欢乐之中。", pinyin: "Yìjiārén chénjìn zài jiérì de huānlè zhīzhōng.", vi: "Cả gia đình đắm mình trong niềm vui ngày lễ." }] },
      { hanzi: "铁路", pinyin: "tiělù", pos: "dt.", meaning: "đường sắt", examples: [{ zh: "他在铁路部门工作，节假日经常值班。", pinyin: "Tā zài tiělù bùmén gōngzuò, jiéjiàrì jīngcháng zhíbān.", vi: "Anh ấy làm việc trong ngành đường sắt, ngày lễ thường phải trực ca." }] },
      { hanzi: "人员", pinyin: "rényuán", pos: "dt.", meaning: "nhân viên", examples: [{ zh: "车站的工作人员耐心地为旅客指引方向。", pinyin: "Chēzhàn de gōngzuò rényuán nàixīn de wèi lǚkè zhǐyǐn fāngxiàng.", vi: "Nhân viên nhà ga kiên nhẫn chỉ đường cho hành khách." }] },
      { hanzi: "反向", pinyin: "fǎnxiàng", pos: "đgt.", meaning: "ngược, ngược chiều", examples: [{ zh: "父母乘高铁来看他，实现了“反向团圆”。", pinyin: "Fùmǔ chéng gāotiě lái kàn tā, shíxiànle “fǎnxiàng tuányuán”.", vi: "Bố mẹ đi tàu cao tốc lên thăm anh ấy, thực hiện “đoàn viên ngược chiều”." }] },
      { hanzi: "团圆", pinyin: "tuányuán", pos: "đgt.", meaning: "đoàn tụ, đoàn viên", examples: [{ zh: "只要一家人团圆，在哪里过节都很幸福。", pinyin: "Zhǐyào yìjiārén tuányuán, zài nǎlǐ guòjié dōu hěn xìngfú.", vi: "Chỉ cần gia đình đoàn tụ thì đón lễ ở đâu cũng đều hạnh phúc." }] },
      { hanzi: "左右", pinyin: "zuǒyòu", pos: "dt.", meaning: "khoảng, trên dưới", examples: [{ zh: "坐高铁从老家到这里只需两个小时左右。", pinyin: "Zuò gāotiě cóng lǎojiā dào zhèlǐ zhǐ xū liǎng gè xiǎoshí zuǒyòu.", vi: "Đi tàu cao tốc từ quê lên đây chỉ mất khoảng hai tiếng đồng hồ." }] },
      { hanzi: "大约", pinyin: "dàyuē", pos: "phó.", meaning: "khoảng, ước chừng", examples: [{ zh: "父母大约今天下午五点到达北京南站。", pinyin: "Fùmǔ dàyuē jīntiān xiàwǔ wǔ diǎn dàodá Běijīng Nánzhàn.", vi: "Bố mẹ khoảng 5 giờ chiều nay sẽ tới ga Bắc Kinh Nam." }] },
      { hanzi: "烤", pinyin: "kǎo", pos: "đgt.", meaning: "nướng", examples: [{ zh: "北京烤鸭是中外闻名的传统美食。", pinyin: "Běijīng kǎoyā shì zhōngwài wénmíng de chuántǒng měishí.", vi: "Vịt quay Bắc Kinh là món ngon truyền thống nổi tiếng trong và ngoài nước." }] },
      { hanzi: "西红柿", pinyin: "xīhóngshì", pos: "dt.", meaning: "cà chua", examples: [{ zh: "妈妈做的西红柿炒鸡蛋最下饭了。", pinyin: "Māma zuò de xīhóngshì chǎo jīdàn zuì xiàfàn le.", vi: "Món trứng xào cà chua mẹ nấu là tốn cơm nhất." }] },
      { hanzi: "出现", pinyin: "chūxiàn", pos: "đgt.", meaning: "xuất hiện", examples: [{ zh: "近年来，“反向团圆”在年轻人中越来越多地出现。", pinyin: "Jìnnián lái, “fǎnxiàng tuányuán” zài niánqīngrén zhōng yuèláiyuè duō de chūxiàn.", vi: "Những năm gần đây, “đoàn viên ngược chiều” xuất hiện ngày càng nhiều trong giới trẻ." }] },
      { hanzi: "作为", pinyin: "zuòwéi", pos: "giới./đgt.", meaning: "là, với tư cách là; coi là", examples: [{ zh: "春节作为中国最重要的节日，象征着团圆。", pinyin: "Chūnjié zuòwéi Zhōngguó zuì zhòngyào de jiérì, xiàngzhēngzhe tuányuán.", vi: "Tết Nguyên đán với tư cách là ngày lễ quan trọng nhất Trung Quốc tượng trưng cho sự đoàn viên." }] },
      { hanzi: "传统", pinyin: "chuántǒng", pos: "tt./dt.", meaning: "truyền thống", examples: [{ zh: "我们要保护和发扬优秀的传统文化。", pinyin: "Wǒmen yào bǎohù hé fāyáng yōuxiù de chuántǒng wénhuà.", vi: "Chúng ta cần bảo vệ và phát huy văn hóa truyền thống tốt đẹp." }] },
      { hanzi: "有着", pinyin: "yǒuzhe", pos: "đgt.", meaning: "có, mang (theo)", examples: [{ zh: "每个传统节日都有着深厚的文化意义。", pinyin: "Měi gè chuántǒng jiérì dōu yǒuzhe shēnhòu de wénhuà yìyì.", vi: "Mỗi lễ hội truyền thống đều mang ý nghĩa văn hóa sâu sắc." }] },
      { hanzi: "意义", pinyin: "yìyì", pos: "dt.", meaning: "ý nghĩa", examples: [{ zh: "全家一起动手准备年夜饭特别有意义。", pinyin: "Quánjiā yìqǐ dòngshǒu zhǔnbèi niányèfàn tèbié yǒu yìyì.", vi: "Cả nhà cùng bắt tay chuẩn bị bữa cơm tất niên đặc biệt có ý nghĩa." }] },
      { hanzi: "到来", pinyin: "dàolái", pos: "đgt.", meaning: "đến", examples: [{ zh: "人们满怀喜悦地迎接新年的到来。", pinyin: "Rénmen mǎnhuái xǐyuè de yíngjiē xīnnián de dàolái.", vi: "Mọi người tràn ngập niềm vui đón chào năm mới đến." }] },
      { hanzi: "美食", pinyin: "měishí", pos: "dt.", meaning: "món ngon", examples: [{ zh: "过节时餐桌上摆满了各式各样的美食。", pinyin: "Guòjié shí cānzhuō shàng bǎimǎnle gèshì gèyàng de měishí.", vi: "Ngày lễ trên bàn ăn bày đầy đủ các món ăn ngon." }] },
      { hanzi: "年夜饭", pinyin: "niányèfàn", pos: "dt.", meaning: "bữa cơm tất niên", examples: [{ zh: "除夕夜全家人围坐在一起吃年夜饭。", pinyin: "Chúxīyè quánjiārén wéizuò zài yìqǐ chī niányèfàn.", vi: "Đêm giao thừa cả gia đình quây quần bên nhau ăn bữa cơm tất niên." }] },
      { hanzi: "回忆", pinyin: "huíyì", pos: "đgt.", meaning: "hồi ức, hồi tưởng, nhớ lại", examples: [{ zh: "每当回忆起童年的春节，心里就觉得很温暖。", pinyin: "Měidāng huíyì qǐ tóngnián de Chūnjié, xīnlǐ jiù juéde hěn wēnnuǎn.", vi: "Mỗi khi hồi tưởng lại Tết thời thơ ấu, trong lòng lại thấy thật ấm áp." }] },
      { hanzi: "童年", pinyin: "tóngnián", pos: "dt.", meaning: "thời thơ ấu, tuổi thơ", examples: [{ zh: "老家的院子里留着我美好的童年回忆。", pinyin: "Lǎojiā de yuànzi lǐ liúzhe wǒ měihǎo de tóngnián huíyì.", vi: "Khoảnh sân quê nhà lưu giữ những ký ức tuổi thơ tươi đẹp của tôi." }] },
      { hanzi: "记忆", pinyin: "jìyì", pos: "dt.", meaning: "kí ức, kỉ niệm", examples: [{ zh: "母亲做的年夜饭是我记忆中最香的味道。", pinyin: "Mǔqīn zuò de niányèfàn shì wǒ jìyì zhōng zuì xiāng de wèidào.", vi: "Bữa cơm tất niên mẹ nấu là hương vị thơm ngon nhất trong ký ức của tôi." }] },
      { hanzi: "已", pinyin: "yǐ", pos: "phó.", meaning: "đã", examples: [{ zh: "转眼间我们兄弟俩都已步入中年。", pinyin: "Zhuǎnyǎnjiān wǒmen xiōngdì liǎ dōu yǐ bùrù zhōngnián.", vi: "Chớp mắt một cái hai anh em chúng tôi đều đã bước vào tuổi trung niên." }] },
      { hanzi: "中年", pinyin: "zhōngnián", pos: "dt.", meaning: "trung niên", examples: [{ zh: "人到中年更懂得珍惜和家人团聚的时光。", pinyin: "Rén dào zhōngnián gèng dǒngde zhēnxī hé jiārén tuánjù de shíguāng.", vi: "Khi đến tuổi trung niên càng biết trân trọng thời gian sum họp bên gia đình." }] },
      { hanzi: "仍然", pinyin: "réngrán", pos: "phó.", meaning: "vẫn", examples: [{ zh: "多年过去了，节日的传统习俗仍然保留着。", pinyin: "Duōnián guòqù le, jiérì de chuántǒng xísú réngrán bǎoliúzhe.", vi: "Nhiều năm trôi qua, những phong tục truyền thống ngày lễ vẫn được lưu giữ." }] },
      { hanzi: "兄弟", pinyin: "xiōngdì", pos: "dt.", meaning: "anh em", examples: [{ zh: "过年时兄弟姐妹聚在一起聊得格外开心。", pinyin: "Guònián shí xiōngdì jiěmèi jù zài yìqǐ liáo de géwài kāixīn.", vi: "Dịp Tết anh chị em tụ họp lại trò chuyện vui vẻ vô cùng." }] },
    ],
    passages: [
      {
        id: "hsk4-l13-p1",
        title: "Bài khóa 1 (课文 1 — Trang 026): Tham quan Vườn động vật hoang dã Bắc Kinh",
        page: "026",
        context: "北京野生动物园看东北虎",
        contextVi: "Đi Vườn động vật hoang dã Bắc Kinh xem hổ Đông Bắc",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "北京野生动物园 · 东北虎",
            pinyin: "Běijīng Yěshēng Dòngwùyuán · Dōngběihǔ",
            vi: "Gia đình Lưu Minh đi Vườn động vật hoang dã Bắc Kinh xem hổ Đông Bắc; Vương Nhất Tuyết dặn Tiểu Minh không hét lớn và giữ an toàn vì dịp nghỉ lễ đông khách.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l13-p2",
        title: "Bài khóa 2 (课文 2 — Trang 029): Đêm Trung thu trùng dịp sinh nhật ông nội",
        page: "029",
        context: "吃月饼喝新茶庆中秋",
        contextVi: "Ăn bánh trung thu, uống trà mới và mừng sinh nhật ông nội",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "中秋节赶上爷爷生日",
            pinyin: "Zhōngqiūjié gǎnshàng yéye shēngrì",
            vi: "Mọi người cùng ăn bánh trung thu, uống trà mới thơm, nhắc lại kỷ niệm đón Trung thu ở Canada và trùng đúng ngày sinh nhật của ông nội Lý Văn.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l13-p3",
        title: "Bài khóa 3 (课文 3 — Trang 031): “Đoàn viên ngược chiều” (反向团圆)",
        page: "031",
        context: "反向团圆",
        contextVi: "Bố mẹ đi tàu cao tốc lên thăm con dịp lễ",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "反向团圆",
            pinyin: "Fǎnxiàng tuányuán",
            vi: "Chu Lực làm ngành đường sắt phải trực dịp Trung thu không về quê được nên bố mẹ chủ động đi tàu cao tốc lên thăm con (“反向团圆”) và tự tay nấu bữa cơm gia đình.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l13-p4",
        title: "Bài khóa 4 (课文 4 — Trang 033): Ý nghĩa của các ngày lễ truyền thống Trung Quốc",
        page: "033",
        context: "传统节日与团圆记忆",
        contextVi: "Các ngày lễ truyền thống và ký ức sum họp gia đình",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "春节 · 元宵节 · 端午节 · 中秋节",
            pinyin: "Chūnjié · Yuánxiāojié · Duānwǔjié · Zhōngqiūjié",
            vi: "Bài đọc nhắc đến Tết Nguyên đán (春节), Tết Nguyên tiêu, Tết Đoan Ngọ và Tết Trung thu gắn với bữa cơm tất niên và ký ức đoàn viên; không nhắc Tết Thiếu nhi 1/6 (六一儿童节).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 033)",
            answer: "D",
            answerText: "Không nhắc đến Tết Quốc tế Thiếu nhi 1/6 (六一儿童节)",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-14",
    name: "Bài 14: 合适才买 (Trang 039–044)",
    cn: "第十四课 · 合适才买",
    words: [
      { hanzi: "茶叶", pinyin: "cháyè", pos: "dt.", meaning: "trà, chè (lá đã chế biến khô)", examples: [{ zh: "安妮在茶庄买了六两新鲜的绿茶茶叶。", pinyin: "Ānnī zài cházhuāng mǎile liù liǎng xīnxiān de lǜchá cháyè.", vi: "Annie đã mua sáu lạng trà xanh khô tươi mới ở tiệm trà." }] },
      { hanzi: "究竟", pinyin: "jiūjìng", pos: "phó.", meaning: "rốt cuộc, cuối cùng", examples: [{ zh: "买东西时究竟该看价格还是看质量？", pinyin: "Mǎi dōngxi shí jiūjìng gāi kàn jiàgé háishi kàn zhìliàng?", vi: "Khi mua đồ rốt cuộc nên xem giá cả hay xem chất lượng?" }] },
      { hanzi: "分为", pinyin: "fēnwéi", pos: "đgt.", meaning: "chia thành, phân thành", examples: [{ zh: "中国的茶叶主要分为绿茶、红茶等几大类。", pinyin: "Zhōngguó de cháyè zhǔyào fēnwéi lǜchá, hóngchá děng jǐ dà lèi.", vi: "Trà Trung Quốc chủ yếu được chia thành mấy nhóm lớn như trà xanh, hồng trà..." }] },
      { hanzi: "抱歉", pinyin: "bàoqiàn", pos: "tt.", meaning: "xin lỗi, có lỗi, không phải", examples: [{ zh: "真抱歉，这种礼盒暂时已经卖完了。", pinyin: "Zhēn bàoqiàn, zhè zhǒng lǐhé zànshí yǐjīng mài wán le.", vi: "Thật xin lỗi, loại hộp quà này tạm thời đã bán hết rồi." }] },
      { hanzi: "暂时", pinyin: "zànshí", pos: "tt.", meaning: "tạm thời", examples: [{ zh: "我暂时还不需要换新手机。", pinyin: "Wǒ zànshí hái bù xūyào huàn xīn shǒujī.", vi: "Tạm thời tôi vẫn chưa cần đổi điện thoại mới." }] },
      { hanzi: "满", pinyin: "mǎn", pos: "đgt./tt.", meaning: "đầy, khắp; mãn (hạn)", examples: [{ zh: "购物满三百元就可以减五十元。", pinyin: "Gòuwù mǎn sānbǎi yuán jiù kěyǐ jiǎn wǔshí yuán.", vi: "Mua sắm đủ 300 tệ sẽ được giảm 50 tệ." }] },
      { hanzi: "两", pinyin: "liǎng", pos: "lượng.", meaning: "lạng (bằng 50 gam)", examples: [{ zh: "请帮我称六两这种龙井茶叶。", pinyin: "Qǐng bāng wǒ chēng liù liǎng zhè zhǒng Lóngjǐng cháyè.", vi: "Làm ơn cân giúp tôi sáu lạng trà Long Tỉnh loại này." }] },
      { hanzi: "超过", pinyin: "chāoguò", pos: "đgt.", meaning: "vượt qua, vượt quá", examples: [{ zh: "这件大衣的价格超过了我的预算。", pinyin: "Zhè jiàn dàyī de jiàgé chāoguòle wǒ de yùsuàn.", vi: "Giá của chiếc áo khoác này vượt quá ngân sách của tôi." }] },
      { hanzi: "盒子", pinyin: "hézi", pos: "dt.", meaning: "hộp, cái hộp", examples: [{ zh: "送人的茶叶装在精美的盒子里更好看。", pinyin: "Sòng rén de cháyè zhuāng zài jīngměi de hézi lǐ gèng hǎokàn.", vi: "Trà biếu tặng đựng trong chiếc hộp tinh xảo trông đẹp mắt hơn." }] },
      { hanzi: "装", pinyin: "zhuāng", pos: "đgt.", meaning: "đựng, chứa, chất, lắp", examples: [{ zh: "请把这半斤茶叶装进礼品盒里。", pinyin: "Qǐng bǎ zhè bàn jīn cháyè zhuāngjìn lǐpǐnhé lǐ.", vi: "Xin hãy đựng nửa cân trà này vào hộp quà." }] },
      { hanzi: "各位", pinyin: "gèwèi", pos: "đt.", meaning: "các vị", examples: [{ zh: "各位顾客朋友，欢迎光临本商场！", pinyin: "Gèwèi gùkè péngyou, huānyíng guānglín běn shāngchǎng!", vi: "Thưa quý vị khách hàng, chào mừng đến với trung tâm thương mại chúng tôi!" }] },
      { hanzi: "顾客", pinyin: "gùkè", pos: "dt.", meaning: "khách hàng", examples: [{ zh: "店员友好的态度吸引了许多回头顾客。", pinyin: "Diànyuán yǒuhǎo de tàidu xīyǐnle xǔduō huítóu gùkè.", vi: "Thái độ thân thiện của nhân viên thu hút rất nhiều khách quen quay lại." }] },
      { hanzi: "本", pinyin: "běn", pos: "đt.", meaning: "tôi, chúng tôi, này (tương đương 这)", examples: [{ zh: "本商场在节日期间推出全场五折活动。", pinyin: "Běn shāngchǎng zài jiérì qījiān tuīchū quánchǎng wǔ zhé huódòng.", vi: "Trung tâm thương mại chúng tôi tung chương trình giảm 50% toàn sàn dịp lễ." }] },
      { hanzi: "假日", pinyin: "jiàrì", pos: "dt.", meaning: "ngày nghỉ", examples: [{ zh: "每到假日，商业街上总是人山人海。", pinyin: "Měi dào jiàrì, shāngyèjiē shàng zǒngshì rénshān-rénhǎi.", vi: "Mỗi dịp ngày nghỉ, phố thương mại lúc nào cũng đông nghịt người." }] },
      { hanzi: "低价", pinyin: "dījià", pos: "dt.", meaning: "giá thấp", examples: [{ zh: "买东西不能只图低价，更要看重质量。", pinyin: "Mǎi dōngxi bù néng zhǐ tú dījià, gèng yào kànzhòng zhìliàng.", vi: "Mua đồ không thể chỉ ham giá rẻ, càng phải coi trọng chất lượng." }] },
      { hanzi: "促销", pinyin: "cùxiāo", pos: "đgt.", meaning: "khuyến mãi, khuyến mại", examples: [{ zh: "超市周末经常举办各种打折促销活动。", pinyin: "Chāoshì zhōumò jīngcháng jǔbàn gèzhǒng dǎzhé cùxiāo huódòng.", vi: "Siêu thị cuối tuần thường tổ chức các hoạt động giảm giá khuyến mãi." }] },
      { hanzi: "广播", pinyin: "guǎngbō", pos: "dt./đgt.", meaning: "loa phát thanh; phát sóng", examples: [{ zh: "商场广播里正在介绍今天的优惠活动。", pinyin: "Shāngchǎng guǎngbō lǐ zhèngzài jièshào jīntiān de yōuhuì huódòng.", vi: "Loa phát thanh trung tâm thương mại đang giới thiệu chương trình ưu đãi hôm nay." }] },
      { hanzi: "减", pinyin: "jiǎn", pos: "đgt.", meaning: "giảm", examples: [{ zh: "这两件衣服加起来一共减了一百块。", pinyin: "Zhè liǎng jiàn yīfu jiā qǐlái yígòng jiǎnle yìbǎi kuài.", vi: "Hai bộ quần áo này cộng lại được giảm tổng cộng một trăm tệ." }] },
      { hanzi: "广告", pinyin: "guǎnggào", pos: "dt.", meaning: "quảng cáo", examples: [{ zh: "不要轻信夸张的广告，合适自己的才最好。", pinyin: "Búyào qīngxìn kuāzhāng de guǎnggào, héshì zìjǐ de cái zuì hǎo.", vi: "Đừng nhẹ dạ tin quảng cáo phóng đại, hợp với mình mới là tốt nhất." }] },
      { hanzi: "首先", pinyin: "shǒuxiān", pos: "phó.", meaning: "trước tiên", examples: [{ zh: "购物时首先要考虑自己是否真的需要。", pinyin: "Gòuwù shí shǒuxiān yào kǎolǜ zìjǐ shìfǒu zhēn de xūyào.", vi: "Khi mua sắm trước tiên phải cân nhắc xem bản thân có thực sự cần không." }] },
      { hanzi: "牌子", pinyin: "páizi", pos: "dt.", meaning: "thương hiệu, hãng", examples: [{ zh: "这个老牌子的运动鞋穿起来非常舒服。", pinyin: "Zhège lǎo páizi de yùndòngxié chuān qǐlái fēicháng shūfu.", vi: "Giày thể thao của thương hiệu lâu đời này đi rất êm chân." }] },
      { hanzi: "降价", pinyin: "jiàngjià", pos: "đgt.", meaning: "giảm giá", examples: [{ zh: "换季的时候很多外套都会大幅降价。", pinyin: "Huànjì de shíhou hěn duō wàitào dōu huì dàfú jiàngjià.", vi: "Khi giao mùa rất nhiều áo khoác sẽ giảm giá mạnh." }] },
      { hanzi: "样式", pinyin: "yàngshì", pos: "dt.", meaning: "kiểu dáng", examples: [{ zh: "这家小店的商品样式新颖，很受年轻人欢迎。", pinyin: "Zhè jiā xiǎodiàn de shāngpǐn yàngshì xīnyǐng, hěn shòu niánqīngrén huānyíng.", vi: "Hàng hóa của tiệm nhỏ này kiểu dáng mới mẻ, rất được giới trẻ yêu thích." }] },
      { hanzi: "价钱", pinyin: "jiàqián", pos: "dt.", meaning: "giá cả", examples: [{ zh: "买之前最好多对比几家的质量和价钱。", pinyin: "Mǎi zhīqián zuìhǎo duō duìbǐ jǐ jiā de zhìliàng hé jiàqián.", vi: "Trước khi mua tốt nhất nên so sánh chất lượng và giá cả của vài nơi." }] },
      { hanzi: "商业", pinyin: "shāngyè", pos: "dt.", meaning: "việc kinh doanh, thương mại", examples: [{ zh: "市中心的商业区聚集了许多特色小店。", pinyin: "Shìzhōngxīn de shāngyèqū jùjíle xǔduō tèsè xiǎodiàn.", vi: "Khu thương mại trung tâm thành phố tập trung rất nhiều cửa tiệm đặc sắc." }] },
      { hanzi: "商品", pinyin: "shāngpǐn", pos: "dt.", meaning: "hàng hóa", examples: [{ zh: "货架上的商品摆放得整整齐齐。", pinyin: "Huòjià shàng de shāngpǐn bǎifàng de zhěngzhěng-qíqí.", vi: "Hàng hóa trên kệ được bày biện ngay ngắn gọn gàng." }] },
      { hanzi: "种类", pinyin: "zhǒnglèi", pos: "dt.", meaning: "chủng loại, loại", examples: [{ zh: "这家超市的商品种类齐全，应有尽有。", pinyin: "Zhè jiā chāoshì de shāngpǐn zhǒnglèi qíquán, yīngyǒu-jìnyǒu.", vi: "Chủng loại hàng hóa của siêu thị này đầy đủ, thứ gì cũng có." }] },
      { hanzi: "盲盒", pinyin: "mánghé", pos: "dt.", meaning: "hộp mù", examples: [{ zh: "很多年轻人喜欢购买充满惊喜的玩具盲盒。", pinyin: "Hěn duō niánqīngrén xǐhuan gòumǎi chōngmǎn jīngxǐ de wánjù mánghé.", vi: "Rất nhiều bạn trẻ thích mua hộp mù đồ chơi đầy bất ngờ." }] },
      { hanzi: "缺", pinyin: "quē", pos: "đgt.", meaning: "thiếu", examples: [{ zh: "家里缺什么再去买，不要冲动消费。", pinyin: "Jiālǐ quē shénme zài qù mǎi, búyào chōngdòng xiāofèi.", vi: "Trong nhà thiếu thứ gì hãng đi mua, đừng tiêu dùng bốc đồng." }] },
      { hanzi: "许多", pinyin: "xǔduō", pos: "số.", meaning: "nhiều, rất nhiều", examples: [{ zh: "理性消费帮她省下了许多不必要的开支。", pinyin: "Lǐxìng xiāofèi bāng tā shěngxiàle xǔduō bú bìyào de kāizhī.", vi: "Tiêu dùng lý tính đã giúp cô ấy tiết kiệm nhiều khoản chi không cần thiết." }] },
      { hanzi: "表示", pinyin: "biǎoshì", pos: "đgt.", meaning: "biểu thị, bày tỏ", examples: [{ zh: "不少顾客表示更愿意为好品质买单。", pinyin: "Bù shǎo gùkè biǎoshì gèng yuànyì wèi hǎo pǐnzhì mǎidān.", vi: "Không ít khách hàng bày tỏ sẵn lòng chi tiền cho chất lượng tốt." }] },
      { hanzi: "加上", pinyin: "jiāshàng", pos: "liên.", meaning: "thêm vào đó, cộng thêm, hơn nữa", examples: [{ zh: "商品种类丰富，加上服务周到，店里生意很好。", pinyin: "Shāngpǐn zhǒnglèi fēngfù, jiāshàng fúwù zhōudào, diànlǐ shēngyi hěn hǎo.", vi: "Chủng loại hàng phong phú, cộng thêm phục vụ chu đáo nên tiệm buôn bán rất đắt khách." }] },
      { hanzi: "态度", pinyin: "tàidu", pos: "dt.", meaning: "thái độ", examples: [{ zh: "服务员热情友好的态度让人感到很舒服。", pinyin: "Fúwùyuán rèqíng yǒuhǎo de tàidu ràng rén gǎndào hěn shūfu.", vi: "Thái độ nhiệt tình thân thiện của nhân viên phục vụ khiến khách rất dễ chịu." }] },
      { hanzi: "友好", pinyin: "yǒuhǎo", pos: "tt.", meaning: "hữu hảo, hữu nghị, thân thiện", examples: [{ zh: "店主对每一位进店的顾客都非常友好。", pinyin: "Diànzhǔ duì měi yí wèi jìndiàn de gùkè dōu fēicháng yǒuhǎo.", vi: "Chủ tiệm vô cùng thân thiện với từng vị khách bước vào quán." }] },
      { hanzi: "使得", pinyin: "shǐde", pos: "đgt.", meaning: "làm cho, khiến cho", examples: [{ zh: "良好的口碑使得这家小店越来越受欢迎。", pinyin: "Liánghǎo de kǒubēi shǐde zhè jiā xiǎodiàn yuèláiyuè shòu huānyíng.", vi: "Danh tiếng tốt khiến cửa tiệm nhỏ này ngày càng được yêu thích." }] },
      { hanzi: "者", pinyin: "zhě", pos: "trợ.", meaning: "người, kẻ, cái", examples: [{ zh: "理智的消费者在购物前都会仔细比较。", pinyin: "Lǐzhì de xiāofèizhě zài gòuwù qián dōu huì zǐxì bǐjiào.", vi: "Người tiêu dùng lý trí đều so sánh kỹ lưỡng trước khi mua sắm." }] },
      { hanzi: "仔细", pinyin: "zǐxì", pos: "tt.", meaning: "tỉ mỉ, kĩ lưỡng, cẩn thận", examples: [{ zh: "付款前请仔细检查商品的生产日期。", pinyin: "Fùkuǎn qián qǐng zǐxì jiǎnchá shāngpǐn de shēngchǎn rìqī.", vi: "Trước khi thanh toán xin hãy kiểm tra kỹ ngày sản xuất của sản phẩm." }] },
      { hanzi: "对于", pinyin: "duìyú", pos: "giới.", meaning: "đối với, với, về", examples: [{ zh: "对于不需要的东西，再便宜我也不会买。", pinyin: "Duìyú bù xūyào de dōngxi, zài piányi wǒ yě bú huì mǎi.", vi: "Đối với thứ không cần dùng, dù rẻ đến mấy tôi cũng không mua." }] },
      { hanzi: "不光", pinyin: "bùguāng", pos: "liên./phó.", meaning: "không chỉ, chẳng riêng gì", examples: [{ zh: "选衣服不光要看样式，还要看穿着舒不舒服。", pinyin: "Xuǎn yīfu bùguāng yào kàn yàngshì, hái yào kàn chuānzhe shū bu shūfu.", vi: "Chọn quần áo không chỉ xem kiểu dáng mà còn phải xem mặc có thoải mái không." }] },
      { hanzi: "外套", pinyin: "wàitào", pos: "dt.", meaning: "áo khoác", examples: [{ zh: "这件厚外套正好适合深秋和冬天穿。", pinyin: "Zhè jiàn hòu wàitào zhènghǎo shìhé shēnqiū hé dōngtiān chuān.", vi: "Chiếc áo khoác dày này vừa hợp mặc vào cuối thu và mùa đông." }] },
      { hanzi: "袜子", pinyin: "wàzi", pos: "dt.", meaning: "tất, vớ", examples: [{ zh: "纯棉的袜子穿起来既透气又保暖。", pinyin: "Chúnmián de wàzi chuān qǐlái jì tòuqì yòu bǎonuǎn.", vi: "Tất cotton nguyên chất đi vừa thoáng khí vừa giữ ấm." }] },
    ],
    passages: [
      {
        id: "hsk4-l14-p1",
        title: "Bài khóa 1 (课文 1 — Trang 039): Annie đi mua trà xanh",
        page: "039",
        context: "买茶叶分装送礼与自用",
        contextVi: "Mua 6 lạng trà xanh: nửa cân đóng hộp tặng quà, phần còn lại gói giấy",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "六两绿茶：半斤装盒，一两纸包",
            pinyin: "Liù liǎng lǜchá: bàn jīn zhuāng hé, yì liǎng zhǐ bāo",
            vi: "Annie mua 6 lạng trà xanh (1 cân = 10 lạng, nửa cân = 5 lạng): chia 5 lạng đóng hộp làm quà tặng, 1 lạng còn lại gói giấy để uống.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 039)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
      {
        id: "hsk4-l14-p2",
        title: "Bài khóa 2 (课文 2 — Trang 041–042): Khuyến mãi 50% và tiêu chí chọn chất lượng",
        page: "041–042",
        context: "全场五折 · 更看重质量",
        contextVi: "Trung tâm thương mại giảm giá 50%; Vương Nhất Phi coi trọng chất lượng hơn",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "全场五折",
            pinyin: "Quánchǎng wǔ zhé",
            vi: "Trung tâm thương mại phát loa giảm giá 50% (全场五折); Vương Nhất Phi không chỉ nhìn giá rẻ mà coi trọng chất lượng và sự phù hợp hơn.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 042)",
            answer: "B",
            answerText: "Đáp án đúng: B",
          },
        ],
      },
      {
        id: "hsk4-l14-p3",
        title: "Bài khóa 3 (课文 3 — Trang 043): Cửa hàng đồ giới trẻ của Từ Tiên",
        page: "043",
        context: "盲盒小店与友好态度",
        contextVi: "Cửa hàng bán đồ cũ, hộp mù hút khách nhờ thái độ thân thiện",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "种类丰富 · 态度友好",
            pinyin: "Zhǒnglèi fēngfù · Tàidu yǒuhǎo",
            vi: "Cửa hàng của Từ Tiên bán các mặt hàng hợp thị hiếu giới trẻ (đồ chơi cũ, hộp mù...), cộng thêm thái độ nhân viên thân thiện nên rất đông khách.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l14-p4",
        title: "Bài khóa 4 (课文 4 — Trang 044): Người mua sắm bình tĩnh vs. mua theo cảm hứng",
        page: "044",
        context: "合适才买 · 理性消费",
        contextVi: "So sánh người tiêu dùng lý trí và người mua theo cảm tính",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "合适才买",
            pinyin: "Héshì cái mǎi",
            vi: "So sánh người mua sắm bình tĩnh (cân nhắc kỹ nhu cầu, ít lãng phí) và người mua theo cảm hứng; Vương Nhất Phi luôn xem xét kỹ chất lượng và giá cả trước khi quyết định mua.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 044)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-15",
    name: "Bài 15: 我去应聘了 (Trang 051–057)",
    cn: "第十五课 · 我去应聘了",
    words: [
      { hanzi: "期中", pinyin: "qīzhōng", pos: "dt.", meaning: "giữa kì", examples: [{ zh: "期中考试结束后，我打算找一份实习工作。", pinyin: "Qīzhōng kǎoshì jiéshù hòu, wǒ dǎsuàn zhǎo yí fèn shíxí gōngzuò.", vi: "Sau khi thi giữa kỳ xong, tôi dự định tìm một công việc thực tập." }] },
      { hanzi: "医药", pinyin: "yīyào", pos: "dt.", meaning: "y dược, dược phẩm", examples: [{ zh: "李文去一家大型医药公司应聘实习生。", pinyin: "Lǐ Wén qù yì jiā dàxíng yīyào gōngsī yìngpìn shíxíshēng.", vi: "Lý Văn đi ứng tuyển thực tập sinh tại một công ty dược phẩm lớn." }] },
      { hanzi: "应聘", pinyin: "yìngpìn", pos: "đgt.", meaning: "ứng tuyển", examples: [{ zh: "今天上午有三十多位毕业生来应聘这个岗位。", pinyin: "Jīntiān shàngwǔ yǒu sānshí duō wèi bìyèshēng lái yìngpìn zhège gǎngwèi.", vi: "Sáng nay có hơn ba mươi sinh viên tốt nghiệp đến ứng tuyển vị trí này." }] },
      { hanzi: "招聘", pinyin: "zhāopìn", pos: "đgt.", meaning: "tuyển dụng", examples: [{ zh: "学校下周六将举办春季校园招聘会。", pinyin: "Xuéxiào xià zhōuliù jiāng jǔbàn chūnjì xiàoyuán zhāopìnhuì.", vi: "Thứ bảy tuần sau trường sẽ tổ chức ngày hội tuyển dụng mùa xuân." }] },
      { hanzi: "实习", pinyin: "shíxí", pos: "đgt.", meaning: "thực tập", examples: [{ zh: "许多用人单位都很看重大学生的实习经历。", pinyin: "Xǔduō yòngrén dānwèi dōu hěn kànzhòng dàxuéshēng de shíxí jīnglì.", vi: "Nhiều đơn vị tuyển dụng rất coi trọng kinh nghiệm thực tập của sinh viên." }] },
      { hanzi: "考虑", pinyin: "kǎolǜ", pos: "đgt.", meaning: "cân nhắc, xem xét, suy nghĩ", examples: [{ zh: "找工作时要综合考虑专业和个人兴趣。", pinyin: "Zhǎo gōngzuò shí yào zōnghé kǎolǜ zhuānyè hé gèrén xìngqù.", vi: "Khi tìm việc cần cân nhắc tổng hợp cả chuyên ngành lẫn sở thích cá nhân." }] },
      { hanzi: "单位", pinyin: "dānwèi", pos: "dt.", meaning: "đơn vị, cơ quan", examples: [{ zh: "这家实习单位离我们学校只有两站地铁。", pinyin: "Zhè jiā shíxí dānwèi lí wǒmen xuéxiào zhǐyǒu liǎng zhàn dìtiě.", vi: "Đơn vị thực tập này cách trường chúng tôi chỉ hai trạm tàu điện ngầm." }] },
      { hanzi: "毕业生", pinyin: "bìyèshēng", pos: "dt.", meaning: "sinh viên tốt nghiệp", examples: [{ zh: "优秀的毕业生在就业市场上很受欢迎。", pinyin: "Yōuxiù de bìyèshēng zài jiùyè shìchǎng shàng hěn shòu huānyíng.", vi: "Sinh viên tốt nghiệp xuất sắc rất được săn đón trên thị trường việc làm." }] },
      { hanzi: "经历", pinyin: "jīnglì", pos: "đgt.", meaning: "trải qua, kinh qua, đi qua", examples: [{ zh: "这次应聘经历让我学到了很多面试技巧。", pinyin: "Zhè cì yìngpìn jīnglì ràng wǒ xuédàole hěn duō miànshì jìqiǎo.", vi: "Trải nghiệm ứng tuyển lần này giúp tôi học được nhiều kỹ năng phỏng vấn." }] },
      { hanzi: "消息", pinyin: "xiāoxi", pos: "dt.", meaning: "tin tức, tin, thông tin", examples: [{ zh: "一收到录取的好消息，他就告诉了父母。", pinyin: "Yì shōudào lùqǔ de hǎo xiāoxi, tā jiù gàosule fùmǔ.", vi: "Vừa nhận được tin vui trúng tuyển, anh ấy đã báo ngay cho bố mẹ." }] },
      { hanzi: "报名", pinyin: "bàomíng", pos: "đgt.", meaning: "đăng kí, ghi danh", examples: [{ zh: "应聘者需要先在公司官网上报名。", pinyin: "Yìngpìnzhě xūyào xiān zài gōngsī guānwǎng shàng bàomíng.", vi: "Người ứng tuyển cần đăng ký trước trên trang web chính thức của công ty." }] },
      { hanzi: "填写", pinyin: "tiánxiě", pos: "đgt.", meaning: "điền, điền vào", examples: [{ zh: "请如实填写报名表上的各项信息。", pinyin: "Qǐng rúshí tiánxiě bàomíngbiǎo shàng de gè xiàng xìnxī.", vi: "Xin hãy điền trung thực các mục thông tin trên phiếu đăng ký." }] },
      { hanzi: "笔试", pinyin: "bǐshì", pos: "đgt.", meaning: "thi viết", examples: [{ zh: "笔试主要考查应聘者的专业基础知识。", pinyin: "Bǐshì zhǔyào kǎochá yìngpìnzhě de zhuānyè jīchǔ zhīshi.", vi: "Bài thi viết chủ yếu kiểm tra kiến thức nền tảng chuyên môn của ứng viên." }] },
      { hanzi: "面试", pinyin: "miànshì", pos: "đgt.", meaning: "phỏng vấn", examples: [{ zh: "通过笔试的人下周二参加现场面试。", pinyin: "Tōngguò bǐshì de rén xià zhōu'èr cānjiā xiànchǎng miànshì.", vi: "Những người vượt qua vòng thi viết sẽ tham gia phỏng vấn trực tiếp vào thứ ba tuần sau." }] },
      { hanzi: "答", pinyin: "dá", pos: "đgt.", meaning: "đáp, trả lời", examples: [{ zh: "面对提问，他从容自信地答出了重点。", pinyin: "Miànduì tíwèn, tā cóngróng zìxìn de dáchūle zhòngdiǎn.", vi: "Trước câu hỏi, anh ấy bình tĩnh tự tin trả lời đúng trọng tâm." }] },
      { hanzi: "由", pinyin: "yóu", pos: "giới.", meaning: "do, bởi", examples: [{ zh: "本轮面试由实习部门的负责人主持。", pinyin: "Běn lún miànshì yóu shíxí bùmén de fùzérén zhǔchí.", vi: "Vòng phỏng vấn này do người phụ trách bộ phận thực tập chủ trì." }] },
      { hanzi: "部门", pinyin: "bùmén", pos: "dt.", meaning: "bộ phận, phòng ban", examples: [{ zh: "他被分配到公司的研发部门实习。", pinyin: "Tā bèi fēnpèi dào gōngsī de yánfā bùmén shíxí.", vi: "Anh ấy được phân công thực tập tại bộ phận nghiên cứu phát triển của công ty." }] },
      { hanzi: "负责人", pinyin: "fùzérén", pos: "dt.", meaning: "người phụ trách", examples: [{ zh: "部门负责人向新实习生介绍了工作内容。", pinyin: "Bùmén fùzérén xiàng xīn shíxíshēng jièshàole gōngzuò nèiróng.", vi: "Người phụ trách bộ phận giới thiệu nội dung công việc cho thực tập sinh mới." }] },
      { hanzi: "不论", pinyin: "búlùn", pos: "liên.", meaning: "bất kể, dù cho", examples: [{ zh: "不论做什么职业，都要有责任心。", pinyin: "Búlùn zuò shénme zhíyè, dōu yào yǒu zérènxīn.", vi: "Bất kể làm nghề nghiệp gì cũng đều phải có tinh thần trách nhiệm." }] },
      { hanzi: "肯定", pinyin: "kěndìng", pos: "phó./tt.", meaning: "chắc chắn; khẳng định", examples: [{ zh: "只要准备充分，你这次面试肯定没问题。", pinyin: "Zhǐyào zhǔnbèi chōngfèn, nǐ zhè cì miànshì kěndìng méi wèntí.", vi: "Chỉ cần chuẩn bị kỹ càng, buổi phỏng vấn này của bạn chắc chắn không vấn đề gì." }] },
      { hanzi: "短信", pinyin: "duǎnxìn", pos: "dt.", meaning: "tin nhắn", examples: [{ zh: "昨天下午我收到了通过面试的通知短信。", pinyin: "Zuótiān xiàwǔ wǒ shōudàole tōngguò miànshì de tōngzhī duǎnxìn.", vi: "Chiều qua tôi đã nhận được tin nhắn thông báo đậu phỏng vấn." }] },
      { hanzi: "激动", pinyin: "jīdòng", pos: "tt./đgt.", meaning: "xúc động; phấn khích", examples: [{ zh: "看到录取短信时，他激动得跳了起来。", pinyin: "Kàndào lùqǔ duǎnxìn shí, tā jīdòng de tiàole qǐlái.", vi: "Khi nhìn thấy tin nhắn trúng tuyển, anh ấy phấn khích nhảy cẫng lên." }] },
      { hanzi: "扔", pinyin: "rēng", pos: "đgt.", meaning: "ném, vứt, quăng", examples: [{ zh: "请把废纸扔进旁边的垃圾桶里。", pinyin: "Qǐng bǎ fèizhǐ rēngjìn pángbiān de lājītǒng lǐ.", vi: "Xin hãy bỏ giấy vụn vào thùng rác bên cạnh." }] },
      { hanzi: "理发", pinyin: "lǐfà", pos: "đgt.", meaning: "cắt tóc", examples: [{ zh: "去新单位报到前，他专门去理发店理了发。", pinyin: "Qù xīn dānwèi bàodào qián, tā zhuānmén qù lǐfàdiàn lǐle fà.", vi: "Trước khi đến đơn vị mới nhận việc, anh ấy đặc biệt đi tiệm cắt tóc gọn gàng." }] },
      { hanzi: "镜子", pinyin: "jìngzi", pos: "dt.", meaning: "gương", examples: [{ zh: "他站在镜子前练习自我介绍的表情。", pinyin: "Tā zhàn zài jìngzi qián liànxí zìwǒ jièshào de biǎoqíng.", vi: "Anh ấy đứng trước gương luyện tập biểu cảm tự giới thiệu bản thân." }] },
      { hanzi: "自我", pinyin: "zìwǒ", pos: "đt.", meaning: "tự mình, tự thân", examples: [{ zh: "面试开始时一般要先做一分钟自我介绍。", pinyin: "Miànshì kāishǐ shí yībān yào xiān zuò yì fēnzhōng zìwǒ jièshào.", vi: "Khi bắt đầu phỏng vấn thường phải tự giới thiệu bản thân trong một phút trước." }] },
      { hanzi: "能够", pinyin: "nénggòu", pos: "đgt.", meaning: "có thể, có khả năng", examples: [{ zh: "希望我能够把课堂知识运用到工作中。", pinyin: "Xīwàng wǒ nénggòu bǎ kètáng zhīshi yùnyòng dào gōngzuò zhōng.", vi: "Hy vọng tôi có thể vận dụng kiến thức trên lớp vào công việc." }] },
      { hanzi: "运用", pinyin: "yùnyòng", pos: "đgt.", meaning: "vận dụng", examples: [{ zh: "实习让我们学会了灵活运用书本知识。", pinyin: "Shíxí ràng wǒmen xuéhuìle línghuó yùnyòng shūběn zhīshi.", vi: "Thực tập giúp chúng tôi học cách vận dụng linh hoạt kiến thức sách vở." }] },
      { hanzi: "工厂", pinyin: "gōngchǎng", pos: "dt.", meaning: "nhà máy, xưởng sản xuất", examples: [{ zh: "下周实习生们要一起去医药工厂参观学习。", pinyin: "Xià zhōu shíxíshēngmen yào yìqǐ qù yīyào gōngchǎng cānguān xuéxí.", vi: "Tuần sau các thực tập sinh sẽ cùng đi nhà máy dược phẩm tham quan học tập." }] },
      { hanzi: "规定", pinyin: "guīdìng", pos: "dt./đgt.", meaning: "quy định", examples: [{ zh: "进入生产车间必须严格遵守安全规定。", pinyin: "Jìnrù shēngchǎn chējiān bìxū yángé zūnshǒu ānquán guīdìng.", vi: "Vào phân xưởng sản xuất bắt buộc phải tuân thủ nghiêm ngặt quy định an toàn." }] },
      { hanzi: "课堂", pinyin: "kètáng", pos: "dt.", meaning: "lớp học, giờ học, giờ lên lớp", examples: [{ zh: "实际工作和学校课堂有很多不一样的地方。", pinyin: "Shíjì gōngzuò hé xuéxiào kètáng yǒu hěn duō bù yíyàng de dìfang.", vi: "Công việc thực tế và lớp học ở trường có rất nhiều điểm khác nhau." }] },
      { hanzi: "完全", pinyin: "wánquán", pos: "phó./tt.", meaning: "hoàn toàn", examples: [{ zh: "书本上的理论有时不完全等同于实际操作。", pinyin: "Shūběn shàng de lǐlùn yǒushí bù wánquán děngtóng yú shíjì cāozuò.", vi: "Lý thuyết trên sách vở đôi khi không hoàn toàn giống hệt thao tác thực tế." }] },
      { hanzi: "例如", pinyin: "lìrú", pos: "đgt.", meaning: "ví dụ, chẳng hạn", examples: [{ zh: "职场注重很多细节，例如守时和沟通礼仪。", pinyin: "Zhíchǎng zhùzhòng hěn duō xìjié, lìrú shǒushí hé gōutōng lǐyí.", vi: "Môi trường công sở chú trọng nhiều chi tiết, chẳng hạn như đúng giờ và lễ nghi giao tiếp." }] },
      { hanzi: "不如", pinyin: "bùrú", pos: "đgt.", meaning: "không bằng, chi bằng", examples: [{ zh: "光在家里想不如亲自去尝试一下。", pinyin: "Guāng zài jiālǐ xiǎng bùrú qīnzì qù chángshì yíxià.", vi: "Chỉ ngồi nhà nghĩ ngợi không bằng tự mình đi thử sức một lần." }] },
      { hanzi: "细节", pinyin: "xìjié", pos: "dt.", meaning: "chi tiết", examples: [{ zh: "把每一个工作细节做好才能少出错。", pinyin: "Bǎ měi yí gè gōngzuò xìjié zuòhǎo cái néng shǎo chūcuò.", vi: "Làm tốt từng chi tiết nhỏ trong công việc thì mới ít mắc sai sót." }] },
      { hanzi: "答案", pinyin: "dá'àn", pos: "dt.", meaning: "đáp án, câu trả lời", examples: [{ zh: "工作中的很多问题并没有唯一标准的答案。", pinyin: "Gōngzuò zhōng de hěn duō wèntí bìng méiyǒu wéiyī biāozhǔn de dá'àn.", vi: "Nhiều vấn đề trong công việc không hề có một đáp án chuẩn duy nhất." }] },
      { hanzi: "职业", pinyin: "zhíyè", pos: "dt.", meaning: "nghề nghiệp, nghề", examples: [{ zh: "实习经历能帮助大学生规划未来的职业方向。", pinyin: "Shíxí jīnglì néng bāngzhù dàxuéshēng guīhuà wèilái de zhíyè fāngxiàng.", vi: "Kinh nghiệm thực tập giúp sinh viên định hướng nghề nghiệp tương lai." }] },
    ],
    passages: [
      {
        id: "hsk4-l15-p1",
        title: "Bài khóa 1 (课文 1 — Trang 051): Lý Văn ứng tuyển thực tập tại công ty dược",
        page: "051",
        context: "应聘医药公司实习生",
        contextVi: "Nhiều đơn vị tuyển dụng coi trọng kinh nghiệm thực tập",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "应聘医药公司实习",
            pinyin: "Yìngpìn yīyào gōngsī shíxí",
            vi: "Lý Văn đi ứng tuyển thực tập tại một công ty y dược vì nhiều đơn vị tuyển dụng rất coi trọng kinh nghiệm thực tập thực tế của sinh viên.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 051)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
      {
        id: "hsk4-l15-p2",
        title: "Bài khóa 2 (课文 2 — Trang 053–054): Quy trình đăng ký, thi viết và phỏng vấn",
        page: "053–054",
        context: "网上报名 → 笔试 → 面试",
        contextVi: "Đăng ký qua mạng, thi viết chuyên môn và phỏng vấn với phụ trách bộ phận",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "面试由实习部门负责人主持",
            pinyin: "Miànshì yóu shíxí bùmén fùzérén zhǔchí",
            vi: "Quy trình ứng tuyển: đăng ký qua mạng trước, vòng thi viết chủ yếu kiểm tra kiến thức chuyên môn, còn vòng phỏng vấn do người phụ trách bộ phận thực tập trực tiếp thực hiện.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 053)",
            answer: "C",
            answerText: "Đăng kí qua mạng trước (C)",
          },
          {
            question: "Câu hỏi 2 (Trang 054)",
            answer: "B",
            answerText: "Thi viết chủ yếu kiểm tra kiến thức chuyên môn (B)",
          },
        ],
      },
      {
        id: "hsk4-l15-p3",
        title: "Bài khóa 3 (课文 3 — Trang 055): Nhận tin nhắn đậu phỏng vấn và chuẩn bị đi thực tập",
        page: "055",
        context: "收到面试通过短信",
        contextVi: "Chuẩn bị trang phục, cắt tóc và luyện tự giới thiệu trước gương",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "买新衣服 · 理发 · 练习自我介绍",
            pinyin: "Mǎi xīn yīfu · Lǐfà · Liànxí zìwǒ jièshào",
            vi: "Nhận được tin nhắn thông báo vượt qua phỏng vấn và tuần sau bắt đầu thực tập; hào hứng đi mua bộ đồ mới, cắt tóc gọn gàng và đứng trước gương luyện giới thiệu bản thân.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 055)",
            answer: "A",
            answerText: "Tuần sau bắt đầu đi thực tập (A)",
          },
          {
            question: "Câu hỏi 2 (Trang 055)",
            answer: "C",
            answerText: "Luyện giới thiệu bản thân (C)",
          },
        ],
      },
      {
        id: "hsk4-l15-p4",
        title: "Bài khóa 4 (课文 4 — Trang 057) & Ngữ pháp trọng tâm Bài 15",
        page: "057",
        context: "实习的意义与介词“由”",
        contextVi: "Ý nghĩa của thực tập thực tế và cách dùng giới từ “由”",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "了解社会规定与实际工作细节",
            pinyin: "Liǎojiě shèhuì guīdìng yǔ shíjì gōngzuò xìjié",
            vi: "Thực tập tại doanh nghiệp/nhà máy giúp sinh viên làm quen môi trường xã hội, nắm rõ các quy định và nhận ra nhiều chi tiết thực tế khác với sách vở trên lớp.",
          },
          {
            speaker: "Ngữ pháp",
            hanzi: "介词“由”：由 + Chủ thể + Động từ",
            pinyin: "Jiècí “yóu”",
            vi: "Điểm ngữ pháp trọng tâm: Giới từ “由” dùng để nêu rõ chủ thể đảm nhận hoặc thực hiện hành động (ví dụ: 面试由部门负责人进行).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 057)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-16",
    name: "Bài 16: 计划赶不上变化 (Trang 063–070)",
    cn: "第十六课 · 计划赶不上变化",
    words: [
      { hanzi: "本来", pinyin: "běnlái", pos: "phó./tt.", meaning: "vốn dĩ; ban đầu", examples: [{ zh: "我本来打算周末去旅行，后来临时有事。", pinyin: "Wǒ běnlái dǎsuàn zhōumò qù lǚxíng, hòulái línshí yǒushì.", vi: "Vốn dĩ tôi định cuối tuần đi du lịch, sau đó đột xuất có việc." }] },
      { hanzi: "只好", pinyin: "zhǐhǎo", pos: "phó.", meaning: "đành phải", examples: [{ zh: "外面下起了大雨，我们只好推迟出发。", pinyin: "Wàimiàn xiàqǐle dàyǔ, wǒmen zhǐhǎo tuīchí chūfā.", vi: "Bên ngoài đổ mưa to, chúng tôi đành phải hoãn xuất phát." }] },
      { hanzi: "赶上", pinyin: "gǎnshàng", pos: "đgt.", meaning: "theo kịp, bắt kịp, kịp", examples: [{ zh: "这周末正好赶上期末复习，去不了了。", pinyin: "Zhè zhōumò zhènghǎo gǎnshàng qīmò fùxí, qùbuliǎo le.", vi: "Cuối tuần này đúng lúc vướng ôn thi cuối kỳ nên không đi được nữa." }] },
      { hanzi: "旅行", pinyin: "lǚxíng", pos: "đgt.", meaning: "du lịch", examples: [{ zh: "考完试再出去旅行反而会更轻松。", pinyin: "Kǎowán shì zài chūqù lǚxíng fǎn'ér huì gèng qīngsōng.", vi: "Thi xong rồi hãng đi du lịch ngược lại sẽ thoải mái hơn." }] },
      { hanzi: "推迟", pinyin: "tuīchí", pos: "đgt.", meaning: "trì hoãn, hoãn lại", examples: [{ zh: "原定明天早上的会议推迟到下周二了。", pinyin: "Yuándìng míngtiān zǎoshang de huìyì tuīchí dào xià zhōu'èr le.", vi: "Cuộc họp vốn định vào sáng mai đã được hoãn sang thứ ba tuần sau." }] },
      { hanzi: "取消", pinyin: "qǔxiāo", pos: "đgt.", meaning: "huỷ bỏ, huỷ", examples: [{ zh: "由于天气原因，今晚的航班被迫取消了。", pinyin: "Yóuyú tiānqì yuányīn, jīnwǎn de hángbān bèipò qǔxiāo le.", vi: "Do nguyên nhân thời tiết, chuyến bay tối nay buộc phải hủy bỏ." }] },
      { hanzi: "可惜", pinyin: "kěxī", pos: "tt.", meaning: "đáng tiếc", examples: [{ zh: "演出票都买好了却去不了，真可惜。", pinyin: "Yǎnchūpiào dōu mǎihǎo le què qùbuliǎo, zhēn kěxī.", vi: "Vé biểu diễn đã mua xong mà lại không đi được, thật đáng tiếc." }] },
      { hanzi: "确实", pinyin: "quèshí", pos: "phó.", meaning: "thật sự, quả thực", examples: [{ zh: "你提出的这个建议确实非常有道理。", pinyin: "Nǐ tíchū de zhège jiànyì quèshí fēicháng yǒu dàolǐ.", vi: "Lời khuyên bạn đưa ra quả thực rất có lý." }] },
      { hanzi: "等到", pinyin: "děngdào", pos: "giới.", meaning: "đến lúc, đợi đến khi", examples: [{ zh: "等到放暑假的时候，我们一起去南方玩。", pinyin: "Děngdào fàng shǔjià de shíhou, wǒmen yìqǐ qù nánfāng wán.", vi: "Đợi đến lúc nghỉ hè, chúng ta cùng đi miền Nam chơi nhé." }] },
      { hanzi: "早晨", pinyin: "zǎochen", pos: "dt.", meaning: "buổi sáng, sáng sớm", examples: [{ zh: "早晨的空气最新鲜，很适合跑步。", pinyin: "Zǎochen de kōngqì zuì xīnxiān, hěn shìhé pǎobù.", vi: "Không khí sáng sớm trong lành nhất, rất hợp để chạy bộ." }] },
      { hanzi: "忽然", pinyin: "hūrán", pos: "phó.", meaning: "đột nhiên", examples: [{ zh: "天空中忽然下起了阵雨，说变就变。", pinyin: "Tiānkōng zhōng hūrán xiàqǐle zhènyǔ, shuō biàn jiù biàn.", vi: "Trên bầu trời đột nhiên đổ cơn mưa rào, nói đổi là đổi ngay." }] },
      { hanzi: "增加", pinyin: "zēngjiā", pos: "đgt.", meaning: "tăng, tăng thêm, gia tăng", examples: [{ zh: "这份报告还需要增加几个实际例子。", pinyin: "Zhè fèn bàogào hái xūyào zēngjiā jǐ gè shíjì lìzi.", vi: "Bản báo cáo này vẫn cần bổ sung thêm vài ví dụ thực tế." }] },
      { hanzi: "调整", pinyin: "tiáozhěng", pos: "đgt.", meaning: "điều chỉnh", examples: [{ zh: "根据最新情况，我们及时调整了工作计划。", pinyin: "Gēnjù zuìxīn qíngkuàng, wǒmen jíshí tiáozhěngle gōngzuò jìhuà.", vi: "Dựa theo tình hình mới nhất, chúng tôi đã kịp thời điều chỉnh kế hoạch công việc." }] },
      { hanzi: "错误", pinyin: "cuòwù", pos: "dt./tt.", meaning: "sai lầm, lỗi; sai, nhầm", examples: [{ zh: "交材料前请仔细检查有没有细节错误。", pinyin: "Jiāo cáiliào qián qǐng zǐxì jiǎnchá yǒu méiyǒu xìjié cuòwù.", vi: "Trước khi nộp tài liệu xin hãy kiểm tra kỹ xem có lỗi chi tiết nào không." }] },
      { hanzi: "并且", pinyin: "bìngqiě", pos: "liên.", meaning: "đồng thời, hơn nữa, và", examples: [{ zh: "他改掉了表里的错误，并且补充了新数据。", pinyin: "Tā gǎidiàole biǎo lǐ de cuòwù, bìngqiě bǔchōngle xīn shùjù.", vi: "Anh ấy đã sửa lỗi trong bảng và đồng thời bổ sung dữ liệu mới." }] },
      { hanzi: "例子", pinyin: "lìzi", pos: "dt.", meaning: "ví dụ, dẫn chứng", examples: [{ zh: "老师举了好几个生动的例子来解释语法。", pinyin: "Lǎoshī jǔle hǎo jǐ gè shēngdòng de lìzi lái jiěshì yǔfǎ.", vi: "Thầy giáo nêu mấy ví dụ sinh động để giải thích ngữ pháp." }] },
      { hanzi: "关键", pinyin: "guānjiàn", pos: "dt./tt.", meaning: "then chốt; mấu chốt, quan trọng", examples: [{ zh: "遇到变化时保持好心态才是最关键的。", pinyin: "Yùdào biànhuà shí bǎochí hǎo xīntài cái shì zuì guānjiàn de.", vi: "Khi gặp biến động, giữ tâm thế tốt mới là điều then chốt nhất." }] },
      { hanzi: "详细", pinyin: "xiángxì", pos: "tt.", meaning: "chi tiết, tỉ mỉ, tường tận", examples: [{ zh: "出发前她做了一份非常详细的旅行计划。", pinyin: "Chūfā qián tā zuòle yí fèn fēicháng xiángxì de lǚxíng jìhuà.", vi: "Trước khi lên đường cô ấy lập một kế hoạch du lịch vô cùng chi tiết." }] },
      { hanzi: "时间表", pinyin: "shíjiānbiǎo", pos: "dt.", meaning: "thời gian biểu, lịch trình", examples: [{ zh: "他习惯按照每天的时间表安排学习任务。", pinyin: "Tā xíguàn ànzhào měitiān de shíjiānbiǎo ānpái xuéxí rènwu.", vi: "Anh ấy quen sắp xếp nhiệm vụ học tập theo thời gian biểu hằng ngày." }] },
      { hanzi: "把握", pinyin: "bǎwò", pos: "dt.", meaning: "sự nắm chắc, độ chắc chắn", examples: [{ zh: "准备得越充分，完成任务的把握就越大。", pinyin: "Zhǔnbèi de yuè chōngfèn, wánchéng rènwu de bǎwò jiù yuè dà.", vi: "Chuẩn bị càng đầy đủ thì độ chắc chắn hoàn thành nhiệm vụ càng cao." }] },
      { hanzi: "相反", pinyin: "xiāngfǎn", pos: "liên./tt.", meaning: "ngược lại; trái ngược", examples: [{ zh: "我喜欢提前计划，弟弟相反，更喜欢随性。", pinyin: "Wǒ xǐhuan tíqián jìhuà, dìdi xiāngfǎn, gèng xǐhuan suíxìng.", vi: "Tôi thích lên kế hoạch trước, em trai thì ngược lại, thích tùy hứng hơn." }] },
      { hanzi: "部分", pinyin: "bùfen", pos: "dt.", meaning: "bộ phận, phần", examples: [{ zh: "这本词典的大部分例句都非常实用。", pinyin: "Zhè běn cídiǎn de dà bùfen lìjù dōu fēicháng shíyòng.", vi: "Phần lớn câu ví dụ của cuốn từ điển này đều rất thiết thực." }] },
      { hanzi: "轻松", pinyin: "qīngsōng", pos: "tt.", meaning: "nhẹ nhõm, thoải mái", examples: [{ zh: "听听轻音乐能让人感到格外轻松。", pinyin: "Tīngting qīngyīnyuè néng ràng rén gǎndào géwài qīngsōng.", vi: "Nghe nhạc nhẹ giúp con người cảm thấy vô cùng thư thái." }] },
      { hanzi: "标准", pinyin: "biāozhǔn", pos: "tt./dt.", meaning: "tiêu chuẩn; chuẩn mực", examples: [{ zh: "做事情的方式有很多，并没有绝对的标准。", pinyin: "Zuò shìqing de fāngshì yǒu hěn duō, bìng méiyǒu juéduì de biāozhǔn.", vi: "Có nhiều cách làm việc, không hề có một tiêu chuẩn tuyệt đối nào." }] },
      { hanzi: "严格", pinyin: "yángé", pos: "tt./đgt.", meaning: "nghiêm khắc; thực thi nghiêm ngặt", examples: [{ zh: "他对自己的时间管理要求非常严格。", pinyin: "Tā duì zìjǐ de shíjiān guǎnlǐ yāoqiú fēicháng yángé.", vi: "Anh ấy yêu cầu rất nghiêm khắc với việc quản lý thời gian của bản thân." }] },
      { hanzi: "取得", pinyin: "qǔdé", pos: "đgt.", meaning: "đạt được", examples: [{ zh: "通过努力，她在这次比赛中取得了好成绩。", pinyin: "Tōngguò nǔlì, tā zài zhè cì bǐsài zhōng qǔdéle hǎo chéngjì.", vi: "Nhờ nỗ lực, cô ấy đã đạt được thành tích tốt trong cuộc thi lần này." }] },
      { hanzi: "说不定", pinyin: "shuōbudìng", pos: "phó.", meaning: "có lẽ", examples: [{ zh: "改变计划说不定还会带来意想不到的惊喜。", pinyin: "Gǎibiàn jìhuà shuōbudìng hái huì dàilái yìxiǎngbúdào de jīngxǐ.", vi: "Thay đổi kế hoạch biết đâu lại mang đến niềm vui bất ngờ." }] },
      { hanzi: "灵活", pinyin: "línghuó", pos: "tt.", meaning: "linh hoạt, nhanh nhẹn, nhanh nhạy", examples: [{ zh: "面对新情况，我们要学会灵活处理问题。", pinyin: "Miànduì xīn qíngkuàng, wǒmen yào xuéhuì línghuó chǔlǐ wèntí.", vi: "Trước tình huống mới, chúng ta cần học cách xử lý vấn đề linh hoạt." }] },
      { hanzi: "一切", pinyin: "yíqiè", pos: "đt.", meaning: "tất cả, mọi, mọi thứ", examples: [{ zh: "希望你新的工作和生活一切顺利。", pinyin: "Xīwàng nǐ xīn de gōngzuò hé shēnghuó yíqiè shùnlì.", vi: "Chúc công việc và cuộc sống mới của bạn mọi sự hanh thông." }] },
      { hanzi: "却", pinyin: "què", pos: "phó.", meaning: "nhưng, lại, trái lại", examples: [{ zh: "计划得很好，实际做起来却遇到了不少变化。", pinyin: "Jìhuà de hěn hǎo, shíjì zuò qǐlái què yùdàole bù shǎo biànhuà.", vi: "Lên kế hoạch rất hay, nhưng khi bắt tay làm lại gặp không ít thay đổi." }] },
      { hanzi: "不得不", pinyin: "bùdébù", pos: "phó.", meaning: "đành phải, buộc phải", examples: [{ zh: "因为临时加班，我不得不取消今晚的约会。", pinyin: "Yīnwèi línshí jiābān, wǒ bùdébù qǔxiāo jīnwǎn de yuēhuì.", vi: "Vì tăng ca đột xuất, tôi buộc phải hủy cuộc hẹn tối nay." }] },
      { hanzi: "约", pinyin: "yuē", pos: "đgt./phó.", meaning: "hẹn; khoảng", examples: [{ zh: "我和朋友约好了周六一起去逛博物馆。", pinyin: "Wǒ hé péngyou yuēhǎo le zhōuliù yìqǐ qù guàng bówùguǎn.", vi: "Tôi và bạn đã hẹn nhau thứ bảy cùng đi tham quan bảo tàng." }] },
      { hanzi: "不便", pinyin: "búbiàn", pos: "tt./đgt.", meaning: "không tiện; không thích hợp", examples: [{ zh: "临时更改时间给大家带来了不便，敬请谅解。", pinyin: "Línshí gēnggǎi shíjiān gěi dàjiā dàiláile búbiàn, jìngqǐng liàngjiě.", vi: "Đổi giờ đột xuất gây bất tiện cho mọi người, rất mong thông cảm." }] },
      { hanzi: "失望", pinyin: "shīwàng", pos: "tt./đgt.", meaning: "thất vọng", examples: [{ zh: "遇到挫折不要失望，换条路也能到达终点。", pinyin: "Yùdào cuòzhé búyào shīwàng, huàn tiáo lù yě néng dàodá zhōngdiǎn.", vi: "Gặp trắc trở đừng thất vọng, đổi con đường khác vẫn có thể tới đích." }] },
      { hanzi: "也许", pinyin: "yěxǔ", pos: "phó.", meaning: "có lẽ", examples: [{ zh: "这次变化也许会给你带来更好的机会。", pinyin: "Zhè cì biànhuà yěxǔ huì gěi nǐ dàilái gèng hǎo de jīhuì.", vi: "Sự thay đổi lần này có lẽ sẽ mang lại cho bạn cơ hội tốt hơn." }] },
      { hanzi: "逛", pinyin: "guàng", pos: "đgt.", meaning: "đi dạo", examples: [{ zh: "没买到电影票，我们改去逛书店也很开心。", pinyin: "Méi mǎidào diànyǐngpiào, wǒmen gǎi qù guàng shūdiàn yě hěn kāixīn.", vi: "Không mua được vé xem phim, chúng tôi đổi sang đi dạo hiệu sách cũng rất vui." }] },
      { hanzi: "有趣", pinyin: "yǒuqù", pos: "tt.", meaning: "thú vị", examples: [{ zh: "我们在老街上发现了一家非常有趣的咖啡馆。", pinyin: "Wǒmen zài lǎojiē shàng fāxiànle yì jiā fēicháng yǒuqù de kāfēiguǎn.", vi: "Chúng tôi phát hiện một quán cà phê rất thú vị trên phố cổ." }] },
      { hanzi: "观看", pinyin: "guānkàn", pos: "đgt.", meaning: "xem, theo dõi", examples: [{ zh: "今晚有很多观众在现场观看这场球赛。", pinyin: "Jīnwǎn yǒu hěn duō guānzhòng zài xiànchǎng guānkàn zhè chǎng qiúsài.", vi: "Tối nay có rất nhiều khán giả theo dõi trực tiếp trận bóng này." }] },
      { hanzi: "部", pinyin: "bù", pos: "lượng.", meaning: "bộ (sách, phim)", examples: [{ zh: "周末我们在家一起看了一部很感人的电影。", pinyin: "Zhōumò wǒmen zài jiā yìqǐ kànle yí bù hěn gǎnrén de diànyǐng.", vi: "Cuối tuần chúng tôi ở nhà cùng xem một bộ phim rất cảm động." }] },
      { hanzi: "无法", pinyin: "wúfǎ", pos: "đgt.", meaning: "không có cách nào", examples: [{ zh: "生活中总有一些变化是我们无法提前预料的。", pinyin: "Shēnghuó zhōng zǒng yǒu yìxiē biànhuà shì wǒmen wúfǎ tíqián yùliào de.", vi: "Trong cuộc sống luôn có những biến đổi mà ta không cách nào đoán trước được." }] },
      { hanzi: "接受", pinyin: "jiēshòu", pos: "đgt.", meaning: "chấp nhận, tiếp thu", examples: [{ zh: "学会接受变化并积极调整，才能不断进步。", pinyin: "Xuéhuì jiēshòu biànhuà bìng jījí tiáozhěng, cái néng búduàn jìnbù.", vi: "Học cách chấp nhận thay đổi và tích cực điều chỉnh thì mới không ngừng tiến bộ." }] },
    ],
    passages: [
      {
        id: "hsk4-l16-p1",
        title: "Bài khóa 1 (课文 1 — Trang 063): Hoãn chuyến du lịch cuối tuần để ôn thi",
        page: "063",
        context: "推迟旅行先准备考试",
        contextVi: "Bạch Gia Nguyệt hoãn chuyến du lịch cuối tuần; Vương Nhất Tuyết khuyên đi sau khi thi xong",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "本来打算旅行，只好推迟",
            pinyin: "Běnlái dǎsuàn lǚxíng, zhǐhǎo tuīchí",
            vi: "Bạch Gia Nguyệt vốn định đi du lịch cuối tuần nhưng đành phải hoãn lại để ôn thi; Vương Nhất Tuyết khuyên đợi thi xong hãy đi sẽ thoải mái hơn.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 063)",
            answer: "A",
            answerText: "Hoãn đi du lịch để ôn thi (A)",
          },
          {
            question: "Câu hỏi 2 (Trang 063)",
            answer: "D",
            answerText: "Khuyên đi du lịch sau khi thi xong (D)",
          },
        ],
      },
      {
        id: "hsk4-l16-p2",
        title: "Bài khóa 2 (课文 2 — Trang 065–066): Dời lịch họp và hoàn thiện tài liệu",
        page: "065–066",
        context: "会议推迟到下周",
        contextVi: "Cuộc họp sáng mai dời sang tuần sau để kiểm tra lỗi và bổ sung ví dụ",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "检查细节错误并增加例子",
            pinyin: "Jiǎnchá xìjié cuòwù bìng zēngjiā lìzi",
            vi: "Cuộc họp sáng mai được dời sang tuần sau; tranh thủ thời gian kiểm tra kỹ các lỗi chi tiết và bổ sung thêm ví dụ minh họa cho tài liệu.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 066)",
            answer: "A",
            answerText: "Cuộc họp dời sang tuần sau (A)",
          },
        ],
      },
      {
        id: "hsk4-l16-p3",
        title: "Bài khóa 3 (课文 3 — Trang 067): Lập kế hoạch chi tiết vs. làm việc linh hoạt",
        page: "067",
        context: "详细时间表与灵活调整",
        contextVi: "So sánh người thích lập thời gian biểu chi tiết và người xử lý linh hoạt",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "详细计划 vs 灵活应变",
            pinyin: "Xiángxì jìhuà vs línghuó yìngbiàn",
            vi: "So sánh hai kiểu người: người thích lập thời gian biểu chi tiết để nắm chắc tiến độ và người thích làm việc linh hoạt thoải mái; mỗi cách đều có ưu điểm riêng, không có đáp án chuẩn tuyệt đối.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l16-p4",
        title: "Bài khóa 4 (课文 4 — Trang 069–070) & Ngữ pháp trọng tâm Bài 16",
        page: "069–070",
        context: "计划赶不上变化",
        contextVi: "Chấp nhận thay đổi để tìm thấy cơ hội mới",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "接受变化 · 积极解决",
            pinyin: "Jiēshòu biànhuà · Jījí jiějué",
            vi: "Kế hoạch không theo kịp biến đổi, nhưng sự thay đổi đôi khi mang lại cơ hội và khả năng mới; điều quan trọng là bình tĩnh chấp nhận, thích nghi và tìm cách giải quyết.",
          },
          {
            speaker: "Ngữ pháp",
            hanzi: "说 + V/Adj + 就 + V/Adj",
            pinyin: "shuō + V/Adj + jiù + V/Adj",
            vi: "Điểm ngữ pháp trọng tâm: Cấu trúc “说 + động từ/tính từ + 就 + động từ/tính từ” biểu thị sự việc hoặc trạng thái thay đổi rất nhanh, bất ngờ (ví dụ: 天气说变就变).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 070)",
            answer: "D",
            answerText: "Thay đổi có thể mang lại cơ hội/khả năng mới (D)",
          },
          {
            question: "Câu hỏi 2 (Trang 070)",
            answer: "D",
            answerText: "Cần chấp nhận, thích nghi và tìm cách giải quyết (D)",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-17",
    name: "Bài 17: 运动让我更健康 (Trang 075–081)",
    cn: "第十七课 · 运动让我更健康",
    words: [
      { hanzi: "路过", pinyin: "lùguò", pos: "đgt.", meaning: "đi ngang qua", examples: [{ zh: "每天下班路过公园时，我都会进去跑两圈。", pinyin: "Měitiān xiàbān lùguò gōngyuán shí, wǒ dōu huì jìnqù pǎo liǎng quān.", vi: "Mỗi ngày tan làm đi ngang qua công viên, tôi đều ghé vào chạy hai vòng." }] },
      { hanzi: "趟", pinyin: "tàng", pos: "lượng.", meaning: "chuyến", examples: [{ zh: "下午我打算去一趟公司旁边的健身房。", pinyin: "Xiàwǔ wǒ dǎsuàn qù yí tàng gōngsī pángbiān de jiànshēnfáng.", vi: "Chiều nay tôi định ghé một chuyến qua phòng tập gym cạnh công ty." }] },
      { hanzi: "健身房", pinyin: "jiànshēnfáng", pos: "dt.", meaning: "phòng tập thể hình, phòng gym", examples: [{ zh: "公司附近新开了一家设备齐全的健身房。", pinyin: "Gōngsī fùjìn xīn kāile yì jiā shèbèi qíquán de jiànshēnfáng.", vi: "Gần công ty mới mở một phòng tập gym trang thiết bị đầy đủ." }] },
      { hanzi: "健身", pinyin: "jiànshēn", pos: "đgt.", meaning: "rèn luyện thể chất, tập gym", examples: [{ zh: "坚持健身不仅能减重，还能让人精力充沛。", pinyin: "Jiānchí jiànshēn bùjǐn néng jiǎnzhòng, hái néng ràng rén jīnglì chōngpèi.", vi: "Kiên trì tập thể hình không chỉ giúp giảm cân mà còn giúp tràn đầy năng lượng." }] },
      { hanzi: "体重", pinyin: "tǐzhòng", pos: "dt.", meaning: "cân nặng, trọng lượng cơ thể", examples: [{ zh: "锻炼一个月后，他的体重减轻了三公斤。", pinyin: "Duànliàn yí gè yuè hòu, tā de tǐzhòng jiǎnqīngle sān gōngjīn.", vi: "Sau một tháng rèn luyện, cân nặng của anh ấy đã giảm được ba cân." }] },
      { hanzi: "会员", pinyin: "huìyuán", pos: "dt.", meaning: "hội viên", examples: [{ zh: "杨同乐已经办了那家健身房的年度会员卡。", pinyin: "Yáng Tónglè yǐjīng bànle nà jiā jiànshēnfáng de niándù huìyuánkǎ.", vi: "Dương Đồng Lạc đã làm thẻ hội viên năm ở phòng gym đó rồi." }] },
      { hanzi: "饼干", pinyin: "bǐnggān", pos: "dt.", meaning: "bánh quy", examples: [{ zh: "运动前可以吃两块全麦饼干补充能量。", pinyin: "Yùndòng qián kěyǐ chī liǎng kuài quánmài bǐnggān bǔchōng néngliàng.", vi: "Trước khi tập có thể ăn hai chiếc bánh quy nguyên cám để bổ sung năng lượng." }] },
      { hanzi: "酸奶", pinyin: "suānnǎi", pos: "dt.", meaning: "sữa chua", examples: [{ zh: "我每天早餐喜欢喝一杯无糖酸奶。", pinyin: "Wǒ měitiān zǎocān xǐhuan hē yì bēi wútáng suānnǎi.", vi: "Bữa sáng mỗi ngày tôi thích uống một cốc sữa chua không đường." }] },
      { hanzi: "果汁", pinyin: "guǒzhī", pos: "dt.", meaning: "nước ép hoa quả", examples: [{ zh: "新鲜榨出来的橙汁比瓶装果汁更健康。", pinyin: "Xīnxiān zhà chūlái de chéngzhī bǐ píngzhuāng guǒzhī gèng jiànkāng.", vi: "Nước cam vắt tươi lành mạnh hơn nước ép đóng chai." }] },
      { hanzi: "教练", pinyin: "jiàoliàn", pos: "dt.", meaning: "huấn luyện viên", examples: [{ zh: "这里的健身教练既专业又热情。", pinyin: "Zhèlǐ de jiànshēn jiàoliàn jì zhuānyè yòu rèqíng.", vi: "Huấn luyện viên thể hình ở đây vừa chuyên nghiệp vừa nhiệt tình." }] },
      { hanzi: "动作", pinyin: "dòngzuò", pos: "dt.", meaning: "động tác, hành động", examples: [{ zh: "教练耐心地纠正了我深蹲的动作。", pinyin: "Jiàoliàn nàixīn de jiūzhèngle wǒ shēndūn de dòngzuò.", vi: "Huấn luyện viên kiên nhẫn sửa lại động tác squat cho tôi." }] },
      { hanzi: "科学", pinyin: "kēxué", pos: "tt./dt.", meaning: "khoa học", examples: [{ zh: "科学的运动方式能有效避免身体受伤。", pinyin: "Kēxué de yùndòng fāngshì néng yǒuxiào bìmiǎn shēntǐ shòushāng.", vi: "Phương pháp tập luyện khoa học giúp phòng tránh chấn thương hiệu quả." }] },
      { hanzi: "受伤", pinyin: "shòushāng", pos: "đgt.", meaning: "bị thương", examples: [{ zh: "剧烈运动前一定要热身，以免关节受伤。", pinyin: "Jùliè yùndòng qián yídìng yào rèshēn, yǐmiǎn guānjié shòushāng.", vi: "Trước khi vận động mạnh nhất định phải khởi động để tránh chấn thương khớp." }] },
      { hanzi: "操场", pinyin: "cāochǎng", pos: "dt.", meaning: "sân vận động", examples: [{ zh: "傍晚学校的操场上有很多学生在跑步。", pinyin: "Bàngwǎn xuéxiào de cāochǎng shàng yǒu hěn duō xuésheng zài pǎobù.", vi: "Chiều tối trên sân vận động trường có rất nhiều sinh viên chạy bộ." }] },
      { hanzi: "其中", pinyin: "qízhōng", pos: "dt.", meaning: "trong đó", examples: [{ zh: "我喜欢很多运动，其中最喜欢打乒乓球。", pinyin: "Wǒ xǐhuan hěn duō yùndòng, qízhōng zuì xǐhuan dǎ pīngpāngqiú.", vi: "Tôi thích nhiều môn thể thao, trong đó thích nhất là đánh bóng bàn." }] },
      { hanzi: "之", pinyin: "zhī", pos: "trợ.", meaning: "nối định ngữ với trung tâm ngữ", examples: [{ zh: "乒乓球是中国最受欢迎的运动项目之一。", pinyin: "Pīngpāngqiú shì Zhōngguó zuì shòu huānyíng de yùndòng xiàngmù zhī yī.", vi: "Bóng bàn là một trong những môn thể thao được yêu thích nhất ở Trung Quốc." }] },
      { hanzi: "火", pinyin: "huǒ", pos: "tt./dt.", meaning: "nổi tiếng, hot; lửa", examples: [{ zh: "这家新开的健身房最近在附近特别火。", pinyin: "Zhè jiā xīn kāi de jiànshēnfáng zuìjìn zài fùjìn tèbié huǒ.", vi: "Phòng gym mới mở này dạo gần đây cực kỳ hot ở khu vực xung quanh." }] },
      { hanzi: "好处", pinyin: "hǎochù", pos: "dt.", meaning: "lợi ích, (cái) hay", examples: [{ zh: "每天适度锻炼对睡眠有很多好处。", pinyin: "Měitiān shìdù duànliàn duì shuìmián yǒu hěn duō hǎochù.", vi: "Tập luyện điều độ hằng ngày mang lại nhiều lợi ích cho giấc ngủ." }] },
      { hanzi: "设备", pinyin: "shèbèi", pos: "dt.", meaning: "thiết bị", examples: [{ zh: "馆内的运动设备都是今年刚换的新款。", pinyin: "Guǎn nèi de yùndòng shèbèi dōu shì jīnnián gāng huàn de xīnkuǎn.", vi: "Các thiết bị tập luyện trong phòng đều là mẫu mới vừa thay năm nay." }] },
      { hanzi: "全身", pinyin: "quánshēn", pos: "dt.", meaning: "toàn thân", examples: [{ zh: "游泳是一项能够锻炼到全身的运动。", pinyin: "Yóuyǒng shì yí xiàng nénggòu duànliàn dào quánshēn de yùndòng.", vi: "Bơi lội là môn thể thao có thể rèn luyện toàn thân." }] },
      { hanzi: "准确", pinyin: "zhǔnquè", pos: "tt.", meaning: "chính xác", examples: [{ zh: "把每个健身动作做准确才能达到最佳效果。", pinyin: "Bǎ měi gè jiànshēn dòngzuò zuò zhǔnquè cái néng dádào zuìjiā xiàoguǒ.", vi: "Thực hiện chính xác từng động tác tập thì mới đạt hiệu quả tối ưu." }] },
      { hanzi: "仅仅", pinyin: "jǐnjǐn", pos: "phó.", meaning: "chỉ", examples: [{ zh: "仅仅练习了一个月，他的体力就明显增强了。", pinyin: "Jǐnjǐn liànxíle yí gè yuè, tā de tǐlì jiù míngxiǎn zēngqiáng le.", vi: "Chỉ mới tập một tháng mà thể lực của anh ấy đã tăng lên rõ rệt." }] },
      { hanzi: "表扬", pinyin: "biǎoyáng", pos: "đgt.", meaning: "khen ngợi, biểu dương", examples: [{ zh: "教练表扬他训练认真、动作越来越标准。", pinyin: "Jiàoliàn biǎoyáng tā xùnliàn rènzhēn, dòngzuò yuèláiyuè biāozhǔn.", vi: "Huấn luyện viên khen anh ấy tập luyện chăm chỉ, động tác ngày càng chuẩn." }] },
      { hanzi: "进步", pinyin: "jìnbù", pos: "đgt./tt.", meaning: "tiến bộ", examples: [{ zh: "在大家的鼓励下，她的球技进步得非常快。", pinyin: "Zài dàjiā de gǔlì xià, tā de qiújì jìnbù de fēicháng kuài.", vi: "Dưới sự khích lệ của mọi người, kỹ thuật đánh bóng của cô ấy tiến bộ rất nhanh." }] },
      { hanzi: "鼓励", pinyin: "gǔlì", pos: "đgt.", meaning: "khích lệ, động viên", examples: [{ zh: "朋友的鼓励给了我坚持锻炼的动力。", pinyin: "Péngyou de gǔlì gěile wǒ jiānchí duànliàn de dònglì.", vi: "Sự động viên của bạn bè tiếp cho tôi động lực kiên trì rèn luyện." }] },
      { hanzi: "帅", pinyin: "shuài", pos: "tt.", meaning: "đẹp trai", examples: [{ zh: "他在球场上挥拍扣杀的样子真帅！", pinyin: "Tā zài qiúchǎng shàng huīpāi kòushā de yàngzi zhēn shuài!", vi: "Dáng vẻ anh ấy vung vợt đập bóng trên sân trông thật ngầu!" }] },
      { hanzi: "乒乓球", pinyin: "pīngpāngqiú", pos: "dt.", meaning: "bóng bàn", examples: [{ zh: "在中国，不论老人还是孩子都爱打乒乓球。", pinyin: "Zài Zhōngguó, búlùn lǎorén háishi háizi dōu ài dǎ pīngpāngqiú.", vi: "Ở Trung Quốc, bất kể người già hay trẻ nhỏ đều thích chơi bóng bàn." }] },
      { hanzi: "队", pinyin: "duì", pos: "dt.", meaning: "đội", examples: [{ zh: "中国乒乓球队在国际大赛中屡获冠军。", pinyin: "Zhōngguó pīngpāngqiúduì zài guójì dàsài zhōng lǚ huò guànjūn.", vi: "Đội tuyển bóng bàn Trung Quốc nhiều lần giành chức vô địch ở các giải lớn quốc tế." }] },
      { hanzi: "项", pinyin: "xiàng", pos: "lượng.", meaning: "hạng mục", examples: [{ zh: "跑步是一项简单又省钱的有氧运动。", pinyin: "Pǎobù shì yí xiàng jiǎndān yòu shěngqián de yǒuyǎng yùndòng.", vi: "Chạy bộ là một môn vận động hiếu khí đơn giản mà tiết kiệm." }] },
      { hanzi: "赢得", pinyin: "yíngdé", pos: "đgt.", meaning: "giành được", examples: [{ zh: "队员们凭着顽强拼搏赢得了观众的尊重。", pinyin: "Duìyuánmen píngzhe wánqiáng pīnbó yíngdéle guānzhòng de zūnzhòng.", vi: "Các tuyển thủ nhờ nỗ lực ngoan cường đã giành được sự tôn trọng của khán giả." }] },
      { hanzi: "叫作", pinyin: "jiàozuò", pos: "đgt.", meaning: "gọi là", examples: [{ zh: "乒乓球在中国常常被人们叫作“国球”。", pinyin: "Pīngpāngqiú zài Zhōngguó chángcháng bèi rénmen jiàozuò “guóqiú”.", vi: "Bóng bàn ở Trung Quốc thường được mọi người gọi là “quốc cầu”." }] },
      { hanzi: "梦", pinyin: "mèng", pos: "dt./đgt.", meaning: "giấc mơ", examples: [{ zh: "站上世界大赛的领奖台是他一直以来的梦。", pinyin: "Zhànshàng shìjiè dàsài de lǐngjiǎngtái shì tā yìzhí yǐlái de mèng.", vi: "Bước lên bục nhận giải của giải đấu thế giới là giấc mơ bấy lâu của anh ấy." }] },
      { hanzi: "不断", pinyin: "búduàn", pos: "phó./đgt.", meaning: "không ngừng", examples: [{ zh: "运动员们通过不断训练来突破自己的极限。", pinyin: "Yùndòngyuánmen tōngguò búduàn xùnliàn lái tūpò zìjǐ de jíxiàn.", vi: "Các vận động viên không ngừng tập luyện để bứt phá giới hạn của bản thân." }] },
      { hanzi: "队员", pinyin: "duìyuán", pos: "dt.", meaning: "thành viên đội", examples: [{ zh: "年轻队员向老队员请教比赛经验。", pinyin: "Niánqīng duìyuán xiàng lǎo duìyuán qǐngjiào bǐsài jīngyàn.", vi: "Tuyển thủ trẻ học hỏi kinh nghiệm thi đấu từ các đàn anh trong đội." }] },
      { hanzi: "训练", pinyin: "xùnliàn", pos: "đgt.", meaning: "huấn luyện", examples: [{ zh: "球队每天都在体育馆进行高强度训练。", pinyin: "Qiúduì měitiān dōu zài tǐyùguǎn jìnxíng gāo qiángdù xùnliàn.", vi: "Đội bóng ngày nào cũng tập luyện cường độ cao tại nhà thi đấu." }] },
      { hanzi: "球队", pinyin: "qiúduì", pos: "dt.", meaning: "đội bóng", examples: [{ zh: "我们学校的篮球队今年打进了决赛。", pinyin: "Wǒmen xuéxiào de lánqiúduì jīnnián dǎjìnle juésài.", vi: "Đội bóng rổ trường chúng tôi năm nay đã lọt vào vòng chung kết." }] },
      { hanzi: "球迷", pinyin: "qiúmí", pos: "dt.", meaning: "người hâm mộ bóng", examples: [{ zh: "看台上坐满了为球队加油助威的球迷。", pinyin: "Kàntái shàng zuòmǎnle wèi qiúduì jiāyóu zhùwēi de qiúmí.", vi: "Trên khán đài chật kín người hâm mộ cổ vũ cho đội bóng." }] },
      { hanzi: "梦想", pinyin: "mèngxiǎng", pos: "dt./đgt.", meaning: "ước mơ; mơ ước", examples: [{ zh: "只要坚持努力，梦想终有一天会实现。", pinyin: "Zhǐyào jiānchí nǔlì, mèngxiǎng zhōng yǒu yì tiān huì shíxiàn.", vi: "Chỉ cần kiên trì nỗ lực, ước mơ rồi sẽ có ngày trở thành hiện thực." }] },
      { hanzi: "大赛", pinyin: "dàsài", pos: "dt.", meaning: "cuộc thi lớn, sự kiện lớn", examples: [{ zh: "她正在积极备战下个月的全国乒乓球大赛。", pinyin: "Tā zhèngzài jījí bèizhàn xià gè yuè de quánguó pīngpāngqiú dàsài.", vi: "Cô ấy đang tích cực chuẩn bị cho giải đấu bóng bàn toàn quốc tháng sau." }] },
      { hanzi: "赢", pinyin: "yíng", pos: "đgt.", meaning: "giành được, thắng", examples: [{ zh: "经过五局激战，我们队终于赢了这场比赛。", pinyin: "Jīngguò wǔ jú jīzhàn, wǒmen duì zhōngyú yíngle zhè chǎng bǐsài.", vi: "Sau năm hiệp đấu kịch tính, đội chúng tôi cuối cùng đã thắng trận này." }] },
      { hanzi: "连", pinyin: "lián", pos: "giới.", meaning: "ngay cả, dù cho", examples: [{ zh: "社区里连六七岁的小朋友都会打乒乓球。", pinyin: "Shèqū lǐ lián liù-qī suì de xiǎopéngyou dōu huì dǎ pīngpāngqiú.", vi: "Trong khu dân cư ngay cả các em nhỏ sáu bảy tuổi cũng biết đánh bóng bàn." }] },
    ],
    passages: [
      {
        id: "hsk4-l17-p1",
        title: "Bài khóa 1 (课文 1 — Trang 075): Dương Đồng Lạc đăng ký hội viên phòng gym",
        page: "075",
        context: "新开的健身房办会员卡",
        contextVi: "Phòng gym mới mở ngay cạnh công ty rất tiện đi tập",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "公司旁边的健身房会员",
            pinyin: "Gōngsī pángbiān de jiànshēnfáng huìyuán",
            vi: "Dương Đồng Lạc bắt đầu đi tập tại phòng gym mới mở ngay cạnh công ty và đã đăng ký làm thẻ hội viên.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 075)",
            answer: "B",
            answerText: "Đáp án đúng: B",
          },
          {
            question: "Câu hỏi 2 (Trang 075)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
        ],
      },
      {
        id: "hsk4-l17-p2",
        title: "Bài khóa 2 (课文 2 — Trang 077): Tiết kiệm thời gian đi lại & huấn luyện viên chuyên nghiệp",
        page: "077",
        context: "专业热情的健身教练",
        contextVi: "So sánh phòng gym gần nhà và phòng gym cạnh công ty",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "省时间 · 教练热情专业",
            pinyin: "Shěng shíjiān · Jiàoliàn rèqíng zhuānyè",
            vi: "Phòng gym gần nhà trước đây tốn nhiều thời gian đi lại sau giờ làm; phòng gym cạnh công ty vừa tiện vừa có huấn luyện viên nhiệt tình, hướng dẫn động tác khoa học để tránh chấn thương.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 077)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 077)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
        ],
      },
      {
        id: "hsk4-l17-p3",
        title: "Bài khóa 3 (课文 3 — Trang 079): Hiệu quả sau một tháng kiên trì tập luyện",
        page: "079",
        context: "坚持健身一个月的变化",
        contextVi: "Môi trường, thiết bị và huấn luyện viên tốt giúp tiến bộ rõ rệt",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "身体更健康 · 受到教练表扬",
            pinyin: "Shēntǐ gèng jiànkāng · Shòudào jiàoliàn biǎoyáng",
            vi: "Phòng gym thu hút đông khách nhờ môi trường sạch đẹp, thiết bị hiện đại và huấn luyện viên giỏi; chỉ sau khoảng 1 tháng tập luyện, Dương Đồng Lạc khỏe khoắn hơn hẳn và được khen ngợi.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l17-p4",
        title: "Bài khóa 4 (课文 4 — Trang 081): Bóng bàn — Môn thể thao phổ biến khắp Trung Quốc",
        page: "081",
        context: "中国乒乓球队与全民乒乓",
        contextVi: "Đội tuyển bóng bàn Trung Quốc và phong trào chơi bóng bàn mọi lứa tuổi",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "乒乓球深受欢迎",
            pinyin: "Pīngpāngqiú shēn shòu huānyíng",
            vi: "Đội tuyển bóng bàn Trung Quốc nổi tiếng thế giới với tinh thần khổ luyện không ngừng; bóng bàn cũng là môn thể thao gần gũi, phổ biến với cả người già lẫn giới trẻ.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 081)",
            answer: "D",
            answerText: "Phổ biến với cả người già và người trẻ (D)",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-18",
    name: "Bài 18: 科技改变生活 (Trang 087–093)",
    cn: "第十八课 · 科技改变生活",
    words: [
      { hanzi: "猜", pinyin: "cāi", pos: "đgt.", meaning: "đoán, phỏng đoán", examples: [{ zh: "你猜我今天是怎么这么快到学校的？", pinyin: "Nǐ cāi wǒ jīntiān shì zěnme zhème kuài dào xuéxiào de?", vi: "Bạn đoán xem hôm nay tôi làm thế nào mà tới trường nhanh vậy?" }] },
      { hanzi: "共享单车", pinyin: "gòngxiǎng dānchē", pos: "dt.", meaning: "xe đạp công cộng", examples: [{ zh: "出了地铁站骑一辆共享单车回学校非常方便。", pinyin: "Chūle dìtiězhàn qí yí liàng gòngxiǎng dānchē huí xuéxiào fēicháng fāngbiàn.", vi: "Ra khỏi ga tàu điện ngầm đạp một chiếc xe đạp công cộng về trường rất tiện." }] },
      { hanzi: "出口", pinyin: "chūkǒu", pos: "dt.", meaning: "lối ra, cửa ra", examples: [{ zh: "地铁站B出口旁边停着一排共享单车。", pinyin: "Dìtiězhàn B chūkǒu pángbiān tíngzhe yì pái gòngxiǎng dānchē.", vi: "Cạnh cửa ra B của ga tàu điện ngầm có đỗ một hàng xe đạp công cộng." }] },
      { hanzi: "推", pinyin: "tuī", pos: "đgt.", meaning: "đẩy", examples: [{ zh: "上坡骑不动的时候，我就推着自行车走。", pinyin: "Shàngpō qíbudòng de shíhou, wǒ jiù tuīzhe zìxíngchē zǒu.", vi: "Lúc lên dốc không đạp nổi thì tôi dắt đẩy xe đạp đi bộ." }] },
      { hanzi: "对", pinyin: "duì", pos: "đgt.", meaning: "hướng vào, nhằm vào", examples: [{ zh: "请把手机摄像头对准车上的二维码。", pinyin: "Qǐng bǎ shǒujī shèxiàngtóu duìzhǔn chē shàng de èrwéimǎ.", vi: "Xin hãy hướng camera điện thoại thẳng vào mã QR trên xe." }] },
      { hanzi: "二维码", pinyin: "èrwéimǎ", pos: "dt.", meaning: "mã QR", examples: [{ zh: "用手机扫一下二维码就能打开车锁。", pinyin: "Yòng shǒujī sǎo yíxià èrwéimǎ jiù néng dǎkāi chēsuǒ.", vi: "Dùng điện thoại quét mã QR một cái là mở được khóa xe." }] },
      { hanzi: "注册", pinyin: "zhùcè", pos: "đgt.", meaning: "đăng kí", examples: [{ zh: "第一次使用共享单车需要先在软件上注册账号。", pinyin: "Dì-yī cì shǐyòng gòngxiǎng dānchē xūyào xiān zài ruǎnjiàn shàng zhùcè zhànghào.", vi: "Lần đầu dùng xe đạp công cộng cần đăng ký tài khoản trên ứng dụng trước." }] },
      { hanzi: "费用", pinyin: "fèiyong", pos: "dt.", meaning: "chi phí, phí", examples: [{ zh: "骑共享单车半小时的费用只要一块五。", pinyin: "Qí gòngxiǎng dānchē bàn xiǎoshí de fèiyong zhǐyào yí kuài wǔ.", vi: "Chi phí đi xe đạp công cộng nửa tiếng chỉ tốn một tệ rưỡi." }] },
      { hanzi: "说明", pinyin: "shuōmíng", pos: "dt./đgt.", meaning: "hướng dẫn, giải thích", examples: [{ zh: "使用新设备前请先仔细阅读产品说明。", pinyin: "Shǐyòng xīn shèbèi qián qǐng xiān zǐxì yuèdú chǎnpǐn shuōmíng.", vi: "Trước khi dùng thiết bị mới xin hãy đọc kỹ hướng dẫn sử dụng sản phẩm." }] },
      { hanzi: "办事", pinyin: "bànshì", pos: "đgt.", meaning: "giải quyết công việc, làm việc", examples: [{ zh: "现在很多政务都能在网上办理，办事效率很高。", pinyin: "Xiànzài hěn duō zhèngwù dōu néng zài wǎngshàng bànlǐ, bànshì xiàolǜ hěn gāo.", vi: "Hiện nay nhiều thủ tục có thể làm trên mạng, hiệu suất giải quyết công việc rất cao." }] },
      { hanzi: "差点儿", pinyin: "chàdiǎnr", pos: "phó.", meaning: "suýt nữa", examples: [{ zh: "早上路上堵车，我差点儿就迟到了。", pinyin: "Zǎoshang lùshang dǔchē, wǒ chàdiǎnr jiù chídào le.", vi: "Sáng nay trên đường kẹt xe, suýt nữa thì tôi đi muộn." }] },
      { hanzi: "拍", pinyin: "pāi", pos: "đgt.", meaning: "chụp, quay (phim)", examples: [{ zh: "他们小组用手机拍了一段介绍美食的短视频。", pinyin: "Tāmen xiǎozǔ yòng shǒujī pāile yí duàn jièshào měishí de duǎnshìpín.", vi: "Nhóm của họ dùng điện thoại quay một đoạn video ngắn giới thiệu ẩm thực." }] },
      { hanzi: "各个", pinyin: "gègè", pos: "đt./phó.", meaning: "mỗi; từng cái một", examples: [{ zh: "人工智能技术已经应用到生活的各个领域。", pinyin: "Réngōng zhìnéng jìshù yǐjīng yìngyòng dào shēnghuó de gègè lǐngyù.", vi: "Công nghệ trí tuệ nhân tạo đã được ứng dụng vào từng lĩnh vực của đời sống." }] },
      { hanzi: "小组", pinyin: "xiǎozǔ", pos: "dt.", meaning: "nhóm (nhỏ)", examples: [{ zh: "老师把全班同学分成了四个学习小组。", pinyin: "Lǎoshī bǎ quánbān tóngxué fēnchéngle sì gè xuéxí xiǎozǔ.", vi: "Thầy giáo chia cả lớp thành bốn nhóm học tập." }] },
      { hanzi: "讨论", pinyin: "tǎolùn", pos: "đgt.", meaning: "thảo luận, bàn bạc", examples: [{ zh: "小组成员正在热烈讨论短视频的拍摄主题。", pinyin: "Xiǎozǔ chéngyuán zhèngzài rèliè tǎolùn duǎnshìpín de pāishè zhǔtí.", vi: "Các thành viên trong nhóm đang thảo luận sôi nổi về chủ đề quay video ngắn." }] },
      { hanzi: "演", pinyin: "yǎn", pos: "đgt.", meaning: "diễn, đóng vai", examples: [{ zh: "在视频里，智能助手小语演一位专业厨师。", pinyin: "Zài shìpín lǐ, zhìnéng zhùshǒu Xiǎoyǔ yǎn yí wèi zhuānyè chúshī.", vi: "Trong video, trợ lý thông minh Tiểu Ngữ đóng vai một đầu bếp chuyên nghiệp." }] },
      { hanzi: "厨师", pinyin: "chúshī", pos: "dt.", meaning: "đầu bếp", examples: [{ zh: "现在可以在手机上预约专业厨师上门做饭。", pinyin: "Xiànzài kěyǐ zài shǒujī shàng yùyuē zhuānyè chúshī shàngmén zuòfàn.", vi: "Bây giờ có thể đặt lịch trên điện thoại để đầu bếp chuyên nghiệp tới tận nhà nấu ăn." }] },
      { hanzi: "各地", pinyin: "gèdì", pos: "dt.", meaning: "các nơi", examples: [{ zh: "美食节上汇集了全国各地的特色小吃。", pinyin: "Měishíjié shàng huìjíle quánguó gèdì de tèsè xiǎochī.", vi: "Lễ hội ẩm thực quy tụ các món ăn vặt đặc sắc từ khắp mọi miền đất nước." }] },
      { hanzi: "著名", pinyin: "zhùmíng", pos: "tt.", meaning: "nổi tiếng, lừng danh", examples: [{ zh: "北京烤鸭和四川火锅都是中国著名的美食。", pinyin: "Běijīng kǎoyā hé Sìchuān huǒguō dōu shì Zhōngguó zhùmíng de měishí.", vi: "Vịt quay Bắc Kinh và lẩu Tứ Xuyên đều là những món ăn nổi tiếng của Trung Quốc." }] },
      { hanzi: "小吃", pinyin: "xiǎochī", pos: "dt.", meaning: "đồ ăn vặt, quà vặt", examples: [{ zh: "夜市上有很多好吃又不贵的传统小吃。", pinyin: "Yèshì shàng yǒu hěn duō hǎochī yòu bú guì de chuántǒng xiǎochī.", vi: "Ở chợ đêm có rất nhiều món ăn vặt truyền thống vừa ngon vừa rẻ." }] },
      { hanzi: "互联网", pinyin: "hùliánwǎng", pos: "dt.", meaning: "mạng Internet", examples: [{ zh: "短视频发到互联网上后很快就火了起来。", pinyin: "Duǎnshìpín fādào hùliánwǎng shàng hòu hěn kuài jiù huǒle qǐlái.", vi: "Video ngắn đăng lên mạng Internet chẳng mấy chốc đã trở nên nổi tiếng." }] },
      { hanzi: "点赞", pinyin: "diǎnzàn", pos: "đgt.", meaning: "bấm thích, like", examples: [{ zh: "这条美食视频一晚上收获了上千个点赞。", pinyin: "Zhè tiáo měishí shìpín yì wǎnshang shōuhuòle shàngqiān gè diǎnzàn.", vi: "Video ẩm thực này chỉ trong một đêm đã nhận được hàng nghìn lượt thích." }] },
      { hanzi: "AI 眼镜", pinyin: "AI yǎnjìng", pos: "dt.", meaning: "kính AI", examples: [{ zh: "戴上AI眼镜可以实时看到外语翻译字幕。", pinyin: "Dàishàng AI yǎnjìng kěyǐ shíshí kàndào wàiyǔ fānyì zìmù.", vi: "Đeo kính AI có thể nhìn thấy phụ đề dịch ngoại ngữ theo thời gian thực." }] },
      { hanzi: "3D 打印机", pinyin: "3D dǎyìnjī", pos: "dt.", meaning: "máy in 3D", examples: [{ zh: "学生们用3D打印机制作出了精致的建筑模型。", pinyin: "Xuéshengmen yòng 3D dǎyìnjī zhìzuò chūle jīngzhì de jiànzhù móxíng.", vi: "Các sinh viên dùng máy in 3D chế tạo ra những mô hình kiến trúc tinh xảo." }] },
      { hanzi: "上门", pinyin: "shàngmén", pos: "đgt.", meaning: "đến tận nhà", examples: [{ zh: "周末我预约了家政服务员上门打扫卫生。", pinyin: "Zhōumò wǒ yùyuēle jiāzhèng fúwùyuán shàngmén dǎsǎo wèishēng.", vi: "Cuối tuần tôi đặt lịch nhân viên giúp việc tới tận nhà dọn vệ sinh." }] },
      { hanzi: "到底", pinyin: "dàodǐ", pos: "phó.", meaning: "rốt cuộc, chung quy, đến cùng", examples: [{ zh: "什么是“上门经济”，你到底了解多少？", pinyin: "Shénme shì “shàngmén jīngjì”, nǐ dàodǐ liǎojiě duōshao?", vi: "“Kinh tế đến tận nhà” là gì, rốt cuộc bạn hiểu được bao nhiêu?" }] },
      { hanzi: "仅", pinyin: "jǐn", pos: "phó.", meaning: "chỉ", examples: [{ zh: "仅用一部智能手机就能剪辑出精彩的视频。", pinyin: "Jǐn yòng yí bù zhìnéng shǒujī jiù néng jiǎnjí chū jīngcǎi de shìpín.", vi: "Chỉ cần dùng một chiếc điện thoại thông minh là có thể dựng được video đặc sắc." }] },
      { hanzi: "多样", pinyin: "duōyàng", pos: "tt.", meaning: "đa dạng", examples: [{ zh: "如今的上门服务种类越来越丰富多样。", pinyin: "Rújīn de shàngmén fúwù zhǒnglèi yuèláiyuè fēngfù duōyàng.", vi: "Các loại hình dịch vụ tận nhà ngày nay càng lúc càng phong phú đa dạng." }] },
      { hanzi: "推出", pinyin: "tuīchū", pos: "đgt.", meaning: "tung ra, cho ra mắt, phát hành", examples: [{ zh: "不少平台推出了上门做饭和照顾宠物的服务。", pinyin: "Bù shǎo píngtái tuīchūle shàngmén zuòfàn hé zhàogù chǒngwù de fúwù.", vi: "Không ít nền tảng đã cho ra mắt dịch vụ nấu ăn và chăm thú cưng tại nhà." }] },
      { hanzi: "预约", pinyin: "yùyuē", pos: "đgt.", meaning: "hẹn trước, đặt lịch hẹn", examples: [{ zh: "只要提前在手机上预约，工作人员就会准时到达。", pinyin: "Zhǐyào tíqián zài shǒujī shàng yùyuē, gōngzuò rényuán jiù huì zhǔnshí dàodá.", vi: "Chỉ cần đặt lịch hẹn trước trên điện thoại, nhân viên sẽ tới đúng giờ." }] },
      { hanzi: "取", pinyin: "qǔ", pos: "đgt.", meaning: "lấy, rút", examples: [{ zh: "下班回家顺便去驿站取一下快递。", pinyin: "Xiàbān huíjiā shùnbiàn qù yìzhàn qǔ yíxià kuàidì.", vi: "Tan làm về nhà tiện đường ghé trạm lấy bưu kiện chuyển phát nhanh." }] },
      { hanzi: "原因", pinyin: "yuányīn", pos: "dt.", meaning: "lí do, nguyên nhân", examples: [{ zh: "方便省时是“上门经济”受年轻人欢迎的主要原因。", pinyin: "Fāngbiàn shěngshí shì “shàngmén jīngjì” shòu niánqīngrén huānyíng de zhǔyào yuányīn.", vi: "Tiện lợi tiết kiệm thời gian là nguyên nhân chính khiến “kinh tế tận nhà” được giới trẻ ưa chuộng." }] },
      { hanzi: "然而", pinyin: "rán'ér", pos: "liên.", meaning: "tuy nhiên, nhưng, thế nhưng", examples: [{ zh: "上门服务很方便，然而服务人员的专业水平仍需提高。", pinyin: "Shàngmén fúwù hěn fāngbiàn, rán'ér fúwù rényuán de zhuānyè shuǐpíng réng xū tígāo.", vi: "Dịch vụ tại nhà rất tiện lợi, tuy nhiên trình độ chuyên môn của nhân viên vẫn cần nâng cao." }] },
      { hanzi: "不必", pinyin: "búbì", pos: "phó.", meaning: "không nhất thiết, không bắt buộc", examples: [{ zh: "有了线上服务，很多小事不必亲自跑一趟。", pinyin: "Yǒule xiànshàng fúwù, hěn duō xiǎoshì búbì qīnzì pǎo yí tàng.", vi: "Có dịch vụ trực tuyến rồi, nhiều việc nhỏ không nhất thiết phải tự mình đi một chuyến." }] },
      { hanzi: "亲戚", pinyin: "qīnqi", pos: "dt.", meaning: "họ hàng, bà con, người thân", examples: [{ zh: "周末家里来了好几位亲戚，请厨师上门做饭省了不少事。", pinyin: "Zhōumò jiālǐ láile hǎo jǐ wèi qīnqi, qǐng chúshī shàngmén zuòfàn shěngle bù shǎo shì.", vi: "Cuối tuần nhà có mấy người họ hàng tới chơi, mời đầu bếp đến tận nhà nấu giúp đỡ vất vả biết bao." }] },
      { hanzi: "按", pinyin: "àn", pos: "giới./đgt.", meaning: "theo; ấn", examples: [{ zh: "工作人员完全按客户预约的时间上门服务。", pinyin: "Gōngzuò rényuán wánquán àn kèhù yùyuē de shíjiān shàngmén fúwù.", vi: "Nhân viên phục vụ tận nhà đúng theo thời gian khách hàng đã đặt hẹn." }] },
      { hanzi: "提出", pinyin: "tíchū", pos: "đgt.", meaning: "nêu ra, đề xuất", examples: [{ zh: "赵女士对提高服务质量提出了宝贵的建议。", pinyin: "Zhào nǚshì duì tígāo fúwù zhìliàng tíchūle bǎoguì de jiànyì.", vi: "Cô Triệu đã đề xuất những góp ý quý báu để nâng cao chất lượng dịch vụ." }] },
      { hanzi: "大大", pinyin: "dàdà", pos: "phó.", meaning: "rất nhiều, đáng kể, rõ rệt", examples: [{ zh: "新科技的应用大大提高了人们的生活便利度。", pinyin: "Xīn kējì de yìngyòng dàdà tígāole rénmen de shēnghuó biànlìdù.", vi: "Việc ứng dụng công nghệ mới đã nâng cao đáng kể sự tiện nghi trong đời sống." }] },
      { hanzi: "现有", pinyin: "xiànyǒu", pos: "tt.", meaning: "sẵn có, hiện có, hiện hữu", examples: [{ zh: "平台正在完善现有的培训制度，提升服务质量。", pinyin: "Píngtái zhèngzài wánshàn xiànyǒu de péixùn zhìdù, tíshēng fúwù zhìliàng.", vi: "Nền tảng đang hoàn thiện chế độ đào tạo hiện có nhằm nâng cao chất lượng dịch vụ." }] },
    ],
    passages: [
      {
        id: "hsk4-l18-p1",
        title: "Bài khóa 1 (课文 1 — Trang 087): Annie lần đầu đi xe đạp công cộng tới trường",
        page: "087",
        context: "扫码注册骑共享单车",
        contextVi: "Đi xe buýt rồi quét mã QR đăng ký xe đạp công cộng trên App",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "扫二维码注册骑共享单车",
            pinyin: "Sǎo èrwéimǎ zhùcè qí gòngxiǎng dānchē",
            vi: "Annie đi xe buýt rồi chuyển sang đạp xe đạp công cộng tới trường; lần đầu sử dụng chỉ cần quét mã QR và hoàn tất đăng ký nhanh chóng trên ứng dụng.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 087)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 087)",
            answer: "B",
            answerText: "Đáp án đúng: B",
          },
        ],
      },
      {
        id: "hsk4-l18-p2",
        title: "Bài khóa 2 (课文 2 — Trang 089): Làm video ngắn ẩm thực Trung Quốc kết hợp AI",
        page: "089",
        context: "AI小语演厨师拍美食短视频",
        contextVi: "Nhóm Annie quay video ngắn có AI Tiểu Ngữ đóng vai đầu bếp và nhận nhiều lượt thích",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "短视频发到互联网获得很多点赞",
            pinyin: "Duǎnshìpín fādào hùliánwǎng huòdé hěn duō diǎnzàn",
            vi: "Nhóm của Annie làm video ngắn giới thiệu ẩm thực khắp vùng miền Trung Quốc (có AI 小语 đóng vai đầu bếp), đăng lên mạng Internet và nhận được rất nhiều lượt bấm thích.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 089)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
          {
            question: "Câu hỏi 2 (Trang 089)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
      {
        id: "hsk4-l18-p3",
        title: "Bài khóa 3 (课文 3 — Trang 091): Công nghệ mới trong đời sống hằng ngày",
        page: "091",
        context: "共享单车 · AI眼镜 · 3D打印机 · 上门经济",
        contextVi: "Trò chuyện về các sản phẩm công nghệ và phần mềm miễn phí trên điện thoại",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "科技产品与免费手机软件",
            pinyin: "Kējì chǎnpǐn yǔ miǎnfèi shǒujī ruǎnjiàn",
            vi: "Trò chuyện về xe đạp công cộng, kính AI, máy in 3D, kinh tế xanh và kinh tế đến tận nhà; nhóm Annie quay và dựng video ngắn hoàn toàn bằng điện thoại cùng ứng dụng miễn phí.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 091)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
          {
            question: "Câu hỏi 2 (Trang 091)",
            answer: "B",
            answerText: "Đáp án đúng: B",
          },
        ],
      },
      {
        id: "hsk4-l18-p4",
        title: "Bài khóa 4 (课文 4 — Trang 093): “当代新经济——上门经济” (Kinh tế tận nhà)",
        page: "093",
        context: "当代新经济——上门经济",
        contextVi: "Đặt lịch qua mạng để nhân viên tới tận nhà nấu ăn, chăm thú cưng...",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "网上预约上门服务",
            pinyin: "Wǎngshàng yùyuē shàngmén fúwù",
            vi: "“Kinh tế đến tận nhà” cho phép đặt lịch qua mạng để nhân viên tới nhà làm việc (nấu ăn khi đãi họ hàng, chăm sóc thú cưng...); cô Triệu hài lòng với sự tiện lợi nhưng góp ý nhân viên cần nâng cao thêm tính chuyên nghiệp.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 093)",
            answer: "B",
            answerText: "Đáp án đúng: B",
          },
          {
            question: "Câu hỏi 2 (Trang 093)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-19",
    name: "Bài 19: 他们都很棒 (Trang 100–106)",
    cn: "第十九课 · 他们都很棒",
    words: [
      { hanzi: "话剧", pinyin: "huàjù", pos: "dt.", meaning: "kịch nói", examples: [{ zh: "小雪正在为学校艺术节排练一出话剧。", pinyin: "Xiǎoxuě zhèngzài wèi xuéxiào yìshùjié páiliàn yì chū huàjù.", vi: "Tiểu Tuyết đang tập dượt một vở kịch nói cho lễ hội nghệ thuật của trường." }] },
      { hanzi: "排", pinyin: "pái", pos: "đgt.", meaning: "tập, tập dượt, diễn tập", examples: [{ zh: "为了演好这个角色，他们每天放学后都去排戏。", pinyin: "Wèile yǎnhǎo zhège juésè, tāmen měitiān fàngxué hòu dōu qù páixì.", vi: "Để diễn tốt vai này, ngày nào sau giờ học họ cũng đi tập kịch." }] },
      { hanzi: "艺术", pinyin: "yìshù", pos: "dt.", meaning: "nghệ thuật", examples: [{ zh: "京剧是中国传统戏曲艺术的代表。", pinyin: "Jīngjù shì Zhōngguó chuántǒng xìqǔ yìshù de dàibiǎo.", vi: "Kinh kịch là đại diện tiêu biểu của nghệ thuật hí khúc truyền thống Trung Hoa." }] },
      { hanzi: "内心", pinyin: "nèixīn", pos: "dt.", meaning: "nội tâm, (trong) lòng", examples: [{ zh: "优秀的演员能够通过眼神表达人物的内心感情。", pinyin: "Yōuxiù de yǎnyuán nénggòu tōngguò yǎnshén biǎodá rénwù de nèixīn gǎnqíng.", vi: "Diễn viên xuất sắc có thể truyền tải nội tâm nhân vật qua ánh mắt." }] },
      { hanzi: "自信", pinyin: "zìxìn", pos: "tt./đgt./dt.", meaning: "tự tin; sự tự tin", examples: [{ zh: "妈妈的鼓励让她重新找回了舞台上的自信。", pinyin: "Māma de gǔlì ràng tā chóngxīn zhǎohuíle wǔtái shàng de zìxìn.", vi: "Lời động viên của mẹ giúp cô bé tìm lại sự tự tin trên sân khấu." }] },
      { hanzi: "少年", pinyin: "shàonián", pos: "dt.", meaning: "thiếu niên", examples: [{ zh: "这群充满活力的少年在舞台上尽情歌唱。", pinyin: "Zhè qún chōngmǎn huólì de shàonián zài wǔtái shàng jìnqíng gēchàng.", vi: "Nhóm thiếu niên tràn đầy sức sống ấy thỏa sức ca hát trên sân khấu." }] },
      { hanzi: "歌手", pinyin: "gēshǒu", pos: "dt.", meaning: "ca sĩ", examples: [{ zh: "她从小就梦想成为一名受欢迎的歌手。", pinyin: "Tā cóngxiǎo jiù mèngxiǎng chéngwéi yì míng shòu huānyíng de gēshǒu.", vi: "Từ nhỏ cô ấy đã mơ ước trở thành một ca sĩ được yêu mến." }] },
      { hanzi: "歌声", pinyin: "gēshēng", pos: "dt.", meaning: "giọng hát, tiếng hát", examples: [{ zh: "他优美的歌声给观众留下了深刻的印象。", pinyin: "Tā yōuměi de gēshēng gěi guānzhòng liúxiàle shēnkè de yìnxiàng.", vi: "Giọng hát du dương của anh ấy để lại ấn tượng sâu sắc cho khán giả." }] },
      { hanzi: "度假", pinyin: "dùjià", pos: "đgt.", meaning: "đi nghỉ, nghỉ dưỡng", examples: [{ zh: "演完这场话剧后，全家人打算去海边度假。", pinyin: "Yǎnwán zhè chǎng huàjù hòu, quánjiārén dǎsuàn qù hǎibiān dùjià.", vi: "Diễn xong vở kịch nói này, cả gia đình dự định đi biển nghỉ dưỡng." }] },
      { hanzi: "演员", pinyin: "yǎnyuán", pos: "dt.", meaning: "diễn viên", examples: [{ zh: "台上的京剧演员个个功夫了得。", pinyin: "Tái shàng de Jīngjù yǎnyuán gègè gōngfu liǎodé.", vi: "Các diễn viên Kinh kịch trên sân khấu ai nấy đều có công phu điêu luyện." }] },
      { hanzi: "演唱", pinyin: "yǎnchàng", pos: "đgt.", meaning: "biểu diễn ca khúc, thể hiện", examples: [{ zh: "今晚她将现场演唱三首经典歌曲。", pinyin: "Jīnwǎn tā jiāng xiànchǎng yǎnchàng sān shǒu jīngdiǎn gēqǔ.", vi: "Tối nay cô ấy sẽ biểu diễn trực tiếp ba ca khúc kinh điển." }] },
      { hanzi: "留下", pinyin: "liúxià", pos: "đgt.", meaning: "để lại, lưu lại", examples: [{ zh: "这场精彩的演出给我们留下了难忘的回忆。", pinyin: "Zhè chǎng jīngcǎi de yǎnchū gěi wǒmen liúxiàle nánwàng de huíyì.", vi: "Buổi biểu diễn đặc sắc này đã để lại cho chúng tôi kỷ niệm khó quên." }] },
      { hanzi: "青年", pinyin: "qīngnián", pos: "dt.", meaning: "thanh niên", examples: [{ zh: "越来越多的外国青年开始喜欢中国京剧。", pinyin: "Yuèláiyuè duō de wàiguó qīngnián kāishǐ xǐhuan Zhōngguó Jīngjù.", vi: "Ngày càng nhiều thanh niên nước ngoài bắt đầu yêu thích Kinh kịch Trung Quốc." }] },
      { hanzi: "观众", pinyin: "guānzhòng", pos: "dt.", meaning: "khán giả", examples: [{ zh: "演出结束时，全场观众起立热烈鼓掌。", pinyin: "Yǎnchū jiéshù shí, quánchǎng guānzhòng qǐlì rèliè gǔzhǎng.", vi: "Khi buổi diễn khép lại, toàn bộ khán giả đứng dậy vỗ tay nồng nhiệt." }] },
      { hanzi: "功课", pinyin: "gōngkè", pos: "dt.", meaning: "bài tập, bài vở", examples: [{ zh: "去看京剧前，陈天中提前做了不少文化功课。", pinyin: "Qù kàn Jīngjù qián, Chén Tiānzhōng tíqián zuòle bù shǎo wénhuà gōngkè.", vi: "Trước khi đi xem Kinh kịch, Trần Thiên Trung đã tìm hiểu trước kha khá kiến thức văn hóa." }] },
      { hanzi: "转发", pinyin: "zhuǎnfā", pos: "đgt.", meaning: "chuyển tiếp, chia sẻ", examples: [{ zh: "他把介绍京剧的文章转发给了朋友们。", pinyin: "Tā bǎ jièshào Jīngjù de wénzhāng zhuǎnfā gěile péngyoumen.", vi: "Cậu ấy đã chia sẻ bài viết giới thiệu Kinh kịch cho bạn bè." }] },
      { hanzi: "入口", pinyin: "rùkǒu", pos: "dt.", meaning: "lối vào", examples: [{ zh: "我们在国家大剧院的北门入口处见面吧。", pinyin: "Wǒmen zài Guójiā Dàjùyuàn de běimén rùkǒuchù jiànmiàn ba.", vi: "Chúng ta gặp nhau ở lối vào cổng bắc Nhà hát lớn Quốc gia nhé." }] },
      { hanzi: "国家大剧院", pinyin: "Guójiā Dàjùyuàn", pos: "dtr.", meaning: "Nhà hát lớn Quốc gia", examples: [{ zh: "李文邀请外国朋友去国家大剧院看京剧。", pinyin: "Lǐ Wén yāoqǐng wàiguó péngyou qù Guójiā Dàjùyuàn kàn Jīngjù.", vi: "Lý Văn mời các bạn nước ngoài tới Nhà hát lớn Quốc gia xem Kinh kịch." }] },
      { hanzi: "京剧", pinyin: "Jīngjù", pos: "dtr.", meaning: "Kinh kịch", examples: [{ zh: "京剧融合了唱、念、做、打等多种表演形式。", pinyin: "Jīngjù rónghéle chàng, niàn, zuò, dǎ děng duō zhǒng biǎoyǎn xíngshì.", vi: "Kinh kịch kết hợp nhiều hình thức biểu diễn như hát, thoại, diễn xuất và võ thuật." }] },
      { hanzi: "梅兰芳", pinyin: "Méi Lánfāng", pos: "dtr.", meaning: "Mai Lan Phương", examples: [{ zh: "梅兰芳是享誉世界的中国京剧表演艺术家。", pinyin: "Méi Lánfāng shì xiǎngyù shìjiè de Zhōngguó Jīngjù biǎoyǎn yìshùjiā.", vi: "Mai Lan Phương là nghệ sĩ biểu diễn Kinh kịch Trung Quốc lừng danh thế giới." }] },
      { hanzi: "入", pinyin: "rù", pos: "đgt.", meaning: "vào, nhập", examples: [{ zh: "观众们凭票有序地入场就座。", pinyin: "Guānzhòngmen píng piào yǒuxù de rùchǎng jiùzuò.", vi: "Khán giả cầm vé trật tự đi vào khán phòng ngồi vào chỗ." }] },
      { hanzi: "指", pinyin: "zhǐ", pos: "đgt.", meaning: "chỉ, trỏ", examples: [{ zh: "“台上一分钟，台下十年功”指的是演员多年的刻苦训练。", pinyin: "“Tái shàng yì fēnzhōng, tái xià shí nián gōng” zhǐ de shì yǎnyuán duōnián de kèkǔ xùnliàn.", vi: "“Một phút trên sân khấu, mười năm khổ luyện dưới đài” chỉ sự rèn luyện gian khổ nhiều năm của người nghệ sĩ." }] },
      { hanzi: "功夫", pinyin: "gōngfu", pos: "dt.", meaning: "công phu, kĩ năng, tay nghề", examples: [{ zh: "京剧演员扎实的舞台功夫令人赞叹不已。", pinyin: "Jīngjù yǎnyuán zhāshi de wǔtái gōngfu lìng rén zàntàn bùyǐ.", vi: "Công phu sân khấu vững vàng của diễn viên Kinh kịch khiến ai nấy trầm trồ." }] },
      { hanzi: "获奖", pinyin: "huòjiǎng", pos: "đgt.", meaning: "đoạt giải, giành giải", examples: [{ zh: "这部原创话剧在大学生艺术节上成功获奖。", pinyin: "Zhè bù yuánchuàng huàjù zài dàxuéshēng yìshùjié shàng chénggōng huòjiǎng.", vi: "Vở kịch nói sáng tác mới này đã đoạt giải tại lễ hội nghệ thuật sinh viên." }] },
      { hanzi: "奖", pinyin: "jiǎng", pos: "dt.", meaning: "giải thưởng, phần thưởng", examples: [{ zh: "这是她第一次在全国文学比赛中拿奖。", pinyin: "Zhè shì tā dì-yī cì zài quánguó wénxué bǐsài zhōng ná jiǎng.", vi: "Đây là lần đầu tiên cô ấy giành giải thưởng trong cuộc thi văn học toàn quốc." }] },
      { hanzi: "期待", pinyin: "qīdài", pos: "đgt.", meaning: "mong đợi, kì vọng", examples: [{ zh: "大家都非常期待今晚的正式演出。", pinyin: "Dàjiā dōu fēicháng qīdài jīnwǎn de zhèngshì yǎnchū.", vi: "Mọi người đều hết sức mong đợi buổi công diễn chính thức tối nay." }] },
      { hanzi: "鼓掌", pinyin: "gǔzhǎng", pos: "đgt.", meaning: "vỗ tay", examples: [{ zh: "每当演员完成高难度动作，观众就热烈鼓掌。", pinyin: "Měidāng yǎnyuán wánchéng gāo nándù dòngzuò, guānzhòng jiù rèliè gǔzhǎng.", vi: "Mỗi khi diễn viên hoàn thành động tác khó, khán giả lại vỗ tay vang dội." }] },
      { hanzi: "邀请", pinyin: "yāoqǐng", pos: "đgt.", meaning: "mời (trang trọng)", examples: [{ zh: "演出快结束时，演员热情地邀请观众上台互动。", pinyin: "Yǎnchū kuài jiéshù shí, yǎnyuán rèqíng de yāoqǐng guānzhòng shàngtái hùdòng.", vi: "Gần cuối buổi diễn, các diễn viên nồng nhiệt mời khán giả lên sân khấu giao lưu." }] },
      { hanzi: "庆祝", pinyin: "qìngzhù", pos: "đgt.", meaning: "chúc mừng, kỉ niệm", examples: [{ zh: "大家聚在一起庆祝演出圆满成功。", pinyin: "Dàjiā jù zài yìqǐ qìngzhù yǎnchū yuánmǎn chénggōng.", vi: "Mọi người quây quần bên nhau chúc mừng buổi diễn thành công tốt đẹp." }] },
      { hanzi: "点头", pinyin: "diǎntóu", pos: "đgt.", meaning: "gật đầu", examples: [{ zh: "老师微笑着点头，对她的表现十分满意。", pinyin: "Lǎoshī wēixiàozhe diǎntóu, duì tā de biǎoxiàn shífēn mǎnyì.", vi: "Cô giáo mỉm cười gật đầu, vô cùng hài lòng với phần thể hiện của cô ấy." }] },
      { hanzi: "作品", pinyin: "zuòpǐn", pos: "dt.", meaning: "tác phẩm", examples: [{ zh: "《马可·波罗游记》是一部影响深远的经典作品。", pinyin: "《Mǎkě·Bōluó Yóujì》 shì yí bù yǐngxiǎng shēnyuǎn de jīngdiǎn zuòpǐn.", vi: "“Du ký Marco Polo” là một tác phẩm kinh điển có sức ảnh hưởng sâu rộng." }] },
      { hanzi: "作者", pinyin: "zuòzhě", pos: "dt.", meaning: "tác giả", examples: [{ zh: "这本书的作者用生动的文字记录了旅行见闻。", pinyin: "Zhè běn shū de zuòzhě yòng shēngdòng de wénzì jìlùle lǚxíng jiànwén.", vi: "Tác giả cuốn sách này đã ghi lại những điều mắt thấy tai nghe trên đường du hành bằng ngòi bút sinh động." }] },
      { hanzi: "世纪", pinyin: "shìjì", pos: "dt.", meaning: "thế kỉ", examples: [{ zh: "这部游记向西方读者介绍了十三世纪的中国。", pinyin: "Zhè bù yóujì xiàng Xīfāng dúzhě jièshàole shísān shìjì de Zhōngguó.", vi: "Tập du ký này đã giới thiệu Trung Quốc thế kỷ 13 tới độc giả phương Tây." }] },
      { hanzi: "读者", pinyin: "dúzhě", pos: "dt.", meaning: "độc giả, người đọc", examples: [{ zh: "好的文学作品总能打动不同时代的读者。", pinyin: "Hǎo de wénxué zuòpǐn zǒng néng dǎdòng bùtóng shídài de dúzhě.", vi: "Tác phẩm văn học hay luôn có thể lay động độc giả ở nhiều thời đại khác nhau." }] },
      { hanzi: "作家", pinyin: "zuòjiā", pos: "dt.", meaning: "nhà văn", examples: [{ zh: "老舍是中国现代非常著名的文学作家。", pinyin: "Lǎoshě shì Zhōngguó xiàndài fēicháng zhùmíng de wénxué zuòjiā.", vi: "Lão Xá là nhà văn vô cùng nổi tiếng của văn học hiện đại Trung Quốc." }] },
      { hanzi: "版", pinyin: "bǎn", pos: "dt.", meaning: "phiên bản, ấn bản", examples: [{ zh: "我在图书馆借到了这本书的最新中文译版。", pinyin: "Wǒ zài túshūguǎn jièdàole zhè běn shū de zuìxīn Zhōngwén yìbǎn.", vi: "Tôi đã mượn được ấn bản dịch tiếng Trung mới nhất của cuốn sách này ở thư viện." }] },
      { hanzi: "文章", pinyin: "wénzhāng", pos: "dt.", meaning: "bài viết, bài văn, bài báo", examples: [{ zh: "她经常在博客上发表关于中国文化的文章。", pinyin: "Tā jīngcháng zài bókè shàng fābiǎo guānyú Zhōngguó wénhuà de wénzhāng.", vi: "Cô ấy thường đăng các bài viết về văn hóa Trung Quốc lên blog." }] },
      { hanzi: "全部", pinyin: "quánbù", pos: "dt.", meaning: "toàn bộ", examples: [{ zh: "她打算把留学期间拍的图片全部整理成册。", pinyin: "Tā dǎsuàn bǎ liúxué qījiān pāi de túpiàn quánbù zhěnglǐ chéng cè.", vi: "Cô ấy dự định tập hợp toàn bộ hình ảnh chụp trong thời gian du học thành một tập sách." }] },
      { hanzi: "整理", pinyin: "zhěnglǐ", pos: "đgt.", meaning: "chỉnh lí, thu xếp", examples: [{ zh: "白家月正在整理自己的旅行日记和照片。", pinyin: "Bái Jiāyuè zhèngzài zhěnglǐ zìjǐ de lǚxíng rìjì hé zhàopiàn.", vi: "Bạch Gia Nguyệt đang biên tập sắp xếp lại nhật ký du lịch và ảnh chụp của mình." }] },
      { hanzi: "文字", pinyin: "wénzì", pos: "dt.", meaning: "chữ, chữ viết, văn bản", examples: [{ zh: "每张图片下面都配了一段优美的中文文字。", pinyin: "Měi zhāng túpiàn xiàmiàn dōu pèile yí duàn yōuměi de Zhōngwén wénzì.", vi: "Bên dưới mỗi bức ảnh đều kèm theo một đoạn văn tiếng Trung trau chuốt." }] },
      { hanzi: "图片", pinyin: "túpiàn", pos: "dt.", meaning: "bức tranh, hình ảnh", examples: [{ zh: "图文并茂的文章更容易吸引读者阅读。", pinyin: "Túwén-bìngmào de wénzhāng gèng róngyì xīyǐn dúzhě yuèdú.", vi: "Bài viết kết hợp cả hình ảnh lẫn lời văn dễ thu hút người đọc hơn." }] },
      { hanzi: "报考", pinyin: "bàokǎo", pos: "đgt.", meaning: "đăng kí dự thi", examples: [{ zh: "她决定明年报考中国语言文学专业的研究生。", pinyin: "Tā juédìng míngnián bàokǎo Zhōngguó yǔyán wénxué zhuānyè de yánjiūshēng.", vi: "Cô ấy quyết định năm sau đăng ký dự thi cao học ngành Ngôn ngữ và Văn học Trung Quốc." }] },
      { hanzi: "文学", pinyin: "wénxué", pos: "dt.", meaning: "văn học", examples: [{ zh: "阅读经典文学作品能让我们更懂一个国家。", pinyin: "Yuèdú jīngdiǎn wénxué zuòpǐn néng ràng wǒmen gèng dǒng yí gè guójiā.", vi: "Đọc các tác phẩm văn học kinh điển giúp chúng ta hiểu sâu hơn về một đất nước." }] },
    ],
    passages: [
      {
        id: "hsk4-l19-p1",
        title: "Bài khóa 1 (课文 1 — Trang 100): Tiểu Tuyết tập kịch nói cho lễ hội nghệ thuật",
        page: "100",
        context: "排练艺术节话剧",
        contextVi: "Mẹ động viên Tiểu Tuyết tự tin và hứa sẽ đến cổ vũ",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "排话剧 · 妈妈鼓励加油",
            pinyin: "Pái huàjù · Māma gǔlì jiāyóu",
            vi: "Tiểu Tuyết tập kịch nói cho lễ hội nghệ thuật đã gần xong nhưng vẫn hơi lo quên lời và động tác; mẹ động viên cô bé tự tin và hứa nhất định sẽ đến xem cổ vũ.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 100)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 100)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
        ],
      },
      {
        id: "hsk4-l19-p2",
        title: "Bài khóa 2 (课文 2 — Trang 102): Xem Kinh kịch ở Nhà hát lớn Quốc gia",
        page: "102",
        context: "国家大剧院看京剧",
        contextVi: "Trần Thiên Trung tìm hiểu trước tài liệu và chia sẻ cho bạn bè",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "提前做功课并转发资料",
            pinyin: "Tíqián zuò gōngkè bìng zhuǎnfā zīliào",
            vi: "Lý Văn mời bạn bè đi xem Kinh kịch tại Nhà hát lớn Quốc gia; Trần Thiên Trung chủ động tra cứu tài liệu tìm hiểu trước và chuyển tiếp chia sẻ cho mọi người.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 102)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 102)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
        ],
      },
      {
        id: "hsk4-l19-p3",
        title: "Bài khóa 3 (课文 3 — Trang 104): “精彩的演出” (Buổi biểu diễn đặc sắc)",
        page: "104",
        context: "精彩的京剧演出",
        contextVi: "Công phu điêu luyện của nghệ sĩ Kinh kịch và màn giao lưu cuối buổi",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "演员功夫真棒 · 邀请观众同庆",
            pinyin: "Yǎnyuán gōngfu zhēn bàng · Yāoqǐng guānzhòng tóng qìng",
            vi: "Nhóm Lý Văn thưởng thức Kinh kịch, khâm phục công phu sân khấu điêu luyện của các diễn viên; cuối buổi diễn các nghệ sĩ còn mời khán giả cùng chung vui chúc mừng.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 104)",
            answer: "A",
            answerText: "Đáp án đúng: A",
          },
          {
            question: "Câu hỏi 2 (Trang 104)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
        ],
      },
      {
        id: "hsk4-l19-p4",
        title: "Bài khóa 4 (课文 4 — Trang 106): Nhật ký Bạch Gia Nguyệt & ước mơ học Văn học Trung Quốc",
        page: "106",
        context: "《马可·波罗游记》与《东方旅行日记》",
        contextVi: "Cảm hứng từ Du ký Marco Polo đến dự định thi cao học ngành Văn học",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "整理《东方旅行日记》· 报考中国语言文学",
            pinyin: "Zhěnglǐ 《Dōngfāng Lǚxíng Rìjì》 · Bàokǎo Zhōngguó yǔyán wénxué",
            vi: "Nhật ký của Bạch Gia Nguyệt nhắc tới 《马可·波罗游记》 giới thiệu Trung Quốc thế kỷ 13; cô dự định biên tập hình ảnh và bài viết thành 《东方旅行日记》 đồng thời đăng ký thi cao học ngành Văn học ngôn ngữ Trung Quốc.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 106)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 106)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-lesson-20",
    name: "Bài 20: 看不完也读不完 (Trang 113–120)",
    cn: "第二十课 · 看不完也读不完",
    words: [
      { hanzi: "堵车", pinyin: "dǔchē", pos: "đgt.", meaning: "tắc đường, kẹt xe", examples: [{ zh: "早晚高峰去火车站容易堵车，最好坐地铁。", pinyin: "Zǎowǎn gāofēng qù huǒchēzhàn róngyì dǔchē, zuìhǎo zuò dìtiě.", vi: "Giờ cao điểm sáng chiều đi ga tàu dễ kẹt xe, tốt nhất nên đi tàu điện ngầm." }] },
      { hanzi: "乘", pinyin: "chéng", pos: "đgt.", meaning: "đi (xe), ngồi", examples: [{ zh: "他们决定乘动车去杭州和苏州旅行。", pinyin: "Tāmen juédìng chéng dòngchē qù Hángzhōu hé Sūzhōu lǚxíng.", vi: "Họ quyết định đi tàu cao tốc tới Hàng Châu và Tô Châu du lịch." }] },
      { hanzi: "难道", pinyin: "nándào", pos: "phó.", meaning: "lẽ nào, chẳng lẽ", examples: [{ zh: "外面天都黑了，难道又要下雨了吗？", pinyin: "Wàimiàn tiān dōu hēi le, nándào yòu yào xiàyǔ le ma?", vi: "Ngoài trời tối sầm cả rồi, chẳng lẽ lại sắp mưa nữa sao?" }] },
      { hanzi: "无", pinyin: "wú", pos: "đgt.", meaning: "không có", examples: [{ zh: "动车车厢里既安静又平稳，几乎无噪音。", pinyin: "Dòngchē chēxiāng lǐ jì ānjìng yòu píngwěn, jīhū wú zàoyīn.", vi: "Trong toa tàu cao tốc vừa yên tĩnh vừa êm ái, hầu như không có tiếng ồn." }] },
      { hanzi: "动车", pinyin: "dòngchē", pos: "dt.", meaning: "tàu cao tốc", examples: [{ zh: "从上海坐动车到杭州不到一个小时。", pinyin: "Cóng Shànghǎi zuò dòngchē dào Hángzhōu bú dào yí gè xiǎoshí.", vi: "Từ Thượng Hải đi tàu cao tốc tới Hàng Châu chưa đầy một tiếng đồng hồ." }] },
      { hanzi: "车速", pinyin: "chēsù", pos: "dt.", meaning: "tốc độ xe", examples: [{ zh: "这趟动车的最高车速可以达到每小时三百公里。", pinyin: "Zhè tàng dòngchē de zuìgāo chēsù kěyǐ dádào měi xiǎoshí sānbǎi gōnglǐ.", vi: "Tốc độ tối đa của đoàn tàu cao tốc này có thể đạt 300 km/h." }] },
      { hanzi: "列", pinyin: "liè", pos: "lượng.", meaning: "chuyến, hàng, dãy", examples: [{ zh: "我们乘坐的这列动车下午五点准时发车。", pinyin: "Wǒmen chéngzuò de zhè liè dòngchē xiàwǔ wǔ diǎn zhǔnshí fāchē.", vi: "Chuyến tàu cao tốc chúng tôi đi khởi hành đúng 5 giờ chiều." }] },
      { hanzi: "晚餐", pinyin: "wǎncān", pos: "dt.", meaning: "bữa tối", examples: [{ zh: "大家打算在列车餐车上吃晚餐，到站后直接去西湖。", pinyin: "Dàjiā dǎsuàn zài lièchē cānchē shàng chī wǎncān, dàozhàn hòu zhíjiē qù Xī Hú.", vi: "Mọi người định ăn bữa tối ngay trên tàu, tới ga là đi Tây Hồ luôn." }] },
      { hanzi: "夜", pinyin: "yè", pos: "dt./lượng.", meaning: "đêm", examples: [{ zh: "夜晚的西湖在灯光映照下格外迷人。", pinyin: "Yèwǎn de Xī Hú zài dēngguāng yìngzhào xià géwài mírén.", vi: "Tây Hồ về đêm dưới ánh đèn phản chiếu lại càng quyến rũ." }] },
      { hanzi: "大巴", pinyin: "dàbā", pos: "dt.", meaning: "xe khách, xe buýt", examples: [{ zh: "出了机场就可以坐机场大巴直达市中心。", pinyin: "Chūle jīchǎng jiù kěyǐ zuò jīchǎng dàbā zhídá shìzhōngxīn.", vi: "Ra khỏi sân bay là có thể bắt xe buýt sân bay đi thẳng vào trung tâm thành phố." }] },
      { hanzi: "杭州", pinyin: "Hángzhōu", pos: "dtr.", meaning: "Hàng Châu", examples: [{ zh: "俗话说：“上有天堂，下有苏杭”，杭州风景优美。", pinyin: "Súhuà shuō: “Shàng yǒu tiāntáng, xià yǒu Sū-Háng”, Hángzhōu fēngjǐng yōuměi.", vi: "Tục ngữ có câu: “Trên có thiên đàng, dưới có Tô Hàng”, Hàng Châu phong cảnh tuyệt đẹp." }] },
      { hanzi: "西湖", pinyin: "Xī Hú", pos: "dtr.", meaning: "Tây Hồ", examples: [{ zh: "去杭州旅游一定要去西湖边走一走。", pinyin: "Qù Hángzhōu lǚyóu yídìng yào qù Xī Hú biān zǒu yi zǒu.", vi: "Đi du lịch Hàng Châu nhất định phải ra bờ Tây Hồ dạo bước." }] },
      { hanzi: "苏州", pinyin: "Sūzhōu", pos: "dtr.", meaning: "Tô Châu", examples: [{ zh: "游完杭州后，他们第二天坐动车去了苏州。", pinyin: "Yóuwán Hángzhōu hòu, tāmen dì-èr tiān zuò dòngchē qùle Sūzhōu.", vi: "Chơi ở Hàng Châu xong, hôm sau họ đi tàu cao tốc sang Tô Châu." }] },
      { hanzi: "苏州园林", pinyin: "Sūzhōu Yuánlín", pos: "dtr.", meaning: "Lâm viên Tô Châu", examples: [{ zh: "苏州园林以其精巧典雅的建筑艺术闻名天下。", pinyin: "Sūzhōu Yuánlín yǐ qí jīngqiǎo diǎnyǎ de jiànzhù yìshù wénmíng tiānxià.", vi: "Lâm viên Tô Châu nổi danh thiên hạ nhờ nghệ thuật kiến trúc tinh xảo thanh nhã." }] },
      { hanzi: "安检", pinyin: "ānjiǎn", pos: "đgt.", meaning: "kiểm tra an ninh", examples: [{ zh: "请各位旅客提前准备好证件通过安检。", pinyin: "Qǐng gèwèi lǚkè tíqián zhǔnbèi hǎo zhèngjiàn tōngguò ānjiǎn.", vi: "Xin quý hành khách chuẩn bị sẵn giấy tờ để qua cửa kiểm tra an ninh." }] },
      { hanzi: "登机", pinyin: "dēngjī", pos: "đgt.", meaning: "lên máy bay", examples: [{ zh: "航班将在二十分钟后开始办理登机。", pinyin: "Hángbān jiāng zài èrshí fēnzhōng hòu kāishǐ bànlǐ dēngjī.", vi: "Chuyến bay sẽ bắt đầu làm thủ tục lên máy bay sau hai mươi phút nữa." }] },
      { hanzi: "小说", pinyin: "xiǎoshuō", pos: "dt.", meaning: "tiểu thuyết", examples: [{ zh: "候机的时候他在认真读一本老舍写的小说。", pinyin: "Hòujī de shíhou tā zài rènzhēn dú yì běn Lǎoshě xiě de xiǎoshuō.", vi: "Trong lúc chờ máy bay cậu ấy chăm chú đọc một cuốn tiểu thuyết của Lão Xá." }] },
      { hanzi: "航班", pinyin: "hángbān", pos: "dt.", meaning: "chuyến bay", examples: [{ zh: "这趟飞往西双版纳的航班需要在西安转机。", pinyin: "Zhè tàng fēiwǎng Xīshuāngbǎnnà de hángbān xūyào zài Xī'ān zhuǎnjī.", vi: "Chuyến bay đi Tây Song Bản Nạp này cần quá cảnh tại Tây An." }] },
      { hanzi: "值机", pinyin: "zhíjī", pos: "đgt.", meaning: "làm thủ tục", examples: [{ zh: "我已经在手机上提前选座并办好了值机。", pinyin: "Wǒ yǐjīng zài shǒujī shàng tíqián xuǎnzuò bìng bànhǎole zhíjī.", vi: "Tôi đã chọn chỗ trước và làm xong thủ tục check-in trên điện thoại rồi." }] },
      { hanzi: "旅客", pinyin: "lǚkè", pos: "dt.", meaning: "hành khách, du khách", examples: [{ zh: "节假日期间机场大厅里到处都是出行的旅客。", pinyin: "Jiéjiàrì qījiān jīchǎng dàtīng lǐ dàochù dōu shì chūxíng de lǚkè.", vi: "Trong dịp nghỉ lễ khắp sảnh sân bay đều là hành khách đi du lịch." }] },
      { hanzi: "牌", pinyin: "pái", pos: "dt.", meaning: "thẻ, biển, bảng", examples: [{ zh: "过安检时需要出示身份证和登机牌。", pinyin: "Guò ānjiǎn shí xūyào chūshì shēnfènzhèng hé dēngjīpái.", vi: "Khi qua cửa kiểm tra an ninh cần xuất trình căn cước và thẻ lên máy bay." }] },
      { hanzi: "靠", pinyin: "kào", pos: "đgt.", meaning: "sát, tựa, dựa", examples: [{ zh: "坐飞机时我喜欢选靠窗户的座位看云海。", pinyin: "Zuò fēijī shí wǒ xǐhuan xuǎn kào chuānghu de zuòwèi kàn yúnhǎi.", vi: "Khi đi máy bay tôi thích chọn ghế sát cửa sổ để ngắm biển mây." }] },
      { hanzi: "窗户", pinyin: "chuānghu", pos: "dt.", meaning: "cửa sổ", examples: [{ zh: "透过动车的窗户可以看到江南美丽的水乡风光。", pinyin: "Tòuguò dòngchē de chuānghu kěyǐ kàndào Jiāngnán měilì de shuǐxiāng fēngguāng.", vi: "Nhìn qua cửa sổ tàu cao tốc có thể thấy phong cảnh sông nước Giang Nam tươi đẹp." }] },
      { hanzi: "转机", pinyin: "zhuǎnjī", pos: "đgt.", meaning: "chuyển chuyến bay, quá cảnh", examples: [{ zh: "有时候选择转机航班能比直飞节省不少费用。", pinyin: "Yǒushíhou xuǎnzé zhuǎnjī hángbān néng bǐ zhífēi jiéshěng bù shǎo fèiyong.", vi: "Đôi khi chọn chuyến bay nối chuyến giúp tiết kiệm kha khá chi phí so với bay thẳng." }] },
      { hanzi: "老舍", pinyin: "Lǎoshě", pos: "dtr.", meaning: "Lão Xá", examples: [{ zh: "《茶馆》和《骆驼祥子》都是老舍的代表作。", pinyin: "《Cháguǎn》 hé 《Luòtuo Xiángzi》 dōu shì Lǎoshě de dàibiǎozuò.", vi: "“Quán trà” và “Lạc đà Tường Tử” đều là tác phẩm tiêu biểu của Lão Xá." }] },
      { hanzi: "唐诗", pinyin: "Tángshī", pos: "dtr.", meaning: "thơ Đường", examples: [{ zh: "她带了一本《唐诗三百首》在旅途中阅读。", pinyin: "Tā dàile yì běn 《Tángshī Sānbǎi Shǒu》 zài lǚtú zhōng yuèdú.", vi: "Cô ấy mang theo một cuốn “Ba trăm bài thơ Đường” để đọc trên đường đi." }] },
      { hanzi: "泼水节", pinyin: "Pōshuǐjié", pos: "dtr.", meaning: "Lễ hội Té nước", examples: [{ zh: "每年四月的泼水节是傣族最热闹的传统节日。", pinyin: "Měinián sìyuè de Pōshuǐjié shì Dǎizú zuì rènao de chuántǒng jiérì.", vi: "Lễ hội Té nước vào tháng tư hằng năm là ngày lễ truyền thống náo nhiệt nhất của dân tộc Thái (Đãi)." }] },
      { hanzi: "西双版纳", pinyin: "Xīshuāngbǎnnà", pos: "dtr.", meaning: "Tây Song Bản Nạp", examples: [{ zh: "西双版纳拥有独特的热带雨林风光和民族文化。", pinyin: "Xīshuāngbǎnnà yōngyǒu dútè de rèdài yǔlín fēngguāng hé mínzú wénhuà.", vi: "Tây Song Bản Nạp sở hữu cảnh quan rừng mưa nhiệt đới và văn hóa dân tộc độc đáo." }] },
      { hanzi: "从中", pinyin: "cóngzhōng", pos: "phó.", meaning: "từ trong đó", examples: [{ zh: "多次独自旅行后，他从中总结出了不少实用经验。", pinyin: "Duō cì dúzì lǚxíng hòu, tā cóngzhōng zǒngjié chūle bù shǎo shíyòng jīngyàn.", vi: "Sau nhiều lần du lịch tự túc, anh ấy đúc kết từ đó được không ít kinh nghiệm hữu ích." }] },
      { hanzi: "总结", pinyin: "zǒngjié", pos: "đgt.", meaning: "tổng kết", examples: [{ zh: "每次旅行回来她都会认真总结攻略和花费。", pinyin: "Měi cì lǚxíng huílái tā dōu huì rènzhēn zǒngjié gōnglüè hé huāfèi.", vi: "Mỗi lần đi du lịch về cô ấy đều tổng kết kỹ kinh nghiệm và chi phí." }] },
      { hanzi: "道路", pinyin: "dàolù", pos: "dt.", meaning: "đường, con đường", examples: [{ zh: "读万卷书与行万里路都是成长的重要道路。", pinyin: "Dú wàn juàn shū yǔ xíng wàn lǐ lù dōu shì chéngzhǎng de zhòngyào dàolù.", vi: "Đọc vạn cuốn sách và đi muôn dặm đường đều là con đường trưởng thành quan trọng." }] },
      { hanzi: "特点", pinyin: "tèdiǎn", pos: "dt.", meaning: "đặc điểm", examples: [{ zh: "中国各地的建筑、饮食和风俗都有自己的特点。", pinyin: "Zhōngguó gèdì de jiànzhù, yǐnshí hé fēngsú dōu yǒu zìjǐ de tèdiǎn.", vi: "Kiến trúc, ẩm thực và phong tục từng vùng của Trung Quốc đều có nét đặc trưng riêng." }] },
      { hanzi: "所有", pinyin: "suǒyǒu", pos: "tt.", meaning: "tất cả, toàn bộ", examples: [{ zh: "几乎所有去过西湖的游客都对那里的美景赞不绝口。", pinyin: "Jīhū suǒyǒu qùguò Xī Hú de yóukè dōu duì nàlǐ de měijǐng zànbùjuékǒu.", vi: "Hầu như tất cả du khách từng đến Tây Hồ đều khen ngợi không ngớt cảnh đẹp nơi đây." }] },
      { hanzi: "意见", pinyin: "yìjiàn", pos: "dt.", meaning: "ý kiến", examples: [{ zh: "制定旅行路线前，大家先互相听取了彼此的意见。", pinyin: "Zhìdìng lǚxíng lùxiàn qián, dàjiā xiān hùxiāng tīngqǔle bǐcǐ de yìjiàn.", vi: "Trước khi vạch lộ trình du lịch, mọi người cùng lắng nghe ý kiến của nhau." }] },
      { hanzi: "细", pinyin: "xì", pos: "tt.", meaning: "chi tiết, tỉ mỉ, kĩ, mỏng", examples: [{ zh: "出发前把计划做得细一点，路上就能少很多烦恼。", pinyin: "Chūfā qián bǎ jìhuà zuò de xì yìdiǎn, lùshang jiù néng shǎo hěn duō fánnǎo.", vi: "Trước khi đi lập kế hoạch kỹ một chút thì trên đường sẽ bớt được bao phiền phức." }] },
      { hanzi: "烦恼", pinyin: "fánnǎo", pos: "tt.", meaning: "buồn phiền, phiền não, bực bội", examples: [{ zh: "要是节假日不提前订酒店，到了当地就会很烦恼。", pinyin: "Yàoshi jiéjiàrì bù tíqián dìng jiǔdiàn, dàole dāngdì jiù huì hěn fánnǎo.", vi: "Nếu dịp lễ không đặt khách sạn trước, tới nơi sẽ rất phiền não." }] },
      { hanzi: "百分之", pinyin: "bǎi fēn zhī", pos: "số.", meaning: "phần trăm", examples: [{ zh: "提前一个月订机票有时能节省百分之三十的费用。", pinyin: "Tíqián yí gè yuè dìng jīpiào yǒushí néng jiéshěng bǎi fēn zhī sānshí de fèiyong.", vi: "Đặt vé máy bay trước một tháng đôi khi tiết kiệm được 30% chi phí." }] },
      { hanzi: "节省", pinyin: "jiéshěng", pos: "đgt.", meaning: "tiết kiệm", examples: [{ zh: "选择中转航班帮我们节省了好几百块钱。", pinyin: "Xuǎnzé zhōngzhuǎn hángbān bāng wǒmen jiéshěngle hǎo jǐ bǎi kuài qián.", vi: "Chọn chuyến bay nối chuyến đã giúp chúng tôi tiết kiệm được mấy trăm tệ." }] },
      { hanzi: "当", pinyin: "dàng", pos: "đgt.", meaning: "coi (là), xem như", examples: [{ zh: "人们把泼到身上的水当作吉祥和祝福的象征。", pinyin: "Rénmen bǎ pō dào shēnshang de shuǐ dàngzuò jíxiáng hé zhùfú de xiàngzhēng.", vi: "Mọi người coi làn nước té lên người như biểu tượng của may mắn và lời chúc phúc." }] },
      { hanzi: "红包", pinyin: "hóngbāo", pos: "dt.", meaning: "bao lì xì, tiền lì xì", examples: [{ zh: "过春节时长辈会给孩子们发压岁红包。", pinyin: "Guò Chūnjié shí zhǎngbèi huì gěi háizimen fā yāsuì hóngbāo.", vi: "Dịp Tết Nguyên đán người lớn sẽ mừng tuổi bao lì xì cho trẻ nhỏ." }] },
      { hanzi: "卷", pinyin: "juàn", pos: "lượng.", meaning: "quyển, tập, cuốn", examples: [{ zh: "中国有句古话叫“读万卷书，行万里路”。", pinyin: "Zhōngguó yǒu jù gǔhuà jiào “dú wàn juàn shū, xíng wàn lǐ lù”.", vi: "Trung Quốc có câu cổ ngữ là “Đọc vạn cuốn sách, đi muôn dặm đường”." }] },
      { hanzi: "里", pinyin: "lǐ", pos: "lượng.", meaning: "dặm, lí (đơn vị chiều dài)", examples: [{ zh: "行万里路能让我们亲眼看到书本之外的世界。", pinyin: "Xíng wàn lǐ lù néng ràng wǒmen qīnyǎn kàndào shūběn zhīwài de shìjiè.", vi: "Đi vạn dặm đường giúp chúng ta tận mắt thấy thế giới ngoài trang sách." }] },
      { hanzi: "少数", pinyin: "shǎoshù", pos: "dt.", meaning: "thiểu số, số ít", examples: [{ zh: "云南生活着许多少数民族，风俗文化多姿多彩。", pinyin: "Yúnnán shēnghuózhe xǔduō shǎoshù mínzú, fēngsú wénhuà duōzī-duōcǎi.", vi: "Vân Nam là nơi sinh sống của nhiều dân tộc thiểu số với văn hóa phong tục rực rỡ." }] },
      { hanzi: "民族", pinyin: "mínzú", pos: "dt.", meaning: "dân tộc", examples: [{ zh: "中国是一个由五十六个民族组成的大家庭。", pinyin: "Zhōngguó shì yí gè yóu wǔshíliù gè mínzú zǔchéng de dà jiātíng.", vi: "Trung Quốc là một đại gia đình gồm 56 dân tộc." }] },
      { hanzi: "导游", pinyin: "dǎoyóu", pos: "dt./đgt.", meaning: "hướng dẫn viên du lịch; dẫn tour", examples: [{ zh: "热情的导游用流利的普通话向游客介绍景点历史。", pinyin: "Rèqíng de dǎoyóu yòng liúlì de pǔtōnghuà xiàng yóukè jièshào jǐngdiǎn lìshǐ.", vi: "Hướng dẫn viên nhiệt tình giới thiệu lịch sử danh thắng cho du khách bằng tiếng phổ thông lưu loát." }] },
      { hanzi: "解释", pinyin: "jiěshì", pos: "đgt.", meaning: "giải thích", examples: [{ zh: "导游向大家解释了泼水节互相泼水的美好寓意。", pinyin: "Dǎoyóu xiàng dàjiā jiěshìle Pōshuǐjié hùxiāng pōshuǐ de měihǎo yùyì.", vi: "Hướng dẫn viên giải thích cho mọi người ý nghĩa tốt đẹp của tục té nước trong Lễ hội Té nước." }] },
      { hanzi: "泼", pinyin: "pō", pos: "đgt.", meaning: "té, vẩy (nước)", examples: [{ zh: "在泼水节上，人们互相泼水表达美好的祝愿。", pinyin: "Zài Pōshuǐjié shàng, rénmen hùxiāng pōshuǐ biǎodá měihǎo de zhùyuàn.", vi: "Trong Lễ hội Té nước, mọi người té nước vào nhau để gửi gắm lời chúc tốt lành." }] },
      { hanzi: "流利", pinyin: "liúlì", pos: "tt.", meaning: "trôi chảy, lưu loát", examples: [{ zh: "在中国学习和旅行一年后，她的汉语说得越来越流利了。", pinyin: "Zài Zhōngguó xuéxí hé lǚxíng yì nián hòu, tā de Hànyǔ shuō de yuèláiyuè liúlì le.", vi: "Sau một năm học tập và du lịch ở Trung Quốc, tiếng Trung của cô ấy nói ngày càng lưu loát." }] },
      { hanzi: "唐装", pinyin: "Tángzhuāng", pos: "dtr.", meaning: "Đường phục, áo kiểu Trung Hoa", examples: [{ zh: "过年的时候爷爷穿了一件喜庆的红色唐装。", pinyin: "Guònián de shíhou yéye chuānle yí jiàn xǐqìng de hóngsè Tángzhuāng.", vi: "Dịp Tết ông nội mặc một chiếc áo Đường phục màu đỏ đầy không khí lễ hội." }] },
    ],
    passages: [
      {
        id: "hsk4-l20-p1",
        title: "Bài khóa 1 (课文 1 — Trang 113): Đi tàu cao tốc thăm Hàng Châu, Tây Hồ và Tô Châu",
        page: "113",
        context: "乘动车游杭州西湖与苏州",
        contextVi: "Ăn tối trên tàu cao tốc rồi dạo Tây Hồ buổi tối, hôm sau đi Tô Châu",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "杭州西湖 → 苏州园林",
            pinyin: "Hángzhōu Xī Hú → Sūzhōu Yuánlín",
            vi: "Nhóm Bạch Gia Nguyệt đi tàu cao tốc tới Hàng Châu, dự định ăn tối ngay trên tàu để tới nơi đi ngắm Tây Hồ buổi tối luôn, sau đó tiếp tục hành trình tới Tô Châu.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 113)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
          {
            question: "Câu hỏi 2 (Trang 113)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
        ],
      },
      {
        id: "hsk4-l20-p2",
        title: "Bài khóa 2 (课文 2 — Trang 115): Đọc sách ở sân bay & chuyến bay quá cảnh tới Tây Song Bản Nạp",
        page: "115",
        context: "机场候机阅读 · 西安转机去西双版纳",
        contextVi: "Mỗi người đọc một cuốn sách Trung Quốc trong lúc chờ bay quá cảnh ở Tây An",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "老舍小说 · 唐诗 · 西安转机去西双版纳",
            pinyin: "Lǎoshě xiǎoshuō · Tángshī · Xī'ān zhuǎnjī qù Xīshuāngbǎnnà",
            vi: "Ở sân bay chờ lên máy bay, mỗi người đọc một loại sách/tài liệu về văn hóa Trung Quốc (tiểu thuyết Lão Xá, thơ Đường...); chặng bay quá cảnh ở Tây An rồi bay tiếp tới Tây Song Bản Nạp.",
          },
        ],
        questions: [],
      },
      {
        id: "hsk4-l20-p3",
        title: "Bài khóa 3 (课文 3 — Trang 117): Ba kinh nghiệm du lịch tiết kiệm và thuận lợi",
        page: "117",
        context: "实用的旅行经验总结",
        contextVi: "Lập kế hoạch kỹ, đặt vé/khách sạn sớm dịp lễ và chọn bay nối chuyến",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "细做计划 · 提前订票订房 · 选择转机节省费用",
            pinyin: "Xì zuò jìhuà · Tíqián dìngpiào dìngfáng · Xuǎnzé zhuǎnjī jiéshěng fèiyong",
            vi: "Tổng kết 3 kinh nghiệm du lịch thực tế: (1) Lập kế hoạch thật chi tiết trước chuyến đi; (2) Đặt vé và khách sạn sớm vào dịp nghỉ lễ để tránh phiền phức; (3) Chọn bay nối chuyến thường rẻ và tiết kiệm hơn bay thẳng.",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 2 (Trang 117)",
            answer: "B",
            answerText: "Bay nối chuyến rẻ hơn bay thẳng (B)",
          },
        ],
      },
      {
        id: "hsk4-l20-p4",
        title: "Bài khóa 4 (课文 4 — Trang 119–120) & Ngữ pháp trọng tâm Bài 20",
        page: "119–120",
        context: "读万卷书，行万里路",
        contextVi: "Kết hợp đọc sách với trải nghiệm thực tế trên vạn dặm đường",
        lines: [
          {
            speaker: "Tóm tắt",
            hanzi: "读万卷书，行万里路",
            pinyin: "Dú wàn juàn shū, xíng wàn lǐ lù",
            vi: "Câu “读万卷书，行万里路” nhấn mạnh sự kết hợp giữa việc đọc sách tích lũy tri thức với việc đi thực tế khám phá cảnh đẹp, văn hóa các dân tộc — Trung Quốc rộng lớn đến mức nhìn không xuể, đọc cũng không bao giờ hết.",
          },
          {
            speaker: "Ngữ pháp",
            hanzi: "要是……，（就）……，否则……",
            pinyin: "yàoshi..., (jiù)..., fǒuzé...",
            vi: "Điểm ngữ pháp trọng tâm: Câu ghép giả định “要是……，（就）……，否则……” (Nếu..., thì..., bằng không / nếu không thì...).",
          },
        ],
        questions: [
          {
            question: "Câu hỏi 1 (Trang 120)",
            answer: "D",
            answerText: "Đáp án đúng: D",
          },
          {
            question: "Câu hỏi 2 (Trang 120)",
            answer: "C",
            answerText: "Đáp án đúng: C",
          },
        ],
      },
    ],
  },
  {
    id: "hsk4-topic-office",
    badge: "Chuyên đề",
    name: "Chuyên đề: Tiếng Trung Công xưởng & Sản xuất",
    cn: "工厂专题 · 车间、生产与办公词汇",
    words: [
      // --- Nhóm 1: Nhà máy, Phân xưởng, Dây chuyền & Ca kíp sản xuất ---
      { hanzi: "工厂", pinyin: "gōngchǎng", pos: "dt.", meaning: "nhà máy, công xưởng", examples: [{ zh: "这家电子工厂一共有两千多名工人。", pinyin: "Zhè jiā diànzǐ gōngchǎng yígòng yǒu liǎngqiān duō míng gōngrén.", vi: "Nhà máy điện tử này có tổng cộng hơn hai nghìn công nhân." }] },
      { hanzi: "车间", pinyin: "chējiān", pos: "dt.", meaning: "phân xưởng sản xuất", examples: [{ zh: "进入生产车间前必须穿好工作服。", pinyin: "Jìnrù shēngchǎn chējiān qián bìxū chuānhǎo gōngzuòfú.", vi: "Trước khi vào phân xưởng sản xuất bắt buộc phải mặc trang phục bảo hộ." }] },
      { hanzi: "生产线", pinyin: "shēngchǎnxiàn", pos: "dt.", meaning: "dây chuyền sản xuất", examples: [{ zh: "今年工厂新增加了三条自动化生产线。", pinyin: "Jīnnián gōngchǎng xīn zēngjiāle sān tiáo zìdònghuà shēngchǎnxiàn.", vi: "Năm nay công xưởng mới lắp thêm ba dây chuyền sản xuất tự động." }] },
      { hanzi: "生产部", pinyin: "shēngchǎn bù", pos: "dt.", meaning: "bộ phận sản xuất", examples: [{ zh: "生产部今天要开会安排下周的订单任务。", pinyin: "Shēngchǎn bù jīntiān yào kāihuì ānpái xià zhōu de dìngdān rènwu.", vi: "Bộ phận sản xuất hôm nay họp sắp xếp nhiệm vụ đơn hàng tuần tới." }] },
      { hanzi: "厂长", pinyin: "chǎngzhǎng", pos: "dt.", meaning: "xưởng trưởng, giám đốc nhà máy", examples: [{ zh: "厂长每天上午都会去各个车间巡查安全生产。", pinyin: "Chǎngzhǎng měitiān shàngwǔ dōu huì qù gègè chējiān xúnchá ānquán shēngchǎn.", vi: "Xưởng trưởng sáng nào cũng xuống từng phân xưởng kiểm tra an toàn sản xuất." }] },
      { hanzi: "车间主任", pinyin: "chējiān zhǔrèn", pos: "dt.", meaning: "quản đốc phân xưởng", examples: [{ zh: "设备出故障时请马上报告车间主任。", pinyin: "Shèbèi chū gùzhàng shí qǐng mǎshàng bàogào chējiān zhǔrèn.", vi: "Khi máy móc gặp sự cố xin hãy báo ngay cho quản đốc phân xưởng." }] },
      { hanzi: "班长", pinyin: "bānzhǎng", pos: "dt.", meaning: "ca trưởng, trưởng ca", examples: [{ zh: "每天上班前班长会点名并分配岗位。", pinyin: "Měitiān shàngbān qián bānzhǎng huì diǎnmíng bìng fēnpèi gǎngwèi.", vi: "Trước mỗi ca làm, ca trưởng sẽ điểm danh và phân công vị trí." }] },
      { hanzi: "工人", pinyin: "gōngrén", pos: "dt.", meaning: "công nhân", examples: [{ zh: "新工人上岗前都要参加安全操作培训。", pinyin: "Xīn gōngrén shànggǎng qián dōu yào cānjiā ānquán cāozuò péixùn.", vi: "Công nhân mới trước khi đứng máy đều phải tham gia đào tạo vận hành an toàn." }] },
      { hanzi: "操作员", pinyin: "cāozuòyuán", pos: "dt.", meaning: "nhân viên vận hành máy", examples: [{ zh: "操作员必须按照作业指导书规范操作机器。", pinyin: "Cāozuòyuán bìxū ànzhào zuòyè zhǐdǎoshū guīfàn cāozuò jīqì.", vi: "Nhân viên vận hành phải thao tác máy đúng quy chuẩn theo bảng hướng dẫn công việc." }] },
      { hanzi: "白班", pinyin: "báibān", pos: "dt.", meaning: "ca ngày", examples: [{ zh: "这周我上白班，早上八点准时打卡进厂。", pinyin: "Zhè zhōu wǒ shàng báibān, zǎoshang bā diǎn zhǔnshí dǎkǎ jìn chǎng.", vi: "Tuần này tôi làm ca ngày, 8 giờ sáng chấm công vào xưởng đúng giờ." }] },
      { hanzi: "夜班", pinyin: "yèbān", pos: "dt.", meaning: "ca đêm", examples: [{ zh: "上夜班的员工每个月都有额外的夜班补贴。", pinyin: "Shàng yèbān de yuángōng měi gè yuè dōu yǒu éwài de yèbān bǔtiē.", vi: "Công nhân làm ca đêm hằng tháng đều có thêm phụ cấp ca đêm." }] },
      { hanzi: "倒班", pinyin: "dǎobān", pos: "đgt.", meaning: "đổi ca, xoay ca", examples: [{ zh: "我们车间实行两班倒，每两周倒班一次。", pinyin: "Wǒmen chējiān shíxíng liǎng bān dǎo, měi liǎng zhōu dǎobān yí cì.", vi: "Phân xưởng chúng tôi chia làm hai ca, cứ hai tuần đổi ca một lần." }] },
      { hanzi: "打卡", pinyin: "dǎkǎ", pos: "đgt.", meaning: "chấm công, quẹt thẻ", examples: [{ zh: "上下班进出厂门时千万别忘了打卡。", pinyin: "Shàng-xiàbān jìnchū chǎngmén shí qiānwàn bié wàngle dǎkǎ.", vi: "Lúc vào ca và tan ca qua cổng nhà máy tuyệt đối đừng quên chấm công." }] },
      { hanzi: "考勤", pinyin: "kǎoqín", pos: "dt.", meaning: "chấm công, chuyên cần", examples: [{ zh: "满勤没有迟到早退的员工可以拿到全勤奖。", pinyin: "Mǎnqín méiyǒu chídào zǎotuì de yuángōng kěyǐ nádào quánqínjiǎng.", vi: "Nhân viên đi làm đủ công không đi trễ về sớm sẽ nhận được thưởng chuyên cần." }] },
      { hanzi: "请假", pinyin: "qǐngjià", pos: "đgt.", meaning: "xin nghỉ phép", examples: [{ zh: "有事需要请假时，要提前填写请假单交给组长。", pinyin: "Yǒushì xūyào qǐngjià shí, yào tíqián tiánxiě qǐngjiàdān jiāogěi zǔzhǎng.", vi: "Khi có việc cần xin nghỉ phép phải điền đơn xin nghỉ nộp cho tổ trưởng trước." }] },
      { hanzi: "原材料", pinyin: "yuáncáiliào", pos: "dt.", meaning: "nguyên vật liệu", examples: [{ zh: "原材料入库前必须经过严格的品质检验。", pinyin: "Yuáncáiliào rùkù qián bìxū jīngguò yángé de pǐnzhì jiǎnyàn.", vi: "Nguyên vật liệu trước khi nhập kho phải qua khâu kiểm tra chất lượng nghiêm ngặt." }] },
      { hanzi: "成品", pinyin: "chéngpǐn", pos: "dt.", meaning: "thành phẩm", examples: [{ zh: "检验合格的成品会被整齐地放进成品仓库。", pinyin: "Jiǎnyàn hégé de chéngpǐn huì bèi zhěngqí de fàngjìn chéngpǐn cāngkù.", vi: "Thành phẩm kiểm định đạt chuẩn sẽ được xếp gọn vào kho thành phẩm." }] },
      { hanzi: "不良品", pinyin: "bùliángpǐn", pos: "dt.", meaning: "hàng lỗi, phế phẩm (NG)", examples: [{ zh: "发现不良品要立刻隔离并做好记录。", pinyin: "Fāxiàn bùliángpǐn yào lìkè gélí bìng zuòhǎo jìlù.", vi: "Phát hiện hàng lỗi phải tách riêng ngay lập tức và ghi chép đầy đủ." }] },
      { hanzi: "包装", pinyin: "bāozhuāng", pos: "đgt./dt.", meaning: "đóng gói; bao bì", examples: [{ zh: "包装车间的工人正在给产品贴标签装箱。", pinyin: "Bāozhuāng chējiān de gōngrén zhèngzài gěi chǎnpǐn tiē biāoqiān zhuāngxiāng.", vi: "Công nhân xưởng đóng gói đang dán tem nhãn và đóng thùng sản phẩm." }] },
      { hanzi: "出货", pinyin: "chūhuò", pos: "đgt.", meaning: "xuất hàng, giao hàng xuất xưởng", examples: [{ zh: "这批订单必须在周五下午之前按时出货。", pinyin: "Zhè pī dìngdān bìxū zài zhōuwǔ xiàwǔ zhīqián ànshí chūhuò.", vi: "Lô đơn hàng này bắt buộc phải xuất xưởng đúng hạn trước chiều thứ sáu." }] },
      { hanzi: "安全帽", pinyin: "ānquánmào", pos: "dt.", meaning: "mũ bảo hộ lao động", examples: [{ zh: "进入施工和重工区域必须戴好安全帽。", pinyin: "Jìnrù shīgōng hé zhònggōng qūyù bìxū dàihǎo ānquánmào.", vi: "Khi vào khu vực thi công và cơ khí nặng bắt buộc phải đội mũ bảo hộ." }] },
      { hanzi: "工作服", pinyin: "gōngzuòfú", pos: "dt.", meaning: "đồng phục công xưởng, đồ bảo hộ", examples: [{ zh: "工厂为每位新入职的员工发放了两套工作服。", pinyin: "Gōngchǎng wèi měi wèi xīn rùzhí de yuángōng fāfàngle liǎng tào gōngzuòfú.", vi: "Nhà máy phát cho mỗi nhân viên mới nhận việc hai bộ đồng phục bảo hộ." }] },

      // --- Nhóm 2: Các bộ phận, chức vụ & vận hành nhà máy - văn phòng (giữ nguyên ID tiến độ cũ 20394–20446) ---
      { id: 20394, hanzi: "部门", pinyin: "bùmén", pos: "dt.", meaning: "phòng ban, bộ phận", examples: [{ zh: "工厂每个部门都有明确的安全生产责任。", pinyin: "Gōngchǎng měi gè bùmén dōu yǒu míngquè de ānquán shēngchǎn zérèn.", vi: "Mỗi bộ phận trong nhà máy đều có trách nhiệm an toàn sản xuất rõ ràng." }] },
      { id: 20395, hanzi: "人事部", pinyin: "rénshì bù", pos: "dt.", meaning: "phòng Nhân sự (HR)", examples: [{ zh: "新工人入职先去人事部办理厂牌和考勤卡。", pinyin: "Xīn gōngrén rùzhí xiān qù rénshì bù bànlǐ chǎngpái hé kǎoqínkǎ.", vi: "Công nhân mới nhận việc tới phòng Nhân sự làm thẻ nhà máy và thẻ chấm công trước." }] },
      { id: 20396, hanzi: "行政部", pinyin: "xíngzhèng bù", pos: "dt.", meaning: "phòng Hành chính", examples: [{ zh: "员工宿舍和食堂管理统一由行政部负责。", pinyin: "Yuángōng sùshè hé shítáng guǎnlǐ tǒngyī yóu xíngzhèng bù fùzé.", vi: "Việc quản lý ký túc xá và nhà ăn công nhân do phòng Hành chính phụ trách." }] },
      { id: 20397, hanzi: "财务部", pinyin: "cáiwù bù", pos: "dt.", meaning: "phòng Tài chính", examples: [{ zh: "采购原材料的付款申请需要交给财务部审核。", pinyin: "Cǎigòu yuáncáiliào de fùkuǎn shēnqǐng xūyào jiāogěi cáiwù bù shěnhé.", vi: "Đề nghị thanh toán mua nguyên vật liệu cần nộp cho phòng Tài chính xét duyệt." }] },
      { id: 20398, hanzi: "会计部", pinyin: "kuàijì bù", pos: "dt.", meaning: "phòng Kế toán", examples: [{ zh: "会计部每月十号核算工人的基本工资和加班费。", pinyin: "Kuàijì bù měiyuè shí hào hésuàn gōngrén de jīběn gōngzī hé jiābānfèi.", vi: "Phòng Kế toán ngày 10 hằng tháng tính lương cơ bản và tiền tăng ca cho công nhân." }] },
      { id: 20399, hanzi: "销售部", pinyin: "xiāoshòu bù", pos: "dt.", meaning: "phòng Kinh doanh / Bán hàng", examples: [{ zh: "销售部刚接到了国外客户的一批大订单。", pinyin: "Xiāoshòu bù gāng jiēdàole guówài kèhù de yì pī dà dìngdān.", vi: "Phòng Kinh doanh vừa nhận được một đơn đặt hàng lớn từ khách nước ngoài." }] },
      { id: 20400, hanzi: "业务部", pinyin: "yèwù bù", pos: "dt.", meaning: "phòng Nghiệp vụ / Đơn hàng", examples: [{ zh: "业务部正在跟车间确认这批货的交货日期。", pinyin: "Yèwù bù zhèngzài gēn chējiān quèrèn zhè pī huò de jiāohuò rìqī.", vi: "Phòng Nghiệp vụ đang xác nhận ngày giao lô hàng này với phân xưởng." }] },
      { id: 20401, hanzi: "采购部", pinyin: "cǎigòu bù", pos: "dt.", meaning: "phòng Thu mua / Mua hàng", examples: [{ zh: "这批生产原材料是由采购部负责订购的。", pinyin: "Zhè pī shēngchǎn yuáncáiliào shì yóu cǎigòu bù fùzé dìnggòu de.", vi: "Lô nguyên vật liệu sản xuất này do phòng Thu mua phụ trách đặt hàng." }] },
      { id: 20402, hanzi: "品质管理部", pinyin: "pǐnzhì guǎnlǐ bù", pos: "dt.", meaning: "phòng Quản lý chất lượng (QC/QA)", examples: [{ zh: "所有产品出厂前都要经过品质管理部抽检。", pinyin: "Suǒyǒu chǎnpǐn chūchǎng qián dōu yào jīngguò pǐnzhì guǎnlǐ bù chōujiǎn.", vi: "Tất cả sản phẩm trước khi xuất xưởng đều phải qua phòng Quản lý chất lượng kiểm tra." }] },
      { id: 20403, hanzi: "品管部", pinyin: "pǐnguǎn bù", pos: "dt.", meaning: "phòng QC (gọi tắt Quản lý chất lượng)", examples: [{ zh: "品管部对生产线的质量标准要求非常严格。", pinyin: "Pǐnguǎn bù duì shēngchǎnxiàn de zhìliàng biāozhǔn yāoqiú fēicháng yángé.", vi: "Phòng QC yêu cầu rất nghiêm ngặt về tiêu chuẩn chất lượng trên dây chuyền." }] },
      { id: 20404, hanzi: "技术部", pinyin: "jìshù bù", pos: "dt.", meaning: "phòng Kỹ thuật / Bảo trì máy", examples: [{ zh: "流水线机器出问题了，快叫技术部来维修。", pinyin: "Liúshuǐxiàn jīqì chū wèntí le, kuài jiào jìshù bù lái wéixiū.", vi: "Máy trên băng chuyền gặp sự cố rồi, mau gọi phòng Kỹ thuật xuống bảo trì." }] },
      { id: 20405, hanzi: "仓库", pinyin: "cāngkù", pos: "dt.", meaning: "kho bãi, nhà kho", examples: [{ zh: "这批新到的物料已经清点好放进仓库了。", pinyin: "Zhè pī xīn dào de wùliào yǐjīng qīngdiǎn hǎo fàngjìn cāngkù le.", vi: "Lô vật tư mới về này đã được kiểm đếm xong và đưa vào kho." }] },
      { id: 20406, hanzi: "老板", pinyin: "lǎobǎn", pos: "dt.", meaning: "ông chủ, chủ xưởng", examples: [{ zh: "工厂老板非常重视车间的安全生产环境。", pinyin: "Gōngchǎng lǎobǎn fēicháng zhòngshì chējiān de ānquán shēngchǎn huánjìng.", vi: "Chủ nhà máy rất coi trọng môi trường an toàn sản xuất dưới phân xưởng." }] },
      { id: 20407, hanzi: "经理", pinyin: "jīnglǐ", pos: "dt.", meaning: "giám đốc, quản lý", examples: [{ zh: "生产经理正在跟各车间主任讨论排产计划。", pinyin: "Shēngchǎn jīnglǐ zhèngzài gēn gè chējiān zhǔrèn tǎolùn páichǎn jìhuà.", vi: "Giám đốc sản xuất đang bàn kế hoạch lên lịch sản xuất với các quản đốc phân xưởng." }] },
      { id: 20408, hanzi: "领导", pinyin: "lǐngdǎo", pos: "dt.", meaning: "lãnh đạo, cấp trên", examples: [{ zh: "今天下午公司领导要来一号车间视察工作。", pinyin: "Jīntiān xiàwǔ gōngsī lǐngdǎo yào lái yī hào chējiān shìchá gōngzuò.", vi: "Chiều nay lãnh đạo công ty sẽ xuống phân xưởng số 1 thị sát công việc." }] },
      { id: 20409, hanzi: "部长", pinyin: "bùzhǎng", pos: "dt.", meaning: "trưởng bộ phận, trưởng phòng", examples: [{ zh: "品管部部长要求每班做好首件产品检验。", pinyin: "Pǐnguǎn bù bùzhǎng yāoqiú měi bān zuòhǎo shǒujiàn chǎnpǐn jiǎnyàn.", vi: "Trưởng bộ phận QC yêu cầu mỗi ca phải kiểm tra kỹ sản phẩm mẫu đầu chuyền." }] },
      { id: 20410, hanzi: "主任", pinyin: "zhǔrèn", pos: "dt.", meaning: "chủ nhiệm, quản đốc", examples: [{ zh: "请把今天的生产日报表交给车间主任签字。", pinyin: "Qǐng bǎ jīntiān de shēngchǎn rìbàobiǎo jiāogěi chējiān zhǔrèn qiānzì.", vi: "Xin hãy nộp báo cáo sản lượng hằng ngày hôm nay cho quản đốc ký xác nhận." }] },
      { id: 20411, hanzi: "组长", pinyin: "zǔzhǎng", pos: "dt.", meaning: "tổ trưởng (tổ sản xuất)", examples: [{ zh: "生产线组长每天都会检查工人的操作规范。", pinyin: "Shēngchǎnxiàn zǔzhǎng měitiān dōu huì jiǎnchá gōngrén de cāozuò guīfàn.", vi: "Tổ trưởng dây chuyền mỗi ngày đều kiểm tra quy phạm thao tác của công nhân." }] },
      { id: 20412, hanzi: "员工", pinyin: "yuángōng", pos: "dt.", meaning: "nhân viên, công nhân viên", examples: [{ zh: "工厂给每位员工都配备了劳保用品。", pinyin: "Gōngchǎng gěi měi wèi yuángōng dōu pèibèile láobǎo yòngpǐn.", vi: "Nhà máy trang bị đồ bảo hộ lao động cho từng công nhân viên." }] },
      { id: 20413, hanzi: "职工", pinyin: "zhígōng", pos: "dt.", meaning: "công nhân viên nhà máy", examples: [{ zh: "工厂的职工食堂免费提供营养午餐。", pinyin: "Gōngchǎng de zhígōng shítáng miǎnfèi tígōng yíngyǎng wǔcān.", vi: "Nhà ăn công nhân viên của công xưởng cung cấp bữa trưa dinh dưỡng miễn phí." }] },
      { id: 20414, hanzi: "文员", pinyin: "wényuán", pos: "dt.", meaning: "nhân viên văn thư / thống kê xưởng", examples: [{ zh: "车间文员负责每天录入生产数据和考勤。", pinyin: "Chējiān wényuán fùzé měitiān lùrù shēngchǎn shùjù hé kǎoqín.", vi: "Nhân viên văn thư phân xưởng phụ trách nhập số liệu sản xuất và chấm công hằng ngày." }] },
      { id: 20415, hanzi: "办公室职员", pinyin: "bàngōngshì zhíyuán", pos: "dt.", meaning: "nhân viên văn phòng nhà máy", examples: [{ zh: "厂区二楼是办公室职员办公的地方。", pinyin: "Chǎngqū èr lóu shì bàngōngshì zhíyuán bàngōng de dìfang.", vi: "Tầng hai khu nhà máy là nơi làm việc của khối nhân viên văn phòng." }] },
      { id: 20416, hanzi: "同事", pinyin: "tóngshì", pos: "dt.", meaning: "đồng nghiệp", examples: [{ zh: "同班组的同事们在流水线上配合得非常默契。", pinyin: "Tóng bānzǔ de tóngshìmen zài liúshuǐxiàn shàng pèihé de fēicháng mòqì.", vi: "Các đồng nghiệp cùng tổ ca phối hợp rất ăn ý trên dây chuyền." }] },
      { id: 20417, hanzi: "办公用品", pinyin: "bàngōng yòngpǐn", pos: "dt.", meaning: "vật tư văn phòng", examples: [{ zh: "车间领用记录表和办公用品需要登记签字。", pinyin: "Chējiān lǐngyòng jìlùbiǎo hé bàngōng yòngpǐn xūyào dēngjì qiānzì.", vi: "Phân xưởng nhận biểu mẫu ghi chép và vật tư văn phòng cần đăng ký ký nhận." }] },
      { id: 20418, hanzi: "笔", pinyin: "bǐ", pos: "dt.", meaning: "bút ghi chép", examples: [{ zh: "巡检员随身带着本子和笔记录机器温度。", pinyin: "Xúnjiǎnyuán suíshēn dàizhe běnzi hé bǐ jìlù jīqì wēndù.", vi: "Nhân viên tuần kiểm luôn mang theo sổ và bút để ghi nhiệt độ máy." }] },
      { id: 20419, hanzi: "圆珠笔", pinyin: "yuánzhūbǐ", pos: "dt.", meaning: "bút bi", examples: [{ zh: "请用黑色圆珠笔填写出入库登记表。", pinyin: "Qǐng yòng hēisè yuánzhūbǐ tiánxiě chūrùkù dēngjìbiǎo.", vi: "Xin dùng bút bi đen điền vào phiếu đăng ký xuất nhập kho." }] },
      { id: 20420, hanzi: "铅笔", pinyin: "qiānbǐ", pos: "dt.", meaning: "bút chì", examples: [{ zh: "技术员在草图上用铅笔标出了零件尺寸。", pinyin: "Jìshùyuán zài cǎotú shàng yòng qiānbǐ biāochūle língjiàn chǐcùn.", vi: "Kỹ thuật viên dùng bút chì đánh dấu kích thước linh kiện trên bản phác thảo." }] },
      { id: 20421, hanzi: "橡皮", pinyin: "xiàngpí", pos: "dt.", meaning: "cục tẩy", examples: [{ zh: "图纸草稿画错了可以用橡皮轻轻擦掉。", pinyin: "Túzhǐ cǎogǎo huà cuò le kěyǐ yòng xiàngpí qīngqīng cādiào.", vi: "Bản vẽ nháp vẽ sai có thể dùng tẩy xóa nhẹ đi." }] },
      { id: 20422, hanzi: "修正带", pinyin: "xiūzhèngdài", pos: "dt.", meaning: "bút xóa kéo", examples: [{ zh: "正式质检报告上不允许使用修正带涂改数据。", pinyin: "Zhèngshì zhìjiǎn bàogào shàng bù yǔnxǔ shǐyòng xiūzhèngdài túgǎi shùjù.", vi: "Trên báo cáo kiểm định chất lượng chính thức không được dùng bút xóa kéo sửa số liệu." }] },
      { id: 20423, hanzi: "涂改液", pinyin: "túgǎiyè", pos: "dt.", meaning: "bút xóa nước", examples: [{ zh: "采购合同和出货单上严禁使用涂改液。", pinyin: "Cǎigòu hétong hé chūhuòdān shàng yánjìn shǐyòng túgǎiyè.", vi: "Trên hợp đồng thu mua và phiếu xuất hàng nghiêm cấm dùng bút xóa nước." }] },
      { id: 20424, hanzi: "纸", pinyin: "zhǐ", pos: "dt.", meaning: "giấy in, giấy tờ", examples: [{ zh: "打印车间生产排程表的纸已经用完了。", pinyin: "Dǎyìn chējiān shēngchǎn páichéngbiǎo de zhǐ yǐjīng yòng wán le.", vi: "Giấy dùng để in bảng lịch trình sản xuất của phân xưởng đã hết rồi." }] },
      { id: 20425, hanzi: "笔记本", pinyin: "bǐjìběn", pos: "dt.", meaning: "sổ tay ghi chép công việc", examples: [{ zh: "班长把交接班的注意事项都记在笔记本上了。", pinyin: "Bānzhǎng bǎ jiāojiēbān de zhùyì shìxiàng dōu jì zài bǐjìběn shàng le.", vi: "Ca trưởng đã ghi hết các lưu ý bàn giao ca vào sổ tay." }] },
      { id: 20426, hanzi: "文件", pinyin: "wénjiàn", pos: "dt.", meaning: "tài liệu, văn bản quy chuẩn", examples: [{ zh: "这份安全生产文件需要传达到每个班组。", pinyin: "Zhè fèn ānquán shēngchǎn wénjiàn xūyào chuándá dào měi gè bānzǔ.", vi: "Văn bản an toàn sản xuất này cần được phổ biến tới từng tổ ca." }] },
      { id: 20427, hanzi: "合同", pinyin: "hétong", pos: "dt.", meaning: "hợp đồng lao động / đơn hàng", examples: [{ zh: "正式入厂工作前，工人都会与公司签订劳动合同。", pinyin: "Zhèngshì rùchǎng gōngzuò qián, gōngrén dōu huì yǔ gōngsī qiāndìng láodòng hétong.", vi: "Trước khi chính thức vào xưởng làm việc, công nhân đều ký hợp đồng lao động với công ty." }] },
      { id: 20428, hanzi: "报告", pinyin: "bàogào", pos: "dt.", meaning: "báo cáo (sản lượng / kiểm định QC)", examples: [{ zh: "品管员下班前要提交当天的质量检验报告。", pinyin: "Pǐnguǎnyuán xiàbān qián yào tíjiāo dàngtiān de zhìliàng jiǎnyàn bàogào.", vi: "Nhân viên QC trước khi tan ca phải nộp báo cáo kiểm tra chất lượng trong ngày." }] },
      { id: 20429, hanzi: "表格", pinyin: "biǎogé", pos: "dt.", meaning: "biểu mẫu, phiếu theo dõi", examples: [{ zh: "每台机器旁边都挂着设备点检表格。", pinyin: "Měi tái jīqì pángbiān dōu guàzhe shèbèi diǎnjiǎn biǎogé.", vi: "Cạnh mỗi cỗ máy đều treo biểu mẫu kiểm tra thiết bị định kỳ." }] },
      { id: 20430, hanzi: "文件夹", pinyin: "wénjiànjiā", pos: "dt.", meaning: "bìa kẹp hồ sơ sản xuất", examples: [{ zh: "请把作业指导书放进工位前的透明文件夹里。", pinyin: "Qǐng bǎ zuòyè zhǐdǎoshū fàngjìn gōngwèi qián de tòumíng wénjiànjiā lǐ.", vi: "Xin hãy để bản hướng dẫn thao tác vào bìa hồ sơ trong suốt trước vị trí đứng máy." }] },
      { id: 20431, hanzi: "订书机", pinyin: "dìngshūjī", pos: "dt.", meaning: "máy dập ghim", examples: [{ zh: "文员用订书机把领料单和入库单订在一起。", pinyin: "Wényuán yòng dìngshūjī bǎ lǐngliàodān hé rùkùdān dìng zài yìqǐ.", vi: "Văn thư dùng máy dập ghim bấm phiếu lĩnh vật tư và phiếu nhập kho lại với nhau." }] },
      { id: 20432, hanzi: "信封", pinyin: "xìnfēng", pos: "dt.", meaning: "phong bì", examples: [{ zh: "寄给客户的产品样品单装在牛皮纸信封里。", pinyin: "Jì gěi kèhù de chǎnpǐn yàngpǐndān zhuāng zài niúpízhǐ xìnfēng lǐ.", vi: "Phiếu mẫu sản phẩm gửi cho khách được đựng trong phong bì giấy kraft." }] },
      { id: 20433, hanzi: "电脑", pinyin: "diànnǎo", pos: "dt.", meaning: "máy tính điều khiển / văn phòng", examples: [{ zh: "仓库管理员用电脑核对每日的库存数量。", pinyin: "Cāngkù guǎnlǐyuán yòng diànnǎo héduì měirì de kùcún shùliàng.", vi: "Thủ kho dùng máy tính đối chiếu số lượng tồn kho hằng ngày." }] },
      { id: 20434, hanzi: "打印机", pinyin: "dǎyìnjī", pos: "dt.", meaning: "máy in (tem nhãn / chứng từ)", examples: [{ zh: "请用条码打印机打印这批货箱的外箱标签。", pinyin: "Qǐng yòng tiáomǎ dǎyìnjī dǎyìn zhè pī huòxiāng de wàixiāng biāoqiān.", vi: "Xin dùng máy in mã vạch in tem nhãn thùng ngoài cho lô hàng này." }] },
      { id: 20435, hanzi: "复印机", pinyin: "fùyìnjī", pos: "dt.", meaning: "máy photocopy", examples: [{ zh: "请把新员工的身份证复印件留在人事部。", pinyin: "Qǐng bǎ xīn yuángōng de shēnfènzhèng fùyìnjiàn liú zài rénshì bù.", vi: "Xin nộp bản photo căn cước của nhân viên mới lưu tại phòng Nhân sự." }] },
      { id: 20436, hanzi: "U盘", pinyin: "U pán", pos: "dt.", meaning: "USB lưu dữ liệu", examples: [{ zh: "工程师把新产品的图纸备份在U盘里了。", pinyin: "Gōngchéngshī bǎ xīn chǎnpǐn de túzhǐ bèifèn zài U pán lǐ le.", vi: "Kỹ sư đã sao lưu bản vẽ sản phẩm mới vào trong USB." }] },
      { id: 20437, hanzi: "插座", pinyin: "chāzuò", pos: "dt.", meaning: "ổ cắm điện công nghiệp", examples: [{ zh: "车间下班前必须检查电源插座是否已断电。", pinyin: "Chējiān xiàbān qián bìxū jiǎnchá diànyuán chāzuò shìfǒu yǐ duàndiàn.", vi: "Trước khi nghỉ ca ở phân xưởng phải kiểm tra xem ổ cắm nguồn đã ngắt điện chưa." }] },
      { id: 20438, hanzi: "插线板", pinyin: "chāxiànbǎn", pos: "dt.", meaning: "ổ cắm điện nối dài", examples: [{ zh: "车间里禁止在同一个插线板上接太多大功率设备。", pinyin: "Chējiān lǐ jìnzhǐ zài tóng yí gè chāxiànbǎn shàng jiē tài duō dà gōnglǜ shèbèi.", vi: "Trong phân xưởng nghiêm cấm cắm quá nhiều thiết bị công suất lớn vào cùng một ổ nối dài." }] },
      { id: 20439, hanzi: "办公室", pinyin: "bàngōngshì", pos: "dt.", meaning: "văn phòng điều hành xưởng", examples: [{ zh: "车间主任办公室就在一号生产线旁边。", pinyin: "Chējiān zhǔrèn bàngōngshì jiù zài yī hào shēngchǎnxiàn pángbiān.", vi: "Văn phòng quản đốc phân xưởng nằm ngay cạnh dây chuyền số 1." }] },
      { id: 20440, hanzi: "桌子", pinyin: "zhuōzi", pos: "dt.", meaning: "bàn thao tác, bàn làm việc", examples: [{ zh: "下班前请把操作台和桌子上的工具摆放整齐。", pinyin: "Xiàbān qián qǐng bǎ cāozuòtái hé zhuōzi shàng de gōngjù bǎifàng zhěngqí.", vi: "Trước khi tan ca xin hãy xếp gọn dụng cụ trên bàn thao tác." }] },
      { id: 20441, hanzi: "椅子", pinyin: "yǐzi", pos: "dt.", meaning: "ghế ngồi công vị", examples: [{ zh: "组装线每个工位都配有防静电椅子。", pinyin: "Zǔzhuāngxiàn měi gè gōngwèi dōu pèiyǒu fáng jìngdiàn yǐzi.", vi: "Mỗi vị trí trên chuyền lắp ráp đều được trang bị ghế chống tĩnh điện." }] },
      { id: 20442, hanzi: "柜子", pinyin: "guìzi", pos: "dt.", meaning: "tủ đồ cá nhân, tủ dụng cụ", examples: [{ zh: "进无尘车间前请把个人物品锁进更衣室柜子里。", pinyin: "Jìn wúchén chējiān qián qǐng bǎ gèrén wùpǐn suǒjìn gēngyīshì guìzi lǐ.", vi: "Trước khi vào phòng sạch xin cất khóa đồ cá nhân trong tủ phòng thay đồ." }] },
      { id: 20443, hanzi: "文件柜", pinyin: "wénjiànguì", pos: "dt.", meaning: "tủ hồ sơ kỹ thuật", examples: [{ zh: "历年的设备维护记录都保存在文件柜里。", pinyin: "Lìnián de shèbèi wéihù jìlù dōu bǎocún zài wénjiànguì lǐ.", vi: "Hồ sơ bảo trì máy móc qua các năm đều được lưu trong tủ tài liệu." }] },
      { id: 20444, hanzi: "书架", pinyin: "shūjià", pos: "dt.", meaning: "kệ tài liệu kỹ thuật", examples: [{ zh: "技术室的书架上摆满了机器操作手册。", pinyin: "Jìshùshì de shūjià shàng bǎimǎnle jīqì cāozuò shǒucè.", vi: "Trên kệ phòng kỹ thuật xếp đầy sổ tay hướng dẫn vận hành máy." }] },
      { id: 20445, hanzi: "白板", pinyin: "báibǎn", pos: "dt.", meaning: "bảng trắng thông báo sản lượng", examples: [{ zh: "车间入口的白板上写着今天的生产目标和合格率。", pinyin: "Chējiān rùkǒu de báibǎn shàng xiězhe jīntiān de shēngchǎn mùbiāo hé hégélǜ.", vi: "Trên bảng trắng đầu phân xưởng ghi rõ mục tiêu sản lượng và tỷ lệ đạt chuẩn hôm nay." }] },
      { id: 20446, hanzi: "空调", pinyin: "kōngtiáo", pos: "dt.", meaning: "điều hòa thông gió nhà xưởng", examples: [{ zh: "电子组装车间常年开着恒温空调。", pinyin: "Diànzǐ zǔzhuāng chējiān chángnián kāizhe héngwēn kōngtiáo.", vi: "Phân xưởng lắp ráp điện tử bật điều hòa giữ nhiệt ổn định quanh năm." }] },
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
        badge: lesson.badge || "",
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
    const usedIds = new Set();

    mergedLessons.forEach((lesson) => {
      (lesson.words || []).forEach((w) => {
        if (w.id != null) usedIds.add(Number(w.id));
      });
    });

    let nextId = 20001;
    const allocateNextId = () => {
      while (usedIds.has(nextId)) nextId++;
      const assigned = nextId++;
      usedIds.add(assigned);
      return assigned;
    };

    mergedLessons.forEach((lesson) => {
      const words = lesson.words || [];
      nextTopics.push({
        id: lesson.id,
        level: 4,
        badge: lesson.badge || "",
        name: lesson.name,
        cn: lesson.cn || "",
        count: words.length,
        hasPassages: Boolean(lesson.passages && lesson.passages.length),
        isCustom: Boolean(lesson.isCustom),
      });

      words.forEach((w) => {
        const id = w.id != null ? Number(w.id) : allocateNextId();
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
          examples: Array.isArray(w.examples) ? w.examples : [],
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
