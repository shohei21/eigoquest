// EigoQuest curriculum data — Week 3 (Day 15-21)
// Theme: 移動・旅行 (getting around and traveling)
window.CURRICULUM_W3 = [
  {
    day: 15,
    week: 3,
    title: "道をたずねよう",
    topic: "directions",
    review: false,
    vocab: [
      { en: "Excuse me, where's the station?", ja: "すみません、駅はどこですか?" },
      { en: "Go straight ahead.", ja: "まっすぐ進んでください" },
      { en: "Turn left at the corner.", ja: "角を左に曲がってください" },
      { en: "It's on your right.", ja: "右側にあります" },
      { en: "How far is it from here?", ja: "ここからどのくらいの距離ですか?" },
      { en: "Is it within walking distance?", ja: "歩いて行ける距離ですか?" },
      { en: "You can't miss it.", ja: "すぐに見つかりますよ" },
      { en: "I'm a bit lost.", ja: "ちょっと迷ってしまいました" }
    ],
    listening: [
      { type: "choice", audio: "Go straight ahead.",
        question: "何と言っている?",
        choices: ["まっすぐ進んでください", "左に曲がってください", "右に曲がってください", "止まってください"], answer: 0 },
      { type: "choice", audio: "I'm a bit lost.",
        question: "何と言っている?",
        choices: ["ちょっと迷ってしまいました", "道を知っています", "駅にいます", "急いでいます"], answer: 0 },
      { type: "fill", audio: "Turn left at the corner.",
        sentence: "Turn left at the ___.", choices: ["corner", "corners", "cornered", "cornering"], answer: 0 },
      { type: "fill", audio: "How far is it from here?",
        sentence: "How ___ is it from here?", choices: ["far", "long", "much", "many"], answer: 0 },
      { type: "order", audio: "It's on your right.",
        words: ["It's", "on", "your", "right."] },
      { type: "order", audio: "Is it within walking distance?",
        words: ["Is", "it", "within", "walking", "distance?"] }
    ],
    speaking: [
      { ja: "すみません、駅はどこですか?", en: "Excuse me, where's the station?" },
      { ja: "まっすぐ進んでください。", en: "Go straight ahead." },
      { ja: "角を左に曲がってください。", en: "Turn left at the corner." },
      { ja: "右側にあります。", en: "It's on your right." },
      { ja: "ここからどのくらいの距離ですか?", en: "How far is it from here?" },
      { ja: "ちょっと迷ってしまいました。", en: "I'm a bit lost." }
    ],
    dialogue: {
      title: "道をたずねる",
      partner: "通行人(Stranger)", partnerEmoji: "🧑",
      turns: [
        { speaker: "partner", en: "Hi, do you need any help?", ja: "こんにちは、何かお困りですか?" },
        { speaker: "user", choices: [
          { en: "Yes, I'm a bit lost. Where's the station?", ja: "はい、ちょっと迷ってしまって。駅はどこですか?", best: true },
          { en: "Lost.", ja: "迷った。(単語だけで不自然)", best: false },
          { en: "You are lost.", ja: "あなたが迷っています。(意味が逆)", best: false }
        ] },
        { speaker: "partner", en: "Just go straight ahead and turn left at the corner.", ja: "まっすぐ進んで、角を左に曲がってください。" },
        { speaker: "user", choices: [
          { en: "Okay, how far is it from here?", ja: "わかりました、ここからどのくらいの距離ですか?", best: true },
          { en: "Far how.", ja: "遠いどれくらい。(語順が変)", best: false },
          { en: "I don't want to go.", ja: "行きたくないです。(道を聞いておいて場違い)", best: false }
        ] },
        { speaker: "partner", en: "It's about five minutes. You can't miss it.", ja: "5分くらいです。すぐに見つかりますよ。" },
        { speaker: "user", choices: [
          { en: "Great, thank you so much!", ja: "よかった、本当にありがとうございます!", best: true },
          { en: "Whatever thanks.", ja: "どうでもいいけどありがとう。(そっけなく失礼)", best: false },
          { en: "It's on your right.", ja: "右側にありますよ。(相手のセリフを繰り返しているだけで不自然)", best: false }
        ] },
        { speaker: "partner", en: "No problem. Have a good trip!", ja: "どういたしまして。良い旅を!" },
        { speaker: "user", choices: [
          { en: "Thanks, you too!", ja: "ありがとう、あなたも!", best: true },
          { en: "Bye now.", ja: "じゃあね。(そっけない)", best: false },
          { en: "Is it within walking distance.", ja: "歩いて行ける距離ですか。(既に距離を聞いた後で不自然な蒸し返し)", best: false }
        ] }
      ]
    }
  },
  {
    day: 16,
    week: 3,
    title: "電車・バスに乗ろう",
    topic: "train_bus",
    review: false,
    vocab: [
      { en: "Which platform is it?", ja: "何番線ですか?" },
      { en: "Does this bus go to the airport?", ja: "このバスは空港に行きますか?" },
      { en: "One ticket to Shibuya, please.", ja: "渋谷まで1枚お願いします" },
      { en: "What time does the next train leave?", ja: "次の電車は何時に出ますか?" },
      { en: "I need to transfer here.", ja: "ここで乗り換える必要があります" },
      { en: "Is this seat taken?", ja: "この席は空いていますか?" },
      { en: "I missed my train.", ja: "電車を逃しました" },
      { en: "How many stops is it?", ja: "いくつ目の駅ですか?" }
    ],
    listening: [
      { type: "choice", audio: "Which platform is it?",
        question: "何と言っている?",
        choices: ["何番線ですか?", "何時に出ますか?", "いくらですか?", "どこ行きですか?"], answer: 0 },
      { type: "choice", audio: "I missed my train.",
        question: "何と言っている?",
        choices: ["電車を逃しました", "電車に乗りました", "電車が遅れています", "電車が好きです"], answer: 0 },
      { type: "fill", audio: "I need to transfer here.",
        sentence: "I need to ___ here.", choices: ["transfer", "transferred", "transfers", "transferring"], answer: 0 },
      { type: "fill", audio: "Is this seat taken?",
        sentence: "Is this seat ___?", choices: ["taken", "take", "takes", "taking"], answer: 0 },
      { type: "order", audio: "Does this bus go to the airport?",
        words: ["Does", "this", "bus", "go", "to", "the", "airport?"] },
      { type: "order", audio: "How many stops is it?",
        words: ["How", "many", "stops", "is", "it?"] }
    ],
    speaking: [
      { ja: "何番線ですか?", en: "Which platform is it?" },
      { ja: "このバスは空港に行きますか?", en: "Does this bus go to the airport?" },
      { ja: "渋谷まで1枚お願いします。", en: "One ticket to Shibuya, please." },
      { ja: "次の電車は何時に出ますか?", en: "What time does the next train leave?" },
      { ja: "この席は空いていますか?", en: "Is this seat taken?" },
      { ja: "いくつ目の駅ですか?", en: "How many stops is it?" }
    ],
    dialogue: {
      title: "駅で",
      partner: "駅員(Station Staff)", partnerEmoji: "🧑‍✈️",
      turns: [
        { speaker: "partner", en: "Hi, can I help you find your way?", ja: "こんにちは、道案内が必要ですか?" },
        { speaker: "user", choices: [
          { en: "Yes, one ticket to Shibuya, please.", ja: "はい、渋谷まで1枚お願いします。", best: true },
          { en: "Ticket.", ja: "切符。(単語だけで不自然)", best: false },
          { en: "Give me train.", ja: "電車ちょうだい。(ぶっきらぼうで失礼)", best: false }
        ] },
        { speaker: "partner", en: "Sure. Which platform is it, you ask? It's platform 3.", ja: "かしこまりました。何番線かと言いますと、3番線です。" },
        { speaker: "user", choices: [
          { en: "Thanks. What time does the next train leave?", ja: "ありがとうございます。次の電車は何時に出ますか?", best: true },
          { en: "Time.", ja: "時間。(単語だけで不自然)", best: false },
          { en: "I already know everything.", ja: "もう全部知っています。(不自然に高圧的)", best: false }
        ] },
        { speaker: "partner", en: "It leaves in ten minutes.", ja: "10分後に出発します。" },
        { speaker: "user", choices: [
          { en: "Got it. How many stops is it to Shibuya?", ja: "わかりました。渋谷までいくつ目の駅ですか?", best: true },
          { en: "Stops many how.", ja: "駅多いどれくらい。(語順が変)", best: false },
          { en: "I don't want to know.", ja: "知りたくないです。(質問しておいて場違い)", best: false }
        ] },
        { speaker: "partner", en: "It's about six stops. Don't miss it!", ja: "6駅くらいです。乗り過ごさないように!" },
        { speaker: "user", choices: [
          { en: "Thanks, I won't! Have a good day.", ja: "ありがとう、気をつけます!良い一日を。", best: true },
          { en: "Bye now go.", ja: "じゃあね行って。(ぶっきらぼう)", best: false },
          { en: "I missed my train.", ja: "電車を逃しました。(まだ乗ってもいないのに矛盾)", best: false }
        ] }
      ]
    }
  },
  {
    day: 17,
    week: 3,
    title: "ホテルにチェックインしよう",
    topic: "hotel_checkin",
    review: false,
    vocab: [
      { en: "I have a reservation.", ja: "予約をしています" },
      { en: "Could I check in, please?", ja: "チェックインをお願いできますか?" },
      { en: "What time is checkout?", ja: "チェックアウトは何時ですか?" },
      { en: "Do you have a room with a view?", ja: "眺めの良い部屋はありますか?" },
      { en: "Can I get a wake-up call?", ja: "モーニングコールをお願いできますか?" },
      { en: "Is breakfast included?", ja: "朝食は含まれていますか?" },
      { en: "Could you send up some towels?", ja: "タオルを届けてもらえますか?" },
      { en: "I'd like a late checkout.", ja: "レイトチェックアウトをお願いしたいです" }
    ],
    listening: [
      { type: "choice", audio: "I have a reservation.",
        question: "何と言っている?",
        choices: ["予約をしています", "予約していません", "チェックアウトしたいです", "部屋を変えたいです"], answer: 0 },
      { type: "choice", audio: "Is breakfast included?",
        question: "何と言っている?",
        choices: ["朝食は含まれていますか?", "朝食は美味しいですか?", "朝食は何時からですか?", "朝食はどこですか?"], answer: 0 },
      { type: "fill", audio: "What time is checkout?",
        sentence: "What time is ___?", choices: ["checkout", "check", "checked", "checking"], answer: 0 },
      { type: "fill", audio: "Can I get a wake-up call?",
        sentence: "Can I get a ___ call?", choices: ["wake-up", "waking", "woke", "wakes"], answer: 0 },
      { type: "order", audio: "Do you have a room with a view?",
        words: ["Do", "you", "have", "a", "room", "with", "a", "view?"] },
      { type: "order", audio: "I'd like a late checkout.",
        words: ["I'd", "like", "a", "late", "checkout."] }
    ],
    speaking: [
      { ja: "予約をしています。", en: "I have a reservation." },
      { ja: "チェックインをお願いできますか?", en: "Could I check in, please?" },
      { ja: "チェックアウトは何時ですか?", en: "What time is checkout?" },
      { ja: "眺めの良い部屋はありますか?", en: "Do you have a room with a view?" },
      { ja: "朝食は含まれていますか?", en: "Is breakfast included?" },
      { ja: "レイトチェックアウトをお願いしたいです。", en: "I'd like a late checkout." }
    ],
    dialogue: {
      title: "ホテルのフロントで",
      partner: "フロントスタッフ(Front Desk Staff)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Good evening! Welcome to our hotel.", ja: "こんばんは!ご来館ありがとうございます。" },
        { speaker: "user", choices: [
          { en: "Hi, I have a reservation. Could I check in?", ja: "こんにちは、予約をしています。チェックインをお願いできますか?", best: true },
          { en: "Reservation.", ja: "予約。(単語だけで不自然)", best: false },
          { en: "Give me room now.", ja: "今すぐ部屋ちょうだい。(ぶっきらぼうで失礼)", best: false }
        ] },
        { speaker: "partner", en: "Of course. May I have your name, please?", ja: "かしこまりました。お名前を伺えますか?" },
        { speaker: "user", choices: [
          { en: "It's Ken Tanaka.", ja: "ケン・タナカです。", best: true },
          { en: "Name.", ja: "名前。(単語だけで不自然)", best: false },
          { en: "You have my name already.", ja: "あなたはもう私の名前を持っています。(不自然で失礼)", best: false }
        ] },
        { speaker: "partner", en: "Thank you. Is breakfast included, you might ask - yes it is, from 7 AM.", ja: "ありがとうございます。朝食は含まれているか、と言いますと、はい、7時からです。" },
        { speaker: "user", choices: [
          { en: "Great. Do you have a room with a view?", ja: "いいですね。眺めの良い部屋はありますか?", best: true },
          { en: "View room.", ja: "眺め部屋。(単語の羅列で不自然)", best: false },
          { en: "I hate views.", ja: "眺めが嫌いです。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "Let me check... Yes, room 512 has a great view.", ja: "確認しますね…はい、512号室が眺め良いです。" },
        { speaker: "user", choices: [
          { en: "Perfect, I'd like that room, thank you.", ja: "完璧です、その部屋にします、ありがとうございます。", best: true },
          { en: "Whatever room fine.", ja: "どの部屋でもいい。(そっけなく失礼)", best: false },
          { en: "What time is checkout.", ja: "チェックアウトは何時ですか。(会話の流れと合わない唐突な質問)", best: false }
        ] }
      ]
    }
  },
  {
    day: 18,
    week: 3,
    title: "空港で使う英語",
    topic: "airport",
    review: false,
    vocab: [
      { en: "Where's the check-in counter?", ja: "チェックインカウンターはどこですか?" },
      { en: "Can I see your passport?", ja: "パスポートを見せていただけますか?" },
      { en: "Do you have any luggage to check?", ja: "預ける荷物はありますか?" },
      { en: "Where's the boarding gate?", ja: "搭乗ゲートはどこですか?" },
      { en: "What time does boarding start?", ja: "搭乗開始は何時ですか?" },
      { en: "Is the flight on time?", ja: "このフライトは定刻ですか?" },
      { en: "I'd like a window seat.", ja: "窓側の席がいいです" },
      { en: "My flight got delayed.", ja: "私のフライトが遅延しました" }
    ],
    listening: [
      { type: "choice", audio: "Where's the boarding gate?",
        question: "何と言っている?",
        choices: ["搭乗ゲートはどこですか?", "荷物はどこですか?", "トイレはどこですか?", "出口はどこですか?"], answer: 0 },
      { type: "choice", audio: "My flight got delayed.",
        question: "何と言っている?",
        choices: ["私のフライトが遅延しました", "私のフライトは定刻です", "私のフライトはキャンセルされました", "私のフライトに乗り遅れました"], answer: 0 },
      { type: "fill", audio: "I'd like a window seat.",
        sentence: "I'd like a ___ seat.", choices: ["window", "windows", "windowed", "windowing"], answer: 0 },
      { type: "fill", audio: "Do you have any luggage to check?",
        sentence: "Do you have any ___ to check?", choices: ["luggage", "luggages", "bag only", "package"], answer: 0 },
      { type: "order", audio: "Where's the check-in counter?",
        words: ["Where's", "the", "check-in", "counter?"] },
      { type: "order", audio: "What time does boarding start?",
        words: ["What", "time", "does", "boarding", "start?"] }
    ],
    speaking: [
      { ja: "チェックインカウンターはどこですか?", en: "Where's the check-in counter?" },
      { ja: "搭乗ゲートはどこですか?", en: "Where's the boarding gate?" },
      { ja: "搭乗開始は何時ですか?", en: "What time does boarding start?" },
      { ja: "このフライトは定刻ですか?", en: "Is the flight on time?" },
      { ja: "窓側の席がいいです。", en: "I'd like a window seat." },
      { ja: "私のフライトが遅延しました。", en: "My flight got delayed." }
    ],
    dialogue: {
      title: "空港のチェックインカウンターで",
      partner: "空港スタッフ(Airport Staff)", partnerEmoji: "🧑‍✈️",
      turns: [
        { speaker: "partner", en: "Hello! Can I see your passport, please?", ja: "こんにちは!パスポートを見せていただけますか?" },
        { speaker: "user", choices: [
          { en: "Sure, here it is.", ja: "はい、どうぞ。", best: true },
          { en: "No.", ja: "いいえ。(場面にそぐわない拒否)", best: false },
          { en: "Passport you.", ja: "パスポートあなた。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Thank you. Do you have any luggage to check?", ja: "ありがとうございます。預ける荷物はありますか?" },
        { speaker: "user", choices: [
          { en: "Yes, just this one bag.", ja: "はい、このバッグ1つだけです。", best: true },
          { en: "Bag.", ja: "バッグ。(単語だけで不自然)", best: false },
          { en: "I have no idea.", ja: "わかりません。(質問に答えていない)", best: false }
        ] },
        { speaker: "partner", en: "Got it. Would you like a window or aisle seat?", ja: "かしこまりました。窓側と通路側どちらがよろしいですか?" },
        { speaker: "user", choices: [
          { en: "I'd like a window seat, please.", ja: "窓側の席がいいです。", best: true },
          { en: "Seat no.", ja: "席ない。(意味が通らない)", best: false },
          { en: "Window seat aisle both.", ja: "窓席通路両方。(矛盾した回答)", best: false }
        ] },
        { speaker: "partner", en: "All set. Boarding starts at gate 22 at 3 PM.", ja: "以上で完了です。搭乗は22番ゲートで15時開始です。" },
        { speaker: "user", choices: [
          { en: "Thank you so much!", ja: "本当にありがとうございます!", best: true },
          { en: "Whatever bye.", ja: "どうでもいいじゃあね。(そっけなく失礼)", best: false },
          { en: "My flight got delayed.", ja: "私のフライトが遅延しました。(この場面では矛盾: たった今搭乗案内をもらったばかり)", best: false }
        ] }
      ]
    }
  },
  {
    day: 19,
    week: 3,
    title: "観光案内をたずねよう",
    topic: "sightseeing",
    review: false,
    vocab: [
      { en: "What's worth visiting around here?", ja: "この辺りで見る価値のあるものは何ですか?" },
      { en: "Do you have a map of the area?", ja: "この辺りの地図はありますか?" },
      { en: "Is there an entrance fee?", ja: "入場料はかかりますか?" },
      { en: "What time does it close?", ja: "閉まるのは何時ですか?" },
      { en: "Can you recommend a good restaurant?", ja: "いいレストランを教えてもらえますか?" },
      { en: "Is it crowded on weekends?", ja: "週末は混みますか?" },
      { en: "How do I get there?", ja: "そこへはどう行けばいいですか?" },
      { en: "It's a must-see.", ja: "それは必見です" }
    ],
    listening: [
      { type: "choice", audio: "What's worth visiting around here?",
        question: "何と言っている?",
        choices: ["この辺りで見る価値のあるものは何ですか?", "この辺りに何がありますか?", "この辺りは危険ですか?", "この辺りは静かですか?"], answer: 0 },
      { type: "choice", audio: "It's a must-see.",
        question: "何と言っている?",
        choices: ["それは必見です", "それは危険です", "それは高いです", "それは古いです"], answer: 0 },
      { type: "fill", audio: "Is there an entrance fee?",
        sentence: "Is there an entrance ___?", choices: ["fee", "fees", "fee's", "feed"], answer: 0 },
      { type: "fill", audio: "Is it crowded on weekends?",
        sentence: "Is it ___ on weekends?", choices: ["crowded", "crowd", "crowds", "crowding"], answer: 0 },
      { type: "order", audio: "Do you have a map of the area?",
        words: ["Do", "you", "have", "a", "map", "of", "the", "area?"] },
      { type: "order", audio: "Can you recommend a good restaurant?",
        words: ["Can", "you", "recommend", "a", "good", "restaurant?"] }
    ],
    speaking: [
      { ja: "この辺りで見る価値のあるものは何ですか?", en: "What's worth visiting around here?" },
      { ja: "この辺りの地図はありますか?", en: "Do you have a map of the area?" },
      { ja: "入場料はかかりますか?", en: "Is there an entrance fee?" },
      { ja: "閉まるのは何時ですか?", en: "What time does it close?" },
      { ja: "いいレストランを教えてもらえますか?", en: "Can you recommend a good restaurant?" },
      { ja: "そこへはどう行けばいいですか?", en: "How do I get there?" }
    ],
    dialogue: {
      title: "観光案内所で",
      partner: "案内所スタッフ(Info Staff)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Hi! How can I help you today?", ja: "こんにちは!本日はどのようなご用件ですか?" },
        { speaker: "user", choices: [
          { en: "What's worth visiting around here?", ja: "この辺りで見る価値のあるものは何ですか?", best: true },
          { en: "Visiting.", ja: "訪問。(単語だけで不自然)", best: false },
          { en: "I know this place already.", ja: "この場所はもう知っています。(案内所に来た理由と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "The old castle is a must-see. Do you have a map?", ja: "古いお城は必見ですよ。地図はお持ちですか?" },
        { speaker: "user", choices: [
          { en: "No, do you have a map of the area?", ja: "いいえ、この辺りの地図はありますか?", best: true },
          { en: "Map no need.", ja: "地図必要ない。(直後の流れと矛盾)", best: false },
          { en: "Area map you.", ja: "地域地図あなた。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Here you go. Is there anything else?", ja: "どうぞ。他に何かございますか?" },
        { speaker: "user", choices: [
          { en: "Yes, is there an entrance fee for the castle?", ja: "はい、お城の入場料はかかりますか?", best: true },
          { en: "Fee.", ja: "料金。(単語だけで不自然)", best: false },
          { en: "Money I have none.", ja: "お金は全くありません。(質問への答えになっていない)", best: false }
        ] },
        { speaker: "partner", en: "It's 500 yen. It closes at 5 PM.", ja: "500円です。17時に閉まります。" },
        { speaker: "user", choices: [
          { en: "Thanks a lot, that's really helpful!", ja: "本当にありがとう、助かります!", best: true },
          { en: "Whatever thanks bye.", ja: "どうでもいいけどありがとうじゃあね。(そっけなく失礼)", best: false },
          { en: "Is it crowded on weekends.", ja: "週末は混みますか。(お礼を言うタイミングで話題を急に変えて不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 20,
    week: 3,
    title: "体調と薬局での会話",
    topic: "health_pharmacy",
    review: false,
    vocab: [
      { en: "I don't feel well.", ja: "体調が良くないです" },
      { en: "I have a headache.", ja: "頭が痛いです" },
      { en: "Do you have anything for a cold?", ja: "風邪に効くものはありますか?" },
      { en: "I have a fever.", ja: "熱があります" },
      { en: "Should I see a doctor?", ja: "病院に行った方がいいですか?" },
      { en: "How many times a day should I take this?", ja: "これは1日何回飲めばいいですか?" },
      { en: "I'm allergic to aspirin.", ja: "アスピリンにアレルギーがあります" },
      { en: "I need to rest.", ja: "休む必要があります" }
    ],
    listening: [
      { type: "choice", audio: "I have a headache.",
        question: "何と言っている?",
        choices: ["頭が痛いです", "お腹が痛いです", "熱があります", "気分がいいです"], answer: 0 },
      { type: "choice", audio: "I'm allergic to aspirin.",
        question: "何と言っている?",
        choices: ["アスピリンにアレルギーがあります", "アスピリンが好きです", "アスピリンを飲んでいます", "アスピリンを探しています"], answer: 0 },
      { type: "fill", audio: "Do you have anything for a cold?",
        sentence: "Do you have anything for a ___?", choices: ["cold", "cool", "cold's", "cooling"], answer: 0 },
      { type: "fill", audio: "Should I see a doctor?",
        sentence: "Should I see a ___?", choices: ["doctor", "doctors", "doctor's", "doctoring"], answer: 0 },
      { type: "order", audio: "How many times a day should I take this?",
        words: ["How", "many", "times", "a", "day", "should", "I", "take", "this?"] },
      { type: "order", audio: "I need to rest.",
        words: ["I", "need", "to", "rest."] }
    ],
    speaking: [
      { ja: "体調が良くないです。", en: "I don't feel well." },
      { ja: "頭が痛いです。", en: "I have a headache." },
      { ja: "風邪に効くものはありますか?", en: "Do you have anything for a cold?" },
      { ja: "熱があります。", en: "I have a fever." },
      { ja: "病院に行った方がいいですか?", en: "Should I see a doctor?" },
      { ja: "アスピリンにアレルギーがあります。", en: "I'm allergic to aspirin." }
    ],
    dialogue: {
      title: "薬局で",
      partner: "薬剤師(Pharmacist)", partnerEmoji: "👩‍⚕️",
      turns: [
        { speaker: "partner", en: "Hi, how can I help you?", ja: "こんにちは、どうされましたか?" },
        { speaker: "user", choices: [
          { en: "I don't feel well. I have a headache.", ja: "体調が良くないです。頭が痛いです。", best: true },
          { en: "Headache.", ja: "頭痛。(単語だけで不自然)", best: false },
          { en: "I feel great today.", ja: "今日はすごく調子がいいです。(場面にそぐわない矛盾)", best: false }
        ] },
        { speaker: "partner", en: "I'm sorry. Do you have a fever too?", ja: "それはお辛いですね。熱もありますか?" },
        { speaker: "user", choices: [
          { en: "Yes, I have a fever too.", ja: "はい、熱もあります。", best: true },
          { en: "Fever no yes.", ja: "熱ないはい。(意味が矛盾)", best: false },
          { en: "I love fevers.", ja: "熱が大好きです。(不自然で意味不明)", best: false }
        ] },
        { speaker: "partner", en: "Let me get you something. Are you allergic to any medicine?", ja: "何か用意しますね。お薬のアレルギーはありますか?" },
        { speaker: "user", choices: [
          { en: "Yes, I'm allergic to aspirin.", ja: "はい、アスピリンにアレルギーがあります。", best: true },
          { en: "Allergic no idea.", ja: "アレルギーわからない。(質問に答えていない)", best: false },
          { en: "Aspirin I allergic am.", ja: "アスピリン私アレルギーです。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Got it, I'll avoid that. Take this twice a day.", ja: "承知しました、避けますね。これを1日2回飲んでください。" },
        { speaker: "user", choices: [
          { en: "Thank you. Should I see a doctor too?", ja: "ありがとうございます。病院にも行った方がいいですか?", best: true },
          { en: "Doctor no way.", ja: "病院ありえない。(唐突で不自然)", best: false },
          { en: "I need to rest forever.", ja: "永遠に休む必要があります。(大げさで不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 21,
    week: 3,
    title: "3週目の総復習",
    topic: "review_week3",
    review: true,
    reviewDays: [15, 16, 17, 18, 19, 20],
    vocab: [
      { en: "Excuse me, where's the station?", ja: "すみません、駅はどこですか?" },
      { en: "Which platform is it?", ja: "何番線ですか?" },
      { en: "I have a reservation.", ja: "予約をしています" },
      { en: "Where's the boarding gate?", ja: "搭乗ゲートはどこですか?" },
      { en: "Do you have a map of the area?", ja: "この辺りの地図はありますか?" },
      { en: "I have a headache.", ja: "頭が痛いです" },
      { en: "Turn left at the corner.", ja: "角を左に曲がってください" },
      { en: "Is breakfast included?", ja: "朝食は含まれていますか?" }
    ],
    listening: [
      { type: "choice", audio: "Is it within walking distance?",
        question: "何と言っている?",
        choices: ["歩いて行ける距離ですか?", "走って行ける距離ですか?", "車で行く距離ですか?", "遠すぎる距離ですか?"], answer: 0 },
      { type: "choice", audio: "My flight got delayed.",
        question: "何と言っている?",
        choices: ["私のフライトが遅延しました", "私のフライトは定刻です", "私のフライトはキャンセルされました", "私はフライトが好きです"], answer: 0 },
      { type: "fill", audio: "Should I see a doctor?",
        sentence: "Should I see a ___?", choices: ["doctor", "doctors", "doctor's", "doctoring"], answer: 0 },
      { type: "fill", audio: "I'd like a window seat.",
        sentence: "I'd like a ___ seat.", choices: ["window", "windows", "windowed", "windowing"], answer: 0 },
      { type: "order", audio: "What time does the next train leave?",
        words: ["What", "time", "does", "the", "next", "train", "leave?"] },
      { type: "order", audio: "Can you recommend a good restaurant?",
        words: ["Can", "you", "recommend", "a", "good", "restaurant?"] }
    ],
    speaking: [
      { ja: "すみません、駅はどこですか?", en: "Excuse me, where's the station?" },
      { ja: "次の電車は何時に出ますか?", en: "What time does the next train leave?" },
      { ja: "チェックインをお願いできますか?", en: "Could I check in, please?" },
      { ja: "窓側の席がいいです。", en: "I'd like a window seat." },
      { ja: "入場料はかかりますか?", en: "Is there an entrance fee?" },
      { ja: "風邪に効くものはありますか?", en: "Do you have anything for a cold?" }
    ],
    dialogue: {
      title: "旅行の総復習トーク",
      partner: "ホテルスタッフ(Hotel Staff)", partnerEmoji: "🧑‍💼",
      turns: [
        { speaker: "partner", en: "Welcome! Do you have a reservation?", ja: "いらっしゃいませ!ご予約はございますか?" },
        { speaker: "user", choices: [
          { en: "Yes, I have a reservation.", ja: "はい、予約をしています。", best: true },
          { en: "Reservation no idea.", ja: "予約わからない。(質問に答えていない)", best: false },
          { en: "You have reservation.", ja: "あなたが予約を持っています。(意味が逆)", best: false }
        ] },
        { speaker: "partner", en: "Great. Is breakfast included, you're wondering? Yes, from 7 AM.", ja: "かしこまりました。朝食は含まれているか、と言いますと、はい、7時からです。" },
        { speaker: "user", choices: [
          { en: "Perfect. Do you have a map of the area too?", ja: "完璧です。この辺りの地図もありますか?", best: true },
          { en: "Map no.", ja: "地図ない。(唐突で不自然)", best: false },
          { en: "I hate maps.", ja: "地図が嫌いです。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "Sure, here you go. Anything else?", ja: "もちろんです、どうぞ。他に何かございますか?" },
        { speaker: "user", choices: [
          { en: "Actually, I have a headache. Do you have anything for that?", ja: "実は頭が痛いんです。何かありますか?", best: true },
          { en: "Headache.", ja: "頭痛。(単語だけで不自然)", best: false },
          { en: "I feel amazing.", ja: "すごく気分がいいです。(直後の質問と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Let me get you some medicine. Feel better soon!", ja: "お薬をお持ちしますね。お大事に!" },
        { speaker: "user", choices: [
          { en: "Thank you so much!", ja: "本当にありがとうございます!", best: true },
          { en: "Whatever bye.", ja: "どうでもいいじゃあね。(そっけなく失礼)", best: false },
          { en: "Which platform is it.", ja: "何番線ですか。(場面にそぐわない唐突な話題転換)", best: false }
        ] }
      ]
    }
  }
];
