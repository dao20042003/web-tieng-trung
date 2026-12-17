const HSK_LEVELS = [
  { id: 1, name: "HSK 1 (3.0)", totalWords: 318, enabled: true },
  { id: 2, name: "HSK 2 (3.0)", totalWords: 205, enabled: true },
  { id: 3, name: "HSK 3 (3.0)", totalWords: 492, enabled: true },
  { id: 4, name: "HSK 4 (3.0)", totalWords: 117, enabled: true },
];

const TOPICS = [
  { id: "hsk1_t1", level: 1, name: "Con người, Gia đình & Xưng hô", cn: "人物与家庭", count: 29 },
  { id: "hsk1_t2", level: 1, name: "Nghề nghiệp, Trường học & Y tế", cn: "职业、学习与医疗", count: 18 },
  { id: "hsk1_t3", level: 1, name: "Thời gian, Lịch trình & Thời tiết", cn: "时间与天气", count: 35 },
  { id: "hsk1_t4", level: 1, name: "Địa điểm, Không gian & Phương vị", cn: "地点与方位", count: 38 },
  { id: "hsk1_t5", level: 1, name: "Ẩm thực, Đồ ăn & Thức uống", cn: "饮食与餐饮", count: 19 },
  { id: "hsk1_t6", level: 1, name: "Đồ dùng, Phương tiện & Động vật", cn: "物品、交通与动物", count: 24 },
  { id: "hsk1_t7", level: 1, name: "Động từ hành động & Sinh hoạt thường ngày", cn: "动作与日常活动", count: 46 },
  { id: "hsk1_t8", level: 1, name: "Động từ năng nguyện, Phán đoán & Tâm lý", cn: "能愿、判断与心理动词", count: 15 },
  { id: "hsk1_t9", level: 1, name: "Tính từ miêu tả đặc điểm & Trạng thái", cn: "形容词", count: 15 },
  { id: "hsk1_t10", level: 1, name: "Số từ & Lượng từ", cn: "数词与量词", count: 24 },
  { id: "hsk1_t11", level: 1, name: "Đại từ chỉ định & Từ nghi vấn / Để hỏi", cn: "指示代词与疑问词", count: 23 },
  { id: "hsk1_t12", level: 1, name: "Phó từ, Trợ từ & Khẩu ngữ giao tiếp", cn: "副词、助词与日常交际", count: 32 },
];

const VOCAB_DATA = [
  { id: 1, level: 1, topicId: "hsk1_t1", hanzi: "大家", pinyin: "dàjiā", meaning: "mọi người", examples: [{ zh: "大家好，我是新同学。", pinyin: "Dàjiā hǎo, wǒ shì xīn tóngxué.", vi: "Chào mọi người, tôi là bạn học mới." }] },
  { id: 2, level: 1, topicId: "hsk1_t1", hanzi: "们", pinyin: "men", meaning: "số nhiều", examples: [{ zh: "同学们都在教室里。", pinyin: "Tóngxuémen dōu zài jiàoshì lǐ.", vi: "Các bạn học đều đang ở trong phòng học." }] },
  { id: 3, level: 1, topicId: "hsk1_t1", hanzi: "您", pinyin: "nín", meaning: "ngài, ông, bà", examples: [{ zh: "您好，请问您叫什么名字？", pinyin: "Nín hǎo, qǐngwèn nín jiào shénme míngzi?", vi: "Chào ngài, xin hỏi ngài tên là gì ạ?" }] },
  { id: 4, level: 1, topicId: "hsk1_t1", hanzi: "你们", pinyin: "nǐmen", meaning: "các bạn", examples: [{ zh: "你们明天去学校吗？", pinyin: "Nǐmen míngtiān qù xuéxiào ma?", vi: "Ngày mai các bạn có đi học không?" }] },
  { id: 5, level: 1, topicId: "hsk1_t1", hanzi: "我", pinyin: "wǒ", meaning: "tôi", examples: [{ zh: "我是中国人。", pinyin: "Wǒ shì Zhōngguórén.", vi: "Tôi là người Trung Quốc." }] },
  { id: 6, level: 1, topicId: "hsk1_t1", hanzi: "名字", pinyin: "míngzi", meaning: "tên", examples: [{ zh: "你的名字很好听。", pinyin: "Nǐ de míngzi hěn hǎotīng.", vi: "Tên của bạn rất hay." }] },
  { id: 7, level: 1, topicId: "hsk1_t1", hanzi: "人", pinyin: "rén", meaning: "người", examples: [{ zh: "我家有三口人。", pinyin: "Wǒ jiā yǒu sān kǒu rén.", vi: "Nhà tôi có ba người." }] },
  { id: 8, level: 1, topicId: "hsk1_t1", hanzi: "朋友", pinyin: "péngyou", meaning: "bạn bè", examples: [{ zh: "他是我的好朋友。", pinyin: "Tā shì wǒ de hǎo péngyou.", vi: "Anh ấy là bạn tốt của tôi." }] },
  { id: 9, level: 1, topicId: "hsk1_t1", hanzi: "女朋友", pinyin: "nǚpéngyou", meaning: "bạn gái", examples: [{ zh: "她是我哥哥的女朋友。", pinyin: "Tā shì wǒ gēge de nǚpéngyou.", vi: "Cô ấy là bạn gái của anh trai tôi." }] },
  { id: 10, level: 1, topicId: "hsk1_t1", hanzi: "男朋友", pinyin: "nánpéngyou", meaning: "bạn trai", examples: [{ zh: "她男朋友在北京工作。", pinyin: "Tā nánpéngyou zài Běijīng gōngzuò.", vi: "Bạn trai của cô ấy làm việc ở Bắc Kinh." }] },
  { id: 11, level: 1, topicId: "hsk1_t1", hanzi: "她", pinyin: "tā", meaning: "cô ấy", examples: [{ zh: "她是我的汉语老师。", pinyin: "Tā shì wǒ de Hànyǔ lǎoshī.", vi: "Cô ấy là giáo viên tiếng Trung của tôi." }] },
  { id: 12, level: 1, topicId: "hsk1_t1", hanzi: "他", pinyin: "tā", meaning: "anh ấy", examples: [{ zh: "他每天早上都喝茶。", pinyin: "Tā měitiān zǎoshang dōu hē chá.", vi: "Mỗi sáng anh ấy đều uống trà." }] },
  { id: 13, level: 1, topicId: "hsk1_t1", hanzi: "它", pinyin: "tā", meaning: "nó", examples: [{ zh: "这是我的小狗，它很可爱。", pinyin: "Zhè shì wǒ de xiǎogǒu, tā hěn kě'ài.", vi: "Đây là chú chó nhỏ của tôi, nó rất đáng yêu." }] },
  { id: 14, level: 1, topicId: "hsk1_t1", hanzi: "姐姐", pinyin: "jiějie", meaning: "chị gái", examples: [{ zh: "姐姐在医院工作。", pinyin: "Jiějie zài yīyuàn gōngzuò.", vi: "Chị gái làm việc ở bệnh viện." }] },
  { id: 15, level: 1, topicId: "hsk1_t1", hanzi: "我们", pinyin: "wǒmen", meaning: "chúng tôi, chúng ta", examples: [{ zh: "我们一起去吃饭吧。", pinyin: "Wǒmen yìqǐ qù chīfàn ba.", vi: "Chúng ta cùng đi ăn cơm nhé." }] },
  { id: 16, level: 1, topicId: "hsk1_t1", hanzi: "哥哥", pinyin: "gēge", meaning: "anh trai", examples: [{ zh: "我哥哥喜欢打篮球。", pinyin: "Wǒ gēge xǐhuan dǎ lánqiú.", vi: "Anh trai tôi thích chơi bóng rổ." }] },
  { id: 17, level: 1, topicId: "hsk1_t1", hanzi: "爸爸", pinyin: "bàba", meaning: "bố", examples: [{ zh: "我爸爸是一名医生。", pinyin: "Wǒ bàba shì yì míng yīshēng.", vi: "Bố tôi là một bác sĩ." }] },
  { id: 18, level: 1, topicId: "hsk1_t1", hanzi: "妈妈", pinyin: "māma", meaning: "mẹ", examples: [{ zh: "妈妈做的菜很好吃。", pinyin: "Māma zuò de cài hěn hǎochī.", vi: "Món mẹ nấu rất ngon." }] },
  { id: 19, level: 1, topicId: "hsk1_t1", hanzi: "妹妹", pinyin: "mèimei", meaning: "em gái", examples: [{ zh: "我妹妹今年十岁了。", pinyin: "Wǒ mèimei jīnnián shí suì le.", vi: "Em gái tôi năm nay mười tuổi rồi." }] },
  { id: 20, level: 1, topicId: "hsk1_t1", hanzi: "儿子", pinyin: "érzi", meaning: "con trai (ý chỉ con cái)", examples: [{ zh: "王老师的儿子是大学生。", pinyin: "Wáng lǎoshī de érzi shì dàxuéshēng.", vi: "Con trai của thầy Vương là sinh viên đại học." }] },
  { id: 21, level: 1, topicId: "hsk1_t1", hanzi: "女儿", pinyin: "nǚ'ér", meaning: "con gái", examples: [{ zh: "她的女儿很喜欢画画。", pinyin: "Tā de nǚ'ér hěn xǐhuan huàhuà.", vi: "Con gái của cô ấy rất thích vẽ tranh." }] },
  { id: 22, level: 1, topicId: "hsk1_t1", hanzi: "孩子", pinyin: "háizi", meaning: "con cái, trẻ nhỏ", examples: [{ zh: "孩子们在学校学习。", pinyin: "Háizimen zài xuéxiào xuéxí.", vi: "Các em nhỏ đang học ở trường." }] },
  { id: 23, level: 1, topicId: "hsk1_t1", hanzi: "朋友", pinyin: "péngyou", meaning: "bạn", examples: [{ zh: "我有很多中国朋友。", pinyin: "Wǒ yǒu hěn duō Zhōngguó péngyou.", vi: "Tôi có rất nhiều bạn Trung Quốc." }] },
  { id: 24, level: 1, topicId: "hsk1_t1", hanzi: "女", pinyin: "nǚ", meaning: "nữ", examples: [{ zh: "那位女老师教汉语。", pinyin: "Nà wèi nǚ lǎoshī jiāo Hànyǔ.", vi: "Cô giáo nữ kia dạy tiếng Trung." }] },
  { id: 25, level: 1, topicId: "hsk1_t1", hanzi: "男", pinyin: "nán", meaning: "nam", examples: [{ zh: "那个男同学很喜欢唱歌。", pinyin: "Nàge nán tóngxué hěn xǐhuan chànggē.", vi: "Bạn nam kia rất thích hát." }] },
  { id: 26, level: 1, topicId: "hsk1_t1", hanzi: "弟弟", pinyin: "dìdi", meaning: "em trai", examples: [{ zh: "我弟弟每天坐车去上学。", pinyin: "Wǒ dìdi měitiān zuòchē qù shàngxué.", vi: "Em trai tôi mỗi ngày đi xe đến trường." }] },
  { id: 27, level: 1, topicId: "hsk1_t1", hanzi: "小朋友", pinyin: "xiǎopéngyou", meaning: "bạn nhỏ", examples: [{ zh: "小朋友们很喜欢看书。", pinyin: "Xiǎopéngyoumen hěn xǐhuan kànshū.", vi: "Các bạn nhỏ rất thích đọc sách." }] },
  { id: 28, level: 1, topicId: "hsk1_t1", hanzi: "女士", pinyin: "nǚshì", meaning: "quý bà, quý cô", examples: [{ zh: "这位女士是我的老师。", pinyin: "Zhè wèi nǚshì shì wǒ de lǎoshī.", vi: "Quý cô này là giáo viên của tôi." }] },
  { id: 29, level: 1, topicId: "hsk1_t1", hanzi: "家人", pinyin: "jiārén", meaning: "người nhà", examples: [{ zh: "周末我常和家人一起吃饭。", pinyin: "Zhōumò wǒ cháng hé jiārén yìqǐ chīfàn.", vi: "Cuối tuần tôi thường ăn cơm cùng người nhà." }] },

  { id: 30, level: 1, topicId: "hsk1_t2", hanzi: "王老师", pinyin: "Wáng lǎoshī", meaning: "cô Vương", examples: [{ zh: "王老师教我们写汉字。", pinyin: "Wáng lǎoshī jiāo wǒmen xiě Hànzì.", vi: "Cô Vương dạy chúng tôi viết chữ Hán." }] },
  { id: 31, level: 1, topicId: "hsk1_t2", hanzi: "学生", pinyin: "xuéshēng", meaning: "học sinh", examples: [{ zh: "我是这所学校的学生。", pinyin: "Wǒ shì zhè suǒ xuéxiào de xuéshēng.", vi: "Tôi là học sinh của ngôi trường này." }] },
  { id: 32, level: 1, topicId: "hsk1_t2", hanzi: "老师", pinyin: "lǎoshī", meaning: "giáo viên", examples: [{ zh: "老师正在教我们说汉语。", pinyin: "Lǎoshī zhèngzài jiāo wǒmen shuō Hànyǔ.", vi: "Giáo viên đang dạy chúng tôi nói tiếng Trung." }] },
  { id: 33, level: 1, topicId: "hsk1_t2", hanzi: "同学", pinyin: "tóngxué", meaning: "bạn học", examples: [{ zh: "他是我大学时的同学。", pinyin: "Tā shì wǒ dàxué shí de tóngxué.", vi: "Anh ấy là bạn học thời đại học của tôi." }] },
  { id: 34, level: 1, topicId: "hsk1_t2", hanzi: "工作", pinyin: "gōngzuò", meaning: "công việc", examples: [{ zh: "我很喜欢现在的工作。", pinyin: "Wǒ hěn xǐhuan xiànzài de gōngzuò.", vi: "Tôi rất thích công việc hiện tại." }] },
  { id: 35, level: 1, topicId: "hsk1_t2", hanzi: "课", pinyin: "kè", meaning: "buổi, bài học", examples: [{ zh: "今天上午我有两节课。", pinyin: "Jīntiān shàngwǔ wǒ yǒu liǎng jié kè.", vi: "Sáng nay tôi có hai tiết học." }] },
  { id: 36, level: 1, topicId: "hsk1_t2", hanzi: "病人", pinyin: "bìngrén", meaning: "bệnh nhân", examples: [{ zh: "医生正在看病人。", pinyin: "Yīshēng zhèngzài kàn bìngrén.", vi: "Bác sĩ đang khám cho bệnh nhân." }] },
  { id: 37, level: 1, topicId: "hsk1_t2", hanzi: "医生", pinyin: "yīshēng", meaning: "bác sĩ", examples: [{ zh: "医生说我要多喝水。", pinyin: "Yīshēng shuō wǒ yào duō hē shuǐ.", vi: "Bác sĩ nói tôi cần uống nhiều nước." }] },
  { id: 38, level: 1, topicId: "hsk1_t2", hanzi: "工作", pinyin: "gōngzuò", meaning: "công việc", examples: [{ zh: "爸爸每天在公司工作。", pinyin: "Bàba měitiān zài gōngsī gōngzuò.", vi: "Bố mỗi ngày làm việc ở công ty." }] },
  { id: 39, level: 1, topicId: "hsk1_t2", hanzi: "售货员", pinyin: "shòuhuòyuán", meaning: "nhân viên bán hàng", examples: [{ zh: "商店里的售货员很热情。", pinyin: "Shāngdiàn lǐ de shòuhuòyuán hěn rèqíng.", vi: "Nhân viên bán hàng trong cửa tiệm rất nhiệt tình." }] },
  { id: 40, level: 1, topicId: "hsk1_t2", hanzi: "读大学", pinyin: "dú dàxué", meaning: "học đại học", examples: [{ zh: "我哥哥在北京读大学。", pinyin: "Wǒ gēge zài Běijīng dú dàxué.", vi: "Anh trai tôi học đại học ở Bắc Kinh." }] },
  { id: 41, level: 1, topicId: "hsk1_t2", hanzi: "大学生", pinyin: "dàxuéshēng", meaning: "sinh viên", examples: [{ zh: "她是一名大学生。", pinyin: "Tā shì yì míng dàxuéshēng.", vi: "Cô ấy là một sinh viên đại học." }] },
  { id: 42, level: 1, topicId: "hsk1_t2", hanzi: "医", pinyin: "yī", meaning: "y", examples: [{ zh: "我姐姐学的是医。", pinyin: "Wǒ jiějie xué de shì yī.", vi: "Chị gái tôi học ngành y." }] },
  { id: 43, level: 1, topicId: "hsk1_t2", hanzi: "生病", pinyin: "shēngbìng", meaning: "bị ốm, bị bệnh", examples: [{ zh: "他昨天生病了，没来上课。", pinyin: "Tā zuótiān shēngbìng le, méi lái shàngkè.", vi: "Hôm qua anh ấy bị ốm nên không đến lớp." }] },
  { id: 44, level: 1, topicId: "hsk1_t2", hanzi: "看病", pinyin: "kànbìng", meaning: "khám bệnh", examples: [{ zh: "我今天去医院看病。", pinyin: "Wǒ jīntiān qù yīyuàn kànbìng.", vi: "Hôm nay tôi đến bệnh viện khám bệnh." }] },
  { id: 45, level: 1, topicId: "hsk1_t2", hanzi: "病", pinyin: "bìng", meaning: "bệnh", examples: [{ zh: "他的病已经好了。", pinyin: "Tā de bìng yǐjīng hǎo le.", vi: "Bệnh của anh ấy đã khỏi rồi." }] },
  { id: 46, level: 1, topicId: "hsk1_t2", hanzi: "药", pinyin: "yào", meaning: "thuốc", examples: [{ zh: "吃完药要多休息。", pinyin: "Chī wán yào yào duō xiūxi.", vi: "Uống thuốc xong cần nghỉ ngơi nhiều." }] },
  { id: 47, level: 1, topicId: "hsk1_t2", hanzi: "服务员", pinyin: "fúwùyuán", meaning: "nhân viên phục vụ", examples: [{ zh: "服务员，请给我一杯水。", pinyin: "Fúwùyuán, qǐng gěi wǒ yì bēi shuǐ.", vi: "Phục vụ ơi, cho tôi một ly nước." }] },

  { id: 48, level: 1, topicId: "hsk1_t3", hanzi: "今年", pinyin: "jīnnián", meaning: "năm nay", examples: [{ zh: "今年我想去中国学习。", pinyin: "Jīnnián wǒ xiǎng qù Zhōngguó xuéxí.", vi: "Năm nay tôi muốn sang Trung Quốc học tập." }] },
  { id: 49, level: 1, topicId: "hsk1_t3", hanzi: "今天", pinyin: "jīntiān", meaning: "hôm nay", examples: [{ zh: "今天天气真好。", pinyin: "Jīntiān tiānqì zhēn hǎo.", vi: "Thời tiết hôm nay thật đẹp." }] },
  { id: 50, level: 1, topicId: "hsk1_t3", hanzi: "年", pinyin: "nián", meaning: "năm", examples: [{ zh: "我学汉语两年了。", pinyin: "Wǒ xué Hànyǔ liǎng nián le.", vi: "Tôi học tiếng Trung hai năm rồi." }] },
  { id: 51, level: 1, topicId: "hsk1_t3", hanzi: "月", pinyin: "yuè", meaning: "tháng", examples: [{ zh: "现在是五月。", pinyin: "Xiànzài shì wǔ yuè.", vi: "Bây giờ là tháng năm." }] },
  { id: 52, level: 1, topicId: "hsk1_t3", hanzi: "号", pinyin: "hào", meaning: "ngày", examples: [{ zh: "今天是十月一号。", pinyin: "Jīntiān shì shí yuè yī hào.", vi: "Hôm nay là ngày 1 tháng 10." }] },
  { id: 53, level: 1, topicId: "hsk1_t3", hanzi: "日", pinyin: "rì", meaning: "ngày (văn viết)", examples: [{ zh: "今天是三月八日。", pinyin: "Jīntiān shì sān yuè bā rì.", vi: "Hôm nay là ngày 8 tháng 3." }] },
  { id: 54, level: 1, topicId: "hsk1_t3", hanzi: "星期", pinyin: "xīngqī", meaning: "thứ", examples: [{ zh: "今天星期几？", pinyin: "Jīntiān xīngqī jǐ?", vi: "Hôm nay thứ mấy?" }] },
  { id: 55, level: 1, topicId: "hsk1_t3", hanzi: "星期天", pinyin: "xīngqītiān", meaning: "chủ nhật", examples: [{ zh: "星期天我们去超市买东西。", pinyin: "Xīngqītiān wǒmen qù chāoshì mǎi dōngxi.", vi: "Chủ nhật chúng tôi đi siêu thị mua đồ." }] },
  { id: 56, level: 1, topicId: "hsk1_t3", hanzi: "星期日", pinyin: "xīngqīrì", meaning: "chủ nhật (văn viết)", examples: [{ zh: "星期日我在家休息。", pinyin: "Xīngqīrì wǒ zài jiā xiūxi.", vi: "Chủ nhật tôi nghỉ ngơi ở nhà." }] },
  { id: 57, level: 1, topicId: "hsk1_t3", hanzi: "明天", pinyin: "míngtiān", meaning: "ngày mai", examples: [{ zh: "明天上午我有汉语课。", pinyin: "Míngtiān shàngwǔ wǒ yǒu Hànyǔ kè.", vi: "Sáng mai tôi có tiết tiếng Trung." }] },
  { id: 58, level: 1, topicId: "hsk1_t3", hanzi: "现在", pinyin: "xiànzài", meaning: "bây giờ, hiện tại", examples: [{ zh: "现在几点了？", pinyin: "Xiànzài jǐ diǎn le?", vi: "Bây giờ mấy giờ rồi?" }] },
  { id: 59, level: 1, topicId: "hsk1_t3", hanzi: "点", pinyin: "diǎn", meaning: "giờ", examples: [{ zh: "我早上七点起床。", pinyin: "Wǒ zǎoshang qī diǎn qǐchuáng.", vi: "Tôi thức dậy lúc 7 giờ sáng." }] },
  { id: 60, level: 1, topicId: "hsk1_t3", hanzi: "早上", pinyin: "zǎoshang", meaning: "sáng sớm", examples: [{ zh: "早上我吃面包和鸡蛋。", pinyin: "Zǎoshang wǒ chī miànbāo hé jīdàn.", vi: "Buổi sáng tôi ăn bánh mì và trứng gà." }] },
  { id: 61, level: 1, topicId: "hsk1_t3", hanzi: "上午", pinyin: "shàngwǔ", meaning: "sáng", examples: [{ zh: "上午我在图书馆看书。", pinyin: "Shàngwǔ wǒ zài túshūguǎn kànshū.", vi: "Buổi sáng tôi đọc sách ở thư viện." }] },
  { id: 62, level: 1, topicId: "hsk1_t3", hanzi: "中午", pinyin: "zhōngwǔ", meaning: "trưa", examples: [{ zh: "中午我们在学校食堂吃饭。", pinyin: "Zhōngwǔ wǒmen zài xuéxiào shítáng chīfàn.", vi: "Buổi trưa chúng tôi ăn cơm ở nhà ăn trường." }] },
  { id: 63, level: 1, topicId: "hsk1_t3", hanzi: "下午", pinyin: "xiàwǔ", meaning: "chiều", examples: [{ zh: "下午三点我们去看电影。", pinyin: "Xiàwǔ sān diǎn wǒmen qù kàn diànyǐng.", vi: "3 giờ chiều chúng tôi đi xem phim." }] },
  { id: 64, level: 1, topicId: "hsk1_t3", hanzi: "晚上", pinyin: "wǎnshang", meaning: "tối", examples: [{ zh: "晚上我喜欢在家看电视。", pinyin: "Wǎnshang wǒ xǐhuan zài jiā kàn diànshì.", vi: "Buổi tối tôi thích xem tivi ở nhà." }] },
  { id: 65, level: 1, topicId: "hsk1_t3", hanzi: "分", pinyin: "fēn", meaning: "phút", examples: [{ zh: "现在是八点十分。", pinyin: "Xiànzài shì bā diǎn shí fēn.", vi: "Bây giờ là 8 giờ 10 phút." }] },
  { id: 66, level: 1, topicId: "hsk1_t3", hanzi: "半", pinyin: "bàn", meaning: "nửa, rưỡi", examples: [{ zh: "我九点半睡觉。", pinyin: "Wǒ jiǔ diǎn bàn shuìjiào.", vi: "Tôi đi ngủ lúc 9 giờ rưỡi." }] },
  { id: 67, level: 1, topicId: "hsk1_t3", hanzi: "分钟", pinyin: "fēnzhōng", meaning: "phút (lượng thời gian)", examples: [{ zh: "请等我五分钟。", pinyin: "Qǐng děng wǒ wǔ fēnzhōng.", vi: "Xin hãy đợi tôi năm phút." }] },
  { id: 68, level: 1, topicId: "hsk1_t3", hanzi: "白天", pinyin: "báitiān", meaning: "ban ngày", examples: [{ zh: "我白天工作，晚上学习。", pinyin: "Wǒ báitiān gōngzuò, wǎnshang xuéxí.", vi: "Ban ngày tôi làm việc, buổi tối tôi học bài." }] },
  { id: 69, level: 1, topicId: "hsk1_t3", hanzi: "时候", pinyin: "shíhou", meaning: "lúc, khi", examples: [{ zh: "你什么时候回家？", pinyin: "Nǐ shénme shíhou huíjiā?", vi: "Khi nào bạn về nhà?" }] },
  { id: 70, level: 1, topicId: "hsk1_t3", hanzi: "昨天", pinyin: "zuótiān", meaning: "hôm qua", examples: [{ zh: "昨天下雨了，天气很冷。", pinyin: "Zuótiān xiàyǔ le, tiānqì hěn lěng.", vi: "Hôm qua trời mưa, thời tiết rất lạnh." }] },
  { id: 71, level: 1, topicId: "hsk1_t3", hanzi: "天气", pinyin: "tiānqì", meaning: "thời tiết", examples: [{ zh: "今天的天气不太热。", pinyin: "Jīntiān de tiānqì bú tài rè.", vi: "Thời tiết hôm nay không quá nóng." }] },
  { id: 72, level: 1, topicId: "hsk1_t3", hanzi: "天", pinyin: "tiān", meaning: "trời, ngày", examples: [{ zh: "我每天都学汉字。", pinyin: "Wǒ měitiān dōu xué Hànzì.", vi: "Tôi mỗi ngày đều học chữ Hán." }] },
  { id: 73, level: 1, topicId: "hsk1_t3", hanzi: "下雨", pinyin: "xiàyǔ", meaning: "mưa", examples: [{ zh: "外面下雨了，别出去了。", pinyin: "Wàimiàn xiàyǔ le, bié chūqù le.", vi: "Ngoài trời mưa rồi, đừng ra ngoài nữa." }] },
  { id: 74, level: 1, topicId: "hsk1_t3", hanzi: "雨", pinyin: "yǔ", meaning: "cơn mưa", examples: [{ zh: "今天的雨很大。", pinyin: "Jīntiān de yǔ hěn dà.", vi: "Cơn mưa hôm nay rất to." }] },
  { id: 75, level: 1, topicId: "hsk1_t3", hanzi: "冷", pinyin: "lěng", meaning: "lạnh", examples: [{ zh: "冬天很冷，你要多穿衣服。", pinyin: "Dōngtiān hěn lěng, nǐ yào duō chuān yīfu.", vi: "Mùa đông rất lạnh, bạn phải mặc nhiều áo." }] },
  { id: 76, level: 1, topicId: "hsk1_t3", hanzi: "下雪", pinyin: "xiàxuě", meaning: "tuyết rơi", examples: [{ zh: "北京冬天常常下雪。", pinyin: "Běijīng dōngtiān chángcháng xiàxuě.", vi: "Mùa đông ở Bắc Kinh thường có tuyết rơi." }] },
  { id: 77, level: 1, topicId: "hsk1_t3", hanzi: "热", pinyin: "rè", meaning: "nóng", examples: [{ zh: "今天太热了，我想喝冰水。", pinyin: "Jīntiān tài rè le, wǒ xiǎng hē bīngshuǐ.", vi: "Hôm nay nóng quá, tôi muốn uống nước đá." }] },
  { id: 78, level: 1, topicId: "hsk1_t3", hanzi: "中午", pinyin: "zhōngwǔ", meaning: "buổi trưa", examples: [{ zh: "中午我们一起去吃面条儿。", pinyin: "Zhōngwǔ wǒmen yìqǐ qù chī miàntiáor.", vi: "Buổi trưa chúng ta cùng đi ăn mì nhé." }] },
  { id: 79, level: 1, topicId: "hsk1_t3", hanzi: "去年", pinyin: "qùnián", meaning: "năm ngoái", examples: [{ zh: "去年我去过中国。", pinyin: "Qùnián wǒ qùguo Zhōngguó.", vi: "Năm ngoái tôi đã từng đi Trung Quốc." }] },
  { id: 80, level: 1, topicId: "hsk1_t3", hanzi: "小时", pinyin: "xiǎoshí", meaning: "tiếng đồng hồ", examples: [{ zh: "我每天学习两个小时。", pinyin: "Wǒ měitiān xuéxí liǎng gè xiǎoshí.", vi: "Mỗi ngày tôi học hai tiếng đồng hồ." }] },
  { id: 81, level: 1, topicId: "hsk1_t3", hanzi: "时间", pinyin: "shíjiān", meaning: "thời gian", examples: [{ zh: "我今天没有时间看电影。", pinyin: "Wǒ jīntiān méiyǒu shíjiān kàn diànyǐng.", vi: "Hôm nay tôi không có thời gian xem phim." }] },
  { id: 82, level: 1, topicId: "hsk1_t3", hanzi: "早", pinyin: "zǎo", meaning: "sớm", examples: [{ zh: "明天我们要早一点出发。", pinyin: "Míngtiān wǒmen yào zǎo yìdiǎn chūfā.", vi: "Ngày mai chúng ta phải xuất phát sớm một chút." }] },

  { id: 83, level: 1, topicId: "hsk1_t4", hanzi: "中国", pinyin: "Zhōngguó", meaning: "Trung Quốc", examples: [{ zh: "我非常喜欢中国菜。", pinyin: "Wǒ fēicháng xǐhuan Zhōngguócài.", vi: "Tôi rất thích món ăn Trung Quốc." }] },
  { id: 84, level: 1, topicId: "hsk1_t4", hanzi: "法国", pinyin: "Fǎguó", meaning: "Pháp", examples: [{ zh: "他明年想去法国旅游。", pinyin: "Tā míngnián xiǎng qù Fǎguó lǚyóu.", vi: "Năm sau anh ấy muốn đi du lịch Pháp." }] },
  { id: 85, level: 1, topicId: "hsk1_t4", hanzi: "泰国", pinyin: "Tàiguó", meaning: "Thái Lan", examples: [{ zh: "我的朋友是泰国人。", pinyin: "Wǒ de péngyou shì Tàiguórén.", vi: "Bạn của tôi là người Thái Lan." }] },
  { id: 86, level: 1, topicId: "hsk1_t4", hanzi: "国", pinyin: "guó", meaning: "nước", examples: [{ zh: "请问你是哪国人？", pinyin: "Qǐngwèn nǐ shì nǎ guó rén?", vi: "Xin hỏi bạn là người nước nào?" }] },
  { id: 87, level: 1, topicId: "hsk1_t4", hanzi: "家", pinyin: "jiā", meaning: "nhà", examples: [{ zh: "我家离学校很近。", pinyin: "Wǒ jiā lí xuéxiào hěn jìn.", vi: "Nhà tôi cách trường học rất gần." }] },
  { id: 88, level: 1, topicId: "hsk1_t4", hanzi: "超市", pinyin: "chāoshì", meaning: "siêu thị", examples: [{ zh: "妈妈去超市买水果了。", pinyin: "Māma qù chāoshì mǎi shuǐguǒ le.", vi: "Mẹ đi siêu thị mua hoa quả rồi." }] },
  { id: 89, level: 1, topicId: "hsk1_t4", hanzi: "那边", pinyin: "nàbian", meaning: "phía đó, phía bên kia", examples: [{ zh: "书店在那边。", pinyin: "Shūdiàn zài nàbian.", vi: "Hiệu sách ở phía bên kia." }] },
  { id: 90, level: 1, topicId: "hsk1_t4", hanzi: "饭店", pinyin: "fàndiàn", meaning: "nhà hàng", examples: [{ zh: "晚上我们去那家饭店吃饭。", pinyin: "Wǎnshang wǒmen qù nà jiā fàndiàn chīfàn.", vi: "Tối nay chúng ta đến nhà hàng kia ăn cơm." }] },
  { id: 91, level: 1, topicId: "hsk1_t4", hanzi: "电影院", pinyin: "diànyǐngyuàn", meaning: "rạp chiếu phim", examples: [{ zh: "学校前边有一个电影院。", pinyin: "Xuéxiào qiánbian yǒu yí gè diànyǐngyuàn.", vi: "Phía trước trường học có một rạp chiếu phim." }] },
  { id: 92, level: 1, topicId: "hsk1_t4", hanzi: "家里", pinyin: "jiā lǐ", meaning: "trong nhà", examples: [{ zh: "家里现在没有人。", pinyin: "Jiā lǐ xiànzài méiyǒu rén.", vi: "Trong nhà hiện giờ không có ai." }] },
  { id: 93, level: 1, topicId: "hsk1_t4", hanzi: "医院", pinyin: "yīyuàn", meaning: "bệnh viện", examples: [{ zh: "医院在学校后边。", pinyin: "Yīyuàn zài xuéxiào hòubian.", vi: "Bệnh viện ở phía sau trường học." }] },
  { id: 94, level: 1, topicId: "hsk1_t4", hanzi: "店", pinyin: "diàn", meaning: "tiệm", examples: [{ zh: "这家店的水果很新鲜。", pinyin: "Zhè jiā diàn de shuǐguǒ hěn xīnxiān.", vi: "Hoa quả của tiệm này rất tươi." }] },
  { id: 95, level: 1, topicId: "hsk1_t4", hanzi: "后", pinyin: "hòu", meaning: "sau, sau khi", examples: [{ zh: "下课后我们一起回家。", pinyin: "Xiàkè hòu wǒmen yìqǐ huíjiā.", vi: "Sau khi tan học chúng ta cùng về nhà." }] },
  { id: 96, level: 1, topicId: "hsk1_t4", hanzi: "房间", pinyin: "fángjiān", meaning: "phòng", examples: [{ zh: "我的房间很干净。", pinyin: "Wǒ de fángjiān hěn gānjìng.", vi: "Phòng của tôi rất sạch sẽ." }] },
  { id: 97, level: 1, topicId: "hsk1_t4", hanzi: "外", pinyin: "wài", meaning: "ngoài", examples: [{ zh: "门外有人在等你。", pinyin: "Mén wài yǒu rén zài děng nǐ.", vi: "Ngoài cửa có người đang đợi bạn." }] },
  { id: 98, level: 1, topicId: "hsk1_t4", hanzi: "下", pinyin: "xià", meaning: "dưới", examples: [{ zh: "桌子下有一只小猫。", pinyin: "Zhuōzi xià yǒu yì zhī xiǎomāo.", vi: "Dưới bàn có một con mèo nhỏ." }] },
  { id: 99, level: 1, topicId: "hsk1_t4", hanzi: "学校", pinyin: "xuéxiào", meaning: "trường học", examples: [{ zh: "我们的学校很大很漂亮。", pinyin: "Wǒmen de xuéxiào hěn dà hěn piàoliang.", vi: "Trường học của chúng tôi rất to và đẹp." }] },
  { id: 100, level: 1, topicId: "hsk1_t4", hanzi: "书店", pinyin: "shūdiàn", meaning: "hiệu sách", examples: [{ zh: "我想去书店买一本词典。", pinyin: "Wǒ xiǎng qù shūdiàn mǎi yì běn cídiǎn.", vi: "Tôi muốn đến hiệu sách mua một quyển từ điển." }] },
  { id: 101, level: 1, topicId: "hsk1_t4", hanzi: "前", pinyin: "qián", meaning: "trước", examples: [{ zh: "吃饭前要洗手。", pinyin: "Chīfàn qián yào xǐshǒu.", vi: "Trước khi ăn cơm phải rửa tay." }] },
  { id: 102, level: 1, topicId: "hsk1_t4", hanzi: "边", pinyin: "biān", meaning: "phía", examples: [{ zh: "他坐在我旁边。", pinyin: "Tā zuò zài wǒ pángbiān.", vi: "Anh ấy ngồi bên cạnh tôi." }] },
  { id: 103, level: 1, topicId: "hsk1_t4", hanzi: "前边", pinyin: "qiánbian", meaning: "phía trước", examples: [{ zh: "前边那个人是我哥哥。", pinyin: "Qiánbian nàge rén shì wǒ gēge.", vi: "Người ở phía trước kia là anh trai tôi." }] },
  { id: 104, level: 1, topicId: "hsk1_t4", hanzi: "后边", pinyin: "hòubian", meaning: "phía sau", examples: [{ zh: "超市在饭店后边。", pinyin: "Chāoshì zài fàndiàn hòubian.", vi: "Siêu thị ở phía sau nhà hàng." }] },
  { id: 105, level: 1, topicId: "hsk1_t4", hanzi: "里边", pinyin: "lǐbian", meaning: "phía trong", examples: [{ zh: "书包里边有一本书。", pinyin: "Shūbāo lǐbian yǒu yì běn shū.", vi: "Phía trong cặp sách có một quyển sách." }] },
  { id: 106, level: 1, topicId: "hsk1_t4", hanzi: "外边", pinyin: "wàibian", meaning: "phía ngoài", examples: [{ zh: "外边天气很冷。", pinyin: "Wàibian tiānqì hěn lěng.", vi: "Thời tiết phía ngoài rất lạnh." }] },
  { id: 107, level: 1, topicId: "hsk1_t4", hanzi: "上边", pinyin: "shàngbian", meaning: "phía trên", examples: [{ zh: "桌子上边放着一杯茶。", pinyin: "Zhuōzi shàngbian fàngzhe yì bēi chá.", vi: "Phía trên bàn đặt một tách trà." }] },
  { id: 108, level: 1, topicId: "hsk1_t4", hanzi: "下边", pinyin: "xiàbian", meaning: "phía dưới", examples: [{ zh: "椅子下边有一双鞋。", pinyin: "Yǐzi xiàbian yǒu yì shuāng xié.", vi: "Phía dưới ghế có một đôi giày." }] },
  { id: 109, level: 1, topicId: "hsk1_t4", hanzi: "家", pinyin: "jiā", meaning: "lượng từ (doanh nghiệp)", examples: [{ zh: "我爸爸开了一家公司。", pinyin: "Wǒ bàba kāile yì jiā gōngsī.", vi: "Bố tôi mở một công ty." }] },
  { id: 110, level: 1, topicId: "hsk1_t4", hanzi: "这边", pinyin: "zhèbiān", meaning: "phía này", examples: [{ zh: "请往这边走。", pinyin: "Qǐng wǎng zhèbiān zǒu.", vi: "Xin mời đi về phía này." }] },
  { id: 111, level: 1, topicId: "hsk1_t4", hanzi: "这儿", pinyin: "zhèr", meaning: "chỗ này", examples: [{ zh: "这儿的风景真美。", pinyin: "Zhèr de fēngjǐng zhēn měi.", vi: "Phong cảnh chỗ này thật đẹp." }] },
  { id: 112, level: 1, topicId: "hsk1_t4", hanzi: "商店", pinyin: "shāngdiàn", meaning: "cửa hàng", examples: [{ zh: "我去商店买点儿水。", pinyin: "Wǒ qù shāngdiàn mǎi diǎnr shuǐ.", vi: "Tôi đi cửa hàng mua chút nước." }] },
  { id: 113, level: 1, topicId: "hsk1_t4", hanzi: "那儿", pinyin: "nàr", meaning: "chỗ kia", examples: [{ zh: "我的朋友住在那儿。", pinyin: "Wǒ de péngyou zhù zài nàr.", vi: "Bạn của tôi sống ở chỗ kia." }] },
  { id: 114, level: 1, topicId: "hsk1_t4", hanzi: "饭店", pinyin: "fàndiàn", meaning: "nhà hàng", examples: [{ zh: "这家饭店的菜非常好吃。", pinyin: "Zhè jiā fàndiàn de cài fēicháng hǎochī.", vi: "Món ăn của nhà hàng này rất ngon." }] },
  { id: 115, level: 1, topicId: "hsk1_t4", hanzi: "大学", pinyin: "dàxué", meaning: "đại học", examples: [{ zh: "这所大学有很多留学生。", pinyin: "Zhè suǒ dàxué yǒu hěn duō liúxuéshēng.", vi: "Trường đại học này có rất nhiều du học sinh." }] },
  { id: 116, level: 1, topicId: "hsk1_t4", hanzi: "那里", pinyin: "nàlǐ", meaning: "chỗ kia", examples: [{ zh: "那里有很多人在排队。", pinyin: "Nàlǐ yǒu hěn duō rén zài páiduì.", vi: "Chỗ kia có rất nhiều người đang xếp hàng." }] },
  { id: 117, level: 1, topicId: "hsk1_t4", hanzi: "这里", pinyin: "zhèlǐ", meaning: "chỗ đó", examples: [{ zh: "这里可以坐吗？", pinyin: "Zhèlǐ kěyǐ zuò ma?", vi: "Chỗ này có thể ngồi không?" }] },
  { id: 118, level: 1, topicId: "hsk1_t4", hanzi: "公司", pinyin: "gōngsī", meaning: "công ty", examples: [{ zh: "他每天坐地铁去公司。", pinyin: "Tā měitiān zuò dìtiě qù gōngsī.", vi: "Mỗi ngày anh ấy đi tàu điện ngầm đến công ty." }] },
  { id: 119, level: 1, topicId: "hsk1_t4", hanzi: "上", pinyin: "shàng", meaning: "lên (xe, lầu)", examples: [{ zh: "快上车吧，我们要出发了。", pinyin: "Kuài shàngchē ba, wǒmen yào chūfā le.", vi: "Mau lên xe đi, chúng ta sắp xuất phát rồi." }] },
  { id: 120, level: 1, topicId: "hsk1_t4", hanzi: "机场", pinyin: "jīchǎng", meaning: "sân bay", examples: [{ zh: "我下午去机场接朋友。", pinyin: "Wǒ xiàwǔ qù jīchǎng jiē péngyou.", vi: "Chiều nay tôi ra sân bay đón bạn." }] },

  { id: 121, level: 1, topicId: "hsk1_t5", hanzi: "做饭", pinyin: "zuòfàn", meaning: "nấu cơm", examples: [{ zh: "妈妈每天晚上都做饭。", pinyin: "Māma měitiān wǎnshang dōu zuòfàn.", vi: "Mỗi tối mẹ đều nấu cơm." }] },
  { id: 122, level: 1, topicId: "hsk1_t5", hanzi: "面条儿", pinyin: "miàntiáor", meaning: "mì sợi", examples: [{ zh: "我想吃一碗面条儿。", pinyin: "Wǒ xiǎng chī yì wǎn miàntiáor.", vi: "Tôi muốn ăn một bát mì sợi." }] },
  { id: 123, level: 1, topicId: "hsk1_t5", hanzi: "饺子", pinyin: "jiǎozi", meaning: "sủi cảo", examples: [{ zh: "中国饺子非常好吃。", pinyin: "Zhōngguó jiǎozi fēicháng hǎochī.", vi: "Sủi cảo Trung Quốc rất ngon." }] },
  { id: 124, level: 1, topicId: "hsk1_t5", hanzi: "菜", pinyin: "cài", meaning: "món ăn, rau", examples: [{ zh: "你喜欢吃中国菜吗？", pinyin: "Nǐ xǐhuan chī Zhōngguócài ma?", vi: "Bạn có thích ăn món Trung Quốc không?" }] },
  { id: 125, level: 1, topicId: "hsk1_t5", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "sữa bò", examples: [{ zh: "我每天早上喝一杯牛奶。", pinyin: "Wǒ měitiān zǎoshang hē yì bēi niúnǎi.", vi: "Mỗi sáng tôi uống một cốc sữa bò." }] },
  { id: 126, level: 1, topicId: "hsk1_t5", hanzi: "吃", pinyin: "chī", meaning: "ăn", examples: [{ zh: "中午你吃什么？", pinyin: "Zhōngwǔ nǐ chī shénme?", vi: "Buổi trưa bạn ăn gì?" }] },
  { id: 127, level: 1, topicId: "hsk1_t5", hanzi: "晚饭", pinyin: "wǎnfàn", meaning: "bữa tối", examples: [{ zh: "我们七点吃晚饭。", pinyin: "Wǒmen qī diǎn chī wǎnfàn.", vi: "Chúng tôi ăn tối lúc 7 giờ." }] },
  { id: 128, level: 1, topicId: "hsk1_t5", hanzi: "包子", pinyin: "bāozi", meaning: "bánh bao", examples: [{ zh: "早饭我吃了两个包子。", pinyin: "Zǎofàn wǒ chīle liǎng gè bāozi.", vi: "Bữa sáng tôi đã ăn hai cái bánh bao." }] },
  { id: 129, level: 1, topicId: "hsk1_t5", hanzi: "米饭", pinyin: "mǐfàn", meaning: "cơm trắng", examples: [{ zh: "我每天中午都吃米饭。", pinyin: "Wǒ měitiān zhōngwǔ dōu chī mǐfàn.", vi: "Mỗi trưa tôi đều ăn cơm trắng." }] },
  { id: 130, level: 1, topicId: "hsk1_t5", hanzi: "菜", pinyin: "cài", meaning: "món ăn, rau", examples: [{ zh: "今天妈妈买了很多菜。", pinyin: "Jīntiān māma mǎile hěn duō cài.", vi: "Hôm nay mẹ mua rất nhiều rau." }] },
  { id: 131, level: 1, topicId: "hsk1_t5", hanzi: "午饭", pinyin: "wǔfàn", meaning: "bữa trưa", examples: [{ zh: "我在公司吃午饭。", pinyin: "Wǒ zài gōngsī chī wǔfàn.", vi: "Tôi ăn trưa ở công ty." }] },
  { id: 132, level: 1, topicId: "hsk1_t5", hanzi: "饭", pinyin: "fàn", meaning: "cơm, bữa cơm", examples: [{ zh: "饭做好了，快来吃吧。", pinyin: "Fàn zuò hǎo le, kuài lái chī ba.", vi: "Cơm nấu xong rồi, mau lại ăn đi." }] },
  { id: 133, level: 1, topicId: "hsk1_t5", hanzi: "水果", pinyin: "shuǐguǒ", meaning: "hoa quả", examples: [{ zh: "多吃水果对身体好。", pinyin: "Duō chī shuǐguǒ duì shēntǐ hǎo.", vi: "Ăn nhiều hoa quả tốt cho sức khỏe." }] },
  { id: 134, level: 1, topicId: "hsk1_t5", hanzi: "苹果", pinyin: "píngguǒ", meaning: "táo", examples: [{ zh: "桌子上有一个大苹果。", pinyin: "Zhuōzi shàng yǒu yí gè dà píngguǒ.", vi: "Trên bàn có một quả táo to." }] },
  { id: 135, level: 1, topicId: "hsk1_t5", hanzi: "喝", pinyin: "hē", meaning: "uống", examples: [{ zh: "请问你想喝茶还是喝水？", pinyin: "Qǐngwèn nǐ xiǎng hē chá háishi hē shuǐ?", vi: "Xin hỏi bạn muốn uống trà hay uống nước?" }] },
  { id: 136, level: 1, topicId: "hsk1_t5", hanzi: "水", pinyin: "shuǐ", meaning: "nước", examples: [{ zh: "请给我一杯热水。", pinyin: "Qǐng gěi wǒ yì bēi rèshuǐ.", vi: "Cho tôi một cốc nước nóng." }] },
  { id: 137, level: 1, topicId: "hsk1_t5", hanzi: "早饭", pinyin: "zǎofàn", meaning: "bữa sáng", examples: [{ zh: "你吃早饭了吗？", pinyin: "Nǐ chī zǎofàn le ma?", vi: "Bạn đã ăn sáng chưa?" }] },
  { id: 138, level: 1, topicId: "hsk1_t5", hanzi: "面包", pinyin: "miànbāo", meaning: "bánh mì", examples: [{ zh: "我买了一些面包和牛奶。", pinyin: "Wǒ mǎile yìxiē miànbāo hé niúnǎi.", vi: "Tôi đã mua một ít bánh mì và sữa bò." }] },
  { id: 139, level: 1, topicId: "hsk1_t5", hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "trứng gà", examples: [{ zh: "我每天吃一个鸡蛋。", pinyin: "Wǒ měitiān chī yí gè jīdàn.", vi: "Mỗi ngày tôi ăn một quả trứng gà." }] },

  { id: 140, level: 1, topicId: "hsk1_t6", hanzi: "中文", pinyin: "Zhōngwén", meaning: "tiếng Trung", examples: [{ zh: "我会看中文书。", pinyin: "Wǒ huì kàn Zhōngwén shū.", vi: "Tôi biết đọc sách tiếng Trung." }] },
  { id: 141, level: 1, topicId: "hsk1_t6", hanzi: "电脑", pinyin: "diànnǎo", meaning: "máy tính", examples: [{ zh: "我用电脑工作和学习。", pinyin: "Wǒ yòng diànnǎo gōngzuò hé xuéxí.", vi: "Tôi dùng máy tính để làm việc và học tập." }] },
  { id: 142, level: 1, topicId: "hsk1_t6", hanzi: "手机号", pinyin: "shǒujīhào", meaning: "số điện thoại", examples: [{ zh: "请问你的手机号是多少？", pinyin: "Qǐngwèn nǐ de shǒujīhào shì duōshao?", vi: "Xin hỏi số điện thoại của bạn là bao nhiêu?" }] },
  { id: 143, level: 1, topicId: "hsk1_t6", hanzi: "东西", pinyin: "dōngxi", meaning: "đồ, vật nói chung", examples: [{ zh: "我今天买了很多东西。", pinyin: "Wǒ jīntiān mǎile hěn duō dōngxi.", vi: "Hôm nay tôi đã mua rất nhiều đồ." }] },
  { id: 144, level: 1, topicId: "hsk1_t6", hanzi: "出租车", pinyin: "chūzūchē", meaning: "taxi", examples: [{ zh: "我们坐出租车去机场吧。", pinyin: "Wǒmen zuò chūzūchē qù jīchǎng ba.", vi: "Chúng ta đi taxi ra sân bay nhé." }] },
  { id: 145, level: 1, topicId: "hsk1_t6", hanzi: "电影", pinyin: "diànyǐng", meaning: "phim điện ảnh", examples: [{ zh: "这部电影非常有意思。", pinyin: "Zhè bù diànyǐng fēicháng yǒuyìsi.", vi: "Bộ phim này rất thú vị." }] },
  { id: 146, level: 1, topicId: "hsk1_t6", hanzi: "事", pinyin: "shì", meaning: "việc, chuyện", examples: [{ zh: "我下午有点儿事，不能去。", pinyin: "Wǒ xiàwǔ yǒudiǎnr shì, bù néng qù.", vi: "Chiều nay tôi có chút việc, không đi được." }] },
  { id: 147, level: 1, topicId: "hsk1_t6", hanzi: "猫", pinyin: "māo", meaning: "mèo", examples: [{ zh: "那只小猫很喜欢睡觉。", pinyin: "Nà zhī xiǎomāo hěn xǐhuan shuìjiào.", vi: "Con mèo nhỏ kia rất thích ngủ." }] },
  { id: 148, level: 1, topicId: "hsk1_t6", hanzi: "桌子", pinyin: "zhuōzi", meaning: "bàn", examples: [{ zh: "桌子上放着两本书。", pinyin: "Zhuōzi shàng fàngzhe liǎng běn shū.", vi: "Trên bàn đặt hai quyển sách." }] },
  { id: 149, level: 1, topicId: "hsk1_t6", hanzi: "椅子", pinyin: "yǐzi", meaning: "ghế", examples: [{ zh: "请坐在椅子上休息一下。", pinyin: "Qǐng zuò zài yǐzi shàng xiūxi yíxià.", vi: "Mời ngồi lên ghế nghỉ ngơi một lát." }] },
  { id: 150, level: 1, topicId: "hsk1_t6", hanzi: "书", pinyin: "shū", meaning: "sách", examples: [{ zh: "我每天看半个小时书。", pinyin: "Wǒ měitiān kàn bàn gè xiǎoshí shū.", vi: "Mỗi ngày tôi đọc sách nửa tiếng." }] },
  { id: 151, level: 1, topicId: "hsk1_t6", hanzi: "电视", pinyin: "diànshì", meaning: "TV", examples: [{ zh: "爸爸晚上常常看电视。", pinyin: "Bàba wǎnshang chángcháng kàn diànshì.", vi: "Buổi tối bố thường xem TV." }] },
  { id: 152, level: 1, topicId: "hsk1_t6", hanzi: "狗", pinyin: "gǒu", meaning: "chó", examples: [{ zh: "我家养了一只小狗。", pinyin: "Wǒ jiā yǎngle yì zhī xiǎogǒu.", vi: "Nhà tôi nuôi một chú chó nhỏ." }] },
  { id: 153, level: 1, topicId: "hsk1_t6", hanzi: "杯子", pinyin: "bēizi", meaning: "cốc", examples: [{ zh: "这个杯子是新的。", pinyin: "Zhège bēizi shì xīn de.", vi: "Chiếc cốc này là đồ mới." }] },
  { id: 154, level: 1, topicId: "hsk1_t6", hanzi: "钱", pinyin: "qián", meaning: "tiền", examples: [{ zh: "这个苹果多少钱？", pinyin: "Zhège píngguǒ duōshao qián?", vi: "Quả táo này bao nhiêu tiền?" }] },
  { id: 155, level: 1, topicId: "hsk1_t6", hanzi: "衣服", pinyin: "yīfu", meaning: "quần áo", examples: [{ zh: "这件衣服很好看。", pinyin: "Zhè jiàn yīfu hěn hǎokàn.", vi: "Bộ quần áo này rất đẹp." }] },
  { id: 156, level: 1, topicId: "hsk1_t6", hanzi: "车", pinyin: "chē", meaning: "xe", examples: [{ zh: "学校门口有很多车。", pinyin: "Xuéxiào ménkǒu yǒu hěn duō chē.", vi: "Trước cổng trường có rất nhiều xe." }] },
  { id: 157, level: 1, topicId: "hsk1_t6", hanzi: "问题", pinyin: "wèntí", meaning: "vấn đề", examples: [{ zh: "请问，我可以问一个问题吗？", pinyin: "Qǐngwèn, wǒ kěyǐ wèn yí gè wèntí ma?", vi: "Xin hỏi, tôi có thể hỏi một câu hỏi không?" }] },
  { id: 158, level: 1, topicId: "hsk1_t6", hanzi: "杯子", pinyin: "bēizi", meaning: "cốc", examples: [{ zh: "杯子里有一点儿茶。", pinyin: "Bēizi lǐ yǒu yìdiǎnr chá.", vi: "Trong cốc có một chút trà." }] },
  { id: 159, level: 1, topicId: "hsk1_t6", hanzi: "火车", pinyin: "huǒchē", meaning: "tàu hỏa", examples: [{ zh: "我明天坐火车去北京。", pinyin: "Wǒ míngtiān zuò huǒchē qù Běijīng.", vi: "Ngày mai tôi đi tàu hỏa đến Bắc Kinh." }] },
  { id: 160, level: 1, topicId: "hsk1_t6", hanzi: "字", pinyin: "zì", meaning: "chữ", examples: [{ zh: "这个字怎么读？", pinyin: "Zhège zì zěnme dú?", vi: "Chữ này đọc thế nào?" }] },
  { id: 161, level: 1, topicId: "hsk1_t6", hanzi: "汉字", pinyin: "Hànzì", meaning: "chữ Hán", examples: [{ zh: "我每天练习写汉字。", pinyin: "Wǒ měitiān liànxí xiě Hànzì.", vi: "Mỗi ngày tôi luyện viết chữ Hán." }] },
  { id: 162, level: 1, topicId: "hsk1_t6", hanzi: "汉语", pinyin: "Hànyǔ", meaning: "tiếng Hán", examples: [{ zh: "我在学习汉语。", pinyin: "Wǒ zài xuéxí Hànyǔ.", vi: "Tôi đang học tiếng Hán." }] },
  { id: 163, level: 1, topicId: "hsk1_t6", hanzi: "飞机", pinyin: "fēijī", meaning: "máy bay", examples: [{ zh: "飞机上午九点起飞。", pinyin: "Fēijī shàngwǔ jiǔ diǎn qǐfēi.", vi: "Máy bay cất cánh lúc 9 giờ sáng." }] },

  { id: 164, level: 1, topicId: "hsk1_t7", hanzi: "请问", pinyin: "qǐngwèn", meaning: "xin hỏi", examples: [{ zh: "请问，书店怎么走？", pinyin: "Qǐngwèn, shūdiàn zěnme zǒu?", vi: "Xin hỏi, đi đến hiệu sách thế nào ạ?" }] },
  { id: 165, level: 1, topicId: "hsk1_t7", hanzi: "认识", pinyin: "rènshi", meaning: "quen, nhận biết", examples: [{ zh: "很高兴认识你！", pinyin: "Hěn gāoxìng rènshi nǐ!", vi: "Rất vui được làm quen với bạn!" }] },
  { id: 166, level: 1, topicId: "hsk1_t7", hanzi: "休息", pinyin: "xiūxi", meaning: "nghỉ ngơi", examples: [{ zh: "你累了，休息一会儿吧。", pinyin: "Nǐ lèi le, xiūxi yíhuìr ba.", vi: "Bạn mệt rồi, nghỉ ngơi một lát đi." }] },
  { id: 167, level: 1, topicId: "hsk1_t7", hanzi: "做", pinyin: "zuò", meaning: "làm, nấu", examples: [{ zh: "周末我喜欢自己做菜。", pinyin: "Zhōumò wǒ xǐhuan zìjǐ zuòcài.", vi: "Cuối tuần tôi thích tự nấu món ăn." }] },
  { id: 168, level: 1, topicId: "hsk1_t7", hanzi: "上班", pinyin: "shàngbān", meaning: "đi làm", examples: [{ zh: "我早上八点去上班。", pinyin: "Wǒ zǎoshang bā diǎn qù shàngbān.", vi: "Tôi đi làm lúc 8 giờ sáng." }] },
  { id: 169, level: 1, topicId: "hsk1_t7", hanzi: "下班", pinyin: "xiàbān", meaning: "tan làm", examples: [{ zh: "爸爸下午六点下班回家。", pinyin: "Bàba xiàwǔ liù diǎn xiàbān huíjiā.", vi: "Bố tan làm về nhà lúc 6 giờ chiều." }] },
  { id: 170, level: 1, topicId: "hsk1_t7", hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "gọi điện thoại", examples: [{ zh: "我晚上给你打电话。", pinyin: "Wǒ wǎnshang gěi nǐ dǎ diànhuà.", vi: "Buổi tối tôi gọi điện thoại cho bạn." }] },
  { id: 171, level: 1, topicId: "hsk1_t7", hanzi: "去", pinyin: "qù", meaning: "đi, đi đến", examples: [{ zh: "明天我想去书店买书。", pinyin: "Míngtiān wǒ xiǎng qù shūdiàn mǎi shū.", vi: "Ngày mai tôi muốn đi hiệu sách mua sách." }] },
  { id: 172, level: 1, topicId: "hsk1_t7", hanzi: "买", pinyin: "mǎi", meaning: "mua", examples: [{ zh: "我要去超市买水果。", pinyin: "Wǒ yào qù chāoshì mǎi shuǐguǒ.", vi: "Tôi phải đi siêu thị mua hoa quả." }] },
  { id: 173, level: 1, topicId: "hsk1_t7", hanzi: "坐", pinyin: "zuò", meaning: "ngồi", examples: [{ zh: "请坐，请喝茶。", pinyin: "Qǐng zuò, qǐng hē chá.", vi: "Mời ngồi, mời uống trà." }] },
  { id: 174, level: 1, topicId: "hsk1_t7", hanzi: "上课", pinyin: "shàngkè", meaning: "lên lớp", examples: [{ zh: "现在八点了，我们要上课了。", pinyin: "Xiànzài bā diǎn le, wǒmen yào shàngkè le.", vi: "8 giờ rồi, chúng ta sắp vào lớp rồi." }] },
  { id: 175, level: 1, topicId: "hsk1_t7", hanzi: "下课", pinyin: "xiàkè", meaning: "tan lớp", examples: [{ zh: "下课以后我们去打球吧。", pinyin: "Xiàkè yǐhòu wǒmen qù dǎqiú ba.", vi: "Sau khi tan học chúng ta đi chơi bóng nhé." }] },
  { id: 176, level: 1, topicId: "hsk1_t7", hanzi: "见", pinyin: "jiàn", meaning: "gặp", examples: [{ zh: "明天见！", pinyin: "Míngtiān jiàn!", vi: "Ngày mai gặp lại nhé!" }] },
  { id: 177, level: 1, topicId: "hsk1_t7", hanzi: "看", pinyin: "kàn", meaning: "nhìn, đọc, xem", examples: [{ zh: "我喜欢看中国电影。", pinyin: "Wǒ xǐhuan kàn Zhōngguó diànyǐng.", vi: "Tôi thích xem phim Trung Quốc." }] },
  { id: 178, level: 1, topicId: "hsk1_t7", hanzi: "上班", pinyin: "shàngbān", meaning: "đi làm", examples: [{ zh: "姐姐坐公交车去上班。", pinyin: "Jiějie zuò gōngjiāochē qù shàngbān.", vi: "Chị gái đi xe buýt đến chỗ làm." }] },
  { id: 179, level: 1, topicId: "hsk1_t7", hanzi: "看见", pinyin: "kànjiàn", meaning: "nhìn thấy", examples: [{ zh: "我在学校门口看见王老师了。", pinyin: "Wǒ zài xuéxiào ménkǒu kànjiàn Wáng lǎoshī le.", vi: "Tôi đã nhìn thấy cô Vương ở cổng trường." }] },
  { id: 180, level: 1, topicId: "hsk1_t7", hanzi: "到", pinyin: "dào", meaning: "đến, tới nơi", examples: [{ zh: "我已经到公司了。", pinyin: "Wǒ yǐjīng dào gōngsī le.", vi: "Tôi đã đến công ty rồi." }] },
  { id: 181, level: 1, topicId: "hsk1_t7", hanzi: "学习", pinyin: "xuéxí", meaning: "học hành", examples: [{ zh: "我们要认真学习汉语。", pinyin: "Wǒmen yào rènzhēn xuéxí Hànyǔ.", vi: "Chúng ta cần chăm chỉ học tiếng Trung." }] },
  { id: 182, level: 1, topicId: "hsk1_t7", hanzi: "做", pinyin: "zuò", meaning: "làm", examples: [{ zh: "你在做什么呢？", pinyin: "Nǐ zài zuò shénme ne?", vi: "Bạn đang làm gì vậy?" }] },
  { id: 183, level: 1, topicId: "hsk1_t7", hanzi: "读书", pinyin: "dúshū", meaning: "đọc sách, đi học", examples: [{ zh: "哥哥在北京读书。", pinyin: "Gēge zài Běijīng dúshū.", vi: "Anh trai đang đi học ở Bắc Kinh." }] },
  { id: 184, level: 1, topicId: "hsk1_t7", hanzi: "唱", pinyin: "chàng", meaning: "hát", examples: [{ zh: "她唱得非常好听。", pinyin: "Tā chàng de fēicháng hǎotīng.", vi: "Cô ấy hát rất hay." }] },
  { id: 185, level: 1, topicId: "hsk1_t7", hanzi: "歌", pinyin: "gē", meaning: "bài hát", examples: [{ zh: "这首中文歌很好听。", pinyin: "Zhè shǒu Zhōngwén gē hěn hǎotīng.", vi: "Bài hát tiếng Trung này rất hay." }] },
  { id: 186, level: 1, topicId: "hsk1_t7", hanzi: "玩", pinyin: "wán", meaning: "chơi", examples: [{ zh: "周末我们来你家玩吧。", pinyin: "Zhōumò wǒmen lái nǐ jiā wán ba.", vi: "Cuối tuần bọn mình sang nhà bạn chơi nhé." }] },
  { id: 187, level: 1, topicId: "hsk1_t7", hanzi: "穿", pinyin: "chuān", meaning: "mặc", examples: [{ zh: "今天很冷，多穿点儿衣服。", pinyin: "Jīntiān hěn lěng, duō chuān diǎnr yīfu.", vi: "Hôm nay rất lạnh, mặc thêm chút quần áo đi." }] },
  { id: 188, level: 1, topicId: "hsk1_t7", hanzi: "找", pinyin: "zhǎo", meaning: "tìm", examples: [{ zh: "王老师在找你呢。", pinyin: "Wáng lǎoshī zài zhǎo nǐ ne.", vi: "Cô Vương đang tìm bạn đấy." }] },
  { id: 189, level: 1, topicId: "hsk1_t7", hanzi: "开车", pinyin: "kāichē", meaning: "lái xe (ô tô)", examples: [{ zh: "爸爸每天开车去上班。", pinyin: "Bàba měitiān kāichē qù shàngbān.", vi: "Bố mỗi ngày lái xe đi làm." }] },
  { id: 190, level: 1, topicId: "hsk1_t7", hanzi: "学", pinyin: "xué", meaning: "học", examples: [{ zh: "我想学做中国菜。", pinyin: "Wǒ xiǎng xué zuò Zhōngguócài.", vi: "Tôi muốn học nấu món Trung Quốc." }] },
  { id: 191, level: 1, topicId: "hsk1_t7", hanzi: "起床", pinyin: "qǐchuáng", meaning: "thức dậy", examples: [{ zh: "我每天早上六点半起床。", pinyin: "Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng.", vi: "Mỗi sáng tôi thức dậy lúc 6 giờ rưỡi." }] },
  { id: 192, level: 1, topicId: "hsk1_t7", hanzi: "睡觉", pinyin: "shuìjiào", meaning: "đi ngủ", examples: [{ zh: "十一点了，快睡觉吧。", pinyin: "Shíyī diǎn le, kuài shuìjiào ba.", vi: "11 giờ rồi, mau đi ngủ đi." }] },
  { id: 193, level: 1, topicId: "hsk1_t7", hanzi: "睡", pinyin: "shuì", meaning: "ngủ", examples: [{ zh: "昨天晚上我睡得很好。", pinyin: "Zuótiān wǎnshang wǒ shuì de hěn hǎo.", vi: "Tối qua tôi ngủ rất ngon." }] },
  { id: 194, level: 1, topicId: "hsk1_t7", hanzi: "问", pinyin: "wèn", meaning: "hỏi", examples: [{ zh: "有不懂的地方可以问老师。", pinyin: "Yǒu bù dǒng de dìfang kěyǐ wèn lǎoshī.", vi: "Có chỗ nào không hiểu có thể hỏi giáo viên." }] },
  { id: 195, level: 1, topicId: "hsk1_t7", hanzi: "说", pinyin: "shuō", meaning: "nói", examples: [{ zh: "我会说一点儿汉语。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Trung." }] },
  { id: 196, level: 1, topicId: "hsk1_t7", hanzi: "来", pinyin: "lái", meaning: "đến", examples: [{ zh: "欢迎你来我家做客。", pinyin: "Huānyíng nǐ lái wǒ jiā zuòkè.", vi: "Chào mừng bạn đến nhà tôi chơi." }] },
  { id: 197, level: 1, topicId: "hsk1_t7", hanzi: "回", pinyin: "huí", meaning: "về, trở về", examples: [{ zh: "你几点回家？", pinyin: "Nǐ jǐ diǎn huíjiā?", vi: "Mấy giờ bạn về nhà?" }] },
  { id: 198, level: 1, topicId: "hsk1_t7", hanzi: "卖", pinyin: "mài", meaning: "bán", examples: [{ zh: "这家水果店卖很多苹果。", pinyin: "Zhè jiā shuǐguǒdiàn mài hěn duō píngguǒ.", vi: "Tiệm hoa quả này bán rất nhiều táo." }] },
  { id: 199, level: 1, topicId: "hsk1_t7", hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "gọi điện thoại", examples: [{ zh: "他正在给妈妈打电话。", pinyin: "Tā zhèngzài gěi māma dǎ diànhuà.", vi: "Anh ấy đang gọi điện thoại cho mẹ." }] },
  { id: 200, level: 1, topicId: "hsk1_t7", hanzi: "请", pinyin: "qǐng", meaning: "mời, xin hãy", examples: [{ zh: "请进，请喝水。", pinyin: "Qǐng jìn, qǐng hē shuǐ.", vi: "Mời vào, mời uống nước." }] },
  { id: 201, level: 1, topicId: "hsk1_t7", hanzi: "坐", pinyin: "zuò", meaning: "ngồi", examples: [{ zh: "我每天坐地铁上学。", pinyin: "Wǒ měitiān zuò dìtiě shàngxué.", vi: "Mỗi ngày tôi đi tàu điện ngầm đến trường." }] },
  { id: 202, level: 1, topicId: "hsk1_t7", hanzi: "给", pinyin: "gěi", meaning: "cho", examples: [{ zh: "我给你买了一本书。", pinyin: "Wǒ gěi nǐ mǎile yì běn shū.", vi: "Tôi đã mua cho bạn một quyển sách." }] },
  { id: 203, level: 1, topicId: "hsk1_t7", hanzi: "开", pinyin: "kāi", meaning: "lái, chạy (xe)", examples: [{ zh: "请开一下门。", pinyin: "Qǐng kāi yíxià mén.", vi: "Làm ơn mở cửa giúp một chút." }] },
  { id: 204, level: 1, topicId: "hsk1_t7", hanzi: "写", pinyin: "xiě", meaning: "viết", examples: [{ zh: "我会写自己的名字。", pinyin: "Wǒ huì xiě zìjǐ de míngzi.", vi: "Tôi biết viết tên của mình." }] },
  { id: 205, level: 1, topicId: "hsk1_t7", hanzi: "听见", pinyin: "tīngjiàn", meaning: "nghe thấy", examples: [{ zh: "你听见他说什么了吗？", pinyin: "Nǐ tīngjiàn tā shuō shénme le ma?", vi: "Bạn có nghe thấy anh ấy nói gì không?" }] },
  { id: 206, level: 1, topicId: "hsk1_t7", hanzi: "说话", pinyin: "shuōhuà", meaning: "nói chuyện", examples: [{ zh: "上课的时候不要说话。", pinyin: "Shàngkè de shíhou búyào shuōhuà.", vi: "Trong giờ học đừng nói chuyện." }] },
  { id: 207, level: 1, topicId: "hsk1_t7", hanzi: "听", pinyin: "tīng", meaning: "nghe", examples: [{ zh: "我喜欢听中文歌。", pinyin: "Wǒ xǐhuan tīng Zhōngwén gē.", vi: "Tôi thích nghe nhạc tiếng Trung." }] },
  { id: 208, level: 1, topicId: "hsk1_t7", hanzi: "接", pinyin: "jiē", meaning: "đón", examples: [{ zh: "下午四点我去学校接妹妹。", pinyin: "Xiàwǔ sì diǎn wǒ qù xuéxiào jiē mèimei.", vi: "4 giờ chiều tôi đến trường đón em gái." }] },
  { id: 209, level: 1, topicId: "hsk1_t7", hanzi: "住", pinyin: "zhù", meaning: "sống ở, ở (qua đêm)", examples: [{ zh: "你住在哪儿？", pinyin: "Nǐ zhù zài nǎr?", vi: "Bạn sống ở đâu?" }] },

  { id: 210, level: 1, topicId: "hsk1_t8", hanzi: "叫", pinyin: "jiào", meaning: "gọi, tên là", examples: [{ zh: "我叫小明，今年二十岁。", pinyin: "Wǒ jiào Xiǎomíng, jīnnián èrshí suì.", vi: "Tôi tên là Tiểu Minh, năm nay 20 tuổi." }] },
  { id: 211, level: 1, topicId: "hsk1_t8", hanzi: "是", pinyin: "shì", meaning: "là, phải là", examples: [{ zh: "他是我哥哥的同学。", pinyin: "Tā shì wǒ gēge de tóngxué.", vi: "Anh ấy là bạn học của anh trai tôi." }] },
  { id: 212, level: 1, topicId: "hsk1_t8", hanzi: "想", pinyin: "xiǎng", meaning: "nhớ / muốn", examples: [{ zh: "我很想爸爸和妈妈。", pinyin: "Wǒ hěn xiǎng bàba hé māma.", vi: "Tôi rất nhớ bố và mẹ." }] },
  { id: 213, level: 1, topicId: "hsk1_t8", hanzi: "有", pinyin: "yǒu", meaning: "có", examples: [{ zh: "我有一本汉语词典。", pinyin: "Wǒ yǒu yì běn Hànyǔ cídiǎn.", vi: "Tôi có một quyển từ điển tiếng Trung." }] },
  { id: 214, level: 1, topicId: "hsk1_t8", hanzi: "没有", pinyin: "méiyǒu", meaning: "không có", examples: [{ zh: "今天我没有课。", pinyin: "Jīntiān wǒ méiyǒu kè.", vi: "Hôm nay tôi không có tiết học." }] },
  { id: 215, level: 1, topicId: "hsk1_t8", hanzi: "会", pinyin: "huì", meaning: "biết", examples: [{ zh: "我会做中国菜。", pinyin: "Wǒ huì zuò Zhōngguócài.", vi: "Tôi biết nấu món Trung Quốc." }] },
  { id: 216, level: 1, topicId: "hsk1_t8", hanzi: "喜欢", pinyin: "xǐhuan", meaning: "thích", examples: [{ zh: "我非常喜欢喝茶。", pinyin: "Wǒ fēicháng xǐhuan hē chá.", vi: "Tôi rất thích uống trà." }] },
  { id: 217, level: 1, topicId: "hsk1_t8", hanzi: "想", pinyin: "xiǎng", meaning: "muốn", examples: [{ zh: "我想去北京旅游。", pinyin: "Wǒ xiǎng qù Běijīng lǚyóu.", vi: "Tôi muốn đi du lịch Bắc Kinh." }] },
  { id: 218, level: 1, topicId: "hsk1_t8", hanzi: "能", pinyin: "néng", meaning: "có thể", examples: [{ zh: "明天你能来吗？", pinyin: "Míngtiān nǐ néng lái ma?", vi: "Ngày mai bạn có thể đến không?" }] },
  { id: 219, level: 1, topicId: "hsk1_t8", hanzi: "知道", pinyin: "zhīdào", meaning: "biết", examples: [{ zh: "我不知道他的手机号。", pinyin: "Wǒ bù zhīdào tā de shǒujīhào.", vi: "Tôi không biết số điện thoại của anh ấy." }] },
  { id: 220, level: 1, topicId: "hsk1_t8", hanzi: "要", pinyin: "yào", meaning: "muốn, cần, phải", examples: [{ zh: "我要买一件新衣服。", pinyin: "Wǒ yào mǎi yí jiàn xīn yīfu.", vi: "Tôi muốn mua một bộ quần áo mới." }] },
  { id: 221, level: 1, topicId: "hsk1_t8", hanzi: "觉得", pinyin: "juéde", meaning: "cảm thấy, thấy", examples: [{ zh: "我觉得汉语很有意思。", pinyin: "Wǒ juéde Hànyǔ hěn yǒuyìsi.", vi: "Tôi thấy tiếng Trung rất thú vị." }] },
  { id: 222, level: 1, topicId: "hsk1_t8", hanzi: "可以", pinyin: "kěyǐ", meaning: "có thể, được", examples: [{ zh: "我可以在这里坐吗？", pinyin: "Wǒ kěyǐ zài zhèlǐ zuò ma?", vi: "Tôi có thể ngồi ở đây không?" }] },
  { id: 223, level: 1, topicId: "hsk1_t8", hanzi: "不要", pinyin: "búyào", meaning: "đừng", examples: [{ zh: "天冷了，不要喝冰水。", pinyin: "Tiān lěng le, búyào hē bīngshuǐ.", vi: "Trời lạnh rồi, đừng uống nước đá." }] },
  { id: 224, level: 1, topicId: "hsk1_t8", hanzi: "爱", pinyin: "ài", meaning: "yêu", examples: [{ zh: "我爱我的爸爸妈妈。", pinyin: "Wǒ ài wǒ de bàba māma.", vi: "Tôi yêu bố mẹ của tôi." }] },

  { id: 225, level: 1, topicId: "hsk1_t9", hanzi: "好", pinyin: "hǎo", meaning: "tốt", examples: [{ zh: "今天天气很好。", pinyin: "Jīntiān tiānqì hěn hǎo.", vi: "Thời tiết hôm nay rất tốt." }] },
  { id: 226, level: 1, topicId: "hsk1_t9", hanzi: "高兴", pinyin: "gāoxìng", meaning: "vui vẻ", examples: [{ zh: "今天我非常高兴。", pinyin: "Jīntiān wǒ fēicháng gāoxìng.", vi: "Hôm nay tôi vô cùng vui vẻ." }] },
  { id: 227, level: 1, topicId: "hsk1_t9", hanzi: "忙", pinyin: "máng", meaning: "bận", examples: [{ zh: "最近你的工作忙吗？", pinyin: "Zuìjìn nǐ de gōngzuò máng ma?", vi: "Gần đây công việc của bạn có bận không?" }] },
  { id: 228, level: 1, topicId: "hsk1_t9", hanzi: "新", pinyin: "xīn", meaning: "mới", examples: [{ zh: "我买了一台新电脑。", pinyin: "Wǒ mǎile yì tái xīn diànnǎo.", vi: "Tôi đã mua một chiếc máy tính mới." }] },
  { id: 229, level: 1, topicId: "hsk1_t9", hanzi: "好看", pinyin: "hǎokàn", meaning: "đẹp, ưa nhìn", examples: [{ zh: "这件衣服真好看！", pinyin: "Zhè jiàn yīfu zhēn hǎokàn!", vi: "Bộ quần áo này đẹp thật!" }] },
  { id: 230, level: 1, topicId: "hsk1_t9", hanzi: "好吃", pinyin: "hǎochī", meaning: "ngon", examples: [{ zh: "妈妈做的饺子很好吃。", pinyin: "Māma zuò de jiǎozi hěn hǎochī.", vi: "Sủi cảo mẹ làm rất ngon." }] },
  { id: 231, level: 1, topicId: "hsk1_t9", hanzi: "小", pinyin: "xiǎo", meaning: "nhỏ", examples: [{ zh: "这个房间有点儿小。", pinyin: "Zhège fángjiān yǒudiǎnr xiǎo.", vi: "Căn phòng này hơi nhỏ." }] },
  { id: 232, level: 1, topicId: "hsk1_t9", hanzi: "漂亮", pinyin: "piàoliang", meaning: "đẹp", examples: [{ zh: "你的字写得真漂亮。", pinyin: "Nǐ de zì xiě de zhēn piàoliang.", vi: "Chữ của bạn viết thật đẹp." }] },
  { id: 233, level: 1, topicId: "hsk1_t9", hanzi: "大", pinyin: "dà", meaning: "to lớn", examples: [{ zh: "那个超市很大。", pinyin: "Nàge chāoshì hěn dà.", vi: "Siêu thị kia rất lớn." }] },
  { id: 234, level: 1, topicId: "hsk1_t9", hanzi: "多", pinyin: "duō", meaning: "nhiều", examples: [{ zh: "今天商店里的人很多。", pinyin: "Jīntiān shāngdiàn lǐ de rén hěn duō.", vi: "Hôm nay người trong cửa hàng rất đông." }] },
  { id: 235, level: 1, topicId: "hsk1_t9", hanzi: "好听", pinyin: "hǎotīng", meaning: "nghe hay", examples: [{ zh: "这首歌很好听。", pinyin: "Zhè shǒu gē hěn hǎotīng.", vi: "Bài hát này nghe rất hay." }] },
  { id: 236, level: 1, topicId: "hsk1_t9", hanzi: "少", pinyin: "shǎo", meaning: "ít", examples: [{ zh: "桌子上只有很少几本书。", pinyin: "Zhuōzi shàng zhǐ yǒu hěn shǎo jǐ běn shū.", vi: "Trên bàn chỉ có rất ít vài quyển sách." }] },
  { id: 237, level: 1, topicId: "hsk1_t9", hanzi: "便宜", pinyin: "piányi", meaning: "rẻ", examples: [{ zh: "这家商店的苹果很便宜。", pinyin: "Zhè jiā shāngdiàn de píngguǒ hěn piányi.", vi: "Táo của cửa hàng này rất rẻ." }] },
  { id: 238, level: 1, topicId: "hsk1_t9", hanzi: "贵", pinyin: "guì", meaning: "đắt", examples: [{ zh: "这件衣服太贵了。", pinyin: "Zhè jiàn yīfu tài guì le.", vi: "Bộ quần áo này đắt quá." }] },
  { id: 239, level: 1, topicId: "hsk1_t9", hanzi: "好玩儿", pinyin: "hǎowánr", meaning: "chơi vui", examples: [{ zh: "这个游戏很好玩儿。", pinyin: "Zhège yóuxì hěn hǎowánr.", vi: "Trò chơi này rất vui." }] },

  { id: 240, level: 1, topicId: "hsk1_t10", hanzi: "个", pinyin: "gè", meaning: "lượng từ (đọc là gè)", examples: [{ zh: "我有一个好朋友。", pinyin: "Wǒ yǒu yí gè hǎo péngyou.", vi: "Tôi có một người bạn tốt." }] },
  { id: 241, level: 1, topicId: "hsk1_t10", hanzi: "口", pinyin: "kǒu", meaning: "lượng từ (đọc là kǒu)", examples: [{ zh: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?" }] },
  { id: 242, level: 1, topicId: "hsk1_t10", hanzi: "一", pinyin: "yī", meaning: "một", examples: [{ zh: "我要一杯水。", pinyin: "Wǒ yào yì bēi shuǐ.", vi: "Tôi muốn một cốc nước." }] },
  { id: 243, level: 1, topicId: "hsk1_t10", hanzi: "二", pinyin: "èr", meaning: "hai", examples: [{ zh: "今天是星期二。", pinyin: "Jīntiān shì xīngqī'èr.", vi: "Hôm nay là thứ ba." }] },
  { id: 244, level: 1, topicId: "hsk1_t10", hanzi: "三", pinyin: "sān", meaning: "ba", examples: [{ zh: "我买了三个苹果。", pinyin: "Wǒ mǎile sān gè píngguǒ.", vi: "Tôi đã mua ba quả táo." }] },
  { id: 245, level: 1, topicId: "hsk1_t10", hanzi: "四", pinyin: "sì", meaning: "bốn", examples: [{ zh: "四点半我回家。", pinyin: "Sì diǎn bàn wǒ huíjiā.", vi: "4 giờ rưỡi tôi về nhà." }] },
  { id: 246, level: 1, topicId: "hsk1_t10", hanzi: "五", pinyin: "wǔ", meaning: "năm", examples: [{ zh: "五月天气很暖和。", pinyin: "Wǔ yuè tiānqì hěn nuǎnhuo.", vi: "Tháng năm thời tiết rất ấm áp." }] },
  { id: 247, level: 1, topicId: "hsk1_t10", hanzi: "六", pinyin: "liù", meaning: "sáu", examples: [{ zh: "我家有六口人。", pinyin: "Wǒ jiā yǒu liù kǒu rén.", vi: "Nhà tôi có sáu người." }] },
  { id: 248, level: 1, topicId: "hsk1_t10", hanzi: "七", pinyin: "qī", meaning: "bảy", examples: [{ zh: "我七点吃早饭。", pinyin: "Wǒ qī diǎn chī zǎofàn.", vi: "Tôi ăn sáng lúc 7 giờ." }] },
  { id: 249, level: 1, topicId: "hsk1_t10", hanzi: "八", pinyin: "bā", meaning: "tám", examples: [{ zh: "上午八点我们上课。", pinyin: "Shàngwǔ bā diǎn wǒmen shàngkè.", vi: "8 giờ sáng chúng tôi vào lớp." }] },
  { id: 250, level: 1, topicId: "hsk1_t10", hanzi: "九", pinyin: "jiǔ", meaning: "chín", examples: [{ zh: "现在是九点十分。", pinyin: "Xiànzài shì jiǔ diǎn shí fēn.", vi: "Bây giờ là 9 giờ 10 phút." }] },
  { id: 251, level: 1, topicId: "hsk1_t10", hanzi: "十", pinyin: "shí", meaning: "mười", examples: [{ zh: "这本书十块钱。", pinyin: "Zhè běn shū shí kuài qián.", vi: "Quyển sách này 10 tệ." }] },
  { id: 252, level: 1, topicId: "hsk1_t10", hanzi: "岁", pinyin: "suì", meaning: "tuổi", examples: [{ zh: "我弟弟今年八岁。", pinyin: "Wǒ dìdi jīnnián bā suì.", vi: "Em trai tôi năm nay tám tuổi." }] },
  { id: 253, level: 1, topicId: "hsk1_t10", hanzi: "一些", pinyin: "yīxiē", meaning: "một ít, một vài", examples: [{ zh: "我买了一些水果。", pinyin: "Wǒ mǎile yìxiē shuǐguǒ.", vi: "Tôi đã mua một ít hoa quả." }] },
  { id: 254, level: 1, topicId: "hsk1_t10", hanzi: "些", pinyin: "xiē", meaning: "ít, chút (lượng từ số nhiều)", examples: [{ zh: "桌子上放着些书。", pinyin: "Zhuōzi shàng fàngzhe xiē shū.", vi: "Trên bàn đặt mấy quyển sách." }] },
  { id: 255, level: 1, topicId: "hsk1_t10", hanzi: "只", pinyin: "zhī", meaning: "lượng từ (con vật)", examples: [{ zh: "家里有一只小猫。", pinyin: "Jiā lǐ yǒu yì zhī xiǎomāo.", vi: "Trong nhà có một con mèo nhỏ." }] },
  { id: 256, level: 1, topicId: "hsk1_t10", hanzi: "本", pinyin: "běn", meaning: "cuốn, quyển", examples: [{ zh: "我有三本中文书。", pinyin: "Wǒ yǒu sān běn Zhōngwén shū.", vi: "Tôi có ba quyển sách tiếng Trung." }] },
  { id: 257, level: 1, topicId: "hsk1_t10", hanzi: "第", pinyin: "dì", meaning: "thứ (thứ tự)", examples: [{ zh: "今天我们学习第一课。", pinyin: "Jīntiān wǒmen xuéxí dì-yī kè.", vi: "Hôm nay chúng ta học bài thứ nhất." }] },
  { id: 258, level: 1, topicId: "hsk1_t10", hanzi: "块", pinyin: "kuài", meaning: "đồng (ndt)", examples: [{ zh: "这个杯子二十块钱。", pinyin: "Zhège bēizi èrshí kuài qián.", vi: "Chiếc cốc này 20 tệ." }] },
  { id: 259, level: 1, topicId: "hsk1_t10", hanzi: "斤", pinyin: "jīn", meaning: "nửa cân", examples: [{ zh: "我想买两斤苹果。", pinyin: "Wǒ xiǎng mǎi liǎng jīn píngguǒ.", vi: "Tôi muốn mua hai cân (1 kg) táo." }] },
  { id: 260, level: 1, topicId: "hsk1_t10", hanzi: "件", pinyin: "jiàn", meaning: "lượng từ quần áo", examples: [{ zh: "我想买这件衣服。", pinyin: "Wǒ xiǎng mǎi zhè jiàn yīfu.", vi: "Tôi muốn mua bộ quần áo này." }] },
  { id: 261, level: 1, topicId: "hsk1_t10", hanzi: "元", pinyin: "yuán", meaning: "đồng (văn viết)", examples: [{ zh: "这本书三十元。", pinyin: "Zhè běn shū sānshí yuán.", vi: "Quyển sách này 30 tệ." }] },
  { id: 262, level: 1, topicId: "hsk1_t10", hanzi: "一点儿", pinyin: "yìdiǎnr", meaning: "một chút", examples: [{ zh: "我会说一点儿汉语。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Trung." }] },
  { id: 263, level: 1, topicId: "hsk1_t10", hanzi: "一下", pinyin: "yíxià", meaning: "một chút", examples: [{ zh: "请等我一下。", pinyin: "Qǐng děng wǒ yíxià.", vi: "Xin hãy đợi tôi một chút." }] },

  { id: 264, level: 1, topicId: "hsk1_t11", hanzi: "什么", pinyin: "shénme", meaning: "gì, cái gì", examples: [{ zh: "这是什么？", pinyin: "Zhè shì shénme?", vi: "Đây là cái gì?" }] },
  { id: 265, level: 1, topicId: "hsk1_t11", hanzi: "这", pinyin: "zhè", meaning: "đây / này", examples: [{ zh: "这是我姐姐的书。", pinyin: "Zhè shì wǒ jiějie de shū.", vi: "Đây là sách của chị gái tôi." }] },
  { id: 266, level: 1, topicId: "hsk1_t11", hanzi: "谁", pinyin: "shéi", meaning: "ai", examples: [{ zh: "门外的人是谁？", pinyin: "Mén wài de rén shì shéi?", vi: "Người ngoài cửa là ai vậy?" }] },
  { id: 267, level: 1, topicId: "hsk1_t11", hanzi: "哪", pinyin: "nǎ", meaning: "nào", examples: [{ zh: "你喜欢哪本书？", pinyin: "Nǐ xǐhuan nǎ běn shū?", vi: "Bạn thích quyển sách nào?" }] },
  { id: 268, level: 1, topicId: "hsk1_t11", hanzi: "多少", pinyin: "duōshao", meaning: "bao nhiêu", examples: [{ zh: "你们学校有多少学生？", pinyin: "Nǐmen xuéxiào yǒu duōshao xuéshēng?", vi: "Trường của các bạn có bao nhiêu học sinh?" }] },
  { id: 269, level: 1, topicId: "hsk1_t11", hanzi: "几", pinyin: "jǐ", meaning: "mấy", examples: [{ zh: "你每天几点睡觉？", pinyin: "Nǐ měitiān jǐ diǎn shuìjiào?", vi: "Mỗi ngày mấy giờ bạn đi ngủ?" }] },
  { id: 270, level: 1, topicId: "hsk1_t11", hanzi: "多大", pinyin: "duōdà", meaning: "bao nhiêu tuổi", examples: [{ zh: "你妹妹今年多大了？", pinyin: "Nǐ mèimei jīnnián duōdà le?", vi: "Em gái bạn năm nay bao nhiêu tuổi rồi?" }] },
  { id: 271, level: 1, topicId: "hsk1_t11", hanzi: "哪儿", pinyin: "nǎr", meaning: "đâu", examples: [{ zh: "请问洗手间在哪儿？", pinyin: "Qǐngwèn xǐshǒujiān zài nǎr?", vi: "Xin hỏi nhà vệ sinh ở đâu ạ?" }] },
  { id: 272, level: 1, topicId: "hsk1_t11", hanzi: "怎么", pinyin: "zěnme", meaning: "sao, bằng cách nào", examples: [{ zh: "这个汉字怎么写？", pinyin: "Zhège Hànzì zěnme xiě?", vi: "Chữ Hán này viết như thế nào?" }] },
  { id: 273, level: 1, topicId: "hsk1_t11", hanzi: "那", pinyin: "nà", meaning: "kia, đó", examples: [{ zh: "那是我爸爸的车。", pinyin: "Nà shì wǒ bàba de chē.", vi: "Kia là xe của bố tôi." }] },
  { id: 274, level: 1, topicId: "hsk1_t11", hanzi: "这些", pinyin: "zhèxiē", meaning: "những thứ này", examples: [{ zh: "这些水果都是我买的。", pinyin: "Zhèxiē shuǐguǒ dōu shì wǒ mǎi de.", vi: "Những hoa quả này đều là tôi mua." }] },
  { id: 275, level: 1, topicId: "hsk1_t11", hanzi: "那些", pinyin: "nàxiē", meaning: "những thứ kia", examples: [{ zh: "那些书是王老师的。", pinyin: "Nàxiē shū shì Wáng lǎoshī de.", vi: "Những quyển sách kia là của cô Vương." }] },
  { id: 276, level: 1, topicId: "hsk1_t11", hanzi: "怎么样", pinyin: "zěnmeyàng", meaning: "thấy sao, như thế nào", examples: [{ zh: "明天去北京怎么样？", pinyin: "Míngtiān qù Běijīng zěnmeyàng?", vi: "Ngày mai đi Bắc Kinh thì thế nào?" }] },
  { id: 277, level: 1, topicId: "hsk1_t11", hanzi: "什么时候", pinyin: "shénme shíhou", meaning: "khi nào", examples: [{ zh: "我们什么时候出发？", pinyin: "Wǒmen shénme shíhou chūfā?", vi: "Khi nào chúng ta xuất phát?" }] },
  { id: 278, level: 1, topicId: "hsk1_t11", hanzi: "哪里", pinyin: "nǎlǐ", meaning: "chỗ nào", examples: [{ zh: "你现在在哪里工作？", pinyin: "Nǐ xiànzài zài nǎlǐ gōngzuò?", vi: "Hiện tại bạn làm việc ở đâu?" }] },
  { id: 279, level: 1, topicId: "hsk1_t11", hanzi: "这个", pinyin: "zhège", meaning: "cái này", examples: [{ zh: "这个面包很好吃。", pinyin: "Zhège miànbāo hěn hǎochī.", vi: "Cái bánh mì này rất ngon." }] },
  { id: 280, level: 1, topicId: "hsk1_t11", hanzi: "那个", pinyin: "nàge", meaning: "cái kia", examples: [{ zh: "那个杯子多少钱？", pinyin: "Nàge bēizi duōshao qián?", vi: "Chiếc cốc kia bao nhiêu tiền?" }] },
  { id: 281, level: 1, topicId: "hsk1_t11", hanzi: "有些", pinyin: "yǒuxiē", meaning: "có một số", examples: [{ zh: "有些汉字不太好写。", pinyin: "Yǒuxiē Hànzì bú tài hǎoxiě.", vi: "Có một số chữ Hán không dễ viết lắm." }] },
  { id: 282, level: 1, topicId: "hsk1_t11", hanzi: "有的", pinyin: "yǒude", meaning: "có cái, có người", examples: [{ zh: "同学们有的看书，有的说话。", pinyin: "Tóngxuémen yǒude kànshū, yǒude shuōhuà.", vi: "Các bạn học người thì đọc sách, người thì nói chuyện." }] },
  { id: 283, level: 1, topicId: "hsk1_t11", hanzi: "哪些", pinyin: "nǎxiē", meaning: "những cái nào", examples: [{ zh: "你想买哪些水果？", pinyin: "Nǐ xiǎng mǎi nǎxiē shuǐguǒ?", vi: "Bạn muốn mua những loại hoa quả nào?" }] },
  { id: 284, level: 1, topicId: "hsk1_t11", hanzi: "哪个", pinyin: "nǎge", meaning: "cái nào", examples: [{ zh: "哪个房间是你的？", pinyin: "Nǎge fángjiān shì nǐ de?", vi: "Phòng nào là của bạn?" }] },
  { id: 285, level: 1, topicId: "hsk1_t11", hanzi: "几", pinyin: "jǐ", meaning: "vài, mấy", examples: [{ zh: "我买了几个包子。", pinyin: "Wǒ mǎile jǐ gè bāozi.", vi: "Tôi đã mua vài cái bánh bao." }] },
  { id: 286, level: 1, topicId: "hsk1_t11", hanzi: "那", pinyin: "nà", meaning: "thế thì", examples: [{ zh: "下雨了，那我们明天再去吧。", pinyin: "Xiàyǔ le, nà wǒmen míngtiān zài qù ba.", vi: "Trời mưa rồi, thế thì ngày mai chúng ta đi sau nhé." }] },

  { id: 287, level: 1, topicId: "hsk1_t12", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "xin chào", examples: [{ zh: "你好，请问你叫什么名字？", pinyin: "Nǐ hǎo, qǐngwèn nǐ jiào shénme míngzi?", vi: "Xin chào, xin hỏi bạn tên là gì?" }] },
  { id: 288, level: 1, topicId: "hsk1_t12", hanzi: "谢谢", pinyin: "xièxie", meaning: "cảm ơn", examples: [{ zh: "谢谢你的帮助！", pinyin: "Xièxie nǐ de bāngzhù!", vi: "Cảm ơn sự giúp đỡ của bạn!" }] },
  { id: 289, level: 1, topicId: "hsk1_t12", hanzi: "不客气", pinyin: "bú kèqi", meaning: "đừng khách sáo", examples: [{ zh: "不客气，这是我应该做的。", pinyin: "Bú kèqi, zhè shì wǒ yīnggāi zuò de.", vi: "Đừng khách sáo, đây là việc tôi nên làm." }] },
  { id: 290, level: 1, topicId: "hsk1_t12", hanzi: "再见", pinyin: "zàijiàn", meaning: "tạm biệt", examples: [{ zh: "老师再见，明天见！", pinyin: "Lǎoshī zàijiàn, míngtiān jiàn!", vi: "Tạm biệt cô ạ, ngày mai gặp lại!" }] },
  { id: 291, level: 1, topicId: "hsk1_t12", hanzi: "吗", pinyin: "ma", meaning: "phải không, hả", examples: [{ zh: "你是医生吗？", pinyin: "Nǐ shì yīshēng ma?", vi: "Bạn là bác sĩ phải không?" }] },
  { id: 292, level: 1, topicId: "hsk1_t12", hanzi: "不", pinyin: "bù", meaning: "không (phủ định)", examples: [{ zh: "我明天不去学校。", pinyin: "Wǒ míngtiān bú qù xuéxiào.", vi: "Ngày mai tôi không đi học." }] },
  { id: 293, level: 1, topicId: "hsk1_t12", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "xin lỗi", examples: [{ zh: "对不起，我来晚了。", pinyin: "Duìbuqǐ, wǒ lái wǎn le.", vi: "Xin lỗi, tôi đến muộn rồi." }] },
  { id: 294, level: 1, topicId: "hsk1_t12", hanzi: "没关系", pinyin: "méi guānxi", meaning: "không sao", examples: [{ zh: "没关系，请坐吧。", pinyin: "Méi guānxi, qǐng zuò ba.", vi: "Không sao đâu, mời ngồi đi." }] },
  { id: 295, level: 1, topicId: "hsk1_t12", hanzi: "没事", pinyin: "méi shì", meaning: "không có việc gì", examples: [{ zh: "没事，你别着急。", pinyin: "Méi shì, nǐ bié zháojí.", vi: "Không sao đâu, bạn đừng vội." }] },
  { id: 296, level: 1, topicId: "hsk1_t12", hanzi: "很", pinyin: "hěn", meaning: "rất", examples: [{ zh: "我爸爸很忙。", pinyin: "Wǒ bàba hěn máng.", vi: "Bố tôi rất bận." }] },
  { id: 297, level: 1, topicId: "hsk1_t12", hanzi: "也", pinyin: "yě", meaning: "cũng", examples: [{ zh: "我也喜欢喝牛奶。", pinyin: "Wǒ yě xǐhuan hē niúnǎi.", vi: "Tôi cũng thích uống sữa bò." }] },
  { id: 298, level: 1, topicId: "hsk1_t12", hanzi: "的", pinyin: "de", meaning: "trợ từ (sở hữu)", examples: [{ zh: "这是我的中文书。", pinyin: "Zhè shì wǒ de Zhōngwén shū.", vi: "Đây là sách tiếng Trung của tôi." }] },
  { id: 299, level: 1, topicId: "hsk1_t12", hanzi: "喂", pinyin: "wèi", meaning: "aloo", examples: [{ zh: "喂，请问是王老师吗？", pinyin: "Wèi, qǐngwèn shì Wáng lǎoshī ma?", vi: "Alo, xin hỏi có phải cô Vương không ạ?" }] },
  { id: 300, level: 1, topicId: "hsk1_t12", hanzi: "还", pinyin: "hái", meaning: "vẫn, còn", examples: [{ zh: "十点了，他还在公司工作。", pinyin: "Shí diǎn le, tā hái zài gōngsī gōngzuò.", vi: "10 giờ rồi mà anh ấy vẫn đang làm việc ở công ty." }] },
  { id: 301, level: 1, topicId: "hsk1_t12", hanzi: "吗", pinyin: "ma", meaning: "phải không", examples: [{ zh: "你喜欢吃饺子吗？", pinyin: "Nǐ xǐhuan chī jiǎozi ma?", vi: "Bạn có thích ăn sủi cảo không?" }] },
  { id: 302, level: 1, topicId: "hsk1_t12", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "xin lỗi", examples: [{ zh: "对不起，我忘了你的名字。", pinyin: "Duìbuqǐ, wǒ wàngle nǐ de míngzi.", vi: "Xin lỗi, tôi quên mất tên của bạn." }] },
  { id: 303, level: 1, topicId: "hsk1_t12", hanzi: "太", pinyin: "tài", meaning: "quá, lắm", examples: [{ zh: "今天太冷了！", pinyin: "Jīntiān tài lěng le!", vi: "Hôm nay lạnh quá!" }] },
  { id: 304, level: 1, topicId: "hsk1_t12", hanzi: "呢", pinyin: "ne", meaning: "thì sao", examples: [{ zh: "我很好，你呢？", pinyin: "Wǒ hěn hǎo, nǐ ne?", vi: "Tôi rất khỏe, còn bạn thì sao?" }] },
  { id: 305, level: 1, topicId: "hsk1_t12", hanzi: "和", pinyin: "hé", meaning: "và", examples: [{ zh: "我喜欢苹果和香蕉。", pinyin: "Wǒ xǐhuan píngguǒ hé xiāngjiāo.", vi: "Tôi thích táo và chuối." }] },
  { id: 306, level: 1, topicId: "hsk1_t12", hanzi: "真", pinyin: "zhēn", meaning: "thật sự, thật là", examples: [{ zh: "这个菜真好吃！", pinyin: "Zhège cài zhēn hǎochī!", vi: "Món này ngon thật đấy!" }] },
  { id: 307, level: 1, topicId: "hsk1_t12", hanzi: "非常", pinyin: "fēicháng", meaning: "vô cùng, rất (cao hơn 很)", examples: [{ zh: "我非常喜欢学汉语。", pinyin: "Wǒ fēicháng xǐhuan xué Hànyǔ.", vi: "Tôi vô cùng thích học tiếng Trung." }] },
  { id: 308, level: 1, topicId: "hsk1_t12", hanzi: "吧", pinyin: "ba", meaning: "nhé, đi, nha", examples: [{ zh: "我们一起回家吧。", pinyin: "Wǒmen yìqǐ huíjiā ba.", vi: "Chúng ta cùng về nhà nhé." }] },
  { id: 309, level: 1, topicId: "hsk1_t12", hanzi: "在", pinyin: "zài", meaning: "đang, ở, tại", examples: [{ zh: "我在房间里看书。", pinyin: "Wǒ zài fángjiān lǐ kànshū.", vi: "Tôi đang đọc sách trong phòng." }] },
  { id: 310, level: 1, topicId: "hsk1_t12", hanzi: "没", pinyin: "méi", meaning: "không, chưa", examples: [{ zh: "昨天我没去商店。", pinyin: "Zuótiān wǒ méi qù shāngdiàn.", vi: "Hôm qua tôi không đi cửa hàng." }] },
  { id: 311, level: 1, topicId: "hsk1_t12", hanzi: "和", pinyin: "hé", meaning: "cùng với, và", examples: [{ zh: "我明天和朋友去看电影。", pinyin: "Wǒ míngtiān hé péngyou qù kàn diànyǐng.", vi: "Ngày mai tôi đi xem phim cùng bạn." }] },
  { id: 312, level: 1, topicId: "hsk1_t12", hanzi: "正在", pinyin: "zhèngzài", meaning: "đang", examples: [{ zh: "妈妈正在厨房做饭。", pinyin: "Māma zhèngzài chúfáng zuòfàn.", vi: "Mẹ đang nấu cơm trong bếp." }] },
  { id: 313, level: 1, topicId: "hsk1_t12", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "xin lỗi", examples: [{ zh: "对不起，我不能去。", pinyin: "Duìbuqǐ, wǒ bù néng qù.", vi: "Xin lỗi, tôi không thể đi được." }] },
  { id: 314, level: 1, topicId: "hsk1_t12", hanzi: "了", pinyin: "le", meaning: "rồi", examples: [{ zh: "我吃完早饭了。", pinyin: "Wǒ chī wán zǎofàn le.", vi: "Tôi ăn sáng xong rồi." }] },
  { id: 315, level: 1, topicId: "hsk1_t12", hanzi: "有点儿", pinyin: "yǒudiǎnr", meaning: "hơi, có chút", examples: [{ zh: "今天有点儿冷。", pinyin: "Jīntiān yǒudiǎnr lěng.", vi: "Hôm nay hơi lạnh." }] },
  { id: 316, level: 1, topicId: "hsk1_t12", hanzi: "再", pinyin: "zài", meaning: "lại, rồi mới", examples: [{ zh: "我写完作业再睡觉。", pinyin: "Wǒ xiě wán zuòyè zài shuìjiào.", vi: "Tôi làm xong bài tập rồi mới đi ngủ." }] },
  { id: 317, level: 1, topicId: "hsk1_t12", hanzi: "了", pinyin: "le", meaning: "trợ từ hoàn thành", examples: [{ zh: "昨天我买了一件新衣服。", pinyin: "Zuótiān wǒ mǎile yí jiàn xīn yīfu.", vi: "Hôm qua tôi đã mua một bộ quần áo mới." }] },
  { id: 318, level: 1, topicId: "hsk1_t12", hanzi: "都", pinyin: "dōu", meaning: "đều", examples: [{ zh: "我们都是学生。", pinyin: "Wǒmen dōu shì xuéshēng.", vi: "Chúng tôi đều là học sinh." }] },
];

const SENTENCE_DATA = [
  { id: 1, level: 1, pinyin: "Wǒ shì xuéshēng.", vietnamese: "Tôi là học sinh.", correctOrder: ["我", "是", "学生"] },
  { id: 2, level: 1, pinyin: "Tā shì wǒ bàba.", vietnamese: "Ông ấy là bố tôi.", correctOrder: ["他", "是", "我", "爸爸"] },
  { id: 3, level: 1, pinyin: "Tā shì lǎoshī.", vietnamese: "Cô ấy là giáo viên.", correctOrder: ["她", "是", "老师"] },
  { id: 4, level: 1, pinyin: "Wǒmen shì hǎo péngyou.", vietnamese: "Chúng tôi là bạn tốt.", correctOrder: ["我们", "是", "好朋友"] },
  { id: 5, level: 1, pinyin: "Zhè shì wǒ māma.", vietnamese: "Đây là mẹ tôi.", correctOrder: ["这", "是", "我", "妈妈"] },
  { id: 6, level: 1, pinyin: "Tā bú shì Zhōngguórén.", vietnamese: "Anh ấy không phải là người Trung Quốc.", correctOrder: ["他", "不是", "中国人"] },
  { id: 7, level: 1, pinyin: "Zhè shì yì běn shū.", vietnamese: "Đây là một quyển sách.", correctOrder: ["这", "是", "一", "本", "书"] },
  { id: 8, level: 1, pinyin: "Nà shì shéi de māo?", vietnamese: "Kia là con mèo của ai?", correctOrder: ["那", "是", "谁", "的", "猫"] },
  { id: 9, level: 1, pinyin: "Wáng lǎoshī shì Zhōngguórén.", vietnamese: "Cô Vương là người Trung Quốc.", correctOrder: ["王老师", "是", "中国人"] },
  { id: 10, level: 1, pinyin: "Tā shì wǒ de tóngxué.", vietnamese: "Cậu ấy là bạn học của tôi.", correctOrder: ["他", "是", "我的", "同学"] },
  { id: 11, level: 1, pinyin: "Jīntiān shì xīngqīyī.", vietnamese: "Hôm nay là thứ hai.", correctOrder: ["今天", "是", "星期一"] },
  { id: 12, level: 1, pinyin: "Zuótiān shì wǒ de shēngrì.", vietnamese: "Hôm qua là sinh nhật của tôi.", correctOrder: ["昨天", "是", "我的", "生日"] },
  { id: 13, level: 1, pinyin: "Wǒ yǒu yí gè gēge.", vietnamese: "Tôi có một người anh trai.", correctOrder: ["我", "有", "一个", "哥哥"] },
  { id: 14, level: 1, pinyin: "Tā yǒu hěn duō shū.", vietnamese: "Cô ấy có rất nhiều sách.", correctOrder: ["她", "有", "很", "多", "书"] },
  { id: 15, level: 1, pinyin: "Zhuōzi shang yǒu yí gè píngguǒ.", vietnamese: "Trên bàn có một quả táo.", correctOrder: ["桌子", "上", "有", "一个", "苹果"] },
  { id: 16, level: 1, pinyin: "Wǒ jiā yǒu sì kǒu rén.", vietnamese: "Nhà tôi có bốn người.", correctOrder: ["我", "家", "有", "四", "口", "人"] },
  { id: 17, level: 1, pinyin: "Xuéxiào lǐ yǒu hěn duō xuéshēng.", vietnamese: "Trong trường học có rất nhiều học sinh.", correctOrder: ["学校", "里", "有", "很多", "学生"] },
  { id: 18, level: 1, pinyin: "Tā méiyǒu diànnǎo.", vietnamese: "Anh ấy không có máy tính.", correctOrder: ["他", "没有", "电脑"] },
  { id: 19, level: 1, pinyin: "Nǐ yǒu Hànyǔ shū ma?", vietnamese: "Bạn có sách tiếng Hán không?", correctOrder: ["你", "有", "汉语", "书", "吗"] },
  { id: 20, level: 1, pinyin: "Yǐzi xià yǒu yì zhī gǒu.", vietnamese: "Dưới ghế có một con chó.", correctOrder: ["椅子", "下", "有", "一只", "狗"] },
  { id: 21, level: 1, pinyin: "Wǒ jiā yǒu yì zhī xiǎomāo.", vietnamese: "Nhà tôi có một con mèo con.", correctOrder: ["我", "家", "有", "一", "只", "小猫"] },
  { id: 22, level: 1, pinyin: "Bēizi lǐ yǒu shuǐ ma?", vietnamese: "Trong cốc có nước không?", correctOrder: ["杯子", "里", "有", "水", "吗"] },
  { id: 23, level: 1, pinyin: "Māma zài jiā zuòfàn.", vietnamese: "Mẹ đang nấu cơm ở nhà.", correctOrder: ["妈妈", "在", "家", "做饭"] },
  { id: 24, level: 1, pinyin: "Bàba zài yīyuàn gōngzuò.", vietnamese: "Bố làm việc ở bệnh viện.", correctOrder: ["爸爸", "在", "医院", "工作"] },
  { id: 25, level: 1, pinyin: "Lǎoshī zài xuéxiào ma?", vietnamese: "Thầy giáo có ở trường không?", correctOrder: ["老师", "在", "学校", "吗"] },
  { id: 26, level: 1, pinyin: "Wǒ zài Běijīng xué Hànyǔ.", vietnamese: "Tôi học tiếng Hán ở Bắc Kinh.", correctOrder: ["我", "在", "北京", "学", "汉语"] },
  { id: 27, level: 1, pinyin: "Tā xiànzài zài nǎr?", vietnamese: "Hiện tại anh ấy ở đâu?", correctOrder: ["他", "现在", "在", "哪儿"] },
  { id: 28, level: 1, pinyin: "Xiǎogǒu zài yǐzi xiàmiàn.", vietnamese: "Chú chó con ở dưới cái ghế.", correctOrder: ["小狗", "在", "椅子", "下面"] },
  { id: 29, level: 1, pinyin: "Shū zài zhuōzi shang.", vietnamese: "Sách ở trên bàn.", correctOrder: ["书", "在", "桌子", "上"] },
  { id: 30, level: 1, pinyin: "Tā zhèngzài tīng yīnyuè.", vietnamese: "Anh ấy đang nghe nhạc.", correctOrder: ["他", "正在", "听", "音乐"] },
  { id: 31, level: 1, pinyin: "Mèimei zài fángjiān kànshū.", vietnamese: "Em gái đang đọc sách trong phòng.", correctOrder: ["妹妹", "在", "房间", "看书"] },
  { id: 32, level: 1, pinyin: "Péngyou zài qiánbian děng wǒ.", vietnamese: "Bạn bè đang đợi tôi ở phía trước.", correctOrder: ["朋友", "在", "前边", "等", "我"] },
  { id: 33, level: 1, pinyin: "Wǒ xiǎng xué Zhōngwén.", vietnamese: "Tôi muốn học tiếng Trung.", correctOrder: ["我", "想", "学", "中文"] },
  { id: 34, level: 1, pinyin: "Nǐ xiǎng hē shénme?", vietnamese: "Bạn muốn uống gì?", correctOrder: ["你", "想", "喝", "什么"] },
  { id: 35, level: 1, pinyin: "Wǒ xiǎng qù shāngdiàn mǎi dōngxi.", vietnamese: "Tôi muốn đi cửa hàng mua đồ.", correctOrder: ["我", "想", "去", "商店", "买", "东西"] },
  { id: 36, level: 1, pinyin: "Míngtiān wǒ xiǎng kàn diànyǐng.", vietnamese: "Ngày mai tôi muốn xem phim.", correctOrder: ["明天", "我", "想", "看", "电影"] },
  { id: 37, level: 1, pinyin: "Tā huì shuō Hànyǔ.", vietnamese: "Anh ấy biết nói tiếng Hán.", correctOrder: ["他", "会", "说", "汉语"] },
  { id: 38, level: 1, pinyin: "Nǐ huì zuòfàn ma?", vietnamese: "Bạn biết nấu cơm không?", correctOrder: ["你", "会", "做饭", "吗"] },
  { id: 39, level: 1, pinyin: "Wǒ néng zuò zài zhèr ma?", vietnamese: "Tôi có thể ngồi ở đây không?", correctOrder: ["我", "能", "坐", "在", "这儿", "吗"] },
  { id: 40, level: 1, pinyin: "Tā bú huì xiě zhè ge zì.", vietnamese: "Anh ấy không biết viết chữ này.", correctOrder: ["他", "不会", "写", "这个", "字"] },
  { id: 41, level: 1, pinyin: "Māma xǐhuan chī píngguǒ.", vietnamese: "Mẹ thích ăn táo.", correctOrder: ["妈妈", "喜欢", "吃", "苹果"] },
  { id: 42, level: 1, pinyin: "Wǒ fēicháng xǐhuan zhè běn shū.", vietnamese: "Tôi vô cùng thích cuốn sách này.", correctOrder: ["我", "非常", "喜欢", "这", "本", "书"] },
  { id: 43, level: 1, pinyin: "Wǒmen qù xuéxiào kànshū ba.", vietnamese: "Chúng ta đến trường đọc sách đi.", correctOrder: ["我们", "去", "学校", "看书", "吧"] },
  { id: 44, level: 1, pinyin: "Xià gè xīngqī wǒ qù Běijīng.", vietnamese: "Tuần sau tôi đi Bắc Kinh.", correctOrder: ["下个", "星期", "我", "去", "北京"] },
  { id: 45, level: 1, pinyin: "Xiàwǔ nǐ qù nǎr?", vietnamese: "Buổi chiều bạn đi đâu?", correctOrder: ["下午", "你", "去", "哪儿"] },
  { id: 46, level: 1, pinyin: "Tā zuò chūzūchē qù huǒchēzhàn.", vietnamese: "Anh ấy đi taxi đến ga tàu hỏa.", correctOrder: ["他", "坐", "出租车", "去", "火车站"] },
  { id: 47, level: 1, pinyin: "Wǒ hé péngyou qù chī Zhōngguócài.", vietnamese: "Tôi cùng bạn đi ăn món ăn Trung Quốc.", correctOrder: ["我", "和", "朋友", "去", "吃", "中国菜"] },
  { id: 48, level: 1, pinyin: "Jīntiān wǒmen chī shénme?", vietnamese: "Hôm nay chúng ta ăn gì?", correctOrder: ["今天", "我们", "吃", "什么"] },
  { id: 49, level: 1, pinyin: "Qǐng hē zhè bēi chá.", vietnamese: "Mời uống tách trà này.", correctOrder: ["请", "喝", "这", "杯", "茶"] },
  { id: 50, level: 1, pinyin: "Fúwùyuán, wǒ xiǎng mǎi mǐfàn.", vietnamese: "Phục vụ, tôi muốn mua cơm trắng.", correctOrder: ["服务员", "我", "想", "买", "米饭"] },
  { id: 51, level: 1, pinyin: "Zhè ge xīguā hěn tián.", vietnamese: "Quả dưa hấu này rất ngọt.", correctOrder: ["这个", "西瓜", "很", "甜"] },
  { id: 52, level: 1, pinyin: "Wǒ zuótiān mǎi le yí jiàn yīfu.", vietnamese: "Hôm qua tôi đã mua một bộ quần áo.", correctOrder: ["我", "昨天", "买", "了", "一", "件", "衣服"] },
  { id: 53, level: 1, pinyin: "Zhè ge shǒujī duōshao qián?", vietnamese: "Chiếc điện thoại này bao nhiêu tiền?", correctOrder: ["这个", "手机", "多少", "钱"] },
  { id: 54, level: 1, pinyin: "Nà gè píngguǒ hěn guì.", vietnamese: "Quả táo kia rất đắt.", correctOrder: ["那", "个", "苹果", "很", "贵"] },
  { id: 55, level: 1, pinyin: "Jīntiān tiānqì hěn hǎo.", vietnamese: "Hôm nay thời tiết rất đẹp.", correctOrder: ["今天", "天气", "很", "好"] },
  { id: 56, level: 1, pinyin: "Míngtiān huì xiàyǔ ma?", vietnamese: "Ngày mai trời sẽ mưa không?", correctOrder: ["明天", "会", "下雨", "吗"] },
  { id: 57, level: 1, pinyin: "Běijīng de dōngtiān hěn lěng.", vietnamese: "Mùa đông ở Bắc Kinh rất lạnh.", correctOrder: ["北京", "的", "冬天", "很", "冷"] },
  { id: 58, level: 1, pinyin: "Wàimiàn tài rè le.", vietnamese: "Bên ngoài nóng quá rồi.", correctOrder: ["外面", "太", "热", "了"] },
  { id: 59, level: 1, pinyin: "Zhè ge dìfang hěn piàoliang.", vietnamese: "Nơi này rất đẹp.", correctOrder: ["这个", "地方", "很", "漂亮"] },
  { id: 60, level: 1, pinyin: "Nǐ de Hànyǔ hěn hǎo.", vietnamese: "Tiếng Hán của bạn rất tốt.", correctOrder: ["你", "的", "汉语", "很", "好"] },
  { id: 61, level: 1, pinyin: "Zhè jiàn yīfu tài dà le.", vietnamese: "Chiếc áo này to quá rồi.", correctOrder: ["这", "件", "衣服", "太", "大", "了"] },
  { id: 62, level: 1, pinyin: "Wǒ jīntiān hěn gāoxìng.", vietnamese: "Hôm nay tôi rất vui.", correctOrder: ["我", "今天", "很", "高兴"] },
  { id: 63, level: 1, pinyin: "Hànzì bú tài nán.", vietnamese: "Chữ Hán không khó lắm.", correctOrder: ["汉字", "不", "太", "难"] },
  { id: 64, level: 1, pinyin: "Nǐ jiào shénme míngzi?", vietnamese: "Bạn tên là gì?", correctOrder: ["你", "叫", "什么", "名字"] },
  { id: 65, level: 1, pinyin: "Tā shì shéi?", vietnamese: "Anh ấy là ai?", correctOrder: ["他", "是", "谁"] },
  { id: 66, level: 1, pinyin: "Nǐ jīnnián duō dà le?", vietnamese: "Năm nay bạn bao nhiêu tuổi rồi?", correctOrder: ["你", "今年", "多", "大", "了"] },
  { id: 67, level: 1, pinyin: "Xiànzài jǐ diǎn le?", vietnamese: "Bây giờ là mấy giờ rồi?", correctOrder: ["现在", "几", "点", "了"] },
  { id: 68, level: 1, pinyin: "Nǐ zěnme qù jīchǎng?", vietnamese: "Bạn đi đến sân bay bằng cách nào?", correctOrder: ["你", "怎么", "去", "机场"] },
  { id: 69, level: 1, pinyin: "Zhè běn shū zěnmeyàng?", vietnamese: "Quyển sách này thế nào?", correctOrder: ["这", "本", "书", "怎么样"] },
  { id: 70, level: 1, pinyin: "Tā wèishénme méi lái?", vietnamese: "Tại sao anh ấy không đến?", correctOrder: ["他", "为什么", "没", "来"] },
  { id: 71, level: 1, pinyin: "Nǐ kàn, nà shì shéi?", vietnamese: "Bạn nhìn xem, kia là ai?", correctOrder: ["你", "看", "那", "是", "谁"] },
  { id: 72, level: 1, pinyin: "Wǒ rènshi nà ge yīshēng.", vietnamese: "Tôi quen biết vị bác sĩ kia.", correctOrder: ["我", "认识", "那个", "医生"] },
  { id: 73, level: 1, pinyin: "Hěn gāoxìng rènshi nǐ.", vietnamese: "Rất vui được quen biết bạn.", correctOrder: ["很高兴", "认识", "你"] },
  { id: 74, level: 1, pinyin: "Qǐngwèn, xǐshǒujiān zài nǎr?", vietnamese: "Xin hỏi nhà vệ sinh ở đâu?", correctOrder: ["请问", "洗手间", "在", "哪儿"] },
  { id: 75, level: 1, pinyin: "Xièxie nǐ de bāngzhù.", vietnamese: "Cảm ơn sự giúp đỡ của bạn.", correctOrder: ["谢谢", "你", "的", "帮助"] },
  { id: 76, level: 1, pinyin: "Duìbuqǐ, wǒ chídào le.", vietnamese: "Xin lỗi, tôi đến muộn rồi.", correctOrder: ["对不起", "我", "迟到", "了"] },
  { id: 77, level: 1, pinyin: "Méi guānxi, qǐng jìn.", vietnamese: "Không sao cả, mời vào.", correctOrder: ["没关系", "请", "进"] },
  { id: 78, level: 1, pinyin: "Míngtiān jiàn.", vietnamese: "Hẹn ngày mai gặp.", correctOrder: ["明天", "见"] },
  { id: 79, level: 1, pinyin: "Xiànzài chà wǔ fēn bā diǎn.", vietnamese: "Bây giờ là tám giờ kém năm phút.", correctOrder: ["现在", "差", "五", "分", "八", "点"] },
  { id: 80, level: 1, pinyin: "Wǒ zǎoshang qī diǎn qǐchuáng.", vietnamese: "Buổi sáng tôi thức dậy lúc bảy giờ.", correctOrder: ["我", "早上", "七", "点", "起床"] },
  { id: 81, level: 1, pinyin: "Wǎnshang wǒmen yìqǐ kàn diànshì.", vietnamese: "Buổi tối chúng tôi cùng nhau xem tivi.", correctOrder: ["晚上", "我们", "一起", "看", "电视"] },
  { id: 82, level: 1, pinyin: "Tā zài Běijīng zhù le sān nián.", vietnamese: "Anh ấy đã sống ở Bắc Kinh ba năm.", correctOrder: ["他", "在", "北京", "住", "了", "三", "年"] },
  { id: 83, level: 1, pinyin: "Wǒ mǎi le liǎng gè dà píngguǒ.", vietnamese: "Tôi đã mua hai quả táo to.", correctOrder: ["我", "买", "了", "两", "个", "大", "苹果"] },
  { id: 84, level: 1, pinyin: "Zhè shì dì-yī cì lái Zhōngguó.", vietnamese: "Đây là lần đầu tiên đến Trung Quốc.", correctOrder: ["这", "是", "第一", "次", "来", "中国"] },
  { id: 85, level: 1, pinyin: "Wǒmen dōu shì dàxuéshēng.", vietnamese: "Chúng tôi đều là sinh viên đại học.", correctOrder: ["我们", "都", "是", "大学", "生"] },
  { id: 86, level: 1, pinyin: "Tā yě xǐhuan tī zúqiú.", vietnamese: "Anh ấy cũng thích đá bóng.", correctOrder: ["他", "也", "喜欢", "踢", "足球"] },
  { id: 87, level: 1, pinyin: "Dìdi bǐ wǒ xiǎo liǎng suì.", vietnamese: "Em trai nhỏ hơn tôi hai tuổi.", correctOrder: ["弟弟", "比", "我", "小", "两", "岁"] },
  { id: 88, level: 1, pinyin: "Kuài yào xiàyǔ le.", vietnamese: "Trời sắp mưa rồi.", correctOrder: ["快", "要", "下雨", "了"] },
];

const DataStore = {
  _vocabIndexedLen: -1,
  _vocabByLevel: new Map(),
  _vocabByTopic: new Map(),
  _vocabById: new Map(),
  _sentencesByLevel: new Map(),
  _sentencesById: new Map(),
  _sentenceIndexedLen: -1,

  invalidateVocabIndex() {
    this._vocabIndexedLen = -1;
  },

  _ensureVocabIndex() {
    if (typeof VOCAB_DATA === "undefined") return;
    if (this._vocabIndexedLen === VOCAB_DATA.length) return;

    this._vocabByLevel.clear();
    this._vocabByTopic.clear();
    this._vocabById.clear();

    for (let i = 0; i < VOCAB_DATA.length; i++) {
      const w = VOCAB_DATA[i];
      // Index by level
      let lvlList = this._vocabByLevel.get(w.level);
      if (!lvlList) {
        lvlList = [];
        this._vocabByLevel.set(w.level, lvlList);
      }
      lvlList.push(w);

      // Index by topic
      if (w.topicId) {
        let topicList = this._vocabByTopic.get(w.topicId);
        if (!topicList) {
          topicList = [];
          this._vocabByTopic.set(w.topicId, topicList);
        }
        topicList.push(w);
      }

      // Index by ID
      this._vocabById.set(w.id, w);
    }

    this._vocabIndexedLen = VOCAB_DATA.length;
  },

  _ensureSentenceIndex() {
    if (typeof SENTENCE_DATA === "undefined") return;
    if (this._sentenceIndexedLen === SENTENCE_DATA.length) return;

    this._sentencesByLevel.clear();
    this._sentencesById.clear();

    for (let i = 0; i < SENTENCE_DATA.length; i++) {
      const s = SENTENCE_DATA[i];
      let list = this._sentencesByLevel.get(s.level);
      if (!list) {
        list = [];
        this._sentencesByLevel.set(s.level, list);
      }
      list.push(s);
      this._sentencesById.set(s.id, s);
    }

    this._sentenceIndexedLen = SENTENCE_DATA.length;
  },

  _normalizeLevelId(levelId) {
    if (levelId == null) return null;
    if (String(levelId) === "hsk3_sach") return 3;
    const num = Number(levelId);
    return Number.isNaN(num) ? levelId : num;
  },

  getEnabledLevels() {
    return HSK_LEVELS.filter((level) => level.enabled);
  },

  getLevel(id) {
    const target = this._normalizeLevelId(id);
    return HSK_LEVELS.find((level) => level.id === target) || null;
  },

  getTopicsByLevel(levelId) {
    const target = this._normalizeLevelId(levelId);
    return TOPICS.filter((topic) => topic.level === target);
  },

  getTopic(topicId) {
    return TOPICS.find((topic) => topic.id === topicId) || null;
  },

  getVocab({ level, topicId, search } = {}) {
    this._ensureVocabIndex();
    const query = (search || "").trim().toLowerCase();
    const normalizedLevel = this._normalizeLevelId(level);

    // Xác định nguồn mảng cơ sở nhanh nhất
    let baseList = null;
    if (topicId && topicId !== "all") {
      baseList = this._vocabByTopic.get(topicId) || [];
    } else if (normalizedLevel != null) {
      baseList = this._vocabByLevel.get(normalizedLevel) || [];
    } else {
      baseList = VOCAB_DATA;
    }

    // Nếu không cần lọc thêm điều kiện nào
    if (!query && (topicId === "all" || !topicId) && normalizedLevel == null) {
      return baseList;
    }

    const trimmedSearch = (search || "").trim();
    return baseList.filter((word) => {
      if (normalizedLevel != null && word.level !== normalizedLevel) return false;
      if (topicId && topicId !== "all" && word.topicId !== topicId) return false;
      if (!query) return true;
      return (
        word.hanzi.includes(trimmedSearch) ||
        word.pinyin.toLowerCase().includes(query) ||
        word.meaning.toLowerCase().includes(query)
      );
    });
  },

  getVocabById(id) {
    this._ensureVocabIndex();
    return this._vocabById.get(Number(id)) || VOCAB_DATA.find((w) => w.id === Number(id)) || null;
  },

  getSentences({ level } = {}) {
    this._ensureSentenceIndex();
    if (level == null) return SENTENCE_DATA;
    return this._sentencesByLevel.get(this._normalizeLevelId(level)) || [];
  },

  getSentenceById(id) {
    this._ensureSentenceIndex();
    return this._sentencesById.get(Number(id)) || SENTENCE_DATA.find((s) => s.id === Number(id)) || null;
  },

  getSentencesForVocab(hanzi, level) {
    const list = this.getSentences({ level });
    return list.filter((s) => {
      const fullText = (s.correctOrder || []).join("");
      return fullText.includes(hanzi);
    });
  },

  getReadings({ level, type } = {}) {
    if (typeof READING_DATA === "undefined") return [];
    const normalizedLevel = this._normalizeLevelId(level);
    return READING_DATA.filter((r) => {
      if (normalizedLevel != null && r.level !== normalizedLevel) return false;
      if (type && type !== "all" && r.type !== type) return false;
      return true;
    });
  },

  getReadingById(id) {
    if (typeof READING_DATA === "undefined") return null;
    return READING_DATA.find((r) => r.id === id) || null;
  },
};
