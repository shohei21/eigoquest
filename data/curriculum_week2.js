// EigoQuest curriculum data — Week 2 (Day 8-14)
// Theme: 街で使う英語 (English used around town)
window.CURRICULUM_W2 = [
  {
    day: 8,
    week: 2,
    title: "値段をたずねよう",
    topic: "shopping_price",
    review: false,
    vocab: [
      { en: "How much is this?", ja: "これはいくらですか?" },
      { en: "It's on sale.", ja: "セール中です" },
      { en: "Can I get a discount?", ja: "割引してもらえますか?" },
      { en: "That's a good price.", ja: "いい値段ですね" },
      { en: "It's too expensive.", ja: "それは高すぎます" },
      { en: "Do you have a cheaper one?", ja: "もっと安いものはありますか?" },
      { en: "I'll take this one.", ja: "これをいただきます" },
      { en: "Can I pay by card?", ja: "カードで払えますか?" }
    ],
    listening: [
      { type: "choice", audio: "How much is this?",
        question: "何と言っている?",
        choices: ["これはいくらですか?", "これは何ですか?", "これは誰のですか?", "これはどこにありますか?"], answer: 0 },
      { type: "choice", audio: "It's too expensive.",
        question: "何と言っている?",
        choices: ["それは高すぎます", "それは安いです", "それは重すぎます", "それは大きすぎます"], answer: 0 },
      { type: "fill", audio: "Can I get a discount?",
        sentence: "Can I get a ___?", choices: ["discount", "discounts", "discounted", "discounting"], answer: 0 },
      { type: "fill", audio: "Do you have a cheaper one?",
        sentence: "Do you have a ___ one?", choices: ["cheaper", "cheap", "cheapest", "cheaply"], answer: 0 },
      { type: "order", audio: "That's a good price.",
        words: ["That's", "a", "good", "price."] },
      { type: "order", audio: "Can I pay by card?",
        words: ["Can", "I", "pay", "by", "card?"] }
    ],
    speaking: [
      { ja: "これはいくらですか?", en: "How much is this?" },
      { ja: "割引してもらえますか?", en: "Can I get a discount?" },
      { ja: "それは高すぎます。", en: "It's too expensive." },
      { ja: "もっと安いものはありますか?", en: "Do you have a cheaper one?" },
      { ja: "これをいただきます。", en: "I'll take this one." },
      { ja: "カードで払えますか?", en: "Can I pay by card?" }
    ],
    dialogue: {
      title: "お店で値段交渉",
      partner: "店員(Store Clerk)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Hi there! Can I help you find something?", ja: "いらっしゃいませ!何かお探しですか?" },
        { speaker: "user", choices: [
          { en: "Yes, how much is this?", ja: "はい、これはいくらですか?", best: true },
          { en: "This.", ja: "これ。(単語だけで不自然)", best: false },
          { en: "Where is this?", ja: "これはどこですか?(値段を聞いていない)", best: false }
        ] },
        { speaker: "partner", en: "That one is 5,000 yen.", ja: "そちらは5000円です。" },
        { speaker: "user", choices: [
          { en: "That's too expensive. Do you have a cheaper one?", ja: "それは高すぎます。もっと安いものはありますか?", best: true },
          { en: "Expensive I like.", ja: "高い私好き。(意味が通らない)", best: false },
          { en: "Give me money.", ja: "お金をください。(場面にそぐわない失礼な発言)", best: false }
        ] },
        { speaker: "partner", en: "Sure, this one is 3,000 yen and it's on sale.", ja: "もちろんです、こちらは3000円でセール中です。" },
        { speaker: "user", choices: [
          { en: "That's a good price. I'll take this one.", ja: "いい値段ですね。これをいただきます。", best: true },
          { en: "No good take not.", ja: "良くない取らない。(語順が変)", best: false },
          { en: "I hate sales.", ja: "セールが嫌いです。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "Great choice! How would you like to pay?", ja: "いい選択ですね!お支払い方法は?" },
        { speaker: "user", choices: [
          { en: "Can I pay by card?", ja: "カードで払えますか?", best: true },
          { en: "Card.", ja: "カード。(単語だけで不自然)", best: false },
          { en: "Pay you.", ja: "払うあなた。(意味が逆転している)", best: false }
        ] }
      ]
    }
  },
  {
    day: 9,
    week: 2,
    title: "試着とサイズを伝えよう",
    topic: "fitting_size",
    review: false,
    vocab: [
      { en: "Can I try this on?", ja: "これを試着してもいいですか?" },
      { en: "Where's the fitting room?", ja: "試着室はどこですか?" },
      { en: "Do you have a bigger size?", ja: "もっと大きいサイズはありますか?" },
      { en: "This is too small.", ja: "これは小さすぎます" },
      { en: "It fits perfectly.", ja: "ぴったりです" },
      { en: "What size are you?", ja: "サイズはいくつですか?" },
      { en: "I'm a medium.", ja: "Mサイズです" },
      { en: "This doesn't suit me.", ja: "これは私に似合いません" }
    ],
    listening: [
      { type: "choice", audio: "Can I try this on?",
        question: "何と言っている?",
        choices: ["これを試着してもいいですか?", "これを買いたいです", "これは誰のですか?", "これを返品したいです"], answer: 0 },
      { type: "choice", audio: "It fits perfectly.",
        question: "何と言っている?",
        choices: ["ぴったりです", "全然合いません", "大きすぎます", "色が違います"], answer: 0 },
      { type: "fill", audio: "Do you have a bigger size?",
        sentence: "Do you have a ___ size?", choices: ["bigger", "big", "biggest", "bigly"], answer: 0 },
      { type: "fill", audio: "This is too small.",
        sentence: "This is too ___.", choices: ["small", "smaller", "smallest", "smally"], answer: 0 },
      { type: "order", audio: "Where's the fitting room?",
        words: ["Where's", "the", "fitting", "room?"] },
      { type: "order", audio: "This doesn't suit me.",
        words: ["This", "doesn't", "suit", "me."] }
    ],
    speaking: [
      { ja: "これを試着してもいいですか?", en: "Can I try this on?" },
      { ja: "試着室はどこですか?", en: "Where's the fitting room?" },
      { ja: "もっと大きいサイズはありますか?", en: "Do you have a bigger size?" },
      { ja: "これは小さすぎます。", en: "This is too small." },
      { ja: "ぴったりです。", en: "It fits perfectly." },
      { ja: "Mサイズです。", en: "I'm a medium." }
    ],
    dialogue: {
      title: "試着室で",
      partner: "店員(Store Clerk)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Hi! Are you looking for anything specific?", ja: "いらっしゃいませ!何かお探しですか?" },
        { speaker: "user", choices: [
          { en: "Yes, can I try this on?", ja: "はい、これを試着してもいいですか?", best: true },
          { en: "Try.", ja: "試す。(単語だけで不自然)", best: false },
          { en: "This is mine already.", ja: "これはもう私のです。(場面に合わない)", best: false }
        ] },
        { speaker: "partner", en: "Sure! What size are you?", ja: "もちろんです!サイズはいくつですか?" },
        { speaker: "user", choices: [
          { en: "I'm a medium.", ja: "Mサイズです。", best: true },
          { en: "Medium size not know.", ja: "Mサイズ知らない。(語順・文法が崩れている)", best: false },
          { en: "I don't wear clothes.", ja: "服を着ません。(意味不明で場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "Here you go. How does it fit?", ja: "どうぞ。サイズはどうですか?" },
        { speaker: "user", choices: [
          { en: "This is too small. Do you have a bigger size?", ja: "これは小さすぎます。もっと大きいサイズはありますか?", best: true },
          { en: "Small I like it.", ja: "小さい私好き。(場面にそぐわない: サイズが合わないと言った直後に好きと言う矛盾)", best: false },
          { en: "Big give me now.", ja: "大きいすぐちょうだい。(ぶっきらぼうで失礼)", best: false }
        ] },
        { speaker: "partner", en: "Sure, try this one. It's one size up.", ja: "はい、こちらをどうぞ。ワンサイズ大きいです。" },
        { speaker: "user", choices: [
          { en: "It fits perfectly! I'll take it.", ja: "ぴったりです!これをいただきます。", best: true },
          { en: "Perfectly not fits.", ja: "ぴったり合わない。(意味が逆になっている)", best: false },
          { en: "This doesn't suit me at all.", ja: "これは全然似合いません。(直前で満足した流れと矛盾)", best: false }
        ] }
      ]
    }
  },
  {
    day: 10,
    week: 2,
    title: "レストランで注文しよう",
    topic: "restaurant_order",
    review: false,
    vocab: [
      { en: "Are you ready to order?", ja: "ご注文はお決まりですか?" },
      { en: "I'd like the pasta, please.", ja: "パスタをお願いします" },
      { en: "Can I see the menu?", ja: "メニューを見せてもらえますか?" },
      { en: "What do you recommend?", ja: "おすすめは何ですか?" },
      { en: "I'll have the same.", ja: "同じものをお願いします" },
      { en: "Could I get some water?", ja: "お水をいただけますか?" },
      { en: "Is this dish spicy?", ja: "この料理は辛いですか?" },
      { en: "Check, please.", ja: "お会計をお願いします" }
    ],
    listening: [
      { type: "choice", audio: "What do you recommend?",
        question: "何と言っている?",
        choices: ["おすすめは何ですか?", "何が食べたいですか?", "何を注文しましたか?", "メニューはどこですか?"], answer: 0 },
      { type: "choice", audio: "Is this dish spicy?",
        question: "何と言っている?",
        choices: ["この料理は辛いですか?", "この料理は甘いですか?", "この料理は高いですか?", "この料理は熱いですか?"], answer: 0 },
      { type: "fill", audio: "I'd like the pasta, please.",
        sentence: "I'd ___ the pasta, please.", choices: ["like", "likes", "liking", "liked"], answer: 0 },
      { type: "fill", audio: "Could I get some water?",
        sentence: "Could I get some ___?", choices: ["water", "waters", "watery", "waterred"], answer: 0 },
      { type: "order", audio: "Are you ready to order?",
        words: ["Are", "you", "ready", "to", "order?"] },
      { type: "order", audio: "Check, please.",
        words: ["Check,", "please."] }
    ],
    speaking: [
      { ja: "メニューを見せてもらえますか?", en: "Can I see the menu?" },
      { ja: "おすすめは何ですか?", en: "What do you recommend?" },
      { ja: "パスタをお願いします。", en: "I'd like the pasta, please." },
      { ja: "お水をいただけますか?", en: "Could I get some water?" },
      { ja: "この料理は辛いですか?", en: "Is this dish spicy?" },
      { ja: "お会計をお願いします。", en: "Check, please." }
    ],
    dialogue: {
      title: "レストランで注文",
      partner: "ウェイター(Waiter)", partnerEmoji: "🧑‍🍳",
      turns: [
        { speaker: "partner", en: "Welcome! Can I get you something to drink first?", ja: "いらっしゃいませ!まず飲み物はいかがですか?" },
        { speaker: "user", choices: [
          { en: "Could I get some water, please?", ja: "お水をいただけますか?", best: true },
          { en: "Water.", ja: "水。(単語だけで不自然)", best: false },
          { en: "Give drink now.", ja: "飲み物すぐちょうだい。(ぶっきらぼうで失礼)", best: false }
        ] },
        { speaker: "partner", en: "Sure. Are you ready to order?", ja: "かしこまりました。ご注文はお決まりですか?" },
        { speaker: "user", choices: [
          { en: "What do you recommend?", ja: "おすすめは何ですか?", best: true },
          { en: "Recommend.", ja: "おすすめ。(単語だけで不自然)", best: false },
          { en: "I know everything already.", ja: "もう全部知っています。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "The pasta is very popular here.", ja: "こちらのパスタがとても人気です。" },
        { speaker: "user", choices: [
          { en: "Great, I'd like the pasta, please.", ja: "いいですね、パスタをお願いします。", best: true },
          { en: "Pasta hate.", ja: "パスタ嫌い。(直前の流れと矛盾)", best: false },
          { en: "Please the pasta like I'd.", ja: "お願いパスタ好き私は。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Sounds good! Anything else?", ja: "かしこまりました!他にご注文は?" },
        { speaker: "user", choices: [
          { en: "No, that's all. Check, please.", ja: "いいえ、以上です。お会計をお願いします。", best: true },
          { en: "Check no.", ja: "会計ない。(意味が逆)", best: false },
          { en: "Give me everything.", ja: "全部ください。(場面にそぐわない過剰な発言)", best: false }
        ] }
      ]
    }
  },
  {
    day: 11,
    week: 2,
    title: "カフェで注文しよう",
    topic: "cafe",
    review: false,
    vocab: [
      { en: "Can I get a medium latte?", ja: "ミディアムラテをください" },
      { en: "For here or to go?", ja: "店内でお召し上がりですか、お持ち帰りですか?" },
      { en: "To go, please.", ja: "持ち帰りでお願いします" },
      { en: "Do you have decaf?", ja: "カフェインレスはありますか?" },
      { en: "Can I get extra sugar?", ja: "砂糖を追加してもらえますか?" },
      { en: "That's everything, thanks.", ja: "以上です、ありがとうございます" },
      { en: "Is there Wi-Fi here?", ja: "ここにWi-Fiはありますか?" },
      { en: "I'll have an iced coffee.", ja: "アイスコーヒーをください" }
    ],
    listening: [
      { type: "choice", audio: "For here or to go?",
        question: "何と言っている?",
        choices: ["店内でお召し上がりですか、お持ち帰りですか?", "何が飲みたいですか?", "お会計はいくらですか?", "何名様ですか?"], answer: 0 },
      { type: "choice", audio: "Do you have decaf?",
        question: "何と言っている?",
        choices: ["カフェインレスはありますか?", "冷たいのはありますか?", "甘いのはありますか?", "割引はありますか?"], answer: 0 },
      { type: "fill", audio: "Can I get a medium latte?",
        sentence: "Can I get a ___ latte?", choices: ["medium", "mediums", "middle", "median"], answer: 0 },
      { type: "fill", audio: "Is there Wi-Fi here?",
        sentence: "Is there ___ here?", choices: ["Wi-Fi", "internet cable", "computer", "phone"], answer: 0 },
      { type: "order", audio: "To go, please.",
        words: ["To", "go,", "please."] },
      { type: "order", audio: "I'll have an iced coffee.",
        words: ["I'll", "have", "an", "iced", "coffee."] }
    ],
    speaking: [
      { ja: "ミディアムラテをください。", en: "Can I get a medium latte?" },
      { ja: "持ち帰りでお願いします。", en: "To go, please." },
      { ja: "カフェインレスはありますか?", en: "Do you have decaf?" },
      { ja: "砂糖を追加してもらえますか?", en: "Can I get extra sugar?" },
      { ja: "ここにWi-Fiはありますか?", en: "Is there Wi-Fi here?" },
      { ja: "アイスコーヒーをください。", en: "I'll have an iced coffee." }
    ],
    dialogue: {
      title: "カフェで注文",
      partner: "バリスタ(Barista)", partnerEmoji: "☕",
      turns: [
        { speaker: "partner", en: "Hi, what can I get for you?", ja: "いらっしゃいませ、ご注文は?" },
        { speaker: "user", choices: [
          { en: "Can I get a medium latte?", ja: "ミディアムラテをください。", best: true },
          { en: "Latte.", ja: "ラテ。(単語だけで不自然)", best: false },
          { en: "You get latte.", ja: "あなたラテ取る。(意味が逆)", best: false }
        ] },
        { speaker: "partner", en: "Sure. For here or to go?", ja: "かしこまりました。店内ですか、お持ち帰りですか?" },
        { speaker: "user", choices: [
          { en: "To go, please.", ja: "持ち帰りでお願いします。", best: true },
          { en: "Go.", ja: "行く。(単語だけで不自然)", best: false },
          { en: "Here never.", ja: "ここ決して。(意味が不明瞭で不自然)", best: false }
        ] },
        { speaker: "partner", en: "Got it. Anything else?", ja: "了解です。他にご注文はありますか?" },
        { speaker: "user", choices: [
          { en: "Do you have decaf?", ja: "カフェインレスはありますか?", best: true },
          { en: "Decaf.", ja: "デカフェ。(単語だけで不自然)", best: false },
          { en: "I hate coffee.", ja: "コーヒーが嫌いです。(場面にそぐわない: コーヒーを頼んでいる最中)", best: false }
        ] },
        { speaker: "partner", en: "Yes, we do. Would you like extra sugar too?", ja: "はい、ございます。砂糖の追加もいかがですか?" },
        { speaker: "user", choices: [
          { en: "Yes, can I get extra sugar?", ja: "はい、砂糖を追加してもらえますか?", best: true },
          { en: "Sugar no way.", ja: "砂糖ありえない。(唐突で不自然)", best: false },
          { en: "Extra get I sugar can.", ja: "追加取る私砂糖できる。(語順が変)", best: false }
        ] }
      ]
    }
  },
  {
    day: 12,
    week: 2,
    title: "お会計をしよう",
    topic: "payment",
    review: false,
    vocab: [
      { en: "How much do I owe you?", ja: "おいくらですか?" },
      { en: "Can I pay in cash?", ja: "現金で払えますか?" },
      { en: "Do you accept credit cards?", ja: "クレジットカードは使えますか?" },
      { en: "Keep the change.", ja: "お釣りは結構です" },
      { en: "Can I have a receipt?", ja: "レシートをもらえますか?" },
      { en: "Let's split the bill.", ja: "割り勘にしましょう" },
      { en: "It's on me.", ja: "私がおごります" },
      { en: "I think there's a mistake.", ja: "間違いがあると思います" }
    ],
    listening: [
      { type: "choice", audio: "Do you accept credit cards?",
        question: "何と言っている?",
        choices: ["クレジットカードは使えますか?", "現金しかないですか?", "割引はありますか?", "レシートはありますか?"], answer: 0 },
      { type: "choice", audio: "It's on me.",
        question: "何と言っている?",
        choices: ["私がおごります", "割り勘にしましょう", "お金がありません", "高すぎます"], answer: 0 },
      { type: "fill", audio: "Can I have a receipt?",
        sentence: "Can I have a ___?", choices: ["receipt", "receive", "recipe", "reception"], answer: 0 },
      { type: "fill", audio: "Keep the change.",
        sentence: "Keep the ___.", choices: ["change", "changed", "changes", "changing"], answer: 0 },
      { type: "order", audio: "How much do I owe you?",
        words: ["How", "much", "do", "I", "owe", "you?"] },
      { type: "order", audio: "I think there's a mistake.",
        words: ["I", "think", "there's", "a", "mistake."] }
    ],
    speaking: [
      { ja: "おいくらですか?", en: "How much do I owe you?" },
      { ja: "現金で払えますか?", en: "Can I pay in cash?" },
      { ja: "クレジットカードは使えますか?", en: "Do you accept credit cards?" },
      { ja: "お釣りは結構です。", en: "Keep the change." },
      { ja: "割り勘にしましょう。", en: "Let's split the bill." },
      { ja: "私がおごります。", en: "It's on me." }
    ],
    dialogue: {
      title: "お会計の場面",
      partner: "店員(Cashier)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Okay, your total is 3,200 yen.", ja: "はい、合計3200円です。" },
        { speaker: "user", choices: [
          { en: "Do you accept credit cards?", ja: "クレジットカードは使えますか?", best: true },
          { en: "Cards.", ja: "カード。(単語だけで不自然)", best: false },
          { en: "Money you have?", ja: "お金あなた持ってる?(意味が逆で失礼)", best: false }
        ] },
        { speaker: "partner", en: "Yes, we do. Cash or card?", ja: "はい、使えます。現金かカードどちらにしますか?" },
        { speaker: "user", choices: [
          { en: "Can I pay in cash, actually?", ja: "実は現金で払えますか?", best: true },
          { en: "Cash.", ja: "現金。(単語だけで不自然)", best: false },
          { en: "Never cash I use.", ja: "決して現金私使う。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Sure, here's your change.", ja: "かしこまりました、お釣りです。" },
        { speaker: "user", choices: [
          { en: "Keep the change. Can I have a receipt?", ja: "お釣りは結構です。レシートをもらえますか?", best: true },
          { en: "Change keep no.", ja: "お釣り結構ない。(意味が逆になっている)", best: false },
          { en: "Give me all money back.", ja: "お金全部返してください。(場面にそぐわない過剰な発言)", best: false }
        ] },
        { speaker: "partner", en: "Here's your receipt. Have a nice day!", ja: "レシートです。良い一日を!" },
        { speaker: "user", choices: [
          { en: "Thanks, you too!", ja: "ありがとう、あなたも!", best: true },
          { en: "Bye now go.", ja: "じゃあね行って。(ぶっきらぼうで失礼)", best: false },
          { en: "I think there's a mistake.", ja: "間違いがあると思います。(間違いがない場面で不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 13,
    week: 2,
    title: "トラブルに対応しよう",
    topic: "trouble_returns",
    review: false,
    vocab: [
      { en: "I'd like to return this.", ja: "これを返品したいです" },
      { en: "This is broken.", ja: "これは壊れています" },
      { en: "Can I get a refund?", ja: "返金してもらえますか?" },
      { en: "I lost my receipt.", ja: "レシートをなくしました" },
      { en: "Can I exchange this for another one?", ja: "これを別のものと交換できますか?" },
      { en: "I bought the wrong size.", ja: "間違ったサイズを買ってしまいました" },
      { en: "This isn't what I ordered.", ja: "これは注文したものと違います" },
      { en: "Sorry for the inconvenience.", ja: "ご迷惑をおかけしてすみません" }
    ],
    listening: [
      { type: "choice", audio: "I'd like to return this.",
        question: "何と言っている?",
        choices: ["これを返品したいです", "これを買いたいです", "これを試着したいです", "これを予約したいです"], answer: 0 },
      { type: "choice", audio: "This isn't what I ordered.",
        question: "何と言っている?",
        choices: ["これは注文したものと違います", "これは注文した通りです", "これは私のものではありません", "これは壊れていません"], answer: 0 },
      { type: "fill", audio: "This is broken.",
        sentence: "This is ___.", choices: ["broken", "break", "breaking", "breaks"], answer: 0 },
      { type: "fill", audio: "I lost my receipt.",
        sentence: "I lost my ___.", choices: ["receipt", "receipts", "recipe", "record"], answer: 0 },
      { type: "order", audio: "Can I get a refund?",
        words: ["Can", "I", "get", "a", "refund?"] },
      { type: "order", audio: "Can I exchange this for another one?",
        words: ["Can", "I", "exchange", "this", "for", "another", "one?"] }
    ],
    speaking: [
      { ja: "これを返品したいです。", en: "I'd like to return this." },
      { ja: "これは壊れています。", en: "This is broken." },
      { ja: "返金してもらえますか?", en: "Can I get a refund?" },
      { ja: "レシートをなくしました。", en: "I lost my receipt." },
      { ja: "間違ったサイズを買ってしまいました。", en: "I bought the wrong size." },
      { ja: "これは注文したものと違います。", en: "This isn't what I ordered." }
    ],
    dialogue: {
      title: "返品カウンターで",
      partner: "店員(Store Clerk)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Hi, how can I help you today?", ja: "いらっしゃいませ、本日はどうされましたか?" },
        { speaker: "user", choices: [
          { en: "I'd like to return this. This is broken.", ja: "これを返品したいです。壊れているんです。", best: true },
          { en: "Broken this.", ja: "壊れているこれ。(語順が変)", best: false },
          { en: "I love this so much.", ja: "これがすごく好きです。(場面にそぐわない: 返品したい流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "I'm sorry to hear that. Do you have the receipt?", ja: "それは申し訳ございません。レシートはお持ちですか?" },
        { speaker: "user", choices: [
          { en: "Actually, I lost my receipt.", ja: "実はレシートをなくしてしまいました。", best: true },
          { en: "Receipt.", ja: "レシート。(単語だけで不自然)", best: false },
          { en: "Yes I have it here.", ja: "はい、ここにあります。(実際には持っていないので嘘になる)", best: false }
        ] },
        { speaker: "partner", en: "That's okay. Would you like a refund or an exchange?", ja: "大丈夫ですよ。返金と交換どちらがよろしいですか?" },
        { speaker: "user", choices: [
          { en: "Can I exchange this for another one?", ja: "これを別のものと交換できますか?", best: true },
          { en: "Exchange no.", ja: "交換ない。(意味が逆)", best: false },
          { en: "Give money now.", ja: "今すぐお金ちょうだい。(ぶっきらぼうで失礼)", best: false }
        ] },
        { speaker: "partner", en: "Sure, let's find the right one for you.", ja: "もちろんです、合うものを探しましょう。" },
        { speaker: "user", choices: [
          { en: "Thank you, I appreciate it.", ja: "ありがとうございます、助かります。", best: true },
          { en: "Whatever.", ja: "どうでもいい。(そっけなく失礼)", best: false },
          { en: "This isn't what I ordered.", ja: "これは注文したものと違います。(この場面では既に解決策を提示されており不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 14,
    week: 2,
    title: "2週目の総復習",
    topic: "review_week2",
    review: true,
    reviewDays: [8, 9, 10, 11, 12, 13],
    vocab: [
      { en: "How much is this?", ja: "これはいくらですか?" },
      { en: "Can I try this on?", ja: "これを試着してもいいですか?" },
      { en: "What do you recommend?", ja: "おすすめは何ですか?" },
      { en: "For here or to go?", ja: "店内でお召し上がりですか、お持ち帰りですか?" },
      { en: "Do you accept credit cards?", ja: "クレジットカードは使えますか?" },
      { en: "I'd like to return this.", ja: "これを返品したいです" },
      { en: "Do you have a bigger size?", ja: "もっと大きいサイズはありますか?" },
      { en: "Check, please.", ja: "お会計をお願いします" }
    ],
    listening: [
      { type: "choice", audio: "Do you have a bigger size?",
        question: "何と言っている?",
        choices: ["もっと大きいサイズはありますか?", "もっと安いものはありますか?", "もっと近いお店はありますか?", "もっと新しいものはありますか?"], answer: 0 },
      { type: "choice", audio: "This is broken.",
        question: "何と言っている?",
        choices: ["これは壊れています", "これは新品です", "これは私のです", "これは軽いです"], answer: 0 },
      { type: "fill", audio: "Can I get a discount?",
        sentence: "Can I get a ___?", choices: ["discount", "discounts", "discounted", "discounting"], answer: 0 },
      { type: "fill", audio: "Is there Wi-Fi here?",
        sentence: "Is there ___ here?", choices: ["Wi-Fi", "internet cable", "computer", "router only"], answer: 0 },
      { type: "order", audio: "How much do I owe you?",
        words: ["How", "much", "do", "I", "owe", "you?"] },
      { type: "order", audio: "I'd like to return this.",
        words: ["I'd", "like", "to", "return", "this."] }
    ],
    speaking: [
      { ja: "これはいくらですか?", en: "How much is this?" },
      { ja: "試着室はどこですか?", en: "Where's the fitting room?" },
      { ja: "パスタをお願いします。", en: "I'd like the pasta, please." },
      { ja: "アイスコーヒーをください。", en: "I'll have an iced coffee." },
      { ja: "割り勘にしましょう。", en: "Let's split the bill." },
      { ja: "返金してもらえますか?", en: "Can I get a refund?" }
    ],
    dialogue: {
      title: "街での買い物総復習",
      partner: "店員(Store Clerk)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Hi! Welcome back. Looking for something today?", ja: "いらっしゃいませ!また来てくれたんですね。今日は何かお探しですか?" },
        { speaker: "user", choices: [
          { en: "Yes, how much is this jacket?", ja: "はい、このジャケットはいくらですか?", best: true },
          { en: "Jacket.", ja: "ジャケット。(単語だけで不自然)", best: false },
          { en: "Is this yours?", ja: "これはあなたのですか?(値段を聞いていない)", best: false }
        ] },
        { speaker: "partner", en: "It's 4,000 yen, and it's on sale.", ja: "4000円です、セール中ですよ。" },
        { speaker: "user", choices: [
          { en: "That's a good price. Can I try this on?", ja: "いい値段ですね。これを試着してもいいですか?", best: true },
          { en: "Price bad very.", ja: "値段悪いとても。(語順が変)", best: false },
          { en: "I already have one.", ja: "もう持っています。(試着の流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Sure, the fitting room is right there.", ja: "もちろんです、試着室はあちらです。" },
        { speaker: "user", choices: [
          { en: "Thanks. Do you accept credit cards?", ja: "ありがとうございます。クレジットカードは使えますか?", best: true },
          { en: "Cards.", ja: "カード。(単語だけで不自然)", best: false },
          { en: "No money here.", ja: "お金ここにない。(不自然で場違い)", best: false }
        ] },
        { speaker: "partner", en: "Yes, we do. Anything else I can help with?", ja: "はい、使えます。他に何かございますか?" },
        { speaker: "user", choices: [
          { en: "No, that's all. Check, please.", ja: "いいえ、以上です。お会計をお願いします。", best: true },
          { en: "Check no thanks.", ja: "会計いりません。(意味が逆)", best: false },
          { en: "I'd like to return everything.", ja: "全部返品したいです。(場面にそぐわない: まだ購入もしていない)", best: false }
        ] }
      ]
    }
  }
];
