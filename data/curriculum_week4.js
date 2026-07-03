// EigoQuest curriculum data — Week 4 (Day 22-30)
// Theme: 会話を続ける (keeping a conversation going)
window.CURRICULUM_W4 = [
  {
    day: 22,
    week: 4,
    title: "天気の雑談をしよう",
    topic: "weather",
    review: false,
    vocab: [
      { en: "Nice weather today, isn't it?", ja: "今日はいい天気だね" },
      { en: "It's freezing outside.", ja: "外はすごく寒いです" },
      { en: "It looks like rain.", ja: "雨が降りそうです" },
      { en: "I hope it clears up soon.", ja: "すぐ晴れるといいですね" },
      { en: "It's really humid today.", ja: "今日はすごく蒸し暑いです" },
      { en: "Did you bring an umbrella?", ja: "傘は持ってきた?" },
      { en: "The forecast says it'll be sunny tomorrow.", ja: "予報では明日は晴れるって" },
      { en: "I love this cool breeze.", ja: "この涼しい風が気持ちいいです" }
    ],
    listening: [
      { type: "choice", audio: "It looks like rain.",
        question: "何と言っている?",
        choices: ["雨が降りそうです", "雪が降りそうです", "晴れそうです", "風が強そうです"], answer: 0 },
      { type: "choice", audio: "It's really humid today.",
        question: "何と言っている?",
        choices: ["今日はすごく蒸し暑いです", "今日はすごく寒いです", "今日はすごく乾燥しています", "今日はすごく風が強いです"], answer: 0 },
      { type: "fill", audio: "Did you bring an umbrella?",
        sentence: "Did you bring an ___?", choices: ["umbrella", "umbrellas", "umbrella's", "umbrellaed"], answer: 0 },
      { type: "fill", audio: "I hope it clears up soon.",
        sentence: "I hope it clears ___ soon.", choices: ["up", "out", "off", "away"], answer: 0 },
      { type: "order", audio: "Nice weather today, isn't it?",
        words: ["Nice", "weather", "today,", "isn't", "it?"] },
      { type: "order", audio: "The forecast says it'll be sunny tomorrow.",
        words: ["The", "forecast", "says", "it'll", "be", "sunny", "tomorrow."] }
    ],
    speaking: [
      { ja: "今日はいい天気だね。", en: "Nice weather today, isn't it?" },
      { ja: "外はすごく寒いです。", en: "It's freezing outside." },
      { ja: "雨が降りそうです。", en: "It looks like rain." },
      { ja: "傘は持ってきた?", en: "Did you bring an umbrella?" },
      { ja: "今日はすごく蒸し暑いです。", en: "It's really humid today." },
      { ja: "予報では明日は晴れるって。", en: "The forecast says it'll be sunny tomorrow." }
    ],
    dialogue: {
      title: "天気の話",
      partner: "Olivia(同僚)", partnerEmoji: "👩‍💼",
      turns: [
        { speaker: "partner", en: "Morning! Nice weather today, isn't it?", ja: "おはよう!今日はいい天気だね。" },
        { speaker: "user", choices: [
          { en: "Yeah, it really is!", ja: "うん、本当にそうだね!", best: true },
          { en: "Weather no.", ja: "天気ない。(意味不明で不自然)", best: false },
          { en: "It's freezing outside.", ja: "外はすごく寒いです。(相手の発言と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Did you see the forecast for tomorrow?", ja: "明日の天気予報見た?" },
        { speaker: "user", choices: [
          { en: "No, what does it say?", ja: "ううん、何て言ってる?", best: true },
          { en: "Forecast.", ja: "予報。(単語だけで不自然)", best: false },
          { en: "I hate weather.", ja: "天気が嫌いです。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "It looks like rain in the morning.", ja: "朝は雨が降りそうだよ。" },
        { speaker: "user", choices: [
          { en: "Really? I hope it clears up soon.", ja: "本当に?すぐ晴れるといいね。", best: true },
          { en: "Clears up hope I.", ja: "晴れる願う私。(語順が変)", best: false },
          { en: "I love rain forever.", ja: "雨が永遠に大好きです。(直前の流れと不自然に矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Me too. Don't forget your umbrella!", ja: "私もそう思う。傘忘れないでね!" },
        { speaker: "user", choices: [
          { en: "Thanks for the reminder!", ja: "教えてくれてありがとう!", best: true },
          { en: "Umbrella no need ever.", ja: "傘は絶対いらない。(相手のアドバイスを無視する不自然な返答)", best: false },
          { en: "It's really humid today.", ja: "今日はすごく蒸し暑いです。(話題が急に変わって不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 23,
    week: 4,
    title: "週末の話をしよう",
    topic: "weekend",
    review: false,
    vocab: [
      { en: "What did you do this weekend?", ja: "週末は何をしましたか?" },
      { en: "I just stayed home and relaxed.", ja: "ただ家でゆっくりしていました" },
      { en: "I went hiking with friends.", ja: "友達とハイキングに行きました" },
      { en: "We had a barbecue.", ja: "バーベキューをしました" },
      { en: "It was a lot of fun.", ja: "とても楽しかったです" },
      { en: "I was pretty busy, actually.", ja: "実は結構忙しかったです" },
      { en: "Nothing special, really.", ja: "特に何もなかったです" },
      { en: "How about you?", ja: "あなたはどうでしたか?" }
    ],
    listening: [
      { type: "choice", audio: "I went hiking with friends.",
        question: "何と言っている?",
        choices: ["友達とハイキングに行きました", "一人で映画を見ました", "仕事をしていました", "病院に行きました"], answer: 0 },
      { type: "choice", audio: "It was a lot of fun.",
        question: "何と言っている?",
        choices: ["とても楽しかったです", "とてもつまらなかったです", "とても疲れました", "とても短かったです"], answer: 0 },
      { type: "fill", audio: "I just stayed home and relaxed.",
        sentence: "I just stayed home and ___.", choices: ["relaxed", "relax", "relaxing", "relaxes"], answer: 0 },
      { type: "fill", audio: "We had a barbecue.",
        sentence: "We had a ___.", choices: ["barbecue", "barbecues", "barbecued", "barbecuing"], answer: 0 },
      { type: "order", audio: "What did you do this weekend?",
        words: ["What", "did", "you", "do", "this", "weekend?"] },
      { type: "order", audio: "I was pretty busy, actually.",
        words: ["I", "was", "pretty", "busy,", "actually."] }
    ],
    speaking: [
      { ja: "週末は何をしましたか?", en: "What did you do this weekend?" },
      { ja: "ただ家でゆっくりしていました。", en: "I just stayed home and relaxed." },
      { ja: "友達とハイキングに行きました。", en: "I went hiking with friends." },
      { ja: "バーベキューをしました。", en: "We had a barbecue." },
      { ja: "とても楽しかったです。", en: "It was a lot of fun." },
      { ja: "あなたはどうでしたか?", en: "How about you?" }
    ],
    dialogue: {
      title: "週末の出来事を話す",
      partner: "Ben(友人)", partnerEmoji: "🧑",
      turns: [
        { speaker: "partner", en: "Hey! What did you do this weekend?", ja: "やあ!週末は何をしたの?" },
        { speaker: "user", choices: [
          { en: "I went hiking with friends.", ja: "友達とハイキングに行ったよ。", best: true },
          { en: "Hiking.", ja: "ハイキング。(単語だけで不自然)", best: false },
          { en: "I did nothing weekend.", ja: "何もしなかった週末。(文法が崩れている)", best: false }
        ] },
        { speaker: "partner", en: "That sounds fun! How was it?", ja: "楽しそう!どうだった?" },
        { speaker: "user", choices: [
          { en: "It was a lot of fun.", ja: "とても楽しかったよ。", best: true },
          { en: "Fun a lot was it.", ja: "楽しいたくさんだったそれ。(語順が変)", best: false },
          { en: "It was terrible.", ja: "最悪だったよ。(直前の発言と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Nice! I just stayed home and relaxed, actually.", ja: "いいね!私は実は家でゆっくりしていただけなんだ。" },
        { speaker: "user", choices: [
          { en: "That sounds relaxing too!", ja: "それもゆっくりできてよさそう!", best: true },
          { en: "Relaxing no good.", ja: "ゆっくりよくない。(相手の選択を否定する失礼な返答)", best: false },
          { en: "I stayed home you say.", ja: "私は家にいたあなたが言う。(語順・文法が崩れている)", best: false }
        ] },
        { speaker: "partner", en: "Yeah, I was pretty busy last week, so I needed it.", ja: "うん、先週結構忙しかったから、必要だったんだ。" },
        { speaker: "user", choices: [
          { en: "I totally understand.", ja: "すごくわかるよ。", best: true },
          { en: "Understand no way.", ja: "理解ありえない。(意味不明で不自然)", best: false },
          { en: "We had a barbecue.", ja: "バーベキューをしました。(既に話した内容の繰り返しで不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 24,
    week: 4,
    title: "感想を伝えよう",
    topic: "impressions",
    review: false,
    vocab: [
      { en: "That was amazing!", ja: "すごく良かったです!" },
      { en: "It wasn't really my thing.", ja: "あまり好みではなかったです" },
      { en: "I really enjoyed it.", ja: "とても楽しめました" },
      { en: "It was better than I expected.", ja: "思っていたより良かったです" },
      { en: "Honestly, it was kind of boring.", ja: "正直、ちょっと退屈でした" },
      { en: "I'd definitely recommend it.", ja: "絶対おすすめです" },
      { en: "It could've been better.", ja: "もっと良くなり得たと思います" },
      { en: "What did you think of it?", ja: "どう思いましたか?" }
    ],
    listening: [
      { type: "choice", audio: "That was amazing!",
        question: "何と言っている?",
        choices: ["すごく良かったです!", "すごく悪かったです", "普通でした", "わかりませんでした"], answer: 0 },
      { type: "choice", audio: "Honestly, it was kind of boring.",
        question: "何と言っている?",
        choices: ["正直、ちょっと退屈でした", "正直、とても楽しかったです", "正直、よくわかりませんでした", "正直、感動しました"], answer: 0 },
      { type: "fill", audio: "I'd definitely recommend it.",
        sentence: "I'd ___ recommend it.", choices: ["definitely", "define", "defined", "definitely's"], answer: 0 },
      { type: "fill", audio: "It was better than I expected.",
        sentence: "It was better than I ___.", choices: ["expected", "expect", "expects", "expecting"], answer: 0 },
      { type: "order", audio: "What did you think of it?",
        words: ["What", "did", "you", "think", "of", "it?"] },
      { type: "order", audio: "It could've been better.",
        words: ["It", "could've", "been", "better."] }
    ],
    speaking: [
      { ja: "すごく良かったです!", en: "That was amazing!" },
      { ja: "あまり好みではなかったです。", en: "It wasn't really my thing." },
      { ja: "とても楽しめました。", en: "I really enjoyed it." },
      { ja: "思っていたより良かったです。", en: "It was better than I expected." },
      { ja: "絶対おすすめです。", en: "I'd definitely recommend it." },
      { ja: "どう思いましたか?", en: "What did you think of it?" }
    ],
    dialogue: {
      title: "映画の感想を話す",
      partner: "Sophie(友人)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "We just watched that movie. What did you think of it?", ja: "さっき映画見たよね。どう思った?" },
        { speaker: "user", choices: [
          { en: "Honestly, that was amazing!", ja: "正直、すごく良かった!", best: true },
          { en: "Amazing.", ja: "すごい。(単語だけで不自然)", best: false },
          { en: "I have no opinion at all.", ja: "全く意見がありません。(感想を求められて答えを避ける不自然な返答)", best: false }
        ] },
        { speaker: "partner", en: "Right? It was better than I expected too.", ja: "だよね?私も思っていたより良かった。" },
        { speaker: "user", choices: [
          { en: "Totally! I'd definitely recommend it.", ja: "本当に!絶対おすすめだよ。", best: true },
          { en: "Recommend no way.", ja: "おすすめありえない。(直前の同意と矛盾)", best: false },
          { en: "It it recommend definitely I'd.", ja: "それそれおすすめ絶対私は。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "What about the ending, though?", ja: "でも、結末はどうだった?" },
        { speaker: "user", choices: [
          { en: "Honestly, it was kind of boring.", ja: "正直、ちょっと退屈だった。", best: true },
          { en: "Boring.", ja: "退屈。(単語だけで不自然)", best: false },
          { en: "I didn't watch it.", ja: "見ませんでした。(一緒に見たという前提と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Yeah, I felt the same way.", ja: "うん、私も同じように感じた。" },
        { speaker: "user", choices: [
          { en: "Glad we agree!", ja: "同じ意見でよかった!", best: true },
          { en: "Disagree completely no.", ja: "全く反対いいえ。(不自然な文法)", best: false },
          { en: "It wasn't really my thing.", ja: "あまり好みではなかったです。(既に感想を述べた後で不自然な繰り返し)", best: false }
        ] }
      ]
    }
  },
  {
    day: 25,
    week: 4,
    title: "相づちと聞き返しをマスターしよう",
    topic: "reactions",
    review: false,
    vocab: [
      { en: "Really?", ja: "本当に?" },
      { en: "That's interesting.", ja: "それは興味深いですね" },
      { en: "Sorry, can you say that again?", ja: "すみません、もう一度言ってもらえますか?" },
      { en: "I see what you mean.", ja: "言いたいことがわかります" },
      { en: "Wait, what do you mean?", ja: "待って、どういう意味ですか?" },
      { en: "No way!", ja: "まさか!" },
      { en: "Could you speak a little slower?", ja: "もう少しゆっくり話してもらえますか?" },
      { en: "I'm not sure I follow.", ja: "ちゃんと理解できていないかもしれません" }
    ],
    listening: [
      { type: "choice", audio: "Could you speak a little slower?",
        question: "何と言っている?",
        choices: ["もう少しゆっくり話してもらえますか?", "もう少し大きな声で話してもらえますか?", "もう一度言ってもらえますか?", "もう少し静かにしてもらえますか?"], answer: 0 },
      { type: "choice", audio: "I'm not sure I follow.",
        question: "何と言っている?",
        choices: ["ちゃんと理解できていないかもしれません", "完全に理解しました", "もう聞きたくないです", "面白くないと思います"], answer: 0 },
      { type: "fill", audio: "Sorry, can you say that again?",
        sentence: "Sorry, can you say that ___?", choices: ["again", "more", "once", "twice"], answer: 0 },
      { type: "fill", audio: "I see what you mean.",
        sentence: "I see what you ___.", choices: ["mean", "means", "meant", "meaning"], answer: 0 },
      { type: "order", audio: "Wait, what do you mean?",
        words: ["Wait,", "what", "do", "you", "mean?"] },
      { type: "order", audio: "That's interesting.",
        words: ["That's", "interesting."] }
    ],
    speaking: [
      { ja: "本当に?", en: "Really?" },
      { ja: "それは興味深いですね。", en: "That's interesting." },
      { ja: "すみません、もう一度言ってもらえますか?", en: "Sorry, can you say that again?" },
      { ja: "言いたいことがわかります。", en: "I see what you mean." },
      { ja: "まさか!", en: "No way!" },
      { ja: "もう少しゆっくり話してもらえますか?", en: "Could you speak a little slower?" }
    ],
    dialogue: {
      title: "相づちを打つ練習",
      partner: "David(友人)", partnerEmoji: "🧑‍🦰",
      turns: [
        { speaker: "partner", en: "So I just got back from a trip to Peru.", ja: "実はペルーへの旅行から帰ってきたばかりなんだ。" },
        { speaker: "user", choices: [
          { en: "Really? That's interesting!", ja: "本当に?それは興味深いね!", best: true },
          { en: "Interesting no.", ja: "興味深いない。(意味が逆で失礼)", best: false },
          { en: "I don't care at all.", ja: "全く興味ありません。(場面にそぐわない失礼な返答)", best: false }
        ] },
        { speaker: "partner", en: "Yeah, I even climbed Machu Picchu.", ja: "うん、マチュピチュにも登ったんだ。" },
        { speaker: "user", choices: [
          { en: "No way! That's amazing.", ja: "まさか!すごいね。", best: true },
          { en: "Way no.", ja: "道ない。(意味不明な語順)", best: false },
          { en: "I've done that a million times.", ja: "それは100万回やったことがあります。(誇張しすぎて不自然)", best: false }
        ] },
        { speaker: "partner", en: "It was tough, but the view was incredible up there.", ja: "きつかったけど、頂上からの景色がすごかったんだ。" },
        { speaker: "user", choices: [
          { en: "Sorry, can you say that again? I missed the last part.", ja: "ごめん、もう一度言ってもらえる?最後の部分を聞き逃した。", best: true },
          { en: "Again say can you sorry.", ja: "もう一度言えるあなたごめん。(語順が変)", best: false },
          { en: "I heard everything perfectly.", ja: "全部完璧に聞こえました。(聞き返す文脈と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Sure! I said the view from the top was incredible.", ja: "もちろん!頂上からの景色がすごかったって言ったんだ。" },
        { speaker: "user", choices: [
          { en: "Ah, I see what you mean. Sounds beautiful.", ja: "ああ、言いたいことがわかるよ。綺麗そうだね。", best: true },
          { en: "Mean you what see I.", ja: "意味あなた何見る私。(語順が変)", best: false },
          { en: "I still don't understand anything.", ja: "まだ何も理解できません。(相手が丁寧に繰り返した直後で不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 26,
    week: 4,
    title: "誘う・断る表現",
    topic: "invite_decline",
    review: false,
    vocab: [
      { en: "Do you want to grab lunch together?", ja: "一緒にランチに行かない?" },
      { en: "I'd love to!", ja: "ぜひ行きたい!" },
      { en: "I'm afraid I can't make it.", ja: "残念ながら行けそうにないです" },
      { en: "Maybe some other time.", ja: "また今度にしましょう" },
      { en: "Are you free this weekend?", ja: "今週末は空いていますか?" },
      { en: "Sounds good, count me in.", ja: "いいね、参加します" },
      { en: "I already have plans, sorry.", ja: "もう予定があるんです、ごめんなさい" },
      { en: "Let's do it another day.", ja: "別の日にしましょう" }
    ],
    listening: [
      { type: "choice", audio: "Do you want to grab lunch together?",
        question: "何と言っている?",
        choices: ["一緒にランチに行かない?", "一緒に働かない?", "一緒に寝ない?", "一緒に旅行しない?"], answer: 0 },
      { type: "choice", audio: "I'm afraid I can't make it.",
        question: "何と言っている?",
        choices: ["残念ながら行けそうにないです", "喜んで行きます", "もう着きました", "楽しみにしています"], answer: 0 },
      { type: "fill", audio: "Sounds good, count me in.",
        sentence: "Sounds good, count me ___.", choices: ["in", "on", "up", "out"], answer: 0 },
      { type: "fill", audio: "I already have plans, sorry.",
        sentence: "I already have ___, sorry.", choices: ["plans", "plan", "planned", "planning"], answer: 0 },
      { type: "order", audio: "Are you free this weekend?",
        words: ["Are", "you", "free", "this", "weekend?"] },
      { type: "order", audio: "Let's do it another day.",
        words: ["Let's", "do", "it", "another", "day."] }
    ],
    speaking: [
      { ja: "一緒にランチに行かない?", en: "Do you want to grab lunch together?" },
      { ja: "ぜひ行きたい!", en: "I'd love to!" },
      { ja: "残念ながら行けそうにないです。", en: "I'm afraid I can't make it." },
      { ja: "今週末は空いていますか?", en: "Are you free this weekend?" },
      { ja: "いいね、参加します。", en: "Sounds good, count me in." },
      { ja: "もう予定があるんです、ごめんなさい。", en: "I already have plans, sorry." }
    ],
    dialogue: {
      title: "誘いと断り",
      partner: "Mia(友人)", partnerEmoji: "👧",
      turns: [
        { speaker: "partner", en: "Hey, do you want to grab lunch together?", ja: "ねえ、一緒にランチに行かない?" },
        { speaker: "user", choices: [
          { en: "I'd love to!", ja: "ぜひ行きたい!", best: true },
          { en: "Love no.", ja: "好きない。(意味が逆)", best: false },
          { en: "I hate lunch.", ja: "ランチが嫌いです。(場面にそぐわない)", best: false }
        ] },
        { speaker: "partner", en: "Great! Are you free this weekend too? There's a festival.", ja: "よかった!今週末も空いてる?お祭りがあるんだ。" },
        { speaker: "user", choices: [
          { en: "I'm afraid I can't make it this weekend.", ja: "残念ながら今週末は行けそうにないです。", best: true },
          { en: "Weekend no can't afraid I'm.", ja: "週末できないの残念私は。(語順が変)", best: false },
          { en: "Yes let's do it now immediately.", ja: "はい今すぐやりましょう。(質問は週末についてなのに今すぐと答える不自然さ)", best: false }
        ] },
        { speaker: "partner", en: "No worries. Maybe some other time then?", ja: "大丈夫。じゃあまた今度にする?" },
        { speaker: "user", choices: [
          { en: "Sounds good, count me in next time.", ja: "いいね、次回は参加するよ。", best: true },
          { en: "Count out me.", ja: "私を数え出す。(意味が逆)", best: false },
          { en: "I already have plans, sorry.", ja: "もう予定があるんです、ごめんなさい。(次回の話をしているのに今拒否するのは矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Perfect, I'll text you the details.", ja: "了解、詳細をメッセージするね。" },
        { speaker: "user", choices: [
          { en: "Thanks, looking forward to it!", ja: "ありがとう、楽しみにしてる!", best: true },
          { en: "Whatever bye.", ja: "どうでもいいじゃあね。(そっけなく失礼)", best: false },
          { en: "I'm afraid I can't make it.", ja: "残念ながら行けそうにないです。(直前で参加すると言ったのに矛盾)", best: false }
        ] }
      ]
    }
  },
  {
    day: 27,
    week: 4,
    title: "予定を立てよう",
    topic: "making_plans",
    review: false,
    vocab: [
      { en: "What time works for you?", ja: "何時なら都合がいいですか?" },
      { en: "Let's meet at the station.", ja: "駅で待ち合わせしましょう" },
      { en: "How about next Saturday?", ja: "次の土曜日はどうですか?" },
      { en: "I'll pick you up at seven.", ja: "7時に迎えに行きます" },
      { en: "Let's decide on a place first.", ja: "まず場所を決めましょう" },
      { en: "I might be a few minutes late.", ja: "数分遅れるかもしれません" },
      { en: "Can we push it back an hour?", ja: "1時間後ろにずらせますか?" },
      { en: "It's a plan, then!", ja: "それでは決まりですね!" }
    ],
    listening: [
      { type: "choice", audio: "How about next Saturday?",
        question: "何と言っている?",
        choices: ["次の土曜日はどうですか?", "今日はどうですか?", "来月はどうですか?", "今すぐはどうですか?"], answer: 0 },
      { type: "choice", audio: "I might be a few minutes late.",
        question: "何と言っている?",
        choices: ["数分遅れるかもしれません", "早めに着くかもしれません", "絶対に行けません", "時間通りに着きます"], answer: 0 },
      { type: "fill", audio: "What time works for you?",
        sentence: "What time ___ for you?", choices: ["works", "work", "working", "worked"], answer: 0 },
      { type: "fill", audio: "Can we push it back an hour?",
        sentence: "Can we push it back an ___?", choices: ["hour", "hours", "hourly", "hour's"], answer: 0 },
      { type: "order", audio: "Let's meet at the station.",
        words: ["Let's", "meet", "at", "the", "station."] },
      { type: "order", audio: "Let's decide on a place first.",
        words: ["Let's", "decide", "on", "a", "place", "first."] }
    ],
    speaking: [
      { ja: "何時なら都合がいいですか?", en: "What time works for you?" },
      { ja: "駅で待ち合わせしましょう。", en: "Let's meet at the station." },
      { ja: "次の土曜日はどうですか?", en: "How about next Saturday?" },
      { ja: "7時に迎えに行きます。", en: "I'll pick you up at seven." },
      { ja: "数分遅れるかもしれません。", en: "I might be a few minutes late." },
      { ja: "それでは決まりですね!", en: "It's a plan, then!" }
    ],
    dialogue: {
      title: "会う約束をする",
      partner: "Jake(友人)", partnerEmoji: "🧑",
      turns: [
        { speaker: "partner", en: "Let's hang out soon! How about next Saturday?", ja: "近々遊ぼう!次の土曜日はどう?" },
        { speaker: "user", choices: [
          { en: "Sounds great. What time works for you?", ja: "いいね。何時なら都合がいい?", best: true },
          { en: "Time.", ja: "時間。(単語だけで不自然)", best: false },
          { en: "Never on Saturday ever.", ja: "土曜日は絶対だめ。(直前の同意と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "How about 3 PM? Let's meet at the station.", ja: "15時はどう?駅で待ち合わせしよう。" },
        { speaker: "user", choices: [
          { en: "Perfect, that works for me.", ja: "完璧、それでいいよ。", best: true },
          { en: "Works not for me never.", ja: "私には決して合わない。(その後同意する流れと矛盾)", best: false },
          { en: "Station meet let's at the.", ja: "駅会う待ち合わせで。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Great, I'll pick you up at the entrance.", ja: "いいね、入り口まで迎えに行くよ。" },
        { speaker: "user", choices: [
          { en: "Thanks. I might be a few minutes late, though.", ja: "ありがとう。でも数分遅れるかもしれない。", best: true },
          { en: "Late never am I.", ja: "遅れる決して私は。(不自然な語順)", best: false },
          { en: "I'll be there three hours early.", ja: "3時間早く着きます。(不自然に大げさ)", best: false }
        ] },
        { speaker: "partner", en: "No problem, take your time.", ja: "大丈夫、ゆっくりでいいよ。" },
        { speaker: "user", choices: [
          { en: "Great, it's a plan then!", ja: "よし、それでは決まりだね!", best: true },
          { en: "Plan no it's.", ja: "計画ないそれは。(意味が逆)", best: false },
          { en: "Can we push it back an hour.", ja: "1時間後ろにずらせますか。(既に時間が決まった後で不自然な蒸し返し)", best: false }
        ] }
      ]
    }
  },
  {
    day: 28,
    week: 4,
    title: "意見を伝えよう",
    topic: "opinions",
    review: false,
    vocab: [
      { en: "In my opinion, it's a good idea.", ja: "私の意見では、それはいい考えです" },
      { en: "I don't really agree with that.", ja: "それにはあまり賛成できません" },
      { en: "I think you're right.", ja: "あなたが正しいと思います" },
      { en: "That's a good point.", ja: "それはいい指摘ですね" },
      { en: "Personally, I'd prefer the other one.", ja: "個人的には、もう一方の方がいいです" },
      { en: "I see it differently.", ja: "私は違う見方をしています" },
      { en: "Let's agree to disagree.", ja: "意見が違うままでいましょう" },
      { en: "That makes sense.", ja: "それは納得です" }
    ],
    listening: [
      { type: "choice", audio: "I don't really agree with that.",
        question: "何と言っている?",
        choices: ["それにはあまり賛成できません", "それに完全に賛成です", "それがよくわかりません", "それに興味があります"], answer: 0 },
      { type: "choice", audio: "That's a good point.",
        question: "何と言っている?",
        choices: ["それはいい指摘ですね", "それは間違っていますね", "それは古い話ですね", "それは難しい話ですね"], answer: 0 },
      { type: "fill", audio: "Personally, I'd prefer the other one.",
        sentence: "Personally, I'd ___ the other one.", choices: ["prefer", "prefers", "preferred", "preferring"], answer: 0 },
      { type: "fill", audio: "That makes sense.",
        sentence: "That makes ___.", choices: ["sense", "senses", "sensible", "sensing"], answer: 0 },
      { type: "order", audio: "In my opinion, it's a good idea.",
        words: ["In", "my", "opinion,", "it's", "a", "good", "idea."] },
      { type: "order", audio: "Let's agree to disagree.",
        words: ["Let's", "agree", "to", "disagree."] }
    ],
    speaking: [
      { ja: "私の意見では、それはいい考えです。", en: "In my opinion, it's a good idea." },
      { ja: "それにはあまり賛成できません。", en: "I don't really agree with that." },
      { ja: "あなたが正しいと思います。", en: "I think you're right." },
      { ja: "それはいい指摘ですね。", en: "That's a good point." },
      { ja: "私は違う見方をしています。", en: "I see it differently." },
      { ja: "それは納得です。", en: "That makes sense." }
    ],
    dialogue: {
      title: "意見を交換する",
      partner: "Emma(同僚)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "I think we should launch the project next month.", ja: "来月プロジェクトを開始すべきだと思う。" },
        { speaker: "user", choices: [
          { en: "In my opinion, it's a good idea.", ja: "私の意見では、それはいい考えだね。", best: true },
          { en: "Idea good.", ja: "考えいい。(単語の羅列で不自然)", best: false },
          { en: "I never think about it.", ja: "それについて全く考えません。(意見を求められて答えを避ける不自然な返答)", best: false }
        ] },
        { speaker: "partner", en: "Really? Some people think it's too soon, though.", ja: "本当に?早すぎると思う人もいるけどね。" },
        { speaker: "user", choices: [
          { en: "Hmm, I see it differently.", ja: "うーん、私は違う見方をしているよ。", best: true },
          { en: "Differently see I it.", ja: "違って見る私それ。(語順が変)", best: false },
          { en: "I agree with everyone always.", ja: "私はいつも全員に賛成します。(質問の文脈に合わない曖昧な返答)", best: false }
        ] },
        { speaker: "partner", en: "That's a good point actually. What would you suggest?", ja: "それはいい指摘だね。何を提案する?" },
        { speaker: "user", choices: [
          { en: "Personally, I'd prefer to wait two more weeks.", ja: "個人的には、あと2週間待つ方がいいと思う。", best: true },
          { en: "Wait no way ever.", ja: "待つのは絶対ありえない。(急に強い拒否で不自然)", best: false },
          { en: "Two prefer weeks I'd more.", ja: "2好むより週私は。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "That makes sense. Let's think about it more.", ja: "それは納得だね。もう少し考えてみよう。" },
        { speaker: "user", choices: [
          { en: "Sounds good to me.", ja: "私はそれでいいよ。", best: true },
          { en: "Sounds bad terrible awful.", ja: "ひどい最悪な感じがする。(同意した流れと矛盾)", best: false },
          { en: "Let's agree to disagree.", ja: "意見が違うままでいましょう。(直前で相手が同意した流れと噛み合わない)", best: false }
        ] }
      ]
    }
  },
  {
    day: 29,
    week: 4,
    title: "4週目の総復習",
    topic: "review_week4",
    review: true,
    reviewDays: [22, 23, 24, 25, 26, 27, 28],
    vocab: [
      { en: "Nice weather today, isn't it?", ja: "今日はいい天気だね" },
      { en: "What did you do this weekend?", ja: "週末は何をしましたか?" },
      { en: "That was amazing!", ja: "すごく良かったです!" },
      { en: "Sorry, can you say that again?", ja: "すみません、もう一度言ってもらえますか?" },
      { en: "Do you want to grab lunch together?", ja: "一緒にランチに行かない?" },
      { en: "What time works for you?", ja: "何時なら都合がいいですか?" },
      { en: "In my opinion, it's a good idea.", ja: "私の意見では、それはいい考えです" },
      { en: "I'd definitely recommend it.", ja: "絶対おすすめです" }
    ],
    listening: [
      { type: "choice", audio: "I was pretty busy, actually.",
        question: "何と言っている?",
        choices: ["実は結構忙しかったです", "実は全然忙しくなかったです", "実はとても暇でした", "実は病気でした"], answer: 0 },
      { type: "choice", audio: "I'm not sure I follow.",
        question: "何と言っている?",
        choices: ["ちゃんと理解できていないかもしれません", "完全に理解しました", "もう疲れました", "面白くないと思います"], answer: 0 },
      { type: "fill", audio: "I already have plans, sorry.",
        sentence: "I already have ___, sorry.", choices: ["plans", "plan", "planned", "planning"], answer: 0 },
      { type: "fill", audio: "That makes sense.",
        sentence: "That makes ___.", choices: ["sense", "senses", "sensible", "sensing"], answer: 0 },
      { type: "order", audio: "How about next Saturday?",
        words: ["How", "about", "next", "Saturday?"] },
      { type: "order", audio: "I don't really agree with that.",
        words: ["I", "don't", "really", "agree", "with", "that."] }
    ],
    speaking: [
      { ja: "今日はいい天気だね。", en: "Nice weather today, isn't it?" },
      { ja: "友達とハイキングに行きました。", en: "I went hiking with friends." },
      { ja: "とても楽しめました。", en: "I really enjoyed it." },
      { ja: "言いたいことがわかります。", en: "I see what you mean." },
      { ja: "残念ながら行けそうにないです。", en: "I'm afraid I can't make it." },
      { ja: "それは納得です。", en: "That makes sense." }
    ],
    dialogue: {
      title: "4週目総復習トーク",
      partner: "Sophie(友人)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "Hey! Nice weather today, isn't it? What did you do this weekend?", ja: "やあ!今日はいい天気だね。週末は何した?" },
        { speaker: "user", choices: [
          { en: "I went hiking with friends. It was a lot of fun.", ja: "友達とハイキングに行ったよ。とても楽しかった。", best: true },
          { en: "Hiking fun a lot.", ja: "ハイキング楽しいたくさん。(語順が変)", best: false },
          { en: "I did nothing, I hate weekends.", ja: "何もしなかった、週末が嫌い。(その後の会話の明るい流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "That's amazing! Do you want to grab lunch and tell me more?", ja: "それはすごいね!ランチしながらもっと聞かせてよ?" },
        { speaker: "user", choices: [
          { en: "I'd love to! What time works for you?", ja: "ぜひ!何時なら都合がいい?", best: true },
          { en: "Love no time.", ja: "好きない時間。(意味不明で不自然)", best: false },
          { en: "I already have plans, sorry.", ja: "もう予定があるんです、ごめんなさい。(直前でぜひ行きたいと言った流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "How about noon? In my opinion, that's a good time.", ja: "正午はどう?私の意見では、いい時間だと思う。" },
        { speaker: "user", choices: [
          { en: "Sounds good, count me in.", ja: "いいね、参加するよ。", best: true },
          { en: "Sense no makes that.", ja: "意味ないなすそれ。(語順が変)", best: false },
          { en: "I don't really agree with that.", ja: "それにはあまり賛成できません。(単なる時間提案に対して過剰に反対する不自然さ)", best: false }
        ] },
        { speaker: "partner", en: "Great, it's a plan then! See you at noon.", ja: "いいね、決まりだね!正午にね。" },
        { speaker: "user", choices: [
          { en: "See you then, looking forward to it!", ja: "じゃあその時に、楽しみにしてる!", best: true },
          { en: "Whatever bye now.", ja: "どうでもいいじゃあね。(そっけなく失礼)", best: false },
          { en: "Sorry, can you say that again?", ja: "すみません、もう一度言ってもらえますか?(はっきり聞こえた発言なのに聞き返すのは不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 30,
    week: 4,
    title: "最終チャレンジ:旅先で過ごす1日",
    topic: "final_challenge",
    review: true,
    reviewDays: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28],
    vocab: [
      { en: "Nice to meet you.", ja: "はじめまして" },
      { en: "How much is this?", ja: "これはいくらですか?" },
      { en: "Can I try this on?", ja: "これを試着してもいいですか?" },
      { en: "Excuse me, where's the station?", ja: "すみません、駅はどこですか?" },
      { en: "I have a reservation.", ja: "予約をしています" },
      { en: "What do you recommend?", ja: "おすすめは何ですか?" },
      { en: "That was amazing!", ja: "すごく良かったです!" },
      { en: "Are you free this weekend?", ja: "今週末は空いていますか?" }
    ],
    listening: [
      { type: "choice", audio: "Do you have a bigger size?",
        question: "何と言っている?",
        choices: ["もっと大きいサイズはありますか?", "もっと安いものはありますか?", "もっと軽いものはありますか?", "もっと明るいものはありますか?"], answer: 0 },
      { type: "choice", audio: "Is there an entrance fee?",
        question: "何と言っている?",
        choices: ["入場料はかかりますか?", "閉まるのは何時ですか?", "混んでいますか?", "地図はありますか?"], answer: 0 },
      { type: "fill", audio: "Can I get a discount?",
        sentence: "Can I get a ___?", choices: ["discount", "discounts", "discounted", "discounting"], answer: 0 },
      { type: "fill", audio: "What time works for you?",
        sentence: "What time ___ for you?", choices: ["works", "work", "working", "worked"], answer: 0 },
      { type: "order", audio: "Do you have a room with a view?",
        words: ["Do", "you", "have", "a", "room", "with", "a", "view?"] },
      { type: "order", audio: "I'd definitely recommend it.",
        words: ["I'd", "definitely", "recommend", "it."] }
    ],
    speaking: [
      { ja: "これを試着してもいいですか?", en: "Can I try this on?" },
      { ja: "おすすめは何ですか?", en: "What do you recommend?" },
      { ja: "チェックインをお願いできますか?", en: "Could I check in, please?" },
      { ja: "そこへはどう行けばいいですか?", en: "How do I get there?" },
      { ja: "頭が痛いです。", en: "I have a headache." },
      { ja: "とても楽しめました。", en: "I really enjoyed it." }
    ],
    dialogue: {
      title: "旅先で過ごす1日",
      partner: "現地の友人(Local Friend)", partnerEmoji: "🌍",
      turns: [
        { speaker: "partner", en: "Good morning! Ready to check out and explore the city today?", ja: "おはよう!チェックアウトして今日は街を探検する準備はできた?" },
        { speaker: "user", choices: [
          { en: "Yes, I'm ready. What do you recommend seeing first?", ja: "うん、準備できたよ。最初に何がおすすめ?", best: true },
          { en: "Ready no idea.", ja: "準備わからない。(質問と噛み合わない)", best: false },
          { en: "I have a headache, let's stay here all day.", ja: "頭が痛いから一日中ここにいよう。(場面にそぐわない: 前向きな流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "The old castle is a must-see. It's not far from here.", ja: "古いお城は必見だよ。ここからそんなに遠くないよ。" },
        { speaker: "user", choices: [
          { en: "Great, how do I get there?", ja: "いいね、そこへはどう行けばいい?", best: true },
          { en: "There how.", ja: "そこどう。(語順が変)", best: false },
          { en: "I already went there yesterday.", ja: "昨日もう行きました。(事実と矛盾する不自然な発言)", best: false }
        ] },
        { speaker: "partner", en: "Just go straight and turn left at the corner. You can't miss it.", ja: "まっすぐ進んで角を左に曲がって。すぐわかるよ。" },
        { speaker: "user", choices: [
          { en: "Perfect, thanks! After that, can we get some lunch?", ja: "完璧、ありがとう!その後、ランチしない?", best: true },
          { en: "Lunch no way ever.", ja: "ランチは絶対ありえない。(直後に食事の話をしている流れと矛盾)", best: false },
          { en: "Thanks, I hate castles.", ja: "ありがとう、お城が嫌いです。(お礼と共に矛盾した発言)", best: false }
        ] },
        { speaker: "partner", en: "Sure! There's a great restaurant nearby. Want to check the menu?", ja: "もちろん!近くにいいレストランがあるよ。メニュー見る?" },
        { speaker: "user", choices: [
          { en: "Yes, what do you recommend?", ja: "うん、おすすめは何?", best: true },
          { en: "Recommend.", ja: "おすすめ。(単語だけで不自然)", best: false },
          { en: "I don't eat food.", ja: "食べ物を食べません。(不自然で意味不明)", best: false }
        ] },
        { speaker: "partner", en: "The pasta here is amazing. Everyone loves it.", ja: "ここのパスタは最高だよ。みんな大好きなんだ。" },
        { speaker: "user", choices: [
          { en: "Sounds great, I'll have that. Could I get some water too?", ja: "いいね、それにする。お水ももらえる?", best: true },
          { en: "Water no thanks ever hate.", ja: "水いらない絶対嫌い。(不自然に強い拒否)", best: false },
          { en: "Pasta hate I will never.", ja: "パスタ嫌い私決して。(語順が変で意味不明)", best: false }
        ] },
        { speaker: "partner", en: "Coming right up! By the way, are you free this weekend? We could meet again.", ja: "すぐお持ちしますね!ところで、今週末は空いてる?また会えたら。" },
        { speaker: "user", choices: [
          { en: "I'd love to! That was amazing, thank you for today.", ja: "ぜひ!今日は本当に良かった、ありがとう。", best: true },
          { en: "Weekend no busy always never.", ja: "週末忙しいいつも決して。(不自然な語順・過剰な否定)", best: false },
          { en: "I'm afraid I can't make it, goodbye forever.", ja: "残念ながら行けそうにない、永遠にさようなら。(唐突かつ大げさで不自然)", best: false }
        ] }
      ]
    }
  }
];
