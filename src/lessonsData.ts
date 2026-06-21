export interface Word {
  id: string;
  word: string;
  translation: string;
  phrase: string;
  phraseTranslation: string;
  sentence: string;
  sentenceTranslation: string;
}

export interface Lesson {
  groupIndex: number; // 1 to 11
  lessonIndex: number; // 1 to 5
  lessonId: string;
  title: string;
  words: Word[];
}

export const groupsInfo = [
  { index: 1, name: "自然与动物 (Nature & Animals)" },
  { index: 2, name: "日常与美馔 (Everyday Food)" },
  { index: 3, name: "家庭与身心 (Family & Emotions)" },
  { index: 4, name: "学校与成长 (Classroom & Growth)" },
  { index: 5, name: "四季与天象 (Seasons & Weather)" },
  { index: 6, name: "温馨家居生活 (Household Life)" },
  { index: 7, name: "科技与都市 (Technology & City)" },
  { index: 8, name: "趣味休闲爱好 (Leisure & Hobbies)" },
  { index: 9, name: "健康与运动 (Health & Sports)" },
  { index: 10, name: "旅行与探索 (Travel & Adventure)" },
  { index: 11, name: "未来与梦想 (Future & Dreams)" }
];

export const staticLessons: Lesson[] = [
  // GROUP 1
  {
    groupIndex: 1,
    lessonIndex: 1,
    lessonId: "g1-l1",
    title: "森林松软的朋友 (Forest Small Pals)",
    words: [
      {
        id: "w1-1",
        word: "squirrel",
        translation: "松鼠",
        phrase: "a busy squirrel",
        phraseTranslation: "一只忙碌的松鼠",
        sentence: "The squirrel is gathering nuts in the forest.",
        sentenceTranslation: "松鼠正在森林里收集坚果。"
      },
      {
        id: "w1-2",
        word: "rabbit",
        translation: "兔子",
        phrase: "a white rabbit",
        phraseTranslation: "一只白兔",
        sentence: "The rabbit hops quickly on the grass.",
        sentenceTranslation: "兔子在草地上快速地跳跃。"
      }
    ]
  },
  {
    groupIndex: 1,
    lessonIndex: 2,
    lessonId: "g1-l2",
    title: "深林之王 (Wild Mammals)",
    words: [
      {
        id: "w1-3",
        word: "tiger",
        translation: "老虎",
        phrase: "a brave tiger",
        phraseTranslation: "一只勇敢的老虎",
        sentence: "The tiger walks silently in the deep forest.",
        sentenceTranslation: "老虎在深林里静静地行走。"
      },
      {
        id: "w1-4",
        word: "deer",
        translation: "鹿",
        phrase: "a gentle wild deer",
        phraseTranslation: "一只温柔的野鹿",
        sentence: "A gentle deer eats fresh green leaves.",
        sentenceTranslation: "一只温顺的鹿在吃新鲜的绿叶。"
      }
    ]
  },
  {
    groupIndex: 1,
    lessonIndex: 3,
    lessonId: "g1-l3",
    title: "深蓝海洋 (Deep Blue Ocean)",
    words: [
      {
        id: "w1-5",
        word: "whale",
        translation: "鲸鱼",
        phrase: "a huge blue whale",
        phraseTranslation: "一只巨大的蓝鲸",
        sentence: "The giant whale swims in the deep ocean.",
        sentenceTranslation: "巨大的鲸鱼在深海中游动。"
      },
      {
        id: "w1-6",
        word: "dolphin",
        translation: "海豚",
        phrase: "a smart dolphin",
        phraseTranslation: "一只聪明的海豚",
        sentence: "The smart dolphin jumps high out of the water.",
        sentenceTranslation: "聪明的海豚跃出水面。"
      }
    ]
  },
  {
    groupIndex: 1,
    lessonIndex: 4,
    lessonId: "g1-l4",
    title: "羽翼与清晨 (Feathered Friends)",
    words: [
      {
        id: "w1-7",
        word: "eagle",
        translation: "鹰",
        phrase: "a soaring wild eagle",
        phraseTranslation: "一只盘旋的野鹰",
        sentence: "The solid eagle flies high in the clear blue sky.",
        sentenceTranslation: "强壮的鹰在高空晴朗的蓝天飞翔。"
      },
      {
        id: "w1-8",
        word: "parrot",
        translation: "鹦鹉",
        phrase: "a colorful talking parrot",
        phraseTranslation: "一只彩色会说话的鹦鹉",
        sentence: "Our colorful parrot can repeat simple human words.",
        sentenceTranslation: "我们那只色彩斑斓的鹦鹉会重复简单的人类词语。"
      }
    ]
  },
  {
    groupIndex: 1,
    lessonIndex: 5,
    lessonId: "g1-l5",
    title: "农场伙伴 (Friendly Farm Pals)",
    words: [
      {
        id: "w1-9",
        word: "sheep",
        translation: "绵羊",
        phrase: "a fluffy white sheep",
        phraseTranslation: "一只蓬松的白绵羊",
        sentence: "The fluffy sheep is eating grass nearby.",
        sentenceTranslation: "蓬松的绵羊正在附近吃草。"
      },
      {
        id: "w1-10",
        word: "horse",
        translation: "马",
        phrase: "a swift riding horse",
        phraseTranslation: "一批飞驰的骑乘马",
        sentence: "The horse runs fast across the open valley.",
        sentenceTranslation: "马儿在开阔的山谷中快速奔跑。"
      }
    ]
  },

  // GROUP 2
  {
    groupIndex: 2,
    lessonIndex: 1,
    lessonId: "g2-l1",
    title: "水果篮子 (Healthy Fruit Basket)",
    words: [
      {
        id: "w2-1",
        word: "strawberry",
        translation: "草莓",
        phrase: "a ripe sweet strawberry",
        phraseTranslation: "一颗成熟甜美的草莓",
        sentence: "I love eating ripe strawberries in summer.",
        sentenceTranslation: "我喜欢在夏天吃成熟的草莓。"
      },
      {
        id: "w2-2",
        word: "grape",
        translation: "葡萄",
        phrase: "a bunch of sweet grape",
        phraseTranslation: "一串甜美的葡萄",
        sentence: "These purple grapes are juicy and sweet.",
        sentenceTranslation: "这些紫色的葡萄又甜又有汁。"
      }
    ]
  },
  {
    groupIndex: 2,
    lessonIndex: 2,
    lessonId: "g2-l2",
    title: "绿色极简蔬菜 (Daily Healthy Veggies)",
    words: [
      {
        id: "w2-3",
        word: "broccoli",
        translation: "西兰花",
        phrase: "fresh green broccoli",
        phraseTranslation: "新鲜的绿色西兰花",
        sentence: "Broccoli is very good for your health.",
        sentenceTranslation: "西兰花对你的身体非常有益。"
      },
      {
        id: "w2-4",
        word: "tomato",
        translation: "西红柿",
        phrase: "a round red tomato",
        phraseTranslation: "一个圆圆的红西红柿",
        sentence: "She chopped a ripe tomato for the fresh salad.",
        sentenceTranslation: "她切了一个熟烂的西红柿做新鲜沙拉。"
      }
    ]
  },
  {
    groupIndex: 2,
    lessonIndex: 3,
    lessonId: "g2-l3",
    title: "午后小点 (Afternoon Sweet Treats)",
    words: [
      {
        id: "w2-5",
        word: "cookie",
        translation: "曲奇饼干",
        phrase: "a chocolate chip cookie",
        phraseTranslation: "一块巧克力豆曲奇",
        sentence: "He ate a sweet cookie with cold milk.",
        sentenceTranslation: "他配着冷牛奶吃了一块甜曲奇。"
      },
      {
        id: "w2-6",
        word: "yogurt",
        translation: "酸奶",
        phrase: "creamy strawberry yogurt",
        phraseTranslation: "丝滑草莓酸奶",
        sentence: "I usually have sugar-free yogurt for breakfast.",
        sentenceTranslation: "我早餐通常吃无糖酸奶。"
      }
    ]
  },
  {
    groupIndex: 2,
    lessonIndex: 4,
    lessonId: "g2-l4",
    title: "丰盛家庭晚宴 (Abundant Dinner Table)",
    words: [
      {
        id: "w2-7",
        word: "steak",
        translation: "牛排",
        phrase: "a juicy grilled steak",
        phraseTranslation: "一块多汁的烤牛排",
        sentence: "The chef cooked a juicy steak for dinner tonight.",
        sentenceTranslation: "厨师为今晚的晚餐做了一块多汁的牛排。"
      },
      {
        id: "w2-8",
        word: "soup",
        translation: "汤",
        phrase: "a hot bowl of pumpkin soup",
        phraseTranslation: "一碗热腾腾的南瓜汤",
        sentence: "My mother made warm vegetable soup for us.",
        sentenceTranslation: "我妈妈为我们做了温热的蔬菜汤。"
      }
    ]
  },
  {
    groupIndex: 2,
    lessonIndex: 5,
    lessonId: "g2-l5",
    title: "清凉日常饮品 (Thirst Quenching Drinks)",
    words: [
      {
        id: "w2-9",
        word: "juice",
        translation: "果汁",
        phrase: "fresh squeezed orange juice",
        phraseTranslation: "新鲜榨出的橙汁",
        sentence: "Drinking fresh apple juice resets my morning energy.",
        sentenceTranslation: "喝新鲜的苹果汁能重整我早晨的活力。"
      },
      {
        id: "w2-10",
        word: "tea",
        translation: "茶",
        phrase: "warm green tea",
        phraseTranslation: "温热的绿茶",
        sentence: "My grandfather enjoys classic warm tea in the garden.",
        sentenceTranslation: "我祖父在花园里享受经典的温茶。"
      }
    ]
  },

  // GROUP 3
  {
    groupIndex: 3,
    lessonIndex: 1,
    lessonId: "g3-l1",
    title: "亲爱的家人 (Kind Family Ties)",
    words: [
      { id: "w3-1", word: "parents", translation: "父母", phrase: "loving warm parents", phraseTranslation: "有爱温暖的父母", sentence: "Her parents always cheer for her during matches.", sentenceTranslation: "她的父母总是在比赛中为她加油。" },
      { id: "w3-2", word: "relative", translation: "亲戚", phrase: "visiting a distant relative", phraseTranslation: "拜访远房亲戚", sentence: "All our relatives gather during the Spring Festival.", sentenceTranslation: "我们所有的亲戚在春节期间都会相聚。" }
    ]
  },
  {
    groupIndex: 3,
    lessonIndex: 2,
    lessonId: "g3-l2",
    title: "奇妙的身心结构 (Human Body Wonders)",
    words: [
      { id: "w3-3", word: "shoulder", translation: "肩膀", phrase: "on my right shoulder", phraseTranslation: "在我的右肩上", sentence: "He carries a heavy smart backpack on his shoulder.", sentenceTranslation: "他在肩膀上背着一个沉重的手提电脑包。" },
      { id: "w3-4", word: "heart", translation: "心脏/心", phrase: "a kind warm heart", phraseTranslation: "一颗善良温暖的小心心", sentence: "Exercise makes your beating heart strong and healthy.", sentenceTranslation: "运动使你跳动的心脏强壮健康。" }
    ]
  },
  {
    groupIndex: 3,
    lessonIndex: 3,
    lessonId: "g3-l3",
    title: "多彩的情绪 (Vivid Personal Emotions)",
    words: [
      { id: "w3-5", word: "cheerful", translation: "兴高采烈的", phrase: "a cheerful laugh", phraseTranslation: "一个欢快的笑声", sentence: "Your cheerful smile makes everyone feel happy.", sentenceTranslation: "你欢快的微笑让每个人都感到快乐。" },
      { id: "w3-6", word: "nervous", translation: "紧张的", phrase: "feel a bit nervous", phraseTranslation: "感到有一点紧张", sentence: "He felt nervous before speaking in front of class.", sentenceTranslation: "在班前演讲前他感到有些紧张。" }
    ]
  },
  {
    groupIndex: 3,
    lessonIndex: 4,
    lessonId: "g3-l4",
    title: "个性日常衣物 (My Cool Closets)",
    words: [
      { id: "w3-7", word: "sweater", translation: "毛衣", phrase: "a knitted wool sweater", phraseTranslation: "一件针织羊毛毛衣", sentence: "Put on your warm sweater; it is freezing dynamic outside.", sentenceTranslation: "穿上你的暖和毛衣；外面天寒地冻的。" },
      { id: "w3-8", word: "jacket", translation: "夹克", phrase: "a leather zip jacket", phraseTranslation: "一件皮质拉链夹克", sentence: "He took off his wet jacket when he came inside.", sentenceTranslation: "进来时，他脱下了湿透的夹克。" }
    ]
  },
  {
    groupIndex: 3,
    lessonIndex: 5,
    lessonId: "g3-l5",
    title: "规律日常作息 (Good Routines)",
    words: [
      { id: "w3-9", word: "breakfast", translation: "早餐", phrase: "eat a healthy breakfast", phraseTranslation: "吃一顿健康的早餐", sentence: "I never skip breakfast because it gives me key power.", sentenceTranslation: "我从不漏掉早餐，因为它带给我关键的力量。" },
      { id: "w3-10", word: "exercise", translation: "锻炼/练习", phrase: "do daily simple exercise", phraseTranslation: "做每日简单锻炼", sentence: "Regular exercise is helpful to stay fit.", sentenceTranslation: "规律的锻炼有助于保持健康。" }
    ]
  },

  // GROUP 4
  {
    groupIndex: 4,
    lessonIndex: 1,
    lessonId: "g4-l1",
    title: "书包里的世界 (Inside My Backpack)",
    words: [
      { id: "w4-1", word: "pencil", translation: "铅笔", phrase: "sharp wooden pencil", phraseTranslation: "锋利的木制铅笔", sentence: "I lost my yellow pencil during the English writing quiz.", sentenceTranslation: "我在英语写作测验中弄丢了我的黄铅笔。" },
      { id: "w4-2", word: "ruler", translation: "尺子", phrase: "a transparent plastic ruler", phraseTranslation: "一把透明的塑料尺子", sentence: "Use a solid ruler to draw precise straight lines.", sentenceTranslation: "用硬尺来画精准的直线。" }
    ]
  },
  {
    groupIndex: 4,
    lessonIndex: 2,
    lessonId: "g4-l2",
    title: "有趣的学科 (Awesome School Subjects)",
    words: [
      { id: "w4-3", word: "science", translation: "科学", phrase: "an exciting science lab", phraseTranslation: "一个兴奋的科学实验室", sentence: "We do fun science experiments every Thursday morning.", sentenceTranslation: "我们每周四早上都做有趣的科学实验。" },
      { id: "w4-4", word: "history", translation: "历史", phrase: "ancient dynamic history lessons", phraseTranslation: "古老动态的历史课程", sentence: "Our history teacher tells amazing stories about emperors.", sentenceTranslation: "我们的历史老师讲述关于皇帝的精彩故事。" }
    ]
  },
  {
    groupIndex: 4,
    lessonIndex: 3,
    lessonId: "g4-l3",
    title: "斑斓色彩 (Brilliant Color Palette)",
    words: [
      { id: "w4-5", word: "orange", translation: "橙色/橙子", phrase: "bright orange stripes", phraseTranslation: "鲜艳的橙色条纹", sentence: "Orange leaves fall from the trees in cool autumn.", sentenceTranslation: "金秋十月，橙色的叶子从树上飘落。" },
      { id: "w4-6", word: "purple", translation: "紫色", phrase: "a rich purple dress", phraseTranslation: "一件华丽的紫色裙子", sentence: "The twilight sky turned a beautiful shade of purple.", sentenceTranslation: "薄暮时分的天空变成了漂亮的浅紫色。" }
    ]
  },
  {
    groupIndex: 4,
    lessonIndex: 4,
    lessonId: "g4-l4",
    title: "规则的几何 (Geometrical Playground)",
    words: [
      { id: "w4-7", word: "circle", translation: "圆形", phrase: "draw an exact circle", phraseTranslation: "画一个精确的圆圈", sentence: "The children stood in a big warm circle to play games.", sentenceTranslation: "孩子们围成一个暖洋洋的大圈玩游戏。" },
      { id: "w4-8", word: "square", translation: "正方形/广场", phrase: "a small wooden square block", phraseTranslation: "一块小小的正方形木块", sentence: "The screen has a tidy square shape layout.", sentenceTranslation: "屏幕有着整齐的正方形结构布局。" }
    ]
  },
  {
    groupIndex: 4,
    lessonIndex: 5,
    lessonId: "g4-l5",
    title: "阳光操场 (Playground Sports Activities)",
    words: [
      { id: "w4-9", word: "soccer", translation: "足球", phrase: "a thrilling soccer game", phraseTranslation: "一局扣人心弦的足球赛", sentence: "They kicked the soccer ball in the grassy playground.", sentenceTranslation: "他们在长满草的操场上踢足球。" },
      { id: "w4-10", word: "tennis", translation: "网球", phrase: "a sweet neon tennis racket", phraseTranslation: "一把漂亮霓虹网球拍", sentence: "Tennis requires rapid arm reflexes and focus skill.", sentenceTranslation: "网球需要敏捷的手臂反射与专注力。" }
    ]
  },

  // GROUP 5
  {
    groupIndex: 5,
    lessonIndex: 1,
    lessonId: "g5-l1",
    title: "四季晨昏 (Four Seasons Rhythm)",
    words: [
      { id: "w5-1", word: "spring", translation: "春天", phrase: "warm breeze of spring", phraseTranslation: "春日里和煦的微风", sentence: "Beautiful flowers start blooming when spring arrives.", sentenceTranslation: "当春天到来时，美丽的鲜花开始盛开。" },
      { id: "w5-2", word: "autumn", translation: "秋天", phrase: "golden crisp autumn air", phraseTranslation: "金灿清爽的秋日空气", sentence: "The leaves fall down and paint the road in autumn.", sentenceTranslation: "秋天落叶飘下，给道路涂上金装。" }
    ]
  },
  {
    groupIndex: 5,
    lessonIndex: 2,
    lessonId: "g5-l2",
    title: "变幻莫测的天气 (Dynamic Weather Elements)",
    words: [
      { id: "w5-3", word: "thunder", translation: "雷声", phrase: "loud booming thunder", phraseTranslation: "震耳欲聋的雷声", sentence: "The loud thunder scared my little dog yesterday.", sentenceTranslation: "昨天的隆隆雷声吓坏了我的小狗。" },
      { id: "w5-4", word: "breeze", translation: "微风", phrase: "a gentle ocean breeze", phraseTranslation: "一阵惬意的海面微风", sentence: "The light cool breeze cooled down our sweating foreheads.", sentenceTranslation: "清爽透凉的微风带走了我们额头上的汗水。" }
    ]
  },
  {
    groupIndex: 5,
    lessonIndex: 3,
    lessonId: "g5-l3",
    title: "苍穹奇观 (Wondrous Sky Signs)",
    words: [
      { id: "w5-5", word: "rainbow", translation: "彩虹", phrase: "a scenic colorful rainbow", phraseTranslation: "一道风景如画的七彩虹", sentence: "A stunning rainbow appeared right after the storm cleared.", sentenceTranslation: "暴风雨放晴后立刻出现了一道夺目的彩虹。" },
      { id: "w5-6", word: "galaxy", translation: "星系/银河", phrase: "the rotating bright galaxy", phraseTranslation: "旋转璀璨的星系系带", sentence: "Scientists probe far galaxies using orbital space sensors.", sentenceTranslation: "科学家使用轨道空间探测器探索遥远的星系。" }
    ]
  },
  {
    groupIndex: 5,
    lessonIndex: 4,
    lessonId: "g5-l4",
    title: "壮丽自然风光 (Landscape Wonders)",
    words: [
      { id: "w5-7", word: "mountain", translation: "大山", phrase: "a high snow-capped mountain", phraseTranslation: "一座白雪皑皑的高山", sentence: "We hiked up the giant mountain to watch the sunrise.", sentenceTranslation: "我们爬上了巍峨的高山去观看日出。" },
      { id: "w5-8", word: "river", translation: "河流", phrase: "a winding calm fresh river", phraseTranslation: "一条弯弯平静的淡水河", sentence: "A gentle river flows smoothly past our small village.", sentenceTranslation: "一条平缓的河流流淌过我们的小村庄。" }
    ]
  },
  {
    groupIndex: 5,
    lessonIndex: 5,
    lessonId: "g5-l5",
    title: "地球大冒险 (Exploring Earth Crust)",
    words: [
      { id: "w5-9", word: "desert", translation: "沙漠", phrase: "hot endless dry desert", phraseTranslation: "炎热无垠的干涸沙漠", sentence: "Camels can survive in the hot dry desert without water.", sentenceTranslation: "骆驼可以在没有水的炎热干燥沙漠中生存。" },
      { id: "w5-10", word: "volcano", translation: "火山", phrase: "an active smoking volcano", phraseTranslation: "一座冒烟的活火山", sentence: "The active volcano erupted and released hot thick ash.", sentenceTranslation: "活火山喷发并释放出灼热浓稠的火山灰。" }
    ]
  },

  // GROUP 6
  {
    groupIndex: 6,
    lessonIndex: 1,
    lessonId: "g6-l1",
    title: "温馨舒适卧室 (Cozy Bedroom Haven)",
    words: [
      { id: "w6-1", word: "pillow", translation: "枕头", phrase: "a soft cotton pillow", phraseTranslation: "一个柔软的纯棉枕头", sentence: "A soft fluffy pillow provides me with deep deep rest.", sentenceTranslation: "柔软的枕头带给我深沉的睡梦。" },
      { id: "w6-2", word: "blanket", translation: "毯子/被子", phrase: "a warm wool blanket", phraseTranslation: "一条御寒的羊毛毯子", sentence: "She slept cozy under the thick warm blanket.", sentenceTranslation: "她在厚实暖和的毯子下睡得很香。" }
    ]
  },
  {
    groupIndex: 6,
    lessonIndex: 2,
    lessonId: "g6-l2",
    title: "快乐温馨客厅 (Livelier Living Room)",
    words: [
      { id: "w6-3", word: "curtain", translation: "窗帘", phrase: "draw the blue curtain", phraseTranslation: "拉拢蓝色的窗帘", sentence: "Open the window curtain to let the warm sunlight in.", sentenceTranslation: "拉开窗帘让温暖的阳光照进来。" },
      { id: "w6-4", word: "carpet", translation: "地毯", phrase: "a woven cozy carpet", phraseTranslation: "一张编织柔软的地毯", sentence: "Our little cat loves lying lazily on the living room carpet.", sentenceTranslation: "我们的猫咪最爱懒洋洋地伏在客厅地毯上了。" }
    ]
  },
  {
    groupIndex: 6,
    lessonIndex: 3,
    lessonId: "g6-l3",
    title: "大厨的烹饪角 (Kitchen Cooking Pots)",
    words: [
      { id: "w6-5", word: "fridge", translation: "冰箱", phrase: "cold water in the fridge", phraseTranslation: "冰箱里的凉水", sentence: "Store the fresh milk in the fridge to keep it cold.", sentenceTranslation: "把鲜奶存放在冰箱里使它保鲜。" },
      { id: "w6-6", word: "kettle", translation: "水壶", phrase: "a stainless electric boiling kettle", phraseTranslation: "一个不锈钢电烧水壶", sentence: "The red tea kettle is whistling loudly on the gas stove.", sentenceTranslation: "红色茶壶正在炉火上发出清脆的鸣笛声。" }
    ]
  },
  {
    groupIndex: 6,
    lessonIndex: 4,
    lessonId: "g6-l4",
    title: "干净每一天 (Squeaky Clean House)",
    words: [
      { id: "w6-7", word: "broom", translation: "扫帚", phrase: "sweep with a wooden broom", phraseTranslation: "用木扫帚清扫", sentence: "Use the broom to sweep tidy the kitchen floor tiles.", sentenceTranslation: "用扫帚把厨房的地砖扫干净。" },
      { id: "w6-8", word: "mirror", translation: "镜子", phrase: "a large bathroom oval mirror", phraseTranslation: "浴室一整块椭圆形大镜子", sentence: "He smiled and looked at his reflection in the mirror.", sentenceTranslation: "他笑了笑，看着他镜子里倒映的影子。" }
    ]
  },
  {
    groupIndex: 6,
    lessonIndex: 5,
    lessonId: "g6-l5",
    title: "神奇家用电器 (Smart Home Devices)",
    words: [
      { id: "w6-9", word: "heater", translation: "取暖器/加热器", phrase: "turn on the room heater", phraseTranslation: "开启室内保暖取暖架", sentence: "The old electric heater kept our family warm in winter.", sentenceTranslation: "旧电取暖器让我们一家在冬天保持暖洋洋的。" },
      { id: "w6-10", word: "toaster", translation: "烤面包机", phrase: "a dual-slice metallic toaster", phraseTranslation: "一台双片金属烤面包机", sentence: "Put the two slices of wheat bread into the smart toaster.", sentenceTranslation: "把切片全麦面包放进烤面包机里。" }
    ]
  },

  // GROUP 7
  {
    groupIndex: 7,
    lessonIndex: 1,
    lessonId: "g7-l1",
    title: "炫酷科技生活 (Cool Daily Gadgets)",
    words: [
      { id: "w7-1", word: "laptop", translation: "笔记本电脑", phrase: "a lightweight dynamic laptop", phraseTranslation: "一台轻巧便携的笔电", sentence: "I do my creative programming homework on my new laptop.", sentenceTranslation: "我在我的新笔记本电脑上做创意编程作业。" },
      { id: "w7-2", word: "camera", translation: "相机", phrase: "a retro film digital camera", phraseTranslation: "一部复古胶卷数码相机", sentence: "He captured beautiful travel landscapes with his lens camera.", sentenceTranslation: "他用变焦相机捕捉旅途中极美的风景。" }
    ]
  },
  {
    groupIndex: 7,
    lessonIndex: 2,
    lessonId: "g7-l2",
    title: "奇妙因特网 (Dynamic Cyberspace)",
    words: [
      { id: "w7-3", word: "website", translation: "网站", phrase: "an educational vocab website", phraseTranslation: "一个互动词汇学习网站", sentence: "Bookmark this website to practice standard English pronunciation.", sentenceTranslation: "把这个网站加入书签，用来练习地道的英语发音。" },
      { id: "w7-4", word: "message", translation: "消息/简讯", phrase: "send a quick instant message", phraseTranslation: "发送一条急速即时消息", sentence: "She received a sweet congratulatory message from her peers.", sentenceTranslation: "她收到了同行发来的一封甜美的祝贺短信。" }
    ]
  },
  {
    groupIndex: 7,
    lessonIndex: 3,
    lessonId: "g7-l3",
    title: "便捷都市出行 (Urban Transportation)",
    words: [
      { id: "w7-5", word: "subway", translation: "地铁", phrase: "ride the rapid underground subway", phraseTranslation: "乘坐飞速的地下铁", sentence: "Riding the underground subway helps us beat office traffic.", sentenceTranslation: "搭乘地下铁帮助我们避开繁忙路段。" },
      { id: "w7-6", word: "bicycle", translation: "自行车", phrase: "pedal a shiny blue bicycle", phraseTranslation: "蹬一辆崭新亮丽的自力车", sentence: "Riding her bicycle in the park is her favorite habit.", sentenceTranslation: "骑自行车逛公园是她最喜欢的习惯。" }
    ]
  },
  {
    groupIndex: 7,
    lessonIndex: 4,
    lessonId: "g7-l4",
    title: "繁华城市角落 (Urban Hub & Buildings)",
    words: [
      { id: "w7-7", word: "library", translation: "图书馆", phrase: "a quiet multi-floor public library", phraseTranslation: "一座安静的多层公立图书馆", sentence: "The public library provides thousands of historical storybooks.", sentenceTranslation: "公立图书馆提供成千上万本历史故事书。" },
      { id: "w7-8", word: "museum", translation: "博物馆", phrase: "explore a dinosaur display museum", phraseTranslation: "探秘一间恐龙模型陈列馆", sentence: "We saw prehistorical giant fossils at the science museum.", sentenceTranslation: "我们在自然科学博物馆看到了史前巨型化石。" }
    ]
  },
  {
    groupIndex: 7,
    lessonIndex: 5,
    lessonId: "g7-l5",
    title: "令人敬佩的职业 (Inspiring Professions)",
    words: [
      { id: "w7-9", word: "doctor", translation: "医生", phrase: "a caring pediatric doctor", phraseTranslation: "一位细心的儿科医生", sentence: "The kind doctor checked the little helper's soft throat.", sentenceTranslation: "和蔼的医生检查了小助手柔弱的喉咙。" },
      { id: "w7-10", word: "pilot", translation: "飞行员", phrase: "a brave airline cargo pilot", phraseTranslation: "一位勇敢的客货机机长", sentence: "An skilled airline pilot must possess crisp fast thinking.", sentenceTranslation: "一位出色的飞行员必须拥有清醒敏捷的思想。" }
    ]
  },

  // GROUP 8
  {
    groupIndex: 8,
    lessonIndex: 1,
    lessonId: "g8-l1",
    title: "舞台表演艺术 (Dazzling Stage Shows)",
    words: [
      { id: "w8-1", word: "concert", translation: "音乐会", phrase: "an outdoor jazz summer concert", phraseTranslation: "一场室外夏日爵士音乐会", sentence: "Our parents booked frontline tickets for the violin concert.", sentenceTranslation: "我父母订了小提琴音乐会的前排座位。" },
      { id: "w8-2", word: "theater", translation: "剧院/电影院", phrase: "a retro classic movie theater", phraseTranslation: "一家复古电影院", sentence: "The historic theater auditorium was packed with children.", sentenceTranslation: "那座斑驳老剧院的大厅里挤满了前来看剧的孩子。" }
    ]
  },
  {
    groupIndex: 8,
    lessonIndex: 2,
    lessonId: "g8-l2",
    title: "缤纷绘画世界 (Aesthetic Canvas Painting)",
    words: [
      { id: "w8-3", word: "canvas", translation: "画布", phrase: "oil paints on blank canvas", phraseTranslation: "空白画布上的油墨彩绘", sentence: "The creative girl painted a brilliant rainbow on her canvas.", sentenceTranslation: "有创意的女孩在画布上绘出了一道绚烂夺目的彩虹。" },
      { id: "w8-4", word: "brush", translation: "画笔/刷子", phrase: "a fine pointed dynamic brush", phraseTranslation: "一支精细尖顶的尼龙画笔", sentence: "Clean the wet brush with clean warm soapy water.", sentenceTranslation: "用温和的肥皂水清洗湿漉漉的画笔。" }
    ]
  },
  {
    groupIndex: 8,
    lessonIndex: 3,
    lessonId: "g8-l3",
    title: "棋类益智对决 (Mind-Bending Boardgames)",
    words: [
      { id: "w8-5", word: "chess", translation: "国际象棋", phrase: "play a smart round of chess", phraseTranslation: "博弈一盘高深莫测的飞棋", sentence: "Playing chess develops kid logical and tactical skills.", sentenceTranslation: "下国际象棋能培养小孩子的逻辑及眼界战术。" },
      { id: "w8-6", word: "puzzle", translation: "谜题/拼图", phrase: "solve a thousand-piece puzzle", phraseTranslation: "解开一幅千片大拼图", sentence: "We assembled the thousand-piece cardboard sky puzzle together.", sentenceTranslation: "我们合力拼好了那一块一千张纸板的绚美天空拼图。" }
    ]
  },
  {
    groupIndex: 8,
    lessonIndex: 4,
    lessonId: "g8-l4",
    title: "书香满屋 (Fascinating Story Genres)",
    words: [
      { id: "w8-7", word: "novel", translation: "小说", phrase: "a sci-fi thick adventure novel", phraseTranslation: "一本沉重科幻题材小说", sentence: "He is completely absorbed in an amazing space cadet novel.", sentenceTranslation: "他完全沉浸在一本奇妙的太空护卫队冒险小说中。" },
      { id: "w8-8", word: "poetry", translation: "诗歌", phrase: "recite a short beautiful poetry", phraseTranslation: "背诵一首简短优美的诗歌", sentence: "We read classic English poetry in our morning class.", sentenceTranslation: "我们在早课上朗读经典的英文诗篇。" }
    ]
  },
  {
    groupIndex: 8,
    lessonIndex: 5,
    lessonId: "g8-l5",
    title: "户外野营之夜 (Starry Camping Night)",
    words: [
      { id: "w8-9", word: "lantern", translation: "灯笼/手提提灯", phrase: "a bright burning camp lantern", phraseTranslation: "一盏发光透亮的野营提灯", sentence: "The bright solar lantern lit up our night forest paths.", sentenceTranslation: "明亮的太阳能提灯照亮了我们森林夜路。" },
      { id: "w8-10", word: "tent", translation: "帐篷", phrase: "set up a waterproof big tent", phraseTranslation: "搭建一顶防雨的双层大帐篷", sentence: "We pitched our camping tent beneath the bright twinkling sky.", sentenceTranslation: "我们在闪亮的小星星天空下搭起了帐篷。" }
    ]
  },

  // GROUP 9
  {
    groupIndex: 9,
    lessonIndex: 1,
    lessonId: "g9-l1",
    title: "医院健康守护 (In Trusting Hands)",
    words: [
      { id: "w9-1", word: "nurse", translation: "护士", phrase: "a patient smiling clinical nurse", phraseTranslation: "一位微笑耐心的临床护士", sentence: "The friendly nurse measured my body temp gently.", sentenceTranslation: "亲切的护士轻声细语地量了我的体温。" },
      { id: "w9-2", word: "clinic", translation: "诊所", phrase: "a nearby community smart clinic", phraseTranslation: "一家附近的社区保健诊所", sentence: "Our community clinic provides annual health checkups.", sentenceTranslation: "我们的社区诊所提供一年一度的成长健康检查。" }
    ]
  },
  {
    groupIndex: 9,
    lessonIndex: 2,
    lessonId: "g9-l2",
    title: "健康好习惯 (Healthy Daily Routines)",
    words: [
      { id: "w9-3", word: "vitamin", translation: "维生素", phrase: "tasty orange vitamin gummies", phraseTranslation: "美味香橙维生素咀嚼软糖", sentence: "Vitamin C helps the immune frame fight standard colds.", sentenceTranslation: "维生素C能帮助我们的免疫系统抵抗感冒。" },
      { id: "w9-4", word: "hygiene", translation: "卫生", phrase: "practicing prime health hygiene", phraseTranslation: "坚守健康和个人卫生", sentence: "Good hand hygiene protects you against sneaky seasonal germs.", sentenceTranslation: "好洗手卫生防范隐藏的季节性传染病菌。" }
    ]
  },
  {
    groupIndex: 9,
    lessonIndex: 3,
    lessonId: "g9-l3",
    title: "超级运动员装备 (Sports Gear)",
    words: [
      { id: "w9-5", word: "helmet", translation: "头盔", phrase: "a sturdy protective skate helmet", phraseTranslation: "一顶坚实的运动防护安全帽", sentence: "Always snap put on your helmet when riding a bike.", sentenceTranslation: "骑单车时一定要戴上稳扣式安全头盔。" },
      { id: "w9-6", word: "sneaker", translation: "运动鞋", phrase: "comfy mesh dynamic running sneakers", phraseTranslation: "舒服透气的轻巧运动慢跑鞋", sentence: "I laced up my running sneakers for the track relay.", sentenceTranslation: "我系紧了我的跑鞋带，准备参加接力赛。" }
    ]
  },
  {
    groupIndex: 9,
    lessonIndex: 4,
    lessonId: "g9-l4",
    title: "身体的小感冒 (Seasonal Tiny Ailments)",
    words: [
      { id: "w9-7", word: "headache", translation: "头痛", phrase: "suffer a painful heavy headache", phraseTranslation: "感到一阵隐隐的额头作痛", sentence: "Staring continuously at monitors might spark a dry headache.", sentenceTranslation: "长时间盯着耀眼的电脑屏幕可能会导致头疼。" },
      { id: "w9-8", word: "cough", translation: "咳嗽", phrase: "a persistent dry tickling cough", phraseTranslation: "一阵不断持续的干咳嗓哑", sentence: "Please cover your mouth when you let out a dry cough.", sentenceTranslation: "当咳嗽时请掩住嘴巴，讲究礼仪。" }
    ]
  },
  {
    groupIndex: 9,
    lessonIndex: 5,
    lessonId: "g9-l5",
    title: "营养均衡食谱 (Nutritious Power Food)",
    words: [
      { id: "w9-9", word: "protein", translation: "蛋白质", phrase: "high-quality rich egg protein", phraseTranslation: "富含丰富能量的蛋奶优质蛋白", sentence: "Mashed boiled beans are filled with plant protein power.", sentenceTranslation: "香碎煮扁豆里面富含植物蛋白质力量。" },
      { id: "w9-10", word: "calcium", translation: "钙质", phrase: "milk rich in natural calcium", phraseTranslation: "富含钙质的脱脂纯牛奶", sentence: "Dairy milk packs dense calcium to bolster growing bones.", sentenceTranslation: "牛奶含有充足的天然钙质，能够强固儿童发育的骨骼。" }
    ]
  },

  // GROUP 10
  {
    groupIndex: 10,
    lessonIndex: 1,
    lessonId: "g10-l1",
    title: "整理旅行皮箱 (Pack Smart Suitcase)",
    words: [
      { id: "w10-1", word: "luggage", translation: "行李箱/包", phrase: "rolling a dynamic blue luggage", phraseTranslation: "提拉蓝色的滑轮行李箱", sentence: "We safely loaded our travel luggage into the taxi trunk.", sentenceTranslation: "我们把旅行行李装进出租车后尾箱里。" },
      { id: "w10-2", word: "passport", translation: "护照", phrase: "a valid global travel passport", phraseTranslation: "一份出入境多国护照证件", sentence: "Keep your travel passport in a secure, reachable zip pocket.", sentenceTranslation: "把你的国际护照放在安全拿取的小口袋里。" }
    ]
  },
  {
    groupIndex: 10,
    lessonIndex: 2,
    lessonId: "g10-l2",
    title: "惬意酒店入住 (Checking In Warmth)",
    words: [
      { id: "w10-3", word: "hotel", translation: "酒店/旅馆", phrase: "a seaside scenic resort hotel", phraseTranslation: "一家靠海的海景度宿度假酒店", sentence: "Our cozy hotel room overlooks the beautiful golden sand.", sentenceTranslation: "我们舒适的宾馆正对面就是漂亮的金色沙滩。" },
      { id: "w10-4", word: "lobby", translation: "大堂/前厅", phrase: "a spacious bright marble lobby", phraseTranslation: "一座高旷通亮的大理石大堂", sentence: "Meet your guide down near the hotel dynamic lobby desk.", sentenceTranslation: "今天在酒店宽敞明亮的前台大厅和导游会合。" }
    ]
  },
  {
    groupIndex: 10,
    lessonIndex: 3,
    lessonId: "g10-l3",
    title: "手持指南针与方略 (Compass & Navigation)",
    words: [
      { id: "w10-5", word: "compass", translation: "指南针", phrase: "a shiny magnetic metal compass", phraseTranslation: "一个磁性指针黄铜罗盘", sentence: "The physical compass needle points firmly toward the north polar.", sentenceTranslation: "指南针上的磁针始终精确地偏向北方。" },
      { id: "w10-6", word: "map", translation: "地图", phrase: "a detailed city folding map", phraseTranslation: "折叠式的城市街道详细地图", sentence: "We spread the paper map on the table to mark our spot.", sentenceTranslation: "我们在桌面上摊开旧纸质地图来标注目的地。" }
    ]
  },
  {
    groupIndex: 10,
    lessonIndex: 4,
    lessonId: "g10-l4",
    title: "世界历史古迹 (Ancient World Heritage)",
    words: [
      { id: "w10-7", word: "palace", translation: "宫殿/皇宫", phrase: "a royal golden stone palace", phraseTranslation: "一座金碧辉煌的皇家石砌宫殿", sentence: "The dynamic royal palace has high walls and beautiful gardens.", sentenceTranslation: "那座皇家宫殿有高耸的外墙和如梦如幻的花园。" },
      { id: "w10-8", word: "statue", translation: "雕像/塑像", phrase: "a colossal marble Greek statue", phraseTranslation: "一座巨型的希腊大理石雕刻像", sentence: "They raised a bronze statue to honor the great scientist.", sentenceTranslation: "人们铸造了一尊雕像，来纪念这位伟大的科学家。" }
    ]
  },
  {
    groupIndex: 10,
    lessonIndex: 5,
    lessonId: "g10-l5",
    title: "野外生火生存 (Wilderness Active Survivals)",
    words: [
      { id: "w10-9", word: "canteen", translation: "便携水壶", phrase: "a metal military thermal canteen", phraseTranslation: "一只金属军用水壶/便携式水壶", sentence: "He quenched his deep thirst from his warm camel canteen.", sentenceTranslation: "他喝着水壶里的温水，消除了焦干的口渴。" },
      { id: "w10-10", word: "flashlight", translation: "手电筒", phrase: "a high beam LED flashlight", phraseTranslation: "一支超亮LED应急强光手电筒", sentence: "Our LED flashlight beams a strong light through dark woods.", sentenceTranslation: "手电筒发出的耀眼白光穿透了黑魆魆的杉林。" }
    ]
  },

  // GROUP 11
  {
    groupIndex: 11,
    lessonIndex: 1,
    lessonId: "g11-l1",
    title: "浩瀚群星探索 (Space & Stardust Worlds)",
    words: [
      { id: "w11-1", word: "astronaut", translation: "宇航员", phrase: "a brave space walking astronaut", phraseTranslation: "一位执行舱外太空步履的宇航员", sentence: "The expert astronaut stepped out onto the rocky grey moon.", sentenceTranslation: "威武的宇航员稳健地跨上灰褐色的月球表面。" },
      { id: "w11-2", word: "rocket", translation: "火箭", phrase: "a titanium high speed rocket", phraseTranslation: "一枚钛合金高速航天载人火箭", sentence: "The multi-stage rocket launched safely toward state orbit.", sentenceTranslation: "多级运送火箭向着近地轨道稳步升起。" }
    ]
  },
  {
    groupIndex: 11,
    lessonIndex: 2,
    lessonId: "g11-l2",
    title: "未来梦想蓝图 (Future Career Horizons)",
    words: [
      { id: "w11-3", word: "inventor", translation: "发明家", phrase: "a brilliant solar-tech inventor", phraseTranslation: "一位才华绝伦的太阳能科技发明家", sentence: "The young inventor built a clean auto-clean floor machine.", sentenceTranslation: "这位年轻的发明家造出了一台自清洁扫地机。" },
      { id: "w11-4", word: "architect", translation: "建筑师", phrase: "a visionary city vertical architect", phraseTranslation: "一位富有远见的楼宇垂直森林建筑师", sentence: "The modern architect designed a forest-covered skyscraper.", sentenceTranslation: "现代建筑师规划设计了一座爬满大树的摩天环保大厦。" }
    ]
  },
  {
    groupIndex: 11,
    lessonIndex: 3,
    lessonId: "g11-l3",
    title: "爱护美丽的地球 (Environmental Care Plans)",
    words: [
      { id: "w11-5", word: "pollution", translation: "污染", phrase: "combat hazardous plastic pollution", phraseTranslation: "坚决消灭海洋有害塑料污染", sentence: "Planting tall trees is a direct way to cure toxic heavy pollution.", sentenceTranslation: "多植树能够非常直接地对抗重度空气污染问题。" },
      { id: "w11-6", word: "recycle", translation: "循环回收", phrase: "how to sorting and recycle paper", phraseTranslation: "如何给纸张进行分类和回收循环", sentence: "We must sort plastic trash and recycle glass bottle products properly.", sentenceTranslation: "我们必须把生活中的垃圾细致分类并回收废弃玻璃瓶。" }
    ]
  },
  {
    groupIndex: 11,
    lessonIndex: 4,
    lessonId: "g11-l4",
    title: "人类高光创想 (Great Human Inventions)",
    words: [
      { id: "w11-7", word: "electricity", translation: "电/电力", phrase: "clean renewable green electricity", phraseTranslation: "纯净环保可再生的风光洁净电力", sentence: "Our modern lives rely heavily on steady, stable electricity.", sentenceTranslation: "我们现代的生活极度依赖稳定可靠的公共电力输电网。" },
      { id: "w11-8", word: "telescope", translation: "望远镜", phrase: "a powerful observatory night telescope", phraseTranslation: "天文台一架超大口径深空反射式望远镜", sentence: "Through the giant telescope, we can peer at gaseous rings on Saturn.", sentenceTranslation: "大口径望远镜中，土星那亮丽的气态星环清晰可见。" }
    ]
  },
  {
    groupIndex: 11,
    lessonIndex: 5,
    lessonId: "g11-l5",
    title: "星际友好交手 (Stars Communication Plans)",
    words: [
      { id: "w11-9", word: "satellite", translation: "卫星", phrase: "a solar communication satellite", phraseTranslation: "一颗太阳能板通信中继卫星", sentence: "The smart weather satellite beams storm maps to ground docks.", sentenceTranslation: "高空卫星把台风云图信息源源不断发给气象站后台。" },
      { id: "w11-10", word: "peace", translation: "和平", phrase: "cooperating in pure harmony and peace", phraseTranslation: "在纯粹的和睦与安宁中携手合作", sentence: "The children of different continents sung for worldwide peace.", sentenceTranslation: "不同大洲的孩子们聚集在一起真诚吟唱，祈祷人类世代和平。" }
    ]
  }
];
