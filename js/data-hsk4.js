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
    id: "hsk4-topic-office",
    name: "Tiếng Trung Công sở",
    cn: "职场专题 · 办公词汇",
    words: [
      { hanzi: "部门", pinyin: "bùmén", pos: "dt.", meaning: "Phòng ban, bộ phận", examples: [{ zh: "公司每个部门都有自己的工作任务。", pinyin: "Gōngsī měi gè bùmén dōu yǒu zìjǐ de gōngzuò rènwu.", vi: "Mỗi phòng ban trong công ty đều có nhiệm vụ riêng." }] },
      { hanzi: "人事部", pinyin: "rénshì bù", pos: "dt.", meaning: "Phòng Nhân sự", examples: [{ zh: "请把个人简历交到人事部。", pinyin: "Qǐng bǎ gèrén jiǎnlì jiāodào rénshì bù.", vi: "Xin hãy nộp sơ yếu lý lịch cho phòng Nhân sự." }] },
      { hanzi: "行政部", pinyin: "xíngzhèng bù", pos: "dt.", meaning: "Phòng Hành chính", examples: [{ zh: "办公用品统一由行政部负责发放。", pinyin: "Bàngōng yòngpǐn tǒngyī yóu xíngzhèng bù fùzé fāfàng.", vi: "Đồ dùng văn phòng do phòng Hành chính phụ trách cấp phát." }] },
      { hanzi: "财务部", pinyin: "cáiwù bù", pos: "dt.", meaning: "Phòng Tài chính", examples: [{ zh: "出差报销单需要交给财务部审核。", pinyin: "Chūchāi bàoxiāodān xūyào jiāogěi cáiwù bù shěnhé.", vi: "Phiếu thanh toán công tác phí cần nộp cho phòng Tài chính xét duyệt." }] },
      { hanzi: "会计部", pinyin: "kuàijì bù", pos: "dt.", meaning: "Phòng Kế toán", examples: [{ zh: "姐姐在一家外贸公司的会计部工作。", pinyin: "Jiějie zài yì jiā wàimào gōngsī de kuàijì bù gōngzuò.", vi: "Chị gái làm việc ở phòng Kế toán của một công ty ngoại thương." }] },
      { hanzi: "销售部", pinyin: "xiāoshòu bù", pos: "dt.", meaning: "Phòng Kinh doanh / Bán hàng", examples: [{ zh: "销售部这个月的业绩非常好。", pinyin: "Xiāoshòu bù zhège yuè de yèjì fēicháng hǎo.", vi: "Thành tích tháng này của phòng Kinh doanh rất tốt." }] },
      { hanzi: "业务部", pinyin: "yèwù bù", pos: "dt.", meaning: "Phòng Kinh doanh / Nghiệp vụ", examples: [{ zh: "业务部的同事经常需要出差见客户。", pinyin: "Yèwù bù de tóngshì jīngcháng xūyào chūchāi jiàn kèhù.", vi: "Đồng nghiệp phòng Nghiệp vụ thường xuyên phải đi công tác gặp khách hàng." }] },
      { hanzi: "采购部", pinyin: "cǎigòu bù", pos: "dt.", meaning: "Phòng Thu mua / Mua hàng", examples: [{ zh: "这批原材料是由采购部负责订购的。", pinyin: "Zhè pī yuáncáiliào shì yóu cǎigòu bù fùzé dìnggòu de.", vi: "Lô nguyên vật liệu này do phòng Thu mua phụ trách đặt hàng." }] },
      { hanzi: "品质管理部", pinyin: "pǐnzhì guǎnlǐ bù", pos: "dt.", meaning: "Phòng Quản lý chất lượng (QC)", examples: [{ zh: "所有产品出厂前都要经过品质管理部检查。", pinyin: "Suǒyǒu chǎnpǐn chūchǎng qián dōu yào jīngguò pǐnzhì guǎnlǐ bù jiǎnchá.", vi: "Tất cả sản phẩm trước khi xuất xưởng đều phải qua phòng Quản lý chất lượng kiểm tra." }] },
      { hanzi: "品管部", pinyin: "pǐnguǎn bù", pos: "dt.", meaning: "Phòng Quản lý chất lượng (gọi tắt)", examples: [{ zh: "品管部对产品的质量要求非常严格。", pinyin: "Pǐnguǎn bù duì chǎnpǐn de zhìliàng yāoqiú fēicháng yángé.", vi: "Phòng QC yêu cầu rất nghiêm ngặt về chất lượng sản phẩm." }] },
      { hanzi: "技术部", pinyin: "jìshù bù", pos: "dt.", meaning: "Phòng Kỹ thuật", examples: [{ zh: "电脑出问题了，快叫技术部来修一下。", pinyin: "Diànnǎo chū wèntí le, kuài jiào jìshù bù lái xiū yíxià.", vi: "Máy tính gặp sự cố rồi, mau gọi phòng Kỹ thuật đến sửa giúp." }] },
      { hanzi: "仓库", pinyin: "cāngkù", pos: "dt.", meaning: "Kho", examples: [{ zh: "这批新到的货物已经放进仓库了。", pinyin: "Zhè pī xīn dào de huòwù yǐjīng fàngjìn cāngkù le.", vi: "Lô hàng mới về này đã được đưa vào kho rồi." }] },
      { hanzi: "老板", pinyin: "lǎobǎn", pos: "dt.", meaning: "Ông chủ", examples: [{ zh: "我们的老板对员工非常关心。", pinyin: "Wǒmen de lǎobǎn duì yuángōng fēicháng guānxīn.", vi: "Ông chủ của chúng tôi rất quan tâm đến nhân viên." }] },
      { hanzi: "经理", pinyin: "jīnglǐ", pos: "dt.", meaning: "Giám đốc, quản lý", examples: [{ zh: "张经理正在办公室里看合同。", pinyin: "Zhāng jīnglǐ zhèngzài bàngōngshì lǐ kàn hétong.", vi: "Giám đốc Trương đang xem hợp đồng trong văn phòng." }] },
      { hanzi: "领导", pinyin: "lǐngdǎo", pos: "dt.", meaning: "Lãnh đạo", examples: [{ zh: "领导要求我们周五前提交报告。", pinyin: "Lǐngdǎo yāoqiú wǒmen zhōuwǔ qián tíjiāo bàogào.", vi: "Lãnh đạo yêu cầu chúng tôi nộp báo cáo trước thứ sáu." }] },
      { hanzi: "部长", pinyin: "bùzhǎng", pos: "dt.", meaning: "Bộ trưởng / Trưởng phòng", examples: [{ zh: "人事部部长正在主持会议。", pinyin: "Rénshì bù bùzhǎng zhèngzài zhǔchí huìyì.", vi: "Trưởng phòng Nhân sự đang chủ trì cuộc họp." }] },
      { hanzi: "主任", pinyin: "zhǔrèn", pos: "dt.", meaning: "Trưởng phòng / Chủ nhiệm", examples: [{ zh: "请把这份文件交给办公室主任。", pinyin: "Qǐng bǎ zhè fèn wénjiàn jiāogěi bàngōngshì zhǔrèn.", vi: "Xin hãy đưa tài liệu này cho trưởng phòng hành chính." }] },
      { hanzi: "组长", pinyin: "zǔzhǎng", pos: "dt.", meaning: "Tổ trưởng", examples: [{ zh: "组长每天都会安排好当天的任务。", pinyin: "Zǔzhǎng měitiān dōu huì ānpái hǎo dàngtiān de rènwu.", vi: "Tổ trưởng mỗi ngày đều sắp xếp ổn thỏa nhiệm vụ trong ngày." }] },
      { hanzi: "员工", pinyin: "yuángōng", pos: "dt.", meaning: "Nhân viên", examples: [{ zh: "公司给每位员工都准备了节日礼物。", pinyin: "Gōngsī gěi měi wèi yuángōng dōu zhǔnbèile jiérì lǐwù.", vi: "Công ty đã chuẩn bị quà lễ cho mỗi nhân viên." }] },
      { hanzi: "职工", pinyin: "zhígōng", pos: "dt.", meaning: "Công nhân viên", examples: [{ zh: "工厂的职工食堂环境非常干净。", pinyin: "Gōngchǎng de zhígōng shítáng huánjìng fēicháng gānjìng.", vi: "Nhà ăn công nhân viên của nhà máy rất sạch sẽ." }] },
      { hanzi: "文员", pinyin: "wényuán", pos: "dt.", meaning: "Nhân viên văn phòng", examples: [{ zh: "她刚入职，担任行政部文员。", pinyin: "Tā gāng rùzhí, dānrèn xíngzhèng bù wényuán.", vi: "Cô ấy vừa nhận việc, đảm nhiệm vị trí nhân viên văn phòng hành chính." }] },
      { hanzi: "办公室职员", pinyin: "bàngōngshì zhíyuán", pos: "dt.", meaning: "Nhân viên văn phòng", examples: [{ zh: "很多办公室职员中午在公司吃午饭。", pinyin: "Hěn duō bàngōngshì zhíyuán zhōngwǔ zài gōngsī chī wǔfàn.", vi: "Rất nhiều nhân viên văn phòng ăn trưa ngay tại công ty." }] },
      { hanzi: "同事", pinyin: "tóngshì", pos: "dt.", meaning: "Đồng nghiệp", examples: [{ zh: "新来的同事工作非常认真负责。", pinyin: "Xīn lái de tóngshì gōngzuò fēicháng rènzhēn fùzé.", vi: "Đồng nghiệp mới đến làm việc rất nghiêm túc và có trách nhiệm." }] },
      { hanzi: "办公用品", pinyin: "bàngōng yòngpǐn", pos: "dt.", meaning: "Đồ dùng văn phòng", examples: [{ zh: "我们需要采购一批新的办公用品。", pinyin: "Wǒmen xūyào cǎigòu yì pī xīn de bàngōng yòngpǐn.", vi: "Chúng ta cần mua sắm một lô đồ dùng văn phòng mới." }] },
      { hanzi: "笔", pinyin: "bǐ", pos: "dt.", meaning: "Bút (nói chung)", examples: [{ zh: "开会时别忘了带本子和笔。", pinyin: "Kāihuì shí bié wàngle dài běnzi hé bǐ.", vi: "Lúc họp đừng quên mang theo sổ và bút." }] },
      { hanzi: "圆珠笔", pinyin: "yuánzhūbǐ", pos: "dt.", meaning: "Bút bi", examples: [{ zh: "请用黑色圆珠笔填写这张表格。", pinyin: "Qǐng yòng hēisè yuánzhūbǐ tiánxiě zhè zhāng biǎogé.", vi: "Xin hãy dùng bút bi màu đen để điền bảng biểu này." }] },
      { hanzi: "铅笔", pinyin: "qiānbǐ", pos: "dt.", meaning: "Bút chì", examples: [{ zh: "做草稿的时候我习惯用铅笔。", pinyin: "Zuò cǎogǎo de shíhou wǒ xíguàn yòng qiānbǐ.", vi: "Lúc viết nháp tôi quen dùng bút chì." }] },
      { hanzi: "橡皮", pinyin: "xiàngpí", pos: "dt.", meaning: "Cục tẩy", examples: [{ zh: "用铅笔写错了可以用橡皮擦掉。", pinyin: "Yòng qiānbǐ xiě cuò le kěyǐ yòng xiàngpí cādiào.", vi: "Dùng bút chì viết sai có thể dùng tẩy xóa đi." }] },
      { hanzi: "修正带", pinyin: "xiūzhèngdài", pos: "dt.", meaning: "Bút xóa kéo", examples: [{ zh: "请问你有修正带吗？借我用一下。", pinyin: "Qǐngwèn nǐ yǒu xiūzhèngdài ma? Jiè wǒ yòng yíxià.", vi: "Cho hỏi bạn có bút xóa kéo không? Cho tôi mượn dùng một chút." }] },
      { hanzi: "涂改液", pinyin: "túgǎiyè", pos: "dt.", meaning: "Bút xóa nước", examples: [{ zh: "重要合同上尽量不要使用涂改液。", pinyin: "Zhòngyào hétong shàng jǐnliàng búyào shǐyòng túgǎiyè.", vi: "Trên hợp đồng quan trọng cố gắng đừng dùng bút xóa nước." }] },
      { hanzi: "纸", pinyin: "zhǐ", pos: "dt.", meaning: "Giấy", examples: [{ zh: "打印机里的纸已经用完了。", pinyin: "Dǎyìnjī lǐ de zhǐ yǐjīng yòng wán le.", vi: "Giấy trong máy in đã dùng hết rồi." }] },
      { hanzi: "笔记本", pinyin: "bǐjìběn", pos: "dt.", meaning: "Sổ tay, vở ghi chép", examples: [{ zh: "我把会议重点都记在笔记本上了。", pinyin: "Wǒ bǎ huìyì zhòngdiǎn dōu jì zài bǐjìběn shàng le.", vi: "Tôi đã ghi hết các ý chính của cuộc họp vào sổ tay rồi." }] },
      { hanzi: "文件", pinyin: "wénjiàn", pos: "dt.", meaning: "Tài liệu, văn kiện", examples: [{ zh: "这份文件需要经理签字才能生效。", pinyin: "Zhè fèn wénjiàn xūyào jīnglǐ qiānzì cái néng shēngxiào.", vi: "Tài liệu này cần giám đốc ký tên mới có hiệu lực." }] },
      { hanzi: "合同", pinyin: "hétong", pos: "dt.", meaning: "Hợp đồng", examples: [{ zh: "双方今天上午正式签订了合同。", pinyin: "Shuāngfāng jīntiān shàngwǔ zhèngshì qiāndìngle hétong.", vi: "Hai bên sáng nay đã chính thức ký kết hợp đồng." }] },
      { hanzi: "报告", pinyin: "bàogào", pos: "dt.", meaning: "Báo cáo", examples: [{ zh: "我已经把市场调查报告发到您邮箱了。", pinyin: "Wǒ yǐjīng bǎ shìchǎng diàochá bàogào fādào nín yóuxiāng le.", vi: "Tôi đã gửi báo cáo khảo sát thị trường vào email của ngài rồi." }] },
      { hanzi: "表格", pinyin: "biǎogé", pos: "dt.", meaning: "Bảng biểu, mẫu đơn", examples: [{ zh: "请按照要求填写完这张表格。", pinyin: "Qǐng ànzhào yāoqiú tiánxiě wán zhè zhāng biǎogé.", vi: "Xin hãy điền xong mẫu đơn này theo đúng yêu cầu." }] },
      { hanzi: "文件夹", pinyin: "wénjiànjiā", pos: "dt.", meaning: "Bìa kẹp hồ sơ", examples: [{ zh: "请把合同放进蓝色的文件夹里。", pinyin: "Qǐng bǎ hétong fàngjìn lánsè de wénjiànjiā lǐ.", vi: "Xin hãy để hợp đồng vào trong bìa kẹp hồ sơ màu xanh." }] },
      { hanzi: "订书机", pinyin: "dìngshūjī", pos: "dt.", meaning: "Máy dập ghim", examples: [{ zh: "我用订书机把这几页资料订在一起。", pinyin: "Wǒ yòng dìngshūjī bǎ zhè jǐ yè zīliào dìng zài yìqǐ.", vi: "Tôi dùng máy dập ghim bấm mấy trang tài liệu này lại với nhau." }] },
      { hanzi: "信封", pinyin: "xìnfēng", pos: "dt.", meaning: "Phong bì", examples: [{ zh: "信封上需要写清楚收件人地址。", pinyin: "Xìnfēng shàng xūyào xiě qīngchu shōujiànrén dìzhǐ.", vi: "Trên phong bì cần viết rõ địa chỉ người nhận." }] },
      { hanzi: "电脑", pinyin: "diànnǎo", pos: "dt.", meaning: "Máy tính", examples: [{ zh: "每天下班前记得关掉电脑。", pinyin: "Měitiān xiàbān qián jìde guāndiào diànnǎo.", vi: "Mỗi ngày trước khi tan làm nhớ tắt máy tính." }] },
      { hanzi: "打印机", pinyin: "dǎyìnjī", pos: "dt.", meaning: "Máy in", examples: [{ zh: "请帮我用打印机把这份合同打印两份。", pinyin: "Qǐng bāng wǒ yòng dǎyìnjī bǎ zhè fèn hétong dǎyìn liǎng fèn.", vi: "Làm ơn dùng máy in in giúp tôi hai bản hợp đồng này." }] },
      { hanzi: "复印机", pinyin: "fùyìnjī", pos: "dt.", meaning: "Máy photocopy", examples: [{ zh: "办公室角落里放着一台复印机。", pinyin: "Bàngōngshì jiǎoluò lǐ fàngzhe yì tái fùyìnjī.", vi: "Ở góc văn phòng đặt một chiếc máy photocopy." }] },
      { hanzi: "U盘", pinyin: "U pán", pos: "dt.", meaning: "USB", examples: [{ zh: "我把演讲用的资料都存在U盘里了。", pinyin: "Wǒ bǎ yǎnjiǎng yòng de zīliào dōu cún zài U pán lǐ le.", vi: "Tôi đã lưu hết tài liệu dùng để thuyết trình vào USB rồi." }] },
      { hanzi: "插座", pinyin: "chāzuò", pos: "dt.", meaning: "Ổ cắm điện", examples: [{ zh: "我的座位旁边正好有一个电源插座。", pinyin: "Wǒ de zuòwèi pángbiān zhènghǎo yǒu yí gè diànyuán chāzuò.", vi: "Bên cạnh chỗ ngồi của tôi vừa hay có một ổ cắm điện." }] },
      { hanzi: "插线板", pinyin: "chāxiànbǎn", pos: "dt.", meaning: "Ổ cắm điện nối dài", examples: [{ zh: "桌上的插线板可以同时插好几个插头。", pinyin: "Zhuō shàng de chāxiànbǎn kěyǐ tóngshí chā hǎo jǐ gè chātóu.", vi: "Ổ cắm nối dài trên bàn có thể cắm nhiều phích cùng lúc." }] },
      { hanzi: "办公室", pinyin: "bàngōngshì", pos: "dt.", meaning: "Văn phòng", examples: [{ zh: "上午九点大家准时在办公室开始工作。", pinyin: "Shàngwǔ jiǔ diǎn dàjiā zhǔnshí zài bàngōngshì kāishǐ gōngzuò.", vi: "9 giờ sáng mọi người bắt đầu làm việc đúng giờ tại văn phòng." }] },
      { hanzi: "桌子", pinyin: "zhuōzi", pos: "dt.", meaning: "Bàn", examples: [{ zh: "每天下班前我都会把桌子收拾干净。", pinyin: "Měitiān xiàbān qián wǒ dōu huì bǎ zhuōzi shōushi gānjìng.", vi: "Mỗi ngày trước khi tan làm tôi đều dọn bàn sạch sẽ." }] },
      { hanzi: "椅子", pinyin: "yǐzi", pos: "dt.", meaning: "Ghế", examples: [{ zh: "这把办公椅子坐着非常舒服。", pinyin: "Zhè bǎ bàngōng yǐzi zuòzhe fēicháng shūfu.", vi: "Chiếc ghế văn phòng này ngồi rất thoải mái." }] },
      { hanzi: "柜子", pinyin: "guìzi", pos: "dt.", meaning: "Tủ", examples: [{ zh: "不常用的办公用品都放在柜子里。", pinyin: "Bù chángyòng de bàngōng yòngpǐn dōu fàng zài guìzi lǐ.", vi: "Đồ dùng văn phòng ít dùng đều để trong tủ." }] },
      { hanzi: "文件柜", pinyin: "wénjiànguì", pos: "dt.", meaning: "Tủ đựng tài liệu", examples: [{ zh: "往年的合同都保存在这个文件柜里。", pinyin: "Wǎngnián de hétong dōu bǎocún zài zhège wénjiànguì lǐ.", vi: "Hợp đồng các năm trước đều được lưu trong tủ tài liệu này." }] },
      { hanzi: "书架", pinyin: "shūjià", pos: "dt.", meaning: "Giá sách, kệ", examples: [{ zh: "书架上整齐地摆着各种专业书籍。", pinyin: "Shūjià shàng zhěngqí de bǎizhe gèzhǒng zhuānyè shūjí.", vi: "Trên giá sách xếp ngay ngắn đủ loại sách chuyên ngành." }] },
      { hanzi: "白板", pinyin: "báibǎn", pos: "dt.", meaning: "Bảng trắng", examples: [{ zh: "会议室的白板上写着今天讨论的重点。", pinyin: "Huìyì shì de báibǎn shàng xiězhe jīntiān tǎolùn de zhòngdiǎn.", vi: "Trên bảng trắng phòng họp viết những trọng tâm thảo luận hôm nay." }] },
      { hanzi: "空调", pinyin: "kōngtiáo", pos: "dt.", meaning: "Máy điều hòa", examples: [{ zh: "夏天办公室的空调开得很凉快。", pinyin: "Xiàtiān bàngōngshì de kōngtiáo kāi de hěn liángkuai.", vi: "Mùa hè điều hòa trong văn phòng bật rất mát mẻ." }] },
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
