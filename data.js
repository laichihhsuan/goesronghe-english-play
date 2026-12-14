// =========================================================================
// Wonder World 1–8 特教班英語互動課程資料集（100% 離線可用，無須 fetch）
// 依據苗栗縣 114 學年度康軒版 Wonder World 1–8 課程計畫編製
// 適用對象：集中式特教班（自閉症、智能障礙、腦性麻痺；中、重、極重度）
// =========================================================================
window.WW_CURRICULUM = {
  categories: [
    { id: "numbers", icon: "🔢", label: "數字與時間" },
    { id: "feelings", icon: "😊", label: "情緒與身體" },
    { id: "toys_items", icon: "🧸", label: "玩具、文具與物品" },
    { id: "colors_weather", icon: "🌈", label: "顏色與天氣" },
    { id: "animals", icon: "🐾", label: "動物世界" },
    { id: "actions", icon: "🏃", label: "動作與日常作息" },
    { id: "family_jobs", icon: "👨‍👩‍👧‍👦", label: "家人與職業" },
    { id: "food_drinks", icon: "🍎", label: "食物、水果與飲料" },
    { id: "places_transport", icon: "🚌", label: "居家、地點與交通" },
    { id: "school_days", icon: "📚", label: "星期、科目與衣物" },
    { id: "world_festivals", icon: "🎉", label: "國家與節慶文化" }
  ],

  books: [
    // =====================================================================
    // Wonder World 1 (三年級上學期)
    // =====================================================================
    {
      id: "ww1",
      code: "三年級上學期",
      grade: "三年級上學期",
      title: "三年級上學期",
      shortTitle: "三年級上學期",
      icon: "📘",
      color: "#2563EB",
      softBg: "#EFF6FF",
      summary: "數字 1–10、情緒感受、玩具、顏色、聖誕節",
      units: [
        {
          id: "ww1_gr",
          title: "Get Ready：數字 1–5",
          theme: "數字啟蒙與自我介紹",
          aac: {
            type: "builder",
            promptEn: "How old are you?",
            promptZh: "你幾歲？點一張數字卡說說看",
            template: (c) => (c.word === "one" ? "I'm one year old." : `I'm ${c.word} years old.`)
          },
          dailyPhrases: [
            { en: "Hello!", zh: "你好！", emoji: "👋", bg: "#DBEAFE" },
            { en: "What's this?", zh: "這是什麼？", emoji: "❓", bg: "#FEF3C7" },
            { en: "Good job!", zh: "做得好！", emoji: "👍", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww1_one", word: "one", zh: "一 (1)", emoji: "1️⃣", bg: "#DBEAFE", category: "numbers", pic: "ww1/pic/one.jpg", wordCard: "ww1/word/one.jpg", phraseEn: "It's number one.", phraseZh: "這是數字一。" },
            { id: "ww1_two", word: "two", zh: "二 (2)", emoji: "2️⃣", bg: "#E0E7FF", category: "numbers", pic: "ww1/pic/two.jpg", wordCard: "ww1/word/two.jpg", phraseEn: "It's number two.", phraseZh: "這是數字二。" },
            { id: "ww1_three", word: "three", zh: "三 (3)", emoji: "3️⃣", bg: "#FCE7F3", category: "numbers", pic: "ww1/pic/three.jpg", wordCard: "ww1/word/three.jpg", phraseEn: "It's number three.", phraseZh: "這是數字三。" },
            { id: "ww1_four", word: "four", zh: "四 (4)", emoji: "4️⃣", bg: "#DCFCE7", category: "numbers", pic: "ww1/pic/four.jpg", wordCard: "ww1/word/four.jpg", phraseEn: "It's number four.", phraseZh: "這是數字四。" },
            { id: "ww1_five", word: "five", zh: "五 (5)", emoji: "5️⃣", bg: "#FEF3C7", category: "numbers", pic: "ww1/pic/five.jpg", wordCard: "ww1/word/five.jpg", phraseEn: "It's number five.", phraseZh: "這是數字五。" }
          ]
        },
        {
          id: "ww1_u1",
          title: "Unit 1：The Birthday Party（數字 6–10）",
          theme: "生日派對與詢問年齡",
          aac: {
            type: "builder",
            promptEn: "How old are you?",
            promptZh: "你幾歲？點一張數字卡回答",
            template: (c) => `I'm ${c.word} years old.`
          },
          dailyPhrases: [
            { en: "Happy birthday!", zh: "生日快樂！", emoji: "🎂", bg: "#FCE7F3" },
            { en: "Thank you!", zh: "謝謝你！", emoji: "🙏", bg: "#DCFCE7" },
            { en: "How old are you?", zh: "你幾歲？", emoji: "🎈", bg: "#DBEAFE" }
          ],
          cards: [
            { id: "ww1_six", word: "six", zh: "六 (6)", emoji: "6️⃣", bg: "#DBEAFE", category: "numbers", pic: "ww1/pic/six.jpg", wordCard: "ww1/word/six.jpg", phraseEn: "I'm six years old.", phraseZh: "我六歲。" },
            { id: "ww1_seven", word: "seven", zh: "七 (7)", emoji: "7️⃣", bg: "#E0E7FF", category: "numbers", pic: "ww1/pic/seven.jpg", wordCard: "ww1/word/seven.jpg", phraseEn: "I'm seven years old.", phraseZh: "我七歲。" },
            { id: "ww1_eight", word: "eight", zh: "八 (8)", emoji: "8️⃣", bg: "#FCE7F3", category: "numbers", pic: "ww1/pic/eight.jpg", wordCard: "ww1/word/eight.jpg", phraseEn: "I'm eight years old.", phraseZh: "我八歲。" },
            { id: "ww1_nine", word: "nine", zh: "九 (9)", emoji: "9️⃣", bg: "#DCFCE7", category: "numbers", pic: "ww1/pic/nine.jpg", wordCard: "ww1/word/nine.jpg", phraseEn: "I'm nine years old.", phraseZh: "我九歲。" },
            { id: "ww1_ten", word: "ten", zh: "十 (10)", emoji: "🔟", bg: "#FEF3C7", category: "numbers", pic: "ww1/pic/ten.jpg", wordCard: "ww1/word/ten.jpg", phraseEn: "I'm ten years old.", phraseZh: "我十歲。" }
          ]
        },
        {
          id: "ww1_u2",
          title: "Unit 2：Poor Kevin（情緒感受）",
          theme: "表達情緒與生理需求",
          aac: {
            type: "yesno",
            questionFn: (c) => `Are you ${c.word}?`,
            questionZhFn: (c) => `你現在覺得「${c.zh}」嗎？`,
            yesText: "Yes, I am.",
            yesZh: "是的，我是",
            noText: "No, I'm not.",
            noZh: "不是"
          },
          dailyPhrases: [
            { en: "Are you OK?", zh: "你還好嗎？", emoji: "💛", bg: "#FEF3C7" },
            { en: "Here you are.", zh: "給你。", emoji: "🤲", bg: "#DCFCE7" },
            { en: "Let me help you.", zh: "讓我幫你。", emoji: "🤝", bg: "#DBEAFE" },
            { en: "Ouch!", zh: "哎呀！好痛！", emoji: "🤕", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww1_happy", word: "happy", zh: "開心的", emoji: "😄", bg: "#FEF9C3", category: "feelings", pic: "ww1/pic/happy.jpg", wordCard: "ww1/word/happy.jpg", phraseEn: "I'm happy.", phraseZh: "我很開心。" },
            { id: "ww1_sad", word: "sad", zh: "難過的", emoji: "😢", bg: "#DBEAFE", category: "feelings", pic: "ww1/pic/sad.jpg", wordCard: "ww1/word/sad.jpg", phraseEn: "I'm sad.", phraseZh: "我好難過。" },
            { id: "ww1_angry", word: "angry", zh: "生氣的", emoji: "😠", bg: "#FEE2E2", category: "feelings", pic: "ww1/pic/angry.jpg", wordCard: "ww1/word/angry.jpg", phraseEn: "I'm angry.", phraseZh: "我很生氣。" },
            { id: "ww1_hungry", word: "hungry", zh: "肚子餓的", emoji: "🍽️", bg: "#FFEDD5", category: "feelings", pic: "ww1/pic/hungry.jpg", wordCard: "ww1/word/hungry.jpg", phraseEn: "I'm hungry.", phraseZh: "我肚子餓了。" },
            { id: "ww1_thirsty", word: "thirsty", zh: "口渴的", emoji: "🥤", bg: "#E0F2FE", category: "feelings", pic: "ww1/pic/thirsty.jpg", wordCard: "ww1/word/thirsty.jpg", phraseEn: "I'm thirsty.", phraseZh: "我口渴了。" }
          ]
        },
        {
          id: "ww1_u3",
          title: "Unit 3：At B&J's Toys（玩具）",
          theme: "常見玩具名稱與道歉禮貌",
          aac: {
            type: "builder",
            promptEn: "What's this?",
            promptZh: "這是什麼？點一張玩具圖卡回答",
            template: (c) => `It's a ${c.word}.`
          },
          dailyPhrases: [
            { en: "Come here.", zh: "過來這裡。", emoji: "👉", bg: "#DBEAFE" },
            { en: "I'm sorry.", zh: "對不起。", emoji: "🙇", bg: "#FEF3C7" },
            { en: "It's OK.", zh: "沒關係。", emoji: "😊", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww1_ball", word: "ball", zh: "球", emoji: "⚽", bg: "#DCFCE7", category: "toys_items", pic: "ww1/pic/ball.jpg", wordCard: "ww1/word/ball.jpg", phraseEn: "It's a ball.", phraseZh: "這是一顆球。" },
            { id: "ww1_car", word: "car", zh: "玩具車", emoji: "🚗", bg: "#FEE2E2", category: "toys_items", pic: "ww1/pic/car.jpg", wordCard: "ww1/word/car.jpg", phraseEn: "It's a car.", phraseZh: "這是一台車。" },
            { id: "ww1_doll", word: "doll", zh: "洋娃娃", emoji: "🪆", bg: "#FCE7F3", category: "toys_items", pic: "ww1/pic/doll.jpg", wordCard: "ww1/word/doll.jpg", phraseEn: "It's a doll.", phraseZh: "這是一個洋娃娃。" },
            { id: "ww1_kite", word: "kite", zh: "風箏", emoji: "🪁", bg: "#E0F2FE", category: "toys_items", pic: "ww1/pic/kite.jpg", wordCard: "ww1/word/kite.jpg", phraseEn: "It's a kite.", phraseZh: "這是一個風箏。" },
            { id: "ww1_robot", word: "robot", zh: "機器人", emoji: "🤖", bg: "#E0E7FF", category: "toys_items", pic: "ww1/pic/robot.jpg", wordCard: "ww1/word/robot.jpg", phraseEn: "It's a robot.", phraseZh: "這是一個機器人。" },
            { id: "ww1_yoyo", word: "yo-yo", zh: "溜溜球", emoji: "🪀", bg: "#FEF3C7", category: "toys_items", pic: "ww1/pic/yo-yo.jpg", wordCard: "ww1/word/yo-yo.jpg", phraseEn: "It's a yo-yo.", phraseZh: "這是一個溜溜球。" }
          ]
        },
        {
          id: "ww1_u4",
          title: "Unit 4：Baby Dragon's Gift（顏色）",
          theme: "辨識常見顏色與鼓勵用語",
          aac: {
            type: "builder",
            promptEn: "What color is it?",
            promptZh: "這是什麼顏色？點一個顏色回答",
            template: (c) => `It's ${c.word}.`
          },
          dailyPhrases: [
            { en: "Try again.", zh: "再試一次。", emoji: "💪", bg: "#FEF3C7" },
            { en: "Good job!", zh: "你好棒！", emoji: "🌟", bg: "#DCFCE7" },
            { en: "What color is it?", zh: "這是什麼顏色？", emoji: "🎨", bg: "#FCE7F3" }
          ],
          cards: [
            { id: "ww1_red", word: "red", zh: "紅色", emoji: "🔴", bg: "#FEE2E2", category: "colors_weather", pic: "ww1/pic/red.jpg", wordCard: "ww1/word/red.jpg", phraseEn: "It's red.", phraseZh: "這是紅色。" },
            { id: "ww1_blue", word: "blue", zh: "藍色", emoji: "🔵", bg: "#DBEAFE", category: "colors_weather", pic: "ww1/pic/blue.jpg", wordCard: "ww1/word/blue.jpg", phraseEn: "It's blue.", phraseZh: "這是藍色。" },
            { id: "ww1_yellow", word: "yellow", zh: "黃色", emoji: "🟡", bg: "#FEF9C3", category: "colors_weather", pic: "ww1/pic/yellow.jpg", wordCard: "ww1/word/yellow.jpg", phraseEn: "It's yellow.", phraseZh: "這是黃色。" },
            { id: "ww1_green", word: "green", zh: "綠色", emoji: "🟢", bg: "#DCFCE7", category: "colors_weather", pic: "ww1/pic/green.jpg", wordCard: "ww1/word/green.jpg", phraseEn: "It's green.", phraseZh: "這是綠色。" },
            { id: "ww1_pink", word: "pink", zh: "粉紅色", emoji: "🩷", bg: "#FCE7F3", category: "colors_weather", pic: "ww1/pic/pink.jpg", wordCard: "ww1/word/pink.jpg", phraseEn: "It's pink.", phraseZh: "這是粉紅色。" },
            { id: "ww1_purple", word: "purple", zh: "紫色", emoji: "🟣", bg: "#F3E8FF", category: "colors_weather", pic: "ww1/pic/purple.jpg", wordCard: "ww1/word/purple.jpg", phraseEn: "It's purple.", phraseZh: "這是紫色。" }
          ]
        },
        {
          id: "ww1_c",
          title: "Culture：Merry Christmas!（聖誕節）",
          theme: "聖誕節單字與祝福",
          aac: {
            type: "builder",
            promptEn: "Merry Christmas! What's this?",
            promptZh: "聖誕節快樂！點一張圖卡說說看",
            template: (c) => (c.word === "Santa Claus" ? "It's Santa Claus." : `It's a ${c.word}.`)
          },
          dailyPhrases: [
            { en: "Merry Christmas!", zh: "聖誕快樂！", emoji: "🎄", bg: "#DCFCE7" },
            { en: "Here is a gift for you.", zh: "這是送你的禮物。", emoji: "🎁", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww1_tree", word: "Christmas tree", zh: "聖誕樹", emoji: "🎄", bg: "#DCFCE7", category: "world_festivals", pic: "ww1/pic/christmas_tree.jpg", wordCard: "ww1/word/christmas_tree.jpg", phraseEn: "It's a Christmas tree.", phraseZh: "這是一棵聖誕樹。" },
            { id: "ww1_santa", word: "Santa Claus", zh: "聖誕老公公", emoji: "🎅", bg: "#FEE2E2", category: "world_festivals", pic: "ww1/pic/santa_claus.jpg", wordCard: "ww1/word/santa_claus.jpg", phraseEn: "It's Santa Claus.", phraseZh: "這是聖誕老公公。" },
            { id: "ww1_snowman", word: "snowman", zh: "雪人", emoji: "⛄", bg: "#E0F2FE", category: "world_festivals", pic: "ww1/pic/snowman.jpg", wordCard: "ww1/word/snowman.jpg", phraseEn: "It's a snowman.", phraseZh: "這是一個雪人。" },
            { id: "ww1_star", word: "star", zh: "星星", emoji: "⭐", bg: "#FEF9C3", category: "world_festivals", pic: "ww1/pic/star.jpg", wordCard: "ww1/word/star.jpg", phraseEn: "It's a star.", phraseZh: "這是一顆星星。" },
            { id: "ww1_stocking", word: "stocking", zh: "聖誕襪", emoji: "🧦", bg: "#FCE7F3", category: "world_festivals", pic: "ww1/pic/stocking.jpg", wordCard: "ww1/word/stocking.jpg", phraseEn: "It's a stocking.", phraseZh: "這是一隻聖誕襪。" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 2 (三年級下學期)
    // =====================================================================
    {
      id: "ww2",
      code: "三年級下學期",
      grade: "三年級下學期",
      title: "三年級下學期",
      shortTitle: "三年級下學期",
      icon: "📗",
      color: "#059669",
      softBg: "#ECFDF5",
      summary: "數字 11–15、動物、動作能力、家人、職業、母親節",
      units: [
        {
          id: "ww2_gr",
          title: "Get Ready：數字 11–15",
          theme: "認讀數字 11 到 15",
          aac: {
            type: "builder",
            promptEn: "What number is it?",
            promptZh: "這是數字幾？點一張數字卡說說看",
            template: (c) => `It's ${c.word}.`
          },
          dailyPhrases: [
            { en: "Let's count!", zh: "我們一起數！", emoji: "🔢", bg: "#DCFCE7" },
            { en: "Great!", zh: "太棒了！", emoji: "👏", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww2_eleven", word: "eleven", zh: "十一 (11)", emoji: "11", bg: "#DCFCE7", category: "numbers", pic: "ww2/pic/eleven.jpg", wordCard: "ww2/word/eleven.jpg", phraseEn: "It's eleven.", phraseZh: "這是十一。" },
            { id: "ww2_twelve", word: "twelve", zh: "十二 (12)", emoji: "12", bg: "#DBEAFE", category: "numbers", pic: "ww2/pic/twelve.jpg", wordCard: "ww2/word/twelve.jpg", phraseEn: "It's twelve.", phraseZh: "這是十二。" },
            { id: "ww2_thirteen", word: "thirteen", zh: "十三 (13)", emoji: "13", bg: "#F3E8FF", category: "numbers", pic: "ww2/pic/thirteen.jpg", wordCard: "ww2/word/thirteen.jpg", phraseEn: "It's thirteen.", phraseZh: "這是十三。" },
            { id: "ww2_fourteen", word: "fourteen", zh: "十四 (14)", emoji: "14", bg: "#FFEDD5", category: "numbers", pic: "ww2/pic/fourteen.jpg", wordCard: "ww2/word/fourteen.jpg", phraseEn: "It's fourteen.", phraseZh: "這是十四。" },
            { id: "ww2_fifteen", word: "fifteen", zh: "十五 (15)", emoji: "15", bg: "#FCE7F3", category: "numbers", pic: "ww2/pic/fifteen.jpg", wordCard: "ww2/word/fifteen.jpg", phraseEn: "It's fifteen.", phraseZh: "這是十五。" }
          ]
        },
        {
          id: "ww2_u1",
          title: "Unit 1：Funny Animals（常見動物）",
          theme: "動物特徵與 Yes/No 問答",
          aac: {
            type: "yesno",
            questionFn: (c) => (c.word === "ox" ? "Is it an ox?" : `Is it a ${c.word}?`),
            questionZhFn: (c) => `這是「${c.zh}」嗎？`,
            yesText: "Yes, it is.",
            yesZh: "是的，它是",
            noText: "No, it's not.",
            noZh: "不是"
          },
          dailyPhrases: [
            { en: "Is it a dog?", zh: "這是一隻狗嗎？", emoji: "🐶", bg: "#FEF3C7" },
            { en: "Yes, it is.", zh: "是的，它是。", emoji: "✅", bg: "#DCFCE7" },
            { en: "No, it's not.", zh: "不，它不是。", emoji: "❌", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww2_bird", word: "bird", zh: "小鳥", emoji: "🐦", bg: "#E0F2FE", category: "animals", pic: "ww2/pic/bird.jpg", wordCard: "ww2/word/bird.jpg", phraseEn: "It's a bird.", phraseZh: "這是一隻小鳥。" },
            { id: "ww2_cat", word: "cat", zh: "貓咪", emoji: "🐱", bg: "#FEF3C7", category: "animals", pic: "ww2/pic/cat.jpg", wordCard: "ww2/word/cat.jpg", phraseEn: "It's a cat.", phraseZh: "這是一隻貓咪。" },
            { id: "ww2_dog", word: "dog", zh: "小狗", emoji: "🐶", bg: "#FFEDD5", category: "animals", pic: "ww2/pic/dog.jpg", wordCard: "ww2/word/dog.jpg", phraseEn: "It's a dog.", phraseZh: "這是一隻小狗。" },
            { id: "ww2_frog", word: "frog", zh: "青蛙", emoji: "🐸", bg: "#DCFCE7", category: "animals", pic: "ww2/pic/frog.jpg", wordCard: "ww2/word/frog.jpg", phraseEn: "It's a frog.", phraseZh: "這是一隻青蛙。" },
            { id: "ww2_rabbit", word: "rabbit", zh: "兔子", emoji: "🐰", bg: "#FCE7F3", category: "animals", pic: "ww2/pic/rabbit.jpg", wordCard: "ww2/word/rabbit.jpg", phraseEn: "It's a rabbit.", phraseZh: "這是一隻兔子。" },
            { id: "ww2_ox", word: "ox", zh: "公牛", emoji: "🐂", bg: "#E0E7FF", category: "animals", pic: "ww2/pic/ox.jpg", wordCard: "ww2/word/ox.jpg", phraseEn: "It's an ox.", phraseZh: "這是一頭公牛。" }
          ]
        },
        {
          id: "ww2_u2",
          title: "Unit 2：Teamwork（動作能力）",
          theme: "表達自己會做的事（正向融合精神：I Can Do It!）",
          aac: {
            type: "yesno",
            questionFn: (c) => `Can you ${c.word}?`,
            questionZhFn: (c) => `你會「${c.zh}」嗎？`,
            yesText: "Yes, I can.",
            yesZh: "是的，我會",
            noText: "No, I can't.",
            noZh: "不會"
          },
          dailyPhrases: [
            { en: "I can do it!", zh: "我做得到！", emoji: "💪", bg: "#DCFCE7" },
            { en: "Yes, I can.", zh: "是的，我會。", emoji: "✅", bg: "#DBEAFE" },
            { en: "No, I can't.", zh: "不，我不會。", emoji: "🙅", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww2_dance", word: "dance", zh: "跳舞", emoji: "💃", bg: "#FCE7F3", category: "actions", pic: "ww2/pic/dance.jpg", wordCard: "ww2/word/dance.jpg", phraseEn: "I can dance.", phraseZh: "我會跳舞。" },
            { id: "ww2_draw", word: "draw", zh: "畫畫", emoji: "🎨", bg: "#FEF3C7", category: "actions", pic: "ww2/pic/draw.jpg", wordCard: "ww2/word/draw.jpg", phraseEn: "I can draw.", phraseZh: "我會畫畫。" },
            { id: "ww2_sing", word: "sing", zh: "唱歌", emoji: "🎤", bg: "#F3E8FF", category: "actions", pic: "ww2/pic/sing.jpg", wordCard: "ww2/word/sing.jpg", phraseEn: "I can sing.", phraseZh: "我會唱歌。" },
            { id: "ww2_swim", word: "swim", zh: "游泳", emoji: "🏊", bg: "#E0F2FE", category: "actions", pic: "ww2/pic/swim.jpg", wordCard: "ww2/word/swim.jpg", phraseEn: "I can swim.", phraseZh: "我會游泳。" },
            { id: "ww2_fly", word: "fly a kite", zh: "放風箏", emoji: "🪁", bg: "#DCFCE7", category: "actions", pic: "ww2/pic/fly_a_kite.jpg", wordCard: "ww2/word/fly_a_kite.jpg", phraseEn: "I can fly a kite.", phraseZh: "我會放風箏。" },
            { id: "ww2_ride", word: "ride a bike", zh: "騎腳踏車", emoji: "🚲", bg: "#FFEDD5", category: "actions", pic: "ww2/pic/ride_a_bike.jpg", wordCard: "ww2/word/ride_a_bike.jpg", phraseEn: "I can ride a bike.", phraseZh: "我會騎腳踏車。" }
          ]
        },
        {
          id: "ww2_u3",
          title: "Unit 3：The Monster Parade（家人）",
          theme: "稱呼家人與表達愛",
          aac: {
            type: "builder",
            promptEn: "Who is in your family?",
            promptZh: "點一張家人圖卡，介紹你的家人",
            template: (c) => {
              const isFemale = ["grandmother", "mother", "sister"].includes(c.word);
              return isFemale ? `She's my ${c.word}.` : `He's my ${c.word}.`;
            }
          },
          dailyPhrases: [
            { en: "I love my family.", zh: "我愛我的家人。", emoji: "❤️", bg: "#FCE7F3" },
            { en: "I love you!", zh: "我愛你！", emoji: "🥰", bg: "#FEE2E2" },
            { en: "Who is he?", zh: "他是誰？", emoji: "🙋", bg: "#DBEAFE" }
          ],
          cards: [
            { id: "ww2_grandpa", word: "grandfather", zh: "爺爺 / 外公", emoji: "👴", bg: "#E0E7FF", category: "family_jobs", pic: "ww2/pic/grandfather.jpg", wordCard: "ww2/word/grandfather.jpg", phraseEn: "He's my grandfather.", phraseZh: "他是我的爺爺。" },
            { id: "ww2_grandma", word: "grandmother", zh: "奶奶 / 外婆", emoji: "👵", bg: "#FCE7F3", category: "family_jobs", pic: "ww2/pic/grandmother.jpg", wordCard: "ww2/word/grandmother.jpg", phraseEn: "She's my grandmother.", phraseZh: "她是我的奶奶。" },
            { id: "ww2_father", word: "father", zh: "爸爸", emoji: "👨", bg: "#DBEAFE", category: "family_jobs", pic: "ww2/pic/father.jpg", wordCard: "ww2/word/father.jpg", phraseEn: "He's my father.", phraseZh: "他是我的爸爸。" },
            { id: "ww2_mother", word: "mother", zh: "媽媽", emoji: "👩", bg: "#FFEDD5", category: "family_jobs", pic: "ww2/pic/mother.jpg", wordCard: "ww2/word/mother.jpg", phraseEn: "She's my mother.", phraseZh: "她是我的媽媽。" },
            { id: "ww2_brother", word: "brother", zh: "哥哥 / 弟弟", emoji: "👦", bg: "#DCFCE7", category: "family_jobs", pic: "ww2/pic/brother.jpg", wordCard: "ww2/word/brother.jpg", phraseEn: "He's my brother.", phraseZh: "他是我的兄弟。" },
            { id: "ww2_sister", word: "sister", zh: "姊姊 / 妹妹", emoji: "👧", bg: "#FEF3C7", category: "family_jobs", pic: "ww2/pic/sister.jpg", wordCard: "ww2/word/sister.jpg", phraseEn: "She's my sister.", phraseZh: "她是我的姊妹。" }
          ]
        },
        {
          id: "ww2_u4",
          title: "Unit 4：Jello's Family（職業身分）",
          theme: "認識身邊常見職業",
          aac: {
            type: "builder",
            promptEn: "Who is he or she?",
            promptZh: "點一張職業圖卡說說看",
            template: (c) => {
              const isFemale = ["doctor", "student", "nurse"].includes(c.word);
              return isFemale ? `She's a ${c.word}.` : `He's a ${c.word}.`;
            }
          },
          dailyPhrases: [
            { en: "Is he a teacher?", zh: "他是老師嗎？", emoji: "👩‍🏫", bg: "#DBEAFE" },
            { en: "Yes, he is.", zh: "是的，他是。", emoji: "✅", bg: "#DCFCE7" },
            { en: "She's a nurse.", zh: "她是護理師。", emoji: "👩‍⚕️", bg: "#FCE7F3" }
          ],
          cards: [
            { id: "ww2_cook", word: "cook", zh: "廚師", emoji: "👨‍🍳", bg: "#FFEDD5", category: "family_jobs", pic: "ww2/pic/cook.jpg", wordCard: "ww2/word/cook.jpg", phraseEn: "He's a cook.", phraseZh: "他是一位廚師。" },
            { id: "ww2_doctor", word: "doctor", zh: "醫生", emoji: "🩺", bg: "#E0F2FE", category: "family_jobs", pic: "ww2/pic/doctor.jpg", wordCard: "ww2/word/doctor.jpg", phraseEn: "She's a doctor.", phraseZh: "她是一位醫生。" },
            { id: "ww2_nurse", word: "nurse", zh: "護理師", emoji: "👩‍⚕️", bg: "#FCE7F3", category: "family_jobs", pic: "ww2/pic/nurse.jpg", wordCard: "ww2/word/nurse.jpg", phraseEn: "She's a nurse.", phraseZh: "她是一位護理師。" },
            { id: "ww2_student", word: "student", zh: "學生", emoji: "🧑‍🎓", bg: "#DCFCE7", category: "family_jobs", pic: "ww2/pic/student.jpg", wordCard: "ww2/word/student.jpg", phraseEn: "I'm a student.", phraseZh: "我是學生。" },
            { id: "ww2_teacher", word: "teacher", zh: "老師", emoji: "👩‍🏫", bg: "#FEF3C7", category: "family_jobs", pic: "ww2/pic/teacher.jpg", wordCard: "ww2/word/teacher.jpg", phraseEn: "She's a teacher.", phraseZh: "她是老師。" }
          ]
        },
        {
          id: "ww2_c",
          title: "Culture：Mother's Day（母親節）",
          theme: "母親節感恩表達",
          aac: {
            type: "builder",
            promptEn: "Happy Mother's Day!",
            promptZh: "母親節快樂！點一張圖卡送給媽媽",
            template: (c) => `Here is a ${c.word} for you, Mom!`
          },
          dailyPhrases: [
            { en: "Happy Mother's Day!", zh: "母親節快樂！", emoji: "💐", bg: "#FCE7F3" },
            { en: "I love you, Mom!", zh: "媽媽我愛你！", emoji: "❤️", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww2_card", word: "card", zh: "卡片", emoji: "💌", bg: "#FCE7F3", category: "world_festivals", pic: "ww2/pic/card.jpg", wordCard: "ww2/word/card.jpg", phraseEn: "Here is a card for you.", phraseZh: "這是一張送你的卡片。" },
            { id: "ww2_flower", word: "flower", zh: "花朵", emoji: "🌸", bg: "#FEE2E2", category: "world_festivals", pic: "ww2/pic/flower.jpg", wordCard: "ww2/word/flower.jpg", phraseEn: "Here is a flower for you.", phraseZh: "這是一朵送你的花。" },
            { id: "ww2_gift", word: "gift", zh: "禮物", emoji: "🎁", bg: "#FEF3C7", category: "world_festivals", pic: "ww2/pic/gift.jpg", wordCard: "ww2/word/gift.jpg", phraseEn: "Here is a gift for you.", phraseZh: "這是一個送你的禮物。" },
            { id: "ww2_hug", word: "hug", zh: "擁抱", emoji: "🤗", bg: "#DCFCE7", category: "world_festivals", pic: "ww2/pic/hug.jpg", wordCard: "ww2/word/hug.jpg", phraseEn: "Give Mom a hug.", phraseZh: "給媽媽一個擁抱。" },
            { id: "ww2_kiss", word: "kiss", zh: "親吻", emoji: "😘", bg: "#F3E8FF", category: "world_festivals", pic: "ww2/pic/kiss.jpg", wordCard: "ww2/word/kiss.jpg", phraseEn: "Give Mom a kiss.", phraseZh: "親媽媽一下。" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 3 (四年級上學期)
    // =====================================================================
    {
      id: "ww3",
      code: "四年級上學期",
      grade: "四年級上學期",
      title: "四年級上學期",
      shortTitle: "四年級上學期",
      icon: "📙",
      color: "#D97706",
      softBg: "#FFFBEB",
      summary: "天氣、時間數字、教室文具、防災與方位、萬聖節",
      units: [
        {
          id: "ww3_u1",
          title: "Unit 1：The Big Wind（天氣）",
          theme: "觀察並說出今天的天氣",
          aac: {
            type: "builder",
            promptEn: "How's the weather today?",
            promptZh: "今天天氣如何？點一張天氣卡回答",
            template: (c) => `It's ${c.word} today.`
          },
          dailyPhrases: [
            { en: "How's the weather?", zh: "天氣怎麼樣？", emoji: "🌤️", bg: "#E0F2FE" },
            { en: "It's sunny today.", zh: "今天是晴天。", emoji: "☀️", bg: "#FEF9C3" },
            { en: "It's rainy.", zh: "下雨了。", emoji: "🌧️", bg: "#DBEAFE" }
          ],
          cards: [
            { id: "ww3_sunny", word: "sunny", zh: "晴朗的", emoji: "☀️", bg: "#FEF9C3", category: "colors_weather", pic: "ww3/pic/sunny.jpg", wordCard: "ww3/word/sunny.jpg", phraseEn: "It's sunny.", phraseZh: "天氣是晴天。" },
            { id: "ww3_cloudy", word: "cloudy", zh: "多雲的", emoji: "☁️", bg: "#E2E8F0", category: "colors_weather", pic: "ww3/pic/cloudy.jpg", wordCard: "ww3/word/cloudy.jpg", phraseEn: "It's cloudy.", phraseZh: "天氣是多雲的。" },
            { id: "ww3_rainy", word: "rainy", zh: "下雨的", emoji: "🌧️", bg: "#DBEAFE", category: "colors_weather", pic: "ww3/pic/rainy.jpg", wordCard: "ww3/word/rainy.jpg", phraseEn: "It's rainy.", phraseZh: "外面下雨了。" },
            { id: "ww3_windy", word: "windy", zh: "風大的", emoji: "🌬️", bg: "#E0F2FE", category: "colors_weather", pic: "ww3/pic/windy.jpg", wordCard: "ww3/word/windy.jpg", phraseEn: "It's windy.", phraseZh: "今天風很大。" },
            { id: "ww3_hot", word: "hot", zh: "炎熱的", emoji: "🥵", bg: "#FEE2E2", category: "colors_weather", pic: "ww3/pic/hot.jpg", wordCard: "ww3/word/hot.jpg", phraseEn: "It's hot.", phraseZh: "天氣好熱。" },
            { id: "ww3_cold", word: "cold", zh: "寒冷的", emoji: "🥶", bg: "#E0E7FF", category: "colors_weather", pic: "ww3/pic/cold.jpg", wordCard: "ww3/word/cold.jpg", phraseEn: "It's cold.", phraseZh: "天氣好冷。" }
          ]
        },
        {
          id: "ww3_u2",
          title: "Unit 2：Going Back Home（時間表達）",
          theme: "認識時鐘與基本時間數字",
          aac: {
            type: "builder",
            promptEn: "What time is it?",
            promptZh: "現在幾點了？點一張時間卡說說看",
            template: (c) => c.phraseEn || `It's ${c.word}.`
          },
          dailyPhrases: [
            { en: "What time is it?", zh: "現在幾點了？", emoji: "⏰", bg: "#FEF3C7" },
            { en: "Listen!", zh: "仔細聽！", emoji: "👂", bg: "#DBEAFE" },
            { en: "Great!", zh: "太好了！", emoji: "👍", bg: "#DCFCE7" },
            { en: "Time to go home!", zh: "該回家囉！", emoji: "🏠", bg: "#FFEDD5" }
          ],
          cards: [
            { id: "ww3_t12", word: "twelve o'clock", zh: "十二點整 (12:00)", emoji: "🕛", bg: "#FEF3C7", category: "numbers", phraseEn: "It's twelve o'clock.", phraseZh: "現在十二點整。" },
            { id: "ww3_t15", word: "fifteen", zh: "十五 (15)", emoji: "15", bg: "#DBEAFE", category: "numbers", pic: "ww3/pic/fifteen.jpg", wordCard: "ww3/word/fifteen.jpg", phraseEn: "It's eight fifteen.", phraseZh: "現在八點十五分。" },
            { id: "ww3_t20", word: "twenty", zh: "二十 (20)", emoji: "20", bg: "#E0E7FF", category: "numbers", pic: "ww3/pic/twenty.jpg", wordCard: "ww3/word/twenty.jpg", phraseEn: "It's ten twenty.", phraseZh: "現在十點二十分。" },
            { id: "ww3_t30", word: "thirty", zh: "三十 / 半點 (30)", emoji: "🕧", bg: "#DCFCE7", category: "numbers", pic: "ww3/pic/thirty.jpg", wordCard: "ww3/word/thirty.jpg", phraseEn: "It's twelve thirty.", phraseZh: "現在十二點半。" },
            { id: "ww3_t40", word: "forty", zh: "四十 (40)", emoji: "40", bg: "#FFEDD5", category: "numbers", pic: "ww3/pic/forty.jpg", wordCard: "ww3/word/forty.jpg", phraseEn: "It's three forty.", phraseZh: "現在三點四十分。" },
            { id: "ww3_t50", word: "fifty", zh: "五十 (50)", emoji: "50", bg: "#FCE7F3", category: "numbers", pic: "ww3/pic/fifty.jpg", wordCard: "ww3/word/fifty.jpg", phraseEn: "It's four fifty.", phraseZh: "現在四點五十分。" }
          ]
        },
        {
          id: "ww3_u3",
          title: "Unit 3：Be Honest（教室文具）",
          theme: "辨認文具與誠實歸還物品",
          aac: {
            type: "yesno",
            questionFn: (c) => (c.word === "eraser" ? "Is this your eraser?" : `Is this your ${c.word}?`),
            questionZhFn: (c) => `這是你的「${c.zh}」嗎？`,
            yesText: "Yes, it is.",
            yesZh: "是的，它是我的",
            noText: "No, it isn't.",
            noZh: "不是我的"
          },
          dailyPhrases: [
            { en: "What happened?", zh: "發生什麼事了？", emoji: "😮", bg: "#FEF3C7" },
            { en: "Nice!", zh: "真棒！", emoji: "✨", bg: "#DCFCE7" },
            { en: "Is this your pen?", zh: "這是你的筆嗎？", emoji: "🖊️", bg: "#DBEAFE" }
          ],
          cards: [
            { id: "ww3_pen", word: "pen", zh: "原子筆", emoji: "🖊️", bg: "#DBEAFE", category: "toys_items", pic: "ww3/pic/pen.jpg", wordCard: "ww3/word/pen.jpg", phraseEn: "It's a pen.", phraseZh: "這是一枝原子筆。" },
            { id: "ww3_pencil", word: "pencil", zh: "鉛筆", emoji: "✏️", bg: "#FEF9C3", category: "toys_items", pic: "ww3/pic/pencil.jpg", wordCard: "ww3/word/pencil.jpg", phraseEn: "It's a pencil.", phraseZh: "這是一枝鉛筆。" },
            { id: "ww3_book", word: "book", zh: "書本", emoji: "📖", bg: "#DCFCE7", category: "toys_items", pic: "ww3/pic/book.jpg", wordCard: "ww3/word/book.jpg", phraseEn: "It's a book.", phraseZh: "這是一本書。" },
            { id: "ww3_eraser", word: "eraser", zh: "橡皮擦", emoji: "🧽", bg: "#FCE7F3", category: "toys_items", pic: "ww3/pic/eraser.jpg", wordCard: "ww3/word/eraser.jpg", phraseEn: "It's an eraser.", phraseZh: "這是一個橡皮擦。" },
            { id: "ww3_ruler", word: "ruler", zh: "尺", emoji: "📏", bg: "#FFEDD5", category: "toys_items", pic: "ww3/pic/ruler.jpg", wordCard: "ww3/word/ruler.jpg", phraseEn: "It's a ruler.", phraseZh: "這是一把尺。" },
            { id: "ww3_marker", word: "marker", zh: "彩色筆 / 奇異筆", emoji: "🖍️", bg: "#F3E8FF", category: "toys_items", pic: "ww3/pic/marker.jpg", wordCard: "ww3/word/marker.jpg", phraseEn: "It's a marker.", phraseZh: "這是一枝彩色筆。" }
          ]
        },
        {
          id: "ww3_u4",
          title: "Unit 4：Earthquake Drill（方位與防震）",
          theme: "物品位置與地震保命三步驟",
          aac: {
            type: "builder",
            promptEn: "Where is it?",
            promptZh: "物品在哪裡？點一張圖卡說說看",
            template: (c) => {
              if (["in", "on", "under"].includes(c.word)) return `It's ${c.word} the box.`;
              return `Look at the ${c.word}.`;
            }
          },
          dailyPhrases: [
            { en: "Watch out!", zh: "小心！", emoji: "⚠️", bg: "#FEE2E2" },
            { en: "Give me a hand, please.", zh: "請幫我一下。", emoji: "🤝", bg: "#DBEAFE" },
            { en: "Drop! Cover! Hold on!", zh: "趴下！掩護！穩住！", emoji: "🛡️", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww3_in", word: "in", zh: "在……裡面", emoji: "📥", bg: "#DBEAFE", category: "toys_items", pic: "ww3/pic/in.jpg", wordCard: "ww3/word/in.jpg", phraseEn: "It's in the box.", phraseZh: "它在箱子裡面。" },
            { id: "ww3_on", word: "on", zh: "在……上面", emoji: "⬆️", bg: "#DCFCE7", category: "toys_items", pic: "ww3/pic/on.jpg", wordCard: "ww3/word/on.jpg", phraseEn: "It's on the desk.", phraseZh: "它在書桌上面。" },
            { id: "ww3_under", word: "under", zh: "在……下面", emoji: "⬇️", bg: "#FEF3C7", category: "toys_items", pic: "ww3/pic/under.jpg", wordCard: "ww3/word/under.jpg", phraseEn: "Get under the desk.", phraseZh: "躲到桌子下面。" },
            { id: "ww3_desk", word: "desk", zh: "書桌", emoji: "🪑", bg: "#FFEDD5", category: "toys_items", pic: "ww3/pic/desk.jpg", wordCard: "ww3/word/desk.jpg", phraseEn: "It's on the desk.", phraseZh: "它在書桌上。" },
            { id: "ww3_chair", word: "chair", zh: "椅子", emoji: "💺", bg: "#E0E7FF", category: "toys_items", pic: "ww3/pic/chair.jpg", wordCard: "ww3/word/chair.jpg", phraseEn: "It's under the chair.", phraseZh: "它在椅子下面。" },
            { id: "ww3_box", word: "box", zh: "箱子", emoji: "📦", bg: "#FCE7F3", category: "toys_items", pic: "ww3/pic/box.jpg", wordCard: "ww3/word/box.jpg", phraseEn: "It's in the box.", phraseZh: "它在箱子裡面。" }
          ]
        },
        {
          id: "ww3_c",
          title: "Culture：Halloween（萬聖節）",
          theme: "萬聖節人物與討糖用語",
          aac: {
            type: "builder",
            promptEn: "Happy Halloween! What do you see?",
            promptZh: "萬聖節快樂！你看到什麼？",
            template: (c) => `I see a ${c.word}!`
          },
          dailyPhrases: [
            { en: "Happy Halloween!", zh: "萬聖節快樂！", emoji: "🎃", bg: "#FFEDD5" },
            { en: "Trick or treat!", zh: "不給糖就搗蛋！", emoji: "🍬", bg: "#F3E8FF" }
          ],
          cards: [
            { id: "ww3_pumpkin", word: "pumpkin", zh: "南瓜", emoji: "🎃", bg: "#FFEDD5", category: "world_festivals", pic: "ww3/pic/pumpkin.jpg", phraseEn: "It's a pumpkin.", phraseZh: "這是一顆南瓜。" },
            { id: "ww3_ghost", word: "ghost", zh: "幽靈", emoji: "👻", bg: "#E2E8F0", category: "world_festivals", pic: "ww3/pic/ghost.jpg", wordCard: "ww3/word/ghost.jpg", phraseEn: "It's a cute ghost.", phraseZh: "這是一隻可愛幽靈。" },
            { id: "ww3_candy", word: "candy", zh: "糖果", emoji: "🍬", bg: "#FCE7F3", category: "world_festivals", phraseEn: "I like candy.", phraseZh: "我喜歡糖果。" },
            { id: "ww3_monster", word: "monster", zh: "小怪獸", emoji: "👾", bg: "#F3E8FF", category: "world_festivals", phraseEn: "It's a funny monster.", phraseZh: "這是一隻搞笑怪獸。" },
            { id: "ww3_witch", word: "witch", zh: "女巫", emoji: "🧙‍♀️", bg: "#E0E7FF", category: "world_festivals", pic: "ww3/pic/witch.jpg", wordCard: "ww3/word/witch.jpg", phraseEn: "It's a witch.", phraseZh: "這是一位女巫。" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 4 (四年級下學期)
    // =====================================================================
    {
      id: "ww4",
      code: "四年級下學期",
      grade: "四年級下學期",
      title: "四年級下學期",
      shortTitle: "四年級下學期",
      icon: "📕",
      color: "#DC2626",
      softBg: "#FEF2F2",
      summary: "家中房間、正在做的動作、午餐食物、動物園動物、端午節",
      units: [
        {
          id: "ww4_u1",
          title: "Unit 1：A Dollhouse for Jello（家中房間）",
          theme: "表達自己或家人在哪個房間",
          aac: {
            type: "builder",
            promptEn: "Where are you?",
            promptZh: "你在哪個房間？點一張圖卡回答",
            template: (c) => `I'm in the ${c.word}.`
          },
          dailyPhrases: [
            { en: "Where are you?", zh: "你在哪裡？", emoji: "🏠", bg: "#DBEAFE" },
            { en: "Turn off the light.", zh: "請隨手關燈。", emoji: "💡", bg: "#FEF9C3" },
            { en: "I'm in the bathroom.", zh: "我在浴室／廁所。", emoji: "🛁", bg: "#E0F2FE" }
          ],
          cards: [
            { id: "ww4_bedroom", word: "bedroom", zh: "臥室", emoji: "🛏️", bg: "#E0E7FF", category: "places_transport", pic: "ww4/pic/bedroom.jpg", wordCard: "ww4/word/bedroom.jpg", phraseEn: "I'm in the bedroom.", phraseZh: "我在臥室裡。" },
            { id: "ww4_bathroom", word: "bathroom", zh: "浴室 / 廁所", emoji: "🛁", bg: "#E0F2FE", category: "places_transport", pic: "ww4/pic/bathroom.jpg", wordCard: "ww4/word/bathroom.jpg", phraseEn: "I'm in the bathroom.", phraseZh: "我在浴室裡。" },
            { id: "ww4_kitchen", word: "kitchen", zh: "廚房", emoji: "🍳", bg: "#FFEDD5", category: "places_transport", pic: "ww4/pic/kitchen.jpg", wordCard: "ww4/word/kitchen.jpg", phraseEn: "Mom is in the kitchen.", phraseZh: "媽媽在廚房裡。" },
            { id: "ww4_living", word: "living room", zh: "客廳", emoji: "🛋️", bg: "#DCFCE7", category: "places_transport", pic: "ww4/pic/living_room.jpg", wordCard: "ww4/word/living_room.jpg", phraseEn: "We are in the living room.", phraseZh: "我們在客廳裡。" },
            { id: "ww4_dining", word: "dining room", zh: "飯廳", emoji: "🍽️", bg: "#FEF3C7", category: "places_transport", pic: "ww4/pic/dining_room.jpg", wordCard: "ww4/word/dining_room.jpg", phraseEn: "Dad is in the dining room.", phraseZh: "爸爸在飯廳裡。" }
          ]
        },
        {
          id: "ww4_u2",
          title: "Unit 2：A Video Call from Boka（正在做什麼）",
          theme: "表達正在進行的日常動作",
          aac: {
            type: "builder",
            promptEn: "What are you doing?",
            promptZh: "你正在做什麼？點一張動作卡回答",
            template: (c) => `I'm ${c.word}.`
          },
          dailyPhrases: [
            { en: "What are you doing?", zh: "你正在做什麼？", emoji: "📱", bg: "#DBEAFE" },
            { en: "Be safe!", zh: "注意安全！", emoji: "🛡️", bg: "#FEE2E2" },
            { en: "I'm eating.", zh: "我正在吃東西。", emoji: "🍚", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww4_cooking", word: "cooking", zh: "正在煮飯", emoji: "👨‍🍳", bg: "#FFEDD5", category: "actions", pic: "ww4/pic/cooking.jpg", wordCard: "ww4/word/cooking.jpg", phraseEn: "She's cooking.", phraseZh: "她正在煮飯。" },
            { id: "ww4_eating", word: "eating", zh: "正在吃東西", emoji: "🍽️", bg: "#FEF9C3", category: "actions", pic: "ww4/pic/eating.jpg", wordCard: "ww4/word/eating.jpg", phraseEn: "I'm eating.", phraseZh: "我正在吃東西。" },
            { id: "ww4_sleeping", word: "sleeping", zh: "正在睡覺", emoji: "😴", bg: "#E0E7FF", category: "actions", pic: "ww4/pic/sleeping.jpg", wordCard: "ww4/word/sleeping.jpg", phraseEn: "He's sleeping.", phraseZh: "他正在睡覺。" },
            { id: "ww4_reading", word: "reading", zh: "正在看書", emoji: "📖", bg: "#DCFCE7", category: "actions", pic: "ww4/pic/reading.jpg", wordCard: "ww4/word/reading.jpg", phraseEn: "I'm reading.", phraseZh: "我正在看書。" },
            { id: "ww4_writing", word: "writing", zh: "正在寫字", emoji: "✍️", bg: "#DBEAFE", category: "actions", pic: "ww4/pic/writing.jpg", wordCard: "ww4/word/writing.jpg", phraseEn: "I'm writing.", phraseZh: "我正在寫字。" },
            { id: "ww4_running", word: "running", zh: "正在跑步", emoji: "🏃", bg: "#FCE7F3", category: "actions", pic: "ww4/pic/running.jpg", wordCard: "ww4/word/running.jpg", phraseEn: "He's running.", phraseZh: "他正在跑步。" }
          ]
        },
        {
          id: "ww4_u3",
          title: "Unit 3：Let's Have Lunch!（午餐食物）",
          theme: "自助點餐與表達想吃的食物",
          aac: {
            type: "builder",
            promptEn: "What do you want for lunch?",
            promptZh: "你午餐想吃什麼？點一張食物卡點餐",
            template: (c) => {
              const noA = ["ice cream", "soup", "juice", "milk"].includes(c.word);
              const anWord = c.word === "apple pie";
              if (noA) return `I want some ${c.word}, please.`;
              return anWord ? `I want an ${c.word}, please.` : `I want a ${c.word}, please.`;
            }
          },
          dailyPhrases: [
            { en: "What do you want for lunch?", zh: "午餐想吃什麼？", emoji: "🍔", bg: "#FFEDD5" },
            { en: "Me too!", zh: "我也是！", emoji: "🙋", bg: "#DCFCE7" },
            { en: "Good idea!", zh: "好主意！", emoji: "💡", bg: "#FEF9C3" },
            { en: "Yummy!", zh: "好好吃！", emoji: "😋", bg: "#FCE7F3" }
          ],
          cards: [
            { id: "ww4_hamburger", word: "hamburger", zh: "漢堡", emoji: "🍔", bg: "#FFEDD5", category: "food_drinks", pic: "ww4/pic/hamburger.jpg", wordCard: "ww4/word/hamburger.jpg", phraseEn: "I want a hamburger.", phraseZh: "我想吃漢堡。" },
            { id: "ww4_hotdog", word: "hot dog", zh: "熱狗", emoji: "🌭", bg: "#FEE2E2", category: "food_drinks", pic: "ww4/pic/hot_dog.jpg", wordCard: "ww4/word/hot_dog.jpg", phraseEn: "I want a hot dog.", phraseZh: "我想吃熱狗。" },
            { id: "ww4_sandwich", word: "sandwich", zh: "三明治", emoji: "🥪", bg: "#DCFCE7", category: "food_drinks", pic: "ww4/pic/sandwich.jpg", phraseEn: "I want a sandwich.", phraseZh: "我想吃三明治。" },
            { id: "ww4_applepie", word: "apple pie", zh: "蘋果派", emoji: "🥧", bg: "#FEF3C7", category: "food_drinks", phraseEn: "I want an apple pie.", phraseZh: "我想吃蘋果派。" },
            { id: "ww4_icecream", word: "ice cream", zh: "冰淇淋", emoji: "🍦", bg: "#FCE7F3", category: "food_drinks", pic: "ww4/pic/ice_cream.jpg", wordCard: "ww4/word/ice_cream.jpg", phraseEn: "I want some ice cream.", phraseZh: "我想吃冰淇淋。" },
            { id: "ww4_soup", word: "soup", zh: "熱湯", emoji: "🥣", bg: "#E0F2FE", category: "food_drinks", pic: "ww4/pic/soup.jpg", wordCard: "ww4/word/soup.jpg", phraseEn: "I want some soup.", phraseZh: "我想喝湯。" }
          ]
        },
        {
          id: "ww4_u4",
          title: "Unit 4：At the Zoo（動物園）",
          theme: "動物園大型動物與表達喜歡",
          aac: {
            type: "yesno",
            questionFn: (c) => `Do you like ${c.word}?`,
            questionZhFn: (c) => `你喜歡「${c.zh}」嗎？`,
            yesText: "Yes, I do.",
            yesZh: "是的，我喜歡",
            noText: "No, I don't.",
            noZh: "不喜歡"
          },
          dailyPhrases: [
            { en: "Do you like bears?", zh: "你喜歡熊嗎？", emoji: "🐻", bg: "#FFEDD5" },
            { en: "Yes, I do.", zh: "是的，我喜歡。", emoji: "❤️", bg: "#DCFCE7" },
            { en: "No, I don't.", zh: "不，我不喜歡。", emoji: "🙅", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww4_bears", word: "bears", zh: "熊", emoji: "🐻", bg: "#FFEDD5", category: "animals", pic: "ww4/pic/bears.jpg", wordCard: "ww4/word/bears.jpg", phraseEn: "I like bears.", phraseZh: "我喜歡熊。" },
            { id: "ww4_lions", word: "lions", zh: "獅子", emoji: "🦁", bg: "#FEF3C7", category: "animals", pic: "ww4/pic/lions.jpg", wordCard: "ww4/word/lions.jpg", phraseEn: "I like lions.", phraseZh: "我喜歡獅子。" },
            { id: "ww4_monkeys", word: "monkeys", zh: "猴子", emoji: "🐒", bg: "#DCFCE7", category: "animals", pic: "ww4/pic/monkeys.jpg", wordCard: "ww4/word/monkeys.jpg", phraseEn: "I like monkeys.", phraseZh: "我喜歡猴子。" },
            { id: "ww4_tigers", word: "tigers", zh: "老虎", emoji: "🐯", bg: "#FEE2E2", category: "animals", pic: "ww4/pic/tigers.jpg", wordCard: "ww4/word/tigers.jpg", phraseEn: "I like tigers.", phraseZh: "我喜歡老虎。" },
            { id: "ww4_zebras", word: "zebras", zh: "斑馬", emoji: "🦓", bg: "#E2E8F0", category: "animals", pic: "ww4/pic/zebras.jpg", wordCard: "ww4/word/zebras.jpg", phraseEn: "I like zebras.", phraseZh: "我喜歡斑馬。" }
          ]
        },
        {
          id: "ww4_c",
          title: "Culture：Dragon Boat Festival（端午節）",
          theme: "認識端午節傳統習俗",
          aac: {
            type: "builder",
            promptEn: "Happy Dragon Boat Festival!",
            promptZh: "端午節快樂！點一張圖卡說說看",
            template: (c) => (c.word === "stand an egg" ? "Let's stand an egg!" : `Let's enjoy the ${c.word}!`)
          },
          dailyPhrases: [
            { en: "Happy Dragon Boat Festival!", zh: "端午節快樂！", emoji: "🐉", bg: "#DCFCE7" },
            { en: "Let's eat rice dumplings!", zh: "我們一起吃粽子！", emoji: "🍙", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww4_dumpling", word: "rice dumpling", zh: "肉粽", emoji: "🍙", bg: "#DCFCE7", category: "world_festivals", pic: "ww4/pic/rice_dumpling.jpg", wordCard: "ww4/word/rice_dumpling.jpg", phraseEn: "I like rice dumplings.", phraseZh: "我喜歡吃肉粽。" },
            { id: "ww4_dragonboat", word: "dragon boat", zh: "龍舟", emoji: "🛶", bg: "#DBEAFE", category: "world_festivals", pic: "ww4/pic/dragon_boat.jpg", phraseEn: "Row the dragon boat!", phraseZh: "一起划龍舟！" },
            { id: "ww4_sachet", word: "sachet", zh: "香包", emoji: "🧧", bg: "#FEE2E2", category: "world_festivals", pic: "ww4/pic/sachet.jpg", wordCard: "ww4/word/sachet.jpg", phraseEn: "It's a pretty sachet.", phraseZh: "這是一個漂亮的香包。" },
            { id: "ww4_egg", word: "stand an egg", zh: "立蛋", emoji: "🥚", bg: "#FEF9C3", category: "world_festivals", pic: "ww4/pic/stand_an_egg.jpg", wordCard: "ww4/word/stand_an_egg.jpg", phraseEn: "I can stand an egg.", phraseZh: "我會立蛋。" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 5 (五年級上學期)
    // =====================================================================
    {
      id: "ww5",
      code: "五年級上學期",
      grade: "五年級上學期",
      title: "五年級上學期",
      shortTitle: "五年級上學期",
      icon: "📒",
      color: "#7C3AED",
      softBg: "#F5F3FF",
      summary: "飲料、水果沙拉、星期一到日、學校科目、農曆新年",
      units: [
        {
          id: "ww5_u1",
          title: "Unit 1：The Best Drink（飲料選擇）",
          theme: "表達想喝的飲料與健康飲水",
          aac: {
            type: "builder",
            promptEn: "What drink do you like?",
            promptZh: "你喜歡喝什麼飲料？點一張圖卡回答",
            template: (c) => `I like ${c.word}.`
          },
          dailyPhrases: [
            { en: "I want some water, please.", zh: "請給我一點水。", emoji: "💧", bg: "#E0F2FE" },
            { en: "Which do you like?", zh: "你喜歡哪一個？", emoji: "🥤", bg: "#FEF3C7" },
            { en: "Water is healthy!", zh: "喝水很健康！", emoji: "💚", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww5_water", word: "water", zh: "開水", emoji: "💧", bg: "#E0F2FE", category: "food_drinks", pic: "ww5/pic/water.jpg", wordCard: "ww5/word/water.jpg", phraseEn: "I like water.", phraseZh: "我喜歡喝水。" },
            { id: "ww5_milk", word: "milk", zh: "牛奶", emoji: "🥛", bg: "#F1F5F9", category: "food_drinks", pic: "ww5/pic/milk.jpg", wordCard: "ww5/word/milk.jpg", phraseEn: "I like milk.", phraseZh: "我喜歡喝牛奶。" },
            { id: "ww5_juice", word: "juice", zh: "果汁", emoji: "🧃", bg: "#FFEDD5", category: "food_drinks", pic: "ww5/pic/juice.jpg", wordCard: "ww5/word/juice.jpg", phraseEn: "I like juice.", phraseZh: "我喜歡喝果汁。" },
            { id: "ww5_tea", word: "tea", zh: "茶", emoji: "🍵", bg: "#DCFCE7", category: "food_drinks", pic: "ww5/pic/tea.jpg", wordCard: "ww5/word/tea.jpg", phraseEn: "I like tea.", phraseZh: "我喜歡喝茶。" },
            { id: "ww5_bubbletea", word: "bubble tea", zh: "珍珠奶茶", emoji: "🧋", bg: "#FEF3C7", category: "food_drinks", pic: "ww5/pic/bubble_tea.jpg", wordCard: "ww5/word/bubble_tea.jpg", phraseEn: "I like bubble tea.", phraseZh: "我喜歡喝珍珠奶茶。" },
            { id: "ww5_cola", word: "cola", zh: "可樂", emoji: "🥤", bg: "#FEE2E2", category: "food_drinks", pic: "ww5/pic/cola.jpg", wordCard: "ww5/word/cola.jpg", phraseEn: "I like cola.", phraseZh: "我喜歡喝可樂。" },
            { id: "ww5_hotchoc", word: "hot chocolate", zh: "熱巧克力", emoji: "☕", bg: "#F3E8FF", category: "food_drinks", pic: "ww5/pic/hot_chocolate.jpg", wordCard: "ww5/word/hot_chocolate.jpg", phraseEn: "I like hot chocolate.", phraseZh: "我喜歡喝熱巧克力。" }
          ]
        },
        {
          id: "ww5_u2",
          title: "Unit 2：Let's Make Fruit Salad（水果）",
          theme: "認識常見水果與購物需求",
          aac: {
            type: "builder",
            promptEn: "What fruit do you need?",
            promptZh: "你需要什麼水果？點一張水果卡說說看",
            template: (c) => `I need two ${c.word}s.`
          },
          dailyPhrases: [
            { en: "How many apples do you need?", zh: "你需要幾顆蘋果？", emoji: "🍎", bg: "#FEE2E2" },
            { en: "I need two bananas.", zh: "我需要兩根香蕉。", emoji: "🍌", bg: "#FEF9C3" },
            { en: "Let's make fruit salad!", zh: "我們一起做水果沙拉！", emoji: "🥗", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww5_apple", word: "apple", zh: "蘋果", emoji: "🍎", bg: "#FEE2E2", category: "food_drinks", pic: "ww5/pic/apple.jpg", phraseEn: "I need two apples.", phraseZh: "我需要兩顆蘋果。" },
            { id: "ww5_banana", word: "banana", zh: "香蕉", emoji: "🍌", bg: "#FEF9C3", category: "food_drinks", pic: "ww5/pic/banana.jpg", phraseEn: "I need two bananas.", phraseZh: "我需要兩根香蕉。" },
            { id: "ww5_orange", word: "orange", zh: "柳橙", emoji: "🍊", bg: "#FFEDD5", category: "food_drinks", pic: "ww5/pic/orange.jpg", phraseEn: "I need three oranges.", phraseZh: "我需要三顆柳橙。" },
            { id: "ww5_grape", word: "grape", zh: "葡萄", emoji: "🍇", bg: "#F3E8FF", category: "food_drinks", pic: "ww5/pic/grape.jpg", phraseEn: "I like grapes.", phraseZh: "我喜歡吃葡萄。" },
            { id: "ww5_guava", word: "guava", zh: "芭樂", emoji: "🍐", bg: "#DCFCE7", category: "food_drinks", pic: "ww5/pic/guava.jpg", phraseEn: "I like guavas.", phraseZh: "我喜歡吃芭樂。" },
            { id: "ww5_pineapple", word: "pineapple", zh: "鳳梨", emoji: "🍍", bg: "#FEF3C7", category: "food_drinks", pic: "ww5/pic/pineapple.jpg", phraseEn: "I like pineapples.", phraseZh: "我喜歡吃鳳梨。" }
          ]
        },
        {
          id: "ww5_u3",
          title: "Unit 3：A Fun Day（星期一到星期日）",
          theme: "每天晨間必練：今天星期幾？",
          aac: {
            type: "builder",
            promptEn: "What day is today?",
            promptZh: "今天是星期幾？點一張星期卡回答",
            template: (c) => `Today is ${c.word}.`
          },
          dailyPhrases: [
            { en: "What day is today?", zh: "今天星期幾？", emoji: "📅", bg: "#DBEAFE" },
            { en: "Is it Friday today?", zh: "今天是星期五嗎？", emoji: "🎉", bg: "#FEF3C7" },
            { en: "Have a fun day!", zh: "祝你有開心的一天！", emoji: "🌈", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww5_sun", word: "Sunday", zh: "星期日", emoji: "☀️", bg: "#FEE2E2", category: "school_days", pic: "ww5/pic/sunday.jpg", wordCard: "ww5/word/sunday.jpg", phraseEn: "It's Sunday.", phraseZh: "今天是星期日。" },
            { id: "ww5_mon", word: "Monday", zh: "星期一", emoji: "1️⃣", bg: "#DBEAFE", category: "school_days", pic: "ww5/pic/monday.jpg", wordCard: "ww5/word/monday.jpg", phraseEn: "It's Monday.", phraseZh: "今天是星期一。" },
            { id: "ww5_tue", word: "Tuesday", zh: "星期二", emoji: "2️⃣", bg: "#E0E7FF", category: "school_days", pic: "ww5/pic/tuesday.jpg", wordCard: "ww5/word/tuesday.jpg", phraseEn: "It's Tuesday.", phraseZh: "今天是星期二。" },
            { id: "ww5_wed", word: "Wednesday", zh: "星期三", emoji: "3️⃣", bg: "#DCFCE7", category: "school_days", pic: "ww5/pic/wednesday.jpg", wordCard: "ww5/word/wednesday.jpg", phraseEn: "It's Wednesday.", phraseZh: "今天是星期三。" },
            { id: "ww5_thu", word: "Thursday", zh: "星期四", emoji: "4️⃣", bg: "#FEF3C7", category: "school_days", pic: "ww5/pic/thursday.jpg", wordCard: "ww5/word/thursday.jpg", phraseEn: "It's Thursday.", phraseZh: "今天是星期四。" },
            { id: "ww5_fri", word: "Friday", zh: "星期五", emoji: "5️⃣", bg: "#FFEDD5", category: "school_days", pic: "ww5/pic/friday.jpg", wordCard: "ww5/word/friday.jpg", phraseEn: "It's Friday.", phraseZh: "今天是星期五。" },
            { id: "ww5_sat", word: "Saturday", zh: "星期六", emoji: "🌟", bg: "#FCE7F3", category: "school_days", pic: "ww5/pic/saturday.jpg", wordCard: "ww5/word/saturday.jpg", phraseEn: "It's Saturday.", phraseZh: "今天是星期六。" }
          ]
        },
        {
          id: "ww5_u4",
          title: "Unit 4：My Favorite Subject（學校科目）",
          theme: "認識課表與表達最喜歡的課",
          aac: {
            type: "builder",
            promptEn: "What's your favorite subject?",
            promptZh: "你最喜歡哪一堂課？點一張科目卡回答",
            template: (c) => `My favorite subject is ${c.word}.`
          },
          dailyPhrases: [
            { en: "What's your favorite subject?", zh: "你最喜歡什麼科目？", emoji: "📚", bg: "#F3E8FF" },
            { en: "I love PE class!", zh: "我超喜歡體育課！", emoji: "🏀", bg: "#DCFCE7" },
            { en: "Time for music class!", zh: "音樂課時間到了！", emoji: "🎵", bg: "#FCE7F3" }
          ],
          cards: [
            { id: "ww5_art", word: "art", zh: "美術課", emoji: "🎨", bg: "#FCE7F3", category: "school_days", pic: "ww5/pic/art.jpg", wordCard: "ww5/word/art.jpg", phraseEn: "My favorite subject is art.", phraseZh: "我最喜歡美術課。" },
            { id: "ww5_music", word: "music", zh: "音樂課", emoji: "🎵", bg: "#F3E8FF", category: "school_days", pic: "ww5/pic/music.jpg", wordCard: "ww5/word/music.jpg", phraseEn: "My favorite subject is music.", phraseZh: "我最喜歡音樂課。" },
            { id: "ww5_pe", word: "PE", zh: "體育課", emoji: "🏀", bg: "#DCFCE7", category: "school_days", pic: "ww5/pic/pe.jpg", wordCard: "ww5/word/pe.jpg", phraseEn: "My favorite subject is PE.", phraseZh: "我最喜歡體育課。" },
            { id: "ww5_english", word: "English", zh: "英語課", emoji: "🔤", bg: "#DBEAFE", category: "school_days", pic: "ww5/pic/english.jpg", wordCard: "ww5/word/english.jpg", phraseEn: "My favorite subject is English.", phraseZh: "我最喜歡英語課。" },
            { id: "ww5_chinese", word: "Chinese", zh: "國語課", emoji: "📖", bg: "#FEF3C7", category: "school_days", pic: "ww5/pic/chinese.jpg", wordCard: "ww5/word/chinese.jpg", phraseEn: "My favorite subject is Chinese.", phraseZh: "我最喜歡國語課。" },
            { id: "ww5_math", word: "math", zh: "數學課", emoji: "🔢", bg: "#FFEDD5", category: "school_days", pic: "ww5/pic/math.jpg", wordCard: "ww5/word/math.jpg", phraseEn: "My favorite subject is math.", phraseZh: "我最喜歡數學課。" },
            { id: "ww5_science", word: "science", zh: "自然課", emoji: "🔬", bg: "#E0F2FE", category: "school_days", pic: "ww5/pic/science.jpg", wordCard: "ww5/word/science.jpg", phraseEn: "My favorite subject is science.", phraseZh: "我最喜歡自然課。" }
          ]
        },
        {
          id: "ww5_c",
          title: "Culture：Chinese New Year（農曆新年）",
          theme: "過年習俗與拜年祝福",
          aac: {
            type: "builder",
            promptEn: "Happy New Year!",
            promptZh: "新年快樂！點一張新年圖卡說說看",
            template: (c) => `Happy New Year! I like ${c.word}.`
          },
          dailyPhrases: [
            { en: "Happy New Year!", zh: "新年快樂！", emoji: "🧧", bg: "#FEE2E2" },
            { en: "Thank you for the red envelope!", zh: "謝謝紅包！", emoji: "🙏", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww5_envelope", word: "red envelope", zh: "紅包", emoji: "🧧", bg: "#FEE2E2", category: "world_festivals", pic: "ww5/pic/red_envelope.jpg", phraseEn: "I get a red envelope.", phraseZh: "我拿到一個紅包。" },
            { id: "ww5_liondance", word: "lion dance", zh: "舞獅", emoji: "🦁", bg: "#FEF3C7", category: "world_festivals", pic: "ww5/pic/lion_dance.jpg", wordCard: "ww5/word/lion_dance.jpg", phraseEn: "Look at the lion dance!", phraseZh: "看那個舞獅！" },
            { id: "ww5_dumplings", word: "dumplings", zh: "水餃", emoji: "🥟", bg: "#FFEDD5", category: "world_festivals", pic: "ww5/pic/dumplings.jpg", wordCard: "ww5/word/dumplings.jpg", phraseEn: "We eat dumplings.", phraseZh: "我們吃水餃。" },
            { id: "ww5_fireworks", word: "fireworks", zh: "煙火", emoji: "🎆", bg: "#E0E7FF", category: "world_festivals", phraseEn: "Watch the fireworks!", phraseZh: "看漂亮的煙火！" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 6 (五年級下學期)
    // =====================================================================
    {
      id: "ww6",
      code: "五年級下學期",
      grade: "五年級下學期",
      title: "五年級下學期",
      shortTitle: "五年級下學期",
      icon: "📓",
      color: "#0891B2",
      softBg: "#ECFEFF",
      summary: "社區場所、交通工具、衣物購物、個人物品、地球日",
      units: [
        {
          id: "ww6_u1",
          title: "Unit 1：A Surprise for Jello（社區場所）",
          theme: "社區轉銜必學：認識社區重要地點",
          aac: {
            type: "builder",
            promptEn: "Where are you going?",
            promptZh: "你要去哪裡？點一張社區地點卡回答",
            template: (c) => `I'm going to the ${c.word}.`
          },
          dailyPhrases: [
            { en: "Where are you going?", zh: "你要去哪裡？", emoji: "🗺️", bg: "#E0F2FE" },
            { en: "Let's go to the park!", zh: "我們去公園吧！", emoji: "🌳", bg: "#DCFCE7" },
            { en: "Let's go to the supermarket.", zh: "我們去超市買東西。", emoji: "🛒", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww6_park", word: "park", zh: "公園", emoji: "🌳", bg: "#DCFCE7", category: "places_transport", pic: "ww6/pic/park.jpg", wordCard: "ww6/word/park.jpg", phraseEn: "I'm going to the park.", phraseZh: "我要去公園。" },
            { id: "ww6_supermarket", word: "supermarket", zh: "超級市場", emoji: "🛒", bg: "#FEF3C7", category: "places_transport", pic: "ww6/pic/supermarket.jpg", wordCard: "ww6/word/supermarket.jpg", phraseEn: "I'm going to the supermarket.", phraseZh: "我要去超市。" },
            { id: "ww6_bakery", word: "bakery", zh: "麵包店", emoji: "🥐", bg: "#FFEDD5", category: "places_transport", pic: "ww6/pic/bakery.jpg", wordCard: "ww6/word/bakery.jpg", phraseEn: "I'm going to the bakery.", phraseZh: "我要去麵包店。" },
            { id: "ww6_hospital", word: "hospital", zh: "醫院", emoji: "🏥", bg: "#FEE2E2", category: "places_transport", pic: "ww6/pic/hospital.jpg", wordCard: "ww6/word/hospital.jpg", phraseEn: "I'm going to the hospital.", phraseZh: "我要去醫院。" },
            { id: "ww6_bookstore", word: "bookstore", zh: "書店", emoji: "📚", bg: "#DBEAFE", category: "places_transport", pic: "ww6/pic/bookstore.jpg", wordCard: "ww6/word/bookstore.jpg", phraseEn: "I'm going to the bookstore.", phraseZh: "我要去書店。" },
            { id: "ww6_restaurant", word: "restaurant", zh: "餐廳", emoji: "🍽️", bg: "#FCE7F3", category: "places_transport", pic: "ww6/pic/restaurant.jpg", wordCard: "ww6/word/restaurant.jpg", phraseEn: "I'm going to the restaurant.", phraseZh: "我要去餐廳。" },
            { id: "ww6_postoffice", word: "post office", zh: "郵局", emoji: "📮", bg: "#E0E7FF", category: "places_transport", pic: "ww6/pic/post_office.jpg", wordCard: "ww6/word/post_office.jpg", phraseEn: "I'm going to the post office.", phraseZh: "我要去郵局。" }
          ]
        },
        {
          id: "ww6_u2",
          title: "Unit 2：City Adventure（交通工具）",
          theme: "外出搭乘交通工具",
          aac: {
            type: "builder",
            promptEn: "How can we get there?",
            promptZh: "我們怎麼去？點一張交通工具卡回答",
            template: (c) => `We can get there by ${c.word}.`
          },
          dailyPhrases: [
            { en: "How can we get there?", zh: "我們要怎麼去那裡？", emoji: "🧭", bg: "#E0F2FE" },
            { en: "We can go by bus.", zh: "我們可以搭公車去。", emoji: "🚌", bg: "#FEF3C7" },
            { en: "Be careful on the road!", zh: "過馬路要小心！", emoji: "🚦", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww6_bus", word: "bus", zh: "公車", emoji: "🚌", bg: "#FEF3C7", category: "places_transport", pic: "ww6/pic/bus.jpg", wordCard: "ww6/word/bus.jpg", phraseEn: "We can go by bus.", phraseZh: "我們可以搭公車去。" },
            { id: "ww6_car", word: "car", zh: "汽車", emoji: "🚗", bg: "#FEE2E2", category: "places_transport", pic: "ww6/pic/car.jpg", wordCard: "ww6/word/car.jpg", phraseEn: "We can go by car.", phraseZh: "我們可以開車去。" },
            { id: "ww6_bike", word: "bike", zh: "腳踏車", emoji: "🚲", bg: "#DCFCE7", category: "places_transport", pic: "ww6/pic/bike.jpg", wordCard: "ww6/word/bike.jpg", phraseEn: "We can go by bike.", phraseZh: "我們可以騎腳踏車去。" },
            { id: "ww6_train", word: "train", zh: "火車", emoji: "🚆", bg: "#DBEAFE", category: "places_transport", pic: "ww6/pic/train.jpg", wordCard: "ww6/word/train.jpg", phraseEn: "We can go by train.", phraseZh: "我們可以搭火車去。" },
            { id: "ww6_mrt", word: "MRT", zh: "捷運", emoji: "🚇", bg: "#E0F2FE", category: "places_transport", pic: "ww6/pic/mrt.jpg", wordCard: "ww6/word/mrt.jpg", phraseEn: "We can go by MRT.", phraseZh: "我們可以搭捷運去。" },
            { id: "ww6_taxi", word: "taxi", zh: "計程車", emoji: "🚕", bg: "#FEF9C3", category: "places_transport", pic: "ww6/pic/taxi.jpg", wordCard: "ww6/word/taxi.jpg", phraseEn: "We can go by taxi.", phraseZh: "我們可以搭計程車去。" },
            { id: "ww6_plane", word: "plane", zh: "飛機", emoji: "✈️", bg: "#E0E7FF", category: "places_transport", pic: "ww6/pic/plane.jpg", wordCard: "ww6/word/plane.jpg", phraseEn: "We can go by plane.", phraseZh: "我們可以搭飛機去。" }
          ]
        },
        {
          id: "ww6_u3",
          title: "Unit 3：Clothes Shopping（衣物與購物）",
          theme: "生活自理穿衣與商店購物",
          aac: {
            type: "builder",
            promptEn: "What clothes do you want?",
            promptZh: "你想買或穿哪一件衣服？點圖卡說說看",
            template: (c) => {
              const plural = ["pants", "shorts", "sneakers", "socks"].includes(c.word);
              return plural ? `How much are the ${c.word}?` : `How much is the ${c.word}?`;
            }
          },
          dailyPhrases: [
            { en: "How much is it?", zh: "這個多少錢？", emoji: "💰", bg: "#FEF9C3" },
            { en: "I like this T-shirt.", zh: "我喜歡這件 T 恤。", emoji: "👕", bg: "#DBEAFE" },
            { en: "Put on your shoes.", zh: "請穿好鞋子。", emoji: "👟", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww6_tshirt", word: "T-shirt", zh: "T 恤", emoji: "👕", bg: "#DBEAFE", category: "school_days", pic: "ww6/pic/t-shirt.jpg", wordCard: "ww6/word/t-shirt.jpg", phraseEn: "It's a blue T-shirt.", phraseZh: "這是一件 T 恤。" },
            { id: "ww6_dress", word: "dress", zh: "洋裝", emoji: "👗", bg: "#FCE7F3", category: "school_days", pic: "ww6/pic/dress.jpg", wordCard: "ww6/word/dress.jpg", phraseEn: "How much is the dress?", phraseZh: "這件洋裝多少錢？" },
            { id: "ww6_sweater", word: "sweater", zh: "毛衣", emoji: "🧶", bg: "#FFEDD5", category: "school_days", pic: "ww6/pic/sweater.jpg", wordCard: "ww6/word/sweater.jpg", phraseEn: "It's a warm sweater.", phraseZh: "這是一件溫暖的毛衣。" },
            { id: "ww6_pants", word: "pants", zh: "長褲", emoji: "👖", bg: "#E0E7FF", category: "school_days", pic: "ww6/pic/pants.jpg", wordCard: "ww6/word/pants.jpg", phraseEn: "How much are the pants?", phraseZh: "這件長褲多少錢？" },
            { id: "ww6_shorts", word: "shorts", zh: "短褲", emoji: "🩳", bg: "#DCFCE7", category: "school_days", pic: "ww6/pic/shorts.jpg", wordCard: "ww6/word/shorts.jpg", phraseEn: "These are shorts.", phraseZh: "這是一件短褲。" },
            { id: "ww6_sneakers", word: "sneakers", zh: "運動鞋", emoji: "👟", bg: "#FEF3C7", category: "school_days", pic: "ww6/pic/sneakers.jpg", wordCard: "ww6/word/sneakers.jpg", phraseEn: "Put on your sneakers.", phraseZh: "穿上你的運動鞋。" },
            { id: "ww6_socks", word: "socks", zh: "襪子", emoji: "🧦", bg: "#FEE2E2", category: "school_days", pic: "ww6/pic/socks.jpg", wordCard: "ww6/word/socks.jpg", phraseEn: "Put on your socks.", phraseZh: "穿上你的襪子。" }
          ]
        },
        {
          id: "ww6_u4",
          title: "Unit 4：Whose Backpack Is It?（隨身物品）",
          theme: "保管自己的隨身物品",
          aac: {
            type: "builder",
            promptEn: "Whose thing is it?",
            promptZh: "這是誰的物品？點圖卡說說看",
            template: (c) => (c.word === "glasses" ? "They're my glasses." : `It's my ${c.word}.`)
          },
          dailyPhrases: [
            { en: "It's my backpack.", zh: "這是我的書包。", emoji: "🎒", bg: "#DBEAFE" },
            { en: "Where is my water bottle?", zh: "我的水壺在哪裡？", emoji: "🧴", bg: "#E0F2FE" },
            { en: "Don't forget your umbrella!", zh: "別忘了帶雨傘！", emoji: "☂️", bg: "#F3E8FF" }
          ],
          cards: [
            { id: "ww6_backpack", word: "backpack", zh: "背包 / 書包", emoji: "🎒", bg: "#DBEAFE", category: "toys_items", phraseEn: "It's my backpack.", phraseZh: "這是我的背包。" },
            { id: "ww6_bottle", word: "water bottle", zh: "水壺", emoji: "🧴", bg: "#E0F2FE", category: "toys_items", pic: "ww6/pic/water_bottle.jpg", wordCard: "ww6/word/water_bottle.jpg", phraseEn: "It's my water bottle.", phraseZh: "這是我的水壺。" },
            { id: "ww6_glasses", word: "glasses", zh: "眼鏡", emoji: "👓", bg: "#FEF3C7", category: "toys_items", pic: "ww6/pic/glasses.jpg", wordCard: "ww6/word/glasses.jpg", phraseEn: "They're my glasses.", phraseZh: "這是我的眼鏡。" },
            { id: "ww6_umbrella", word: "umbrella", zh: "雨傘", emoji: "☂️", bg: "#F3E8FF", category: "toys_items", pic: "ww6/pic/umbrella.jpg", wordCard: "ww6/word/umbrella.jpg", phraseEn: "It's my umbrella.", phraseZh: "這是我的雨傘。" },
            { id: "ww6_cap", word: "cap", zh: "鴨舌帽", emoji: "🧢", bg: "#DCFCE7", category: "toys_items", phraseEn: "It's my cap.", phraseZh: "這是我的帽子。" }
          ]
        },
        {
          id: "ww6_c",
          title: "Culture：Earth Day（地球日環保）",
          theme: "愛護地球 3R 環保行動",
          aac: {
            type: "builder",
            promptEn: "Happy Earth Day! How can we help?",
            promptZh: "地球日快樂！點一張環保行動卡",
            template: (c) => (c.word === "Earth" ? "Let's take good care of the Earth!" : `I can ${c.word} to help the Earth!`)
          },
          dailyPhrases: [
            { en: "Love the Earth!", zh: "愛護地球！", emoji: "🌍", bg: "#DCFCE7" },
            { en: "Let's recycle!", zh: "我們一起做資源回收！", emoji: "♻️", bg: "#E0F2FE" }
          ],
          cards: [
            { id: "ww6_reduce", word: "reduce", zh: "減少浪費", emoji: "🌱", bg: "#DCFCE7", category: "world_festivals", pic: "ww6/pic/reduce.jpg", wordCard: "ww6/word/reduce.jpg", phraseEn: "We can reduce waste.", phraseZh: "我們可以減少浪費。" },
            { id: "ww6_reuse", word: "reuse", zh: "重複使用", emoji: "🛍️", bg: "#FEF3C7", category: "world_festivals", pic: "ww6/pic/reuse.jpg", wordCard: "ww6/word/reuse.jpg", phraseEn: "We can reuse bags.", phraseZh: "我們可以重複使用袋子。" },
            { id: "ww6_recycle", word: "recycle", zh: "資源回收", emoji: "♻️", bg: "#E0F2FE", category: "world_festivals", pic: "ww6/pic/recycle.jpg", wordCard: "ww6/word/recycle.jpg", phraseEn: "We can recycle bottles.", phraseZh: "我們可以回收瓶子。" },
            { id: "ww6_earth", word: "Earth", zh: "地球", emoji: "🌍", bg: "#DBEAFE", category: "world_festivals", phraseEn: "Take good care of the Earth.", phraseZh: "好好照顧我們的地球。" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 7 (六年級上學期)
    // =====================================================================
    {
      id: "ww7",
      code: "六年級上學期",
      grade: "六年級上學期",
      title: "六年級上學期",
      shortTitle: "六年級上學期",
      icon: "📔",
      color: "#BE185D",
      softBg: "#FDF2F8",
      summary: "世界國家、身體不適表達、餐廳點餐、每日作息、中秋節",
      units: [
        {
          id: "ww7_u1",
          title: "Unit 1：Whale Watching（世界國家）",
          theme: "認識臺灣與世界各國",
          aac: {
            type: "builder",
            promptEn: "Where are you from?",
            promptZh: "你來自哪個國家？點一張國旗卡回答",
            template: (c) => `I'm from ${c.word}.`
          },
          dailyPhrases: [
            { en: "Where are you from?", zh: "你來自哪裡？", emoji: "🌐", bg: "#DBEAFE" },
            { en: "I'm from Taiwan.", zh: "我來自臺灣。", emoji: "🇹🇼", bg: "#FEE2E2" },
            { en: "Nice to meet you!", zh: "很高興認識你！", emoji: "🤝", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww7_taiwan", word: "Taiwan", zh: "臺灣", emoji: "🇹🇼", bg: "#FEE2E2", category: "world_festivals", pic: "ww7/pic/taiwan.jpg", wordCard: "ww7/word/taiwan.jpg", phraseEn: "I'm from Taiwan.", phraseZh: "我來自臺灣。" },
            { id: "ww7_japan", word: "Japan", zh: "日本", emoji: "🇯🇵", bg: "#FCE7F3", category: "world_festivals", pic: "ww7/pic/japan.jpg", wordCard: "ww7/word/japan.jpg", phraseEn: "She's from Japan.", phraseZh: "她來自日本。" },
            { id: "ww7_usa", word: "the USA", zh: "美國", emoji: "🇺🇸", bg: "#DBEAFE", category: "world_festivals", pic: "ww7/pic/the_usa.jpg", wordCard: "ww7/word/the_usa.jpg", phraseEn: "He's from the USA.", phraseZh: "他來自美國。" },
            { id: "ww7_uk", word: "the UK", zh: "英國", emoji: "🇬🇧", bg: "#E0E7FF", category: "world_festivals", pic: "ww7/pic/the_uk.jpg", wordCard: "ww7/word/the_uk.jpg", phraseEn: "She's from the UK.", phraseZh: "她來自英國。" },
            { id: "ww7_australia", word: "Australia", zh: "澳洲", emoji: "🇦🇺", bg: "#FEF3C7", category: "world_festivals", pic: "ww7/pic/australia.jpg", wordCard: "ww7/word/australia.jpg", phraseEn: "He's from Australia.", phraseZh: "他來自澳洲。" },
            { id: "ww7_canada", word: "Canada", zh: "加拿大", emoji: "🇨🇦", bg: "#FFEDD5", category: "world_festivals", pic: "ww7/pic/canada.jpg", wordCard: "ww7/word/canada.jpg", phraseEn: "She's from Canada.", phraseZh: "她來自加拿大。" }
          ]
        },
        {
          id: "ww7_u2",
          title: "Unit 2：Having a Cold（身體不適・健康溝通）",
          theme: "特教極重要生活功能：向師長表達哪裡不舒服！",
          aac: {
            type: "builder",
            promptEn: "What's wrong? Tell the teacher.",
            promptZh: "哪裡不舒服？點一張圖卡告訴老師或護理師",
            template: (c) => `I have a ${c.word}.`
          },
          dailyPhrases: [
            { en: "What's wrong?", zh: "你怎麼了？", emoji: "🩺", bg: "#E0F2FE" },
            { en: "I don't feel well.", zh: "我覺得不舒服。", emoji: "🤒", bg: "#FEE2E2" },
            { en: "Please get some rest.", zh: "請多休息。", emoji: "🛏️", bg: "#DCFCE7" },
            { en: "Drink more water.", zh: "多喝溫開水。", emoji: "💧", bg: "#DBEAFE" }
          ],
          cards: [
            { id: "ww7_fever", word: "fever", zh: "發燒", emoji: "🤒", bg: "#FEE2E2", category: "feelings", pic: "ww7/pic/fever.jpg", wordCard: "ww7/word/fever.jpg", phraseEn: "I have a fever.", phraseZh: "我發燒了。" },
            { id: "ww7_headache", word: "headache", zh: "頭痛", emoji: "🤕", bg: "#FFEDD5", category: "feelings", pic: "ww7/pic/headache.jpg", wordCard: "ww7/word/headache.jpg", phraseEn: "I have a headache.", phraseZh: "我頭痛。" },
            { id: "ww7_stomachache", word: "stomachache", zh: "肚子痛", emoji: "🤢", bg: "#FEF9C3", category: "feelings", pic: "ww7/pic/stomachache.jpg", wordCard: "ww7/word/stomachache.jpg", phraseEn: "I have a stomachache.", phraseZh: "我肚子痛。" },
            { id: "ww7_sorethroat", word: "sore throat", zh: "喉嚨痛", emoji: "😷", bg: "#FCE7F3", category: "feelings", pic: "ww7/pic/sore_throat.jpg", wordCard: "ww7/word/sore_throat.jpg", phraseEn: "I have a sore throat.", phraseZh: "我喉嚨痛。" },
            { id: "ww7_runnynose", word: "runny nose", zh: "流鼻水", emoji: "🤧", bg: "#E0F2FE", category: "feelings", pic: "ww7/pic/runny_nose.jpg", wordCard: "ww7/word/runny_nose.jpg", phraseEn: "I have a runny nose.", phraseZh: "我流鼻水。" },
            { id: "ww7_toothache", word: "toothache", zh: "牙痛", emoji: "🦷", bg: "#E0E7FF", category: "feelings", pic: "ww7/pic/toothache.jpg", wordCard: "ww7/word/toothache.jpg", phraseEn: "I have a toothache.", phraseZh: "我牙齒痛。" }
          ]
        },
        {
          id: "ww7_u3",
          title: "Unit 3：From Farm to Table（餐點點餐）",
          theme: "禮貌點餐與回應 Yes, please / No, thank you",
          aac: {
            type: "yesno",
            questionFn: (c) => `Would you like some ${c.word}?`,
            questionZhFn: (c) => `你想來一點「${c.zh}」嗎？`,
            yesText: "Yes, please.",
            yesZh: "好的，謝謝",
            noText: "No, thank you.",
            noZh: "不用了，謝謝"
          },
          dailyPhrases: [
            { en: "Would you like some food?", zh: "你想吃點東西嗎？", emoji: "🍽️", bg: "#FEF3C7" },
            { en: "Yes, please.", zh: "好的，請給我。", emoji: "✅", bg: "#DCFCE7" },
            { en: "No, thank you.", zh: "不用了，謝謝。", emoji: "🙏", bg: "#FEE2E2" }
          ],
          cards: [
            { id: "ww7_pasta", word: "pasta", zh: "義大利麵", emoji: "🍝", bg: "#FFEDD5", category: "food_drinks", phraseEn: "I'd like some pasta.", phraseZh: "我想吃義大利麵。" },
            { id: "ww7_curry", word: "curry rice", zh: "咖哩飯", emoji: "🍛", bg: "#FEF3C7", category: "food_drinks", phraseEn: "I'd like some curry rice.", phraseZh: "我想吃咖哩飯。" },
            { id: "ww7_steak", word: "steak", zh: "牛排", emoji: "🥩", bg: "#FEE2E2", category: "food_drinks", pic: "ww7/pic/steak.jpg", wordCard: "ww7/word/steak.jpg", phraseEn: "I'd like some steak.", phraseZh: "我想吃牛排。" },
            { id: "ww7_fries", word: "French fries", zh: "薯條", emoji: "🍟", bg: "#FEF9C3", category: "food_drinks", pic: "ww7/pic/french_fries.jpg", wordCard: "ww7/word/french_fries.jpg", phraseEn: "I'd like some French fries.", phraseZh: "我想吃薯條。" },
            { id: "ww7_dumplings", word: "dumplings", zh: "水餃", emoji: "🥟", bg: "#DCFCE7", category: "food_drinks", pic: "ww7/pic/dumplings.jpg", wordCard: "ww7/word/dumplings.jpg", phraseEn: "I'd like some dumplings.", phraseZh: "我想吃水餃。" },
            { id: "ww7_sushi", word: "sushi", zh: "壽司", emoji: "🍣", bg: "#FCE7F3", category: "food_drinks", pic: "ww7/pic/sushi.jpg", wordCard: "ww7/word/sushi.jpg", phraseEn: "I'd like some sushi.", phraseZh: "我想吃壽司。" }
          ]
        },
        {
          id: "ww7_u4",
          title: "Unit 4：A Call in the Morning（每日作息）",
          theme: "建立規律生活作息時間表（超適合 TEACCH 流程！）",
          aac: {
            type: "builder",
            promptEn: "What do you do every day?",
            promptZh: "點一張作息卡，說說每天的生活流程",
            template: (c) => `It's time to ${c.word}.`
          },
          dailyPhrases: [
            { en: "Good morning!", zh: "早安！", emoji: "🌅", bg: "#FEF9C3" },
            { en: "Time to go to school!", zh: "該上學囉！", emoji: "🏫", bg: "#DBEAFE" },
            { en: "Good night!", zh: "晚安！", emoji: "🌙", bg: "#E0E7FF" }
          ],
          cards: [
            { id: "ww7_getup", word: "get up", zh: "起床", emoji: "⏰", bg: "#FEF9C3", category: "actions", pic: "ww7/pic/get_up.jpg", wordCard: "ww7/word/get_up.jpg", phraseEn: "I get up at six thirty.", phraseZh: "我六點半起床。" },
            { id: "ww7_breakfast", word: "have breakfast", zh: "吃早餐", emoji: "🥞", bg: "#FFEDD5", category: "actions", pic: "ww7/pic/have_breakfast.jpg", wordCard: "ww7/word/have_breakfast.jpg", phraseEn: "I have breakfast at seven.", phraseZh: "我七點吃早餐。" },
            { id: "ww7_school", word: "go to school", zh: "上學", emoji: "🏫", bg: "#DBEAFE", category: "actions", pic: "ww7/pic/go_to_school.jpg", wordCard: "ww7/word/go_to_school.jpg", phraseEn: "I go to school at seven thirty.", phraseZh: "我七點半上學。" },
            { id: "ww7_gohome", word: "go home", zh: "回家", emoji: "🏠", bg: "#DCFCE7", category: "actions", pic: "ww7/pic/go_home.jpg", wordCard: "ww7/word/go_home.jpg", phraseEn: "I go home at four.", phraseZh: "我四點回家。" },
            { id: "ww7_homework", word: "do my homework", zh: "寫功課", emoji: "📝", bg: "#F3E8FF", category: "actions", pic: "ww7/pic/do_my_homework.jpg", wordCard: "ww7/word/do_my_homework.jpg", phraseEn: "I do my homework.", phraseZh: "我寫功課。" },
            { id: "ww7_bed", word: "go to bed", zh: "上床睡覺", emoji: "🛏️", bg: "#E0E7FF", category: "actions", pic: "ww7/pic/go_to_bed.jpg", wordCard: "ww7/word/go_to_bed.jpg", phraseEn: "I go to bed at nine.", phraseZh: "我九點睡覺。" }
          ]
        },
        {
          id: "ww7_c",
          title: "Culture：Moon Festival（中秋節）",
          theme: "中秋團圓烤肉與賞月",
          aac: {
            type: "builder",
            promptEn: "Happy Moon Festival!",
            promptZh: "中秋節快樂！點一張圖卡說說看",
            template: (c) => `Happy Moon Festival! I like ${c.word}.`
          },
          dailyPhrases: [
            { en: "Happy Moon Festival!", zh: "中秋節快樂！", emoji: "🌕", bg: "#FEF9C3" },
            { en: "Look at the full moon!", zh: "看那輪滿月！", emoji: "🐇", bg: "#E0E7FF" }
          ],
          cards: [
            { id: "ww7_mooncake", word: "mooncake", zh: "月餅", emoji: "🥮", bg: "#FFEDD5", category: "world_festivals", pic: "ww7/pic/mooncake.jpg", wordCard: "ww7/word/mooncake.jpg", phraseEn: "I eat mooncakes.", phraseZh: "我吃月餅。" },
            { id: "ww7_pomelo", word: "pomelo", zh: "柚子", emoji: "🍈", bg: "#DCFCE7", category: "world_festivals", pic: "ww7/pic/pomelo.jpg", wordCard: "ww7/word/pomelo.jpg", phraseEn: "I like pomelos.", phraseZh: "我喜歡吃柚子。" },
            { id: "ww7_bbq", word: "barbecue", zh: "烤肉", emoji: "🍖", bg: "#FEE2E2", category: "world_festivals", pic: "ww7/pic/barbecue.jpg", phraseEn: "We have a barbecue.", phraseZh: "我們一起烤肉。" },
            { id: "ww7_fullmoon", word: "full moon", zh: "滿月", emoji: "🌕", bg: "#FEF9C3", category: "world_festivals", pic: "ww7/pic/full_moon.jpg", wordCard: "ww7/word/full_moon.jpg", phraseEn: "Watch the full moon!", phraseZh: "一起賞滿月！" }
          ]
        }
      ]
    },

    // =====================================================================
    // Wonder World 8 (六年級下學期)
    // =====================================================================
    {
      id: "ww8",
      code: "六年級下學期",
      grade: "六年級下學期",
      title: "六年級下學期",
      shortTitle: "六年級下學期",
      icon: "📕",
      color: "#4F46E5",
      softBg: "#EEF2FF",
      summary: "休閒活動、夢想職業、過去時間地點、休閒場所、父親節",
      units: [
        {
          id: "ww8_u1",
          title: "Unit 1：A New Friend（休閒活動）",
          theme: "表達課餘時間喜歡的休閒興趣",
          aac: {
            type: "builder",
            promptEn: "What do you like to do?",
            promptZh: "有空時你喜歡做什麼？點一張活動卡回答",
            template: (c) => `I like to ${c.word}.`
          },
          dailyPhrases: [
            { en: "What do you like to do?", zh: "你喜歡做什麼？", emoji: "🎧", bg: "#E0E7FF" },
            { en: "Let's go outdoors!", zh: "我們去戶外走走！", emoji: "🌲", bg: "#DCFCE7" },
            { en: "Do you like to listen to music?", zh: "你喜歡聽音樂嗎？", emoji: "🎵", bg: "#FCE7F3" }
          ],
          cards: [
            { id: "ww8_music", word: "listen to music", zh: "聽音樂", emoji: "🎧", bg: "#FCE7F3", category: "actions", pic: "ww8/pic/listen_to_music.jpg", wordCard: "ww8/word/listen_to_music.jpg", phraseEn: "I like to listen to music.", phraseZh: "我喜歡聽音樂。" },
            { id: "ww8_basketball", word: "play basketball", zh: "打籃球", emoji: "🏀", bg: "#FFEDD5", category: "actions", pic: "ww8/pic/play_basketball.jpg", wordCard: "ww8/word/play_basketball.jpg", phraseEn: "I like to play basketball.", phraseZh: "我喜歡打籃球。" },
            { id: "ww8_tv", word: "watch TV", zh: "看電視", emoji: "📺", bg: "#DBEAFE", category: "actions", pic: "ww8/pic/watch_tv.jpg", wordCard: "ww8/word/watch_tv.jpg", phraseEn: "I like to watch TV.", phraseZh: "我喜歡看電視。" },
            { id: "ww8_swimming", word: "go swimming", zh: "去游泳", emoji: "🏊", bg: "#E0F2FE", category: "actions", pic: "ww8/pic/go_swimming.jpg", wordCard: "ww8/word/go_swimming.jpg", phraseEn: "I like to go swimming.", phraseZh: "我喜歡去游泳。" },
            { id: "ww8_shopping", word: "go shopping", zh: "去逛街購物", emoji: "🛍️", bg: "#F3E8FF", category: "actions", pic: "ww8/pic/go_shopping.jpg", wordCard: "ww8/word/go_shopping.jpg", phraseEn: "I like to go shopping.", phraseZh: "我喜歡去逛街。" },
            { id: "ww8_hiking", word: "go hiking", zh: "去健行踏青", emoji: "🥾", bg: "#DCFCE7", category: "actions", pic: "ww8/pic/go_hiking.jpg", wordCard: "ww8/word/go_hiking.jpg", phraseEn: "I like to go hiking.", phraseZh: "我喜歡去健行。" },
            { id: "ww8_camping", word: "go camping", zh: "去露營", emoji: "⛺", bg: "#FEF3C7", category: "actions", pic: "ww8/pic/go_camping.jpg", wordCard: "ww8/word/go_camping.jpg", phraseEn: "I like to go camping.", phraseZh: "我喜歡去露營。" }
          ]
        },
        {
          id: "ww8_u2",
          title: "Unit 2：Kevin's Dream Job（夢想職業）",
          theme: "探索各行各業與表達夢想",
          aac: {
            type: "builder",
            promptEn: "What do you want to be?",
            promptZh: "長大後你想做什麼工作？點一張職業卡回答",
            template: (c) => (c.word === "artist" ? "I want to be an artist." : `I want to be a ${c.word}.`)
          },
          dailyPhrases: [
            { en: "What do you want to be?", zh: "你想當什麼？", emoji: "⭐", bg: "#FEF9C3" },
            { en: "You can do it!", zh: "你一定做得到！", emoji: "💪", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww8_artist", word: "artist", zh: "藝術家 / 畫家", emoji: "🎨", bg: "#FCE7F3", category: "family_jobs", pic: "ww8/pic/artist.jpg", wordCard: "ww8/word/artist.jpg", phraseEn: "I want to be an artist.", phraseZh: "我想當藝術家。" },
            { id: "ww8_singer", word: "singer", zh: "歌手", emoji: "🎤", bg: "#F3E8FF", category: "family_jobs", pic: "ww8/pic/singer.jpg", wordCard: "ww8/word/singer.jpg", phraseEn: "I want to be a singer.", phraseZh: "我想當歌手。" },
            { id: "ww8_farmer", word: "farmer", zh: "農夫", emoji: "👨‍🌾", bg: "#DCFCE7", category: "family_jobs", pic: "ww8/pic/farmer.jpg", wordCard: "ww8/word/farmer.jpg", phraseEn: "I want to be a farmer.", phraseZh: "我想當農夫。" },
            { id: "ww8_dentist", word: "dentist", zh: "牙醫", emoji: "🦷", bg: "#E0F2FE", category: "family_jobs", pic: "ww8/pic/dentist.jpg", wordCard: "ww8/word/dentist.jpg", phraseEn: "I want to be a dentist.", phraseZh: "我想當牙醫。" },
            { id: "ww8_driver", word: "bus driver", zh: "公車司機", emoji: "🚌", bg: "#FEF3C7", category: "family_jobs", pic: "ww8/pic/bus_driver.jpg", wordCard: "ww8/word/bus_driver.jpg", phraseEn: "I want to be a bus driver.", phraseZh: "我想當公車司機。" },
            { id: "ww8_police", word: "police officer", zh: "警察", emoji: "👮", bg: "#DBEAFE", category: "family_jobs", pic: "ww8/pic/police_officer.jpg", wordCard: "ww8/word/police_officer.jpg", phraseEn: "I want to be a police officer.", phraseZh: "我想當警察。" }
          ]
        },
        {
          id: "ww8_u3",
          title: "Unit 3：Where Was Kevin?（過去時間）",
          theme: "回想昨天、昨晚與剛剛去過哪裡",
          aac: {
            type: "yesno",
            questionFn: (c) => `Were you at home ${c.word}?`,
            questionZhFn: (c) => `你「${c.zh}」在家裡嗎？`,
            yesText: "Yes, I was.",
            yesZh: "是的，我在",
            noText: "No, I wasn't.",
            noZh: "不，我不在"
          },
          dailyPhrases: [
            { en: "Where were you yesterday?", zh: "你昨天在哪裡？", emoji: "📅", bg: "#DBEAFE" },
            { en: "I was at home.", zh: "我那時候在家。", emoji: "🏠", bg: "#DCFCE7" },
            { en: "I was at school.", zh: "我那時候在學校。", emoji: "🏫", bg: "#FEF3C7" }
          ],
          cards: [
            { id: "ww8_yesterday", word: "yesterday", zh: "昨天", emoji: "⬅️", bg: "#DBEAFE", category: "numbers", pic: "ww8/pic/yesterday.jpg", wordCard: "ww8/word/yesterday.jpg", phraseEn: "I was at school yesterday.", phraseZh: "我昨天在學校。" },
            { id: "ww8_lastnight", word: "last night", zh: "昨晚", emoji: "🌙", bg: "#E0E7FF", category: "numbers", pic: "ww8/pic/last_night.jpg", wordCard: "ww8/word/last_night.jpg", phraseEn: "I was at home last night.", phraseZh: "我昨晚在家裡。" },
            { id: "ww8_thismorning", word: "this morning", zh: "今天早上", emoji: "🌅", bg: "#FEF9C3", category: "numbers", phraseEn: "I was at the park this morning.", phraseZh: "我今天早上在公園。" },
            { id: "ww8_hourago", word: "an hour ago", zh: "一小時前", emoji: "⏳", bg: "#FFEDD5", category: "numbers", pic: "ww8/pic/an_hour_ago.jpg", wordCard: "ww8/word/an_hour_ago.jpg", phraseEn: "I was here an hour ago.", phraseZh: "我一小時前在這裡。" }
          ]
        },
        {
          id: "ww8_u4",
          title: "Unit 4：Friends Forever（休閒場所）",
          theme: "與朋友同遊的社區休閒地點",
          aac: {
            type: "builder",
            promptEn: "Where were you yesterday?",
            promptZh: "你昨天去了哪裡？點一張地點卡回答",
            template: (c) => `I was at the ${c.word}.`
          },
          dailyPhrases: [
            { en: "We are friends forever!", zh: "我們是永遠的好朋友！", emoji: "🤝", bg: "#FCE7F3" },
            { en: "I was at the library.", zh: "我那時候在圖書館。", emoji: "🏛️", bg: "#DBEAFE" },
            { en: "Let's go to the night market!", zh: "我們去逛夜市吧！", emoji: "🏮", bg: "#FFEDD5" }
          ],
          cards: [
            { id: "ww8_library", word: "library", zh: "圖書館", emoji: "🏛️", bg: "#DBEAFE", category: "places_transport", pic: "ww8/pic/library.jpg", wordCard: "ww8/word/library.jpg", phraseEn: "I was at the library.", phraseZh: "我當時在圖書館。" },
            { id: "ww8_museum", word: "museum", zh: "博物館", emoji: "🖼️", bg: "#F3E8FF", category: "places_transport", pic: "ww8/pic/museum.jpg", wordCard: "ww8/word/museum.jpg", phraseEn: "I was at the museum.", phraseZh: "我當時在博物館。" },
            { id: "ww8_coffee", word: "coffee shop", zh: "咖啡廳", emoji: "☕", bg: "#FFEDD5", category: "places_transport", pic: "ww8/pic/coffee_shop.jpg", wordCard: "ww8/word/coffee_shop.jpg", phraseEn: "I was at the coffee shop.", phraseZh: "我當時在咖啡廳。" },
            { id: "ww8_movie", word: "movie theater", zh: "電影院", emoji: "🎬", bg: "#E0E7FF", category: "places_transport", pic: "ww8/pic/movie_theater.jpg", wordCard: "ww8/word/movie_theater.jpg", phraseEn: "I was at the movie theater.", phraseZh: "我當時在電影院。" },
            { id: "ww8_nightmarket", word: "night market", zh: "夜市", emoji: "🏮", bg: "#FEE2E2", category: "places_transport", pic: "ww8/pic/night_market.jpg", wordCard: "ww8/word/night_market.jpg", phraseEn: "I was at the night market.", phraseZh: "我當時在夜市。" },
            { id: "ww8_sports", word: "sports center", zh: "運動中心", emoji: "🏟️", bg: "#DCFCE7", category: "places_transport", pic: "ww8/pic/sports_center.jpg", wordCard: "ww8/word/sports_center.jpg", phraseEn: "I was at the sports center.", phraseZh: "我當時在運動中心。" }
          ]
        },
        {
          id: "ww8_c",
          title: "Culture：Father's Day（父親節）",
          theme: "感謝爸爸與表達關愛",
          aac: {
            type: "builder",
            promptEn: "Happy Father's Day!",
            promptZh: "父親節快樂！點一張圖卡向爸爸表達愛",
            template: (c) => {
              if (c.word === "Dad") return "Happy Father's Day! I love my dad!";
              if (c.word === "hug") return "Here is a big hug for you, Dad!";
              if (c.word === "help") return "I can help you, Dad!";
              return "I love you, Dad!";
            }
          },
          dailyPhrases: [
            { en: "Happy Father's Day!", zh: "父親節快樂！", emoji: "👔", bg: "#DBEAFE" },
            { en: "I love my dad!", zh: "我愛我的爸爸！", emoji: "❤️", bg: "#FEE2E2" },
            { en: "Thank you, Dad!", zh: "謝謝爸爸！", emoji: "🙏", bg: "#DCFCE7" }
          ],
          cards: [
            { id: "ww8_dad", word: "Dad", zh: "爸爸", emoji: "👨", bg: "#DBEAFE", category: "world_festivals", pic: "ww2/pic/father.jpg", phraseEn: "I love my dad.", phraseZh: "我愛我的爸爸。" },
            { id: "ww8_hug", word: "hug", zh: "擁抱", emoji: "🤗", bg: "#DCFCE7", category: "world_festivals", phraseEn: "Give Dad a big hug.", phraseZh: "給爸爸一個大擁抱。" },
            { id: "ww8_love", word: "love", zh: "愛", emoji: "❤️", bg: "#FEE2E2", category: "world_festivals", phraseEn: "I love you, Dad.", phraseZh: "爸爸我愛你。" },
            { id: "ww8_help", word: "help", zh: "幫忙做家事", emoji: "🧹", bg: "#FEF3C7", category: "world_festivals", phraseEn: "I can help my dad.", phraseZh: "我可以幫爸爸的忙。" }
          ]
        }
      ]
    }
  ]
};
