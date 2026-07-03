// EigoQuest curriculum data — Week 1 (Day 1-7)
// Theme: 自分のことを話す (talking about yourself)
window.CURRICULUM_W1 = [
  {
    day: 1,
    week: 1,
    title: "あいさつをマスターしよう",
    topic: "greetings",
    review: false,
    vocab: [
      { en: "Hi, how are you?", ja: "やあ、元気?" },
      { en: "I'm good, thanks.", ja: "元気だよ、ありがとう" },
      { en: "Nice to meet you.", ja: "はじめまして" },
      { en: "See you later.", ja: "またね" },
      { en: "Good morning.", ja: "おはよう" },
      { en: "What's up?", ja: "調子どう?" },
      { en: "Take care.", ja: "気をつけてね" },
      { en: "Long time no see.", ja: "久しぶり" }
    ],
    listening: [
      { type: "choice", audio: "How are you doing today?",
        question: "何と言っている?",
        choices: ["今日の調子はどう?", "今日は何をした?", "今日は何時?", "今日はどこにいる?"], answer: 0 },
      { type: "choice", audio: "Long time no see!",
        question: "何と言っている?",
        choices: ["久しぶり!", "はじめまして!", "さようなら!", "おめでとう!"], answer: 0 },
      { type: "fill", audio: "It's nice to meet you.",
        sentence: "It's nice to ___ you.", choices: ["meet", "see", "make", "take"], answer: 0 },
      { type: "fill", audio: "I'm good, thanks.",
        sentence: "I'm ___, thanks.", choices: ["good", "bad", "busy", "tired"], answer: 0 },
      { type: "order", audio: "See you later, okay?",
        words: ["See", "you", "later,", "okay?"] },
      { type: "order", audio: "Take care of yourself.",
        words: ["Take", "care", "of", "yourself."] }
    ],
    speaking: [
      { ja: "元気だよ、ありがとう。", en: "I'm good, thanks." },
      { ja: "はじめまして。", en: "Nice to meet you." },
      { ja: "またね。", en: "See you later." },
      { ja: "調子どう?", en: "What's up?" },
      { ja: "久しぶり!", en: "Long time no see!" },
      { ja: "気をつけてね。", en: "Take care." }
    ],
    dialogue: {
      title: "初対面のあいさつ",
      partner: "Emma(初対面の相手)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "Hi! I'm Emma. What's your name?", ja: "こんにちは!エマです。お名前は?" },
        { speaker: "user", choices: [
          { en: "I'm Ken. Nice to meet you.", ja: "ケンです。はじめまして。", best: true },
          { en: "Yes.", ja: "はい。(質問に合っていない返事)", best: false },
          { en: "My name Ken is.", ja: "私の名前ケンです。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Nice to meet you too, Ken! How are you today?", ja: "こちらこそ、ケン!今日の調子はどう?" },
        { speaker: "user", choices: [
          { en: "I'm good, thanks. How about you?", ja: "元気だよ、ありがとう。あなたは?", best: true },
          { en: "Good bye.", ja: "さようなら。(挨拶したばかりなのに別れの言葉で不自然)", best: false },
          { en: "No.", ja: "いいえ。(質問と噛み合わない)", best: false }
        ] },
        { speaker: "partner", en: "I'm great! So, where are you from?", ja: "私は元気!ところで、出身はどこ?" },
        { speaker: "user", choices: [
          { en: "I'm from Japan.", ja: "日本出身です。", best: true },
          { en: "Japan is a country.", ja: "日本は国です。(質問への答えになっていない)", best: false },
          { en: "From Japan I am.", ja: "日本から私は。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Cool! Well, I have to go now. See you!", ja: "いいね!じゃあ、もう行かなきゃ。またね!" },
        { speaker: "user", choices: [
          { en: "Okay, see you later!", ja: "うん、またね!", best: true },
          { en: "Hi!", ja: "こんにちは!(別れ際に使うあいさつではない)", best: false },
          { en: "You go now.", ja: "あなた今行く。(ぶっきらぼうで不自然)", best: false }
        ] }
      ]
    }
  },
  {
    day: 2,
    week: 1,
    title: "自己紹介をしてみよう",
    topic: "self_intro",
    review: false,
    vocab: [
      { en: "My name is Ken.", ja: "私の名前はケンです" },
      { en: "I'm from Osaka.", ja: "大阪出身です" },
      { en: "I'm a student.", ja: "学生です" },
      { en: "I'm 16 years old.", ja: "16歳です" },
      { en: "I live in Tokyo.", ja: "東京に住んでいます" },
      { en: "I like music.", ja: "音楽が好きです" },
      { en: "Nice to meet you too.", ja: "こちらこそはじめまして" },
      { en: "What do you do?", ja: "お仕事は何ですか?" }
    ],
    listening: [
      { type: "choice", audio: "My name is Ken.",
        question: "何と言っている?",
        choices: ["私の名前はケンです", "私はケンが好きです", "ケンを知っています", "ケンはここにいます"], answer: 0 },
      { type: "choice", audio: "What do you do?",
        question: "何と言っている?",
        choices: ["お仕事は何ですか?", "今何してるの?", "どこにいるの?", "誰と一緒?"], answer: 0 },
      { type: "fill", audio: "I'm from Osaka.",
        sentence: "I'm ___ Osaka.", choices: ["from", "at", "in", "to"], answer: 0 },
      { type: "fill", audio: "I live in Tokyo.",
        sentence: "I ___ in Tokyo.", choices: ["live", "am", "go", "like"], answer: 0 },
      { type: "order", audio: "I'm a student.",
        words: ["I'm", "a", "student."] },
      { type: "order", audio: "I like music.",
        words: ["I", "like", "music."] }
    ],
    speaking: [
      { ja: "私の名前はケンです。", en: "My name is Ken." },
      { ja: "大阪出身です。", en: "I'm from Osaka." },
      { ja: "学生です。", en: "I'm a student." },
      { ja: "16歳です。", en: "I'm 16 years old." },
      { ja: "東京に住んでいます。", en: "I live in Tokyo." },
      { ja: "音楽が好きです。", en: "I like music." }
    ],
    dialogue: {
      title: "自己紹介タイム",
      partner: "Jake(クラスメイト)", partnerEmoji: "🧑",
      turns: [
        { speaker: "partner", en: "Hey! I don't think we've met. What's your name?", ja: "やあ!初めて会うよね。名前は?" },
        { speaker: "user", choices: [
          { en: "My name is Ken.", ja: "私の名前はケンです。", best: true },
          { en: "Name.", ja: "名前。(単語だけで不自然)", best: false },
          { en: "You are Ken.", ja: "あなたはケンです。(意味が逆)", best: false }
        ] },
        { speaker: "partner", en: "Nice to meet you, Ken! Where are you from?", ja: "はじめまして、ケン!出身はどこ?" },
        { speaker: "user", choices: [
          { en: "I'm from Osaka.", ja: "大阪出身です。", best: true },
          { en: "Osaka is nice.", ja: "大阪はいいところです。(質問への直接的な答えでない)", best: false },
          { en: "From I am Osaka.", ja: "から私は大阪。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Cool! Are you a student?", ja: "いいね!学生なの?" },
        { speaker: "user", choices: [
          { en: "Yes, I'm a student.", ja: "はい、学生です。", best: true },
          { en: "Student.", ja: "学生。(単語だけで不自然)", best: false },
          { en: "No, I'm 16 years old.", ja: "いいえ、16歳です。(質問に対する答えがずれている)", best: false }
        ] },
        { speaker: "partner", en: "That's great. What do you like doing?", ja: "いいね。何をするのが好き?" },
        { speaker: "user", choices: [
          { en: "I like music.", ja: "音楽が好きです。", best: true },
          { en: "Music good.", ja: "音楽いい。(文法が崩れている)", best: false },
          { en: "I am music.", ja: "私は音楽です。(意味が通らない)", best: false }
        ] }
      ]
    }
  },
  {
    day: 3,
    week: 1,
    title: "出身と仕事について話そう",
    topic: "hometown_job",
    review: false,
    vocab: [
      { en: "I work at a bank.", ja: "銀行で働いています" },
      { en: "I'm a teacher.", ja: "教師です" },
      { en: "I grew up in Kyoto.", ja: "京都で育ちました" },
      { en: "I moved here last year.", ja: "去年ここに引っ越しました" },
      { en: "How long have you lived here?", ja: "ここにはどのくらい住んでいますか?" },
      { en: "I've lived here for five years.", ja: "ここに5年住んでいます" },
      { en: "What do you do for a living?", ja: "お仕事は何をされていますか?" },
      { en: "I work in an office.", ja: "会社で働いています" }
    ],
    listening: [
      { type: "choice", audio: "I work at a bank.",
        question: "何と言っている?",
        choices: ["銀行で働いています", "銀行に行きます", "銀行を探しています", "銀行が好きです"], answer: 0 },
      { type: "choice", audio: "I grew up in Kyoto.",
        question: "何と言っている?",
        choices: ["京都で育ちました", "京都に行きたいです", "京都が好きです", "京都出身ではないです"], answer: 0 },
      { type: "fill", audio: "I'm a teacher.",
        sentence: "I'm a ___.", choices: ["teacher", "teach", "teaching", "taught"], answer: 0 },
      { type: "fill", audio: "I moved here last year.",
        sentence: "I moved here last ___.", choices: ["year", "years", "yearly", "yesterday"], answer: 0 },
      { type: "order", audio: "How long have you lived here?",
        words: ["How", "long", "have", "you", "lived", "here?"] },
      { type: "order", audio: "I work in an office.",
        words: ["I", "work", "in", "an", "office."] }
    ],
    speaking: [
      { ja: "銀行で働いています。", en: "I work at a bank." },
      { ja: "教師です。", en: "I'm a teacher." },
      { ja: "京都で育ちました。", en: "I grew up in Kyoto." },
      { ja: "去年ここに引っ越しました。", en: "I moved here last year." },
      { ja: "ここに5年住んでいます。", en: "I've lived here for five years." },
      { ja: "会社で働いています。", en: "I work in an office." }
    ],
    dialogue: {
      title: "出身と仕事の話",
      partner: "Lucy(近所の人)", partnerEmoji: "👩‍💼",
      turns: [
        { speaker: "partner", en: "Hi! Are you new around here?", ja: "こんにちは!このあたりは新しく越してきたの?" },
        { speaker: "user", choices: [
          { en: "Yes, I moved here last year.", ja: "はい、去年ここに引っ越しました。", best: true },
          { en: "Yes, always.", ja: "はい、いつも。(意味が通らない)", best: false },
          { en: "New here I am.", ja: "新しいここに私は。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Nice! So, what do you do for a living?", ja: "いいね!お仕事は何をされているの?" },
        { speaker: "user", choices: [
          { en: "I work in an office.", ja: "会社で働いています。", best: true },
          { en: "Office.", ja: "オフィス。(単語だけで不自然)", best: false },
          { en: "I go office.", ja: "私はオフィス行く。(前置詞が抜けている)", best: false }
        ] },
        { speaker: "partner", en: "Where did you grow up?", ja: "どこで育ったの?" },
        { speaker: "user", choices: [
          { en: "I grew up in Kyoto.", ja: "京都で育ちました。", best: true },
          { en: "Kyoto is old.", ja: "京都は古いです。(質問に答えていない)", best: false },
          { en: "Grew up Kyoto I.", ja: "育った京都私。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Kyoto is beautiful! How long have you lived here?", ja: "京都って綺麗だよね!ここにはどのくらい住んでいるの?" },
        { speaker: "user", choices: [
          { en: "I've lived here for five years.", ja: "ここに5年住んでいます。", best: true },
          { en: "Five years ago.", ja: "5年前に。(時制が合わない)", best: false },
          { en: "Long time.", ja: "長い時間。(質問の形式に合っていない)", best: false }
        ] }
      ]
    }
  },
  {
    day: 4,
    week: 1,
    title: "家族のことを話そう",
    topic: "family",
    review: false,
    vocab: [
      { en: "I have two sisters.", ja: "姉妹が2人います" },
      { en: "This is my brother.", ja: "これは私の兄弟です" },
      { en: "My parents live in Nagoya.", ja: "両親は名古屋に住んでいます" },
      { en: "I'm the youngest.", ja: "私は末っ子です" },
      { en: "Do you have any siblings?", ja: "兄弟姉妹はいますか?" },
      { en: "My family is small.", ja: "私の家族は少人数です" },
      { en: "I have a big family.", ja: "私の家族は大家族です" },
      { en: "He looks like my dad.", ja: "彼は父に似ています" }
    ],
    listening: [
      { type: "choice", audio: "I have two sisters.",
        question: "何と言っている?",
        choices: ["姉妹が2人います", "兄弟が2人います", "姉妹はいません", "姉妹が3人います"], answer: 0 },
      { type: "choice", audio: "My parents live in Nagoya.",
        question: "何と言っている?",
        choices: ["両親は名古屋に住んでいます", "両親は東京出身です", "両親は旅行中です", "両親は先生です"], answer: 0 },
      { type: "fill", audio: "I'm the youngest.",
        sentence: "I'm the ___.", choices: ["youngest", "young", "younger", "youth"], answer: 0 },
      { type: "fill", audio: "Do you have any siblings?",
        sentence: "Do you have any ___?", choices: ["siblings", "sibling's", "sister", "brothers only"], answer: 0 },
      { type: "order", audio: "This is my brother.",
        words: ["This", "is", "my", "brother."] },
      { type: "order", audio: "He looks like my dad.",
        words: ["He", "looks", "like", "my", "dad."] }
    ],
    speaking: [
      { ja: "姉妹が2人います。", en: "I have two sisters." },
      { ja: "これは私の兄弟です。", en: "This is my brother." },
      { ja: "両親は名古屋に住んでいます。", en: "My parents live in Nagoya." },
      { ja: "私は末っ子です。", en: "I'm the youngest." },
      { ja: "私の家族は少人数です。", en: "My family is small." },
      { ja: "彼は父に似ています。", en: "He looks like my dad." }
    ],
    dialogue: {
      title: "家族について話す",
      partner: "Mia(友達)", partnerEmoji: "👧",
      turns: [
        { speaker: "partner", en: "Do you have any siblings?", ja: "兄弟姉妹はいる?" },
        { speaker: "user", choices: [
          { en: "Yes, I have two sisters.", ja: "うん、姉妹が2人いる。", best: true },
          { en: "Sisters two.", ja: "姉妹2。(語順が変)", best: false },
          { en: "No, I have two sisters.", ja: "いいえ、姉妹が2人います。(YesとNoが矛盾している)", best: false }
        ] },
        { speaker: "partner", en: "Nice! Are you the oldest?", ja: "いいね!あなたが一番上なの?" },
        { speaker: "user", choices: [
          { en: "No, I'm the youngest.", ja: "ううん、私は末っ子だよ。", best: true },
          { en: "Yes always.", ja: "はいいつも。(質問と噛み合わない)", best: false },
          { en: "Oldest not me.", ja: "一番上は私じゃない。(不自然な語順)", best: false }
        ] },
        { speaker: "partner", en: "Where do your parents live?", ja: "ご両親はどこに住んでいるの?" },
        { speaker: "user", choices: [
          { en: "My parents live in Nagoya.", ja: "両親は名古屋に住んでいます。", best: true },
          { en: "Nagoya nice place.", ja: "名古屋いい場所。(質問に答えていない)", best: false },
          { en: "Parents Nagoya live.", ja: "両親名古屋住む。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "That's cool. Is your family big or small?", ja: "いいね。家族は大家族?それとも少人数?" },
        { speaker: "user", choices: [
          { en: "My family is small.", ja: "うちの家族は少人数だよ。", best: true },
          { en: "Family big small.", ja: "家族大きい小さい。(意味不明)", best: false },
          { en: "I don't have family.", ja: "家族がいません。(事実と矛盾)", best: false }
        ] }
      ]
    }
  },
  {
    day: 5,
    week: 1,
    title: "趣味について話そう",
    topic: "hobbies",
    review: false,
    vocab: [
      { en: "I like playing soccer.", ja: "サッカーをするのが好きです" },
      { en: "I enjoy reading books.", ja: "読書を楽しんでいます" },
      { en: "What do you do in your free time?", ja: "暇な時間は何をしますか?" },
      { en: "I'm into video games.", ja: "ゲームにはまっています" },
      { en: "I go jogging every morning.", ja: "毎朝ジョギングをします" },
      { en: "I'm not good at cooking.", ja: "料理は得意ではありません" },
      { en: "I've never tried surfing.", ja: "サーフィンをしたことがありません" },
      { en: "Do you have any hobbies?", ja: "何か趣味はありますか?" }
    ],
    listening: [
      { type: "choice", audio: "I like playing soccer.",
        question: "何と言っている?",
        choices: ["サッカーをするのが好きです", "サッカーが嫌いです", "サッカーを見るのが好きです", "サッカーをしたことがありません"], answer: 0 },
      { type: "choice", audio: "I go jogging every morning.",
        question: "何と言っている?",
        choices: ["毎朝ジョギングをします", "毎晩ジョギングをします", "週末だけジョギングをします", "ジョギングはしません"], answer: 0 },
      { type: "fill", audio: "I enjoy reading books.",
        sentence: "I enjoy ___ books.", choices: ["reading", "read", "reads", "to read"], answer: 0 },
      { type: "fill", audio: "I'm into video games.",
        sentence: "I'm ___ video games.", choices: ["into", "in", "on", "at"], answer: 0 },
      { type: "order", audio: "What do you do in your free time?",
        words: ["What", "do", "you", "do", "in", "your", "free", "time?"] },
      { type: "order", audio: "I'm not good at cooking.",
        words: ["I'm", "not", "good", "at", "cooking."] }
    ],
    speaking: [
      { ja: "サッカーをするのが好きです。", en: "I like playing soccer." },
      { ja: "読書を楽しんでいます。", en: "I enjoy reading books." },
      { ja: "ゲームにはまっています。", en: "I'm into video games." },
      { ja: "毎朝ジョギングをします。", en: "I go jogging every morning." },
      { ja: "料理は得意ではありません。", en: "I'm not good at cooking." },
      { ja: "何か趣味はありますか?", en: "Do you have any hobbies?" }
    ],
    dialogue: {
      title: "趣味の話",
      partner: "Sam(友達)", partnerEmoji: "🧑‍🦱",
      turns: [
        { speaker: "partner", en: "Do you have any hobbies?", ja: "何か趣味はある?" },
        { speaker: "user", choices: [
          { en: "Yes, I like playing soccer.", ja: "うん、サッカーをするのが好き。", best: true },
          { en: "Hobbies no.", ja: "趣味ない。(不自然な返事)", best: false },
          { en: "I hobby soccer.", ja: "私趣味サッカー。(文法が崩れている)", best: false }
        ] },
        { speaker: "partner", en: "Cool! What else do you like doing?", ja: "いいね!他には何をするのが好き?" },
        { speaker: "user", choices: [
          { en: "I enjoy reading books.", ja: "読書を楽しんでいるよ。", best: true },
          { en: "Book like.", ja: "本好き。(語順・文法が崩れている)", best: false },
          { en: "I hate reading.", ja: "読書が嫌いです。(場面にそぐわない: 好きなことを聞かれているのに嫌いと答える)", best: false }
        ] },
        { speaker: "partner", en: "Nice. Do you play any video games?", ja: "いいね。ゲームはする?" },
        { speaker: "user", choices: [
          { en: "Yeah, I'm into video games.", ja: "うん、ゲームにはまっているよ。", best: true },
          { en: "Games.", ja: "ゲーム。(単語だけで不自然)", best: false },
          { en: "No never games.", ja: "いいえ決してゲーム。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Same here! What about sports, do you exercise?", ja: "私も!スポーツは?運動する?" },
        { speaker: "user", choices: [
          { en: "I go jogging every morning.", ja: "毎朝ジョギングをするよ。", best: true },
          { en: "Jogging morning I.", ja: "ジョギング朝私。(語順が変)", best: false },
          { en: "I don't do anything.", ja: "何もしません。(直前で運動好きな流れと矛盾)", best: false }
        ] }
      ]
    }
  },
  {
    day: 6,
    week: 1,
    title: "好き嫌いを伝えよう",
    topic: "likes_dislikes",
    review: false,
    vocab: [
      { en: "I love chocolate.", ja: "チョコレートが大好きです" },
      { en: "I really like this song.", ja: "この歌が本当に好きです" },
      { en: "I don't like spicy food.", ja: "辛い食べ物は好きではありません" },
      { en: "I hate waking up early.", ja: "早起きが大嫌いです" },
      { en: "I'm not a fan of horror movies.", ja: "ホラー映画はあまり好きではありません" },
      { en: "That sounds great.", ja: "それはいいですね" },
      { en: "I'd rather stay home.", ja: "家にいる方がいいです" },
      { en: "It's not my favorite.", ja: "私の好みではありません" }
    ],
    listening: [
      { type: "choice", audio: "I love chocolate.",
        question: "何と言っている?",
        choices: ["チョコレートが大好きです", "チョコレートが嫌いです", "チョコレートを食べたことがありません", "チョコレートを探しています"], answer: 0 },
      { type: "choice", audio: "I hate waking up early.",
        question: "何と言っている?",
        choices: ["早起きが大嫌いです", "早起きが大好きです", "早起きが得意です", "早起きしたことがありません"], answer: 0 },
      { type: "fill", audio: "I don't like spicy food.",
        sentence: "I don't like spicy ___.", choices: ["food", "foods", "eating", "eat"], answer: 0 },
      { type: "fill", audio: "I'm not a fan of horror movies.",
        sentence: "I'm not a ___ of horror movies.", choices: ["fan", "fans", "fun", "like"], answer: 0 },
      { type: "order", audio: "I really like this song.",
        words: ["I", "really", "like", "this", "song."] },
      { type: "order", audio: "I'd rather stay home.",
        words: ["I'd", "rather", "stay", "home."] }
    ],
    speaking: [
      { ja: "チョコレートが大好きです。", en: "I love chocolate." },
      { ja: "この歌が本当に好きです。", en: "I really like this song." },
      { ja: "辛い食べ物は好きではありません。", en: "I don't like spicy food." },
      { ja: "早起きが大嫌いです。", en: "I hate waking up early." },
      { ja: "家にいる方がいいです。", en: "I'd rather stay home." },
      { ja: "私の好みではありません。", en: "It's not my favorite." }
    ],
    dialogue: {
      title: "好き嫌いトーク",
      partner: "Noah(友達)", partnerEmoji: "🧑‍🎤",
      turns: [
        { speaker: "partner", en: "Do you like spicy food?", ja: "辛い食べ物は好き?" },
        { speaker: "user", choices: [
          { en: "No, I don't like spicy food.", ja: "ううん、辛い食べ物は好きじゃない。", best: true },
          { en: "Yes I hate it.", ja: "はい嫌いです。(YesとNoが矛盾)", best: false },
          { en: "Spicy no like.", ja: "辛い嫌い。(語順が変)", best: false }
        ] },
        { speaker: "partner", en: "Got it. How about horror movies?", ja: "了解。ホラー映画はどう?" },
        { speaker: "user", choices: [
          { en: "I'm not a fan of horror movies.", ja: "ホラー映画はあまり好きじゃないんだ。", best: true },
          { en: "Movies.", ja: "映画。(単語だけで不自然)", best: false },
          { en: "I love it every day.", ja: "毎日大好きです。(前の流れと矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Same. Want to just stay home tonight?", ja: "私も。今夜は家にいる?" },
        { speaker: "user", choices: [
          { en: "Yeah, I'd rather stay home.", ja: "うん、家にいる方がいいな。", best: true },
          { en: "Home rather I'd.", ja: "家むしろ私。(語順が変)", best: false },
          { en: "No, let's go to a party.", ja: "ううん、パーティーに行こう。(直前の意向と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Perfect. Oh, do you like chocolate?", ja: "いいね。あ、チョコレートは好き?" },
        { speaker: "user", choices: [
          { en: "I love chocolate!", ja: "チョコレート大好き!", best: true },
          { en: "Chocolate hate.", ja: "チョコレート嫌い。(文法が崩れている)", best: false },
          { en: "I've never heard of it.", ja: "聞いたことがありません。(不自然:誰もが知っている食べ物)", best: false }
        ] }
      ]
    }
  },
  {
    day: 7,
    week: 1,
    title: "1週目の総復習",
    topic: "review_week1",
    review: true,
    reviewDays: [1, 2, 3, 4, 5, 6],
    vocab: [
      { en: "Nice to meet you.", ja: "はじめまして" },
      { en: "What do you do?", ja: "お仕事は何ですか?" },
      { en: "How long have you lived here?", ja: "ここにはどのくらい住んでいますか?" },
      { en: "Do you have any siblings?", ja: "兄弟姉妹はいますか?" },
      { en: "What do you do in your free time?", ja: "暇な時間は何をしますか?" },
      { en: "I don't like spicy food.", ja: "辛い食べ物は好きではありません" },
      { en: "I'm from Osaka.", ja: "大阪出身です" },
      { en: "I go jogging every morning.", ja: "毎朝ジョギングをします" }
    ],
    listening: [
      { type: "choice", audio: "How long have you lived here?",
        question: "何と言っている?",
        choices: ["ここにはどのくらい住んでいますか?", "ここはどこですか?", "いつ来ましたか?", "誰と住んでいますか?"], answer: 0 },
      { type: "choice", audio: "I'm not a fan of horror movies.",
        question: "何と言っている?",
        choices: ["ホラー映画はあまり好きではありません", "ホラー映画が大好きです", "ホラー映画を見たことがありません", "ホラー映画を作っています"], answer: 0 },
      { type: "fill", audio: "Do you have any siblings?",
        sentence: "Do you have any ___?", choices: ["siblings", "sibling", "brother only", "family"], answer: 0 },
      { type: "fill", audio: "I go jogging every morning.",
        sentence: "I go ___ every morning.", choices: ["jogging", "jog", "jogs", "jogged"], answer: 0 },
      { type: "order", audio: "I'm the youngest.",
        words: ["I'm", "the", "youngest."] },
      { type: "order", audio: "My family is small.",
        words: ["My", "family", "is", "small."] }
    ],
    speaking: [
      { ja: "はじめまして。", en: "Nice to meet you." },
      { ja: "大阪出身です。", en: "I'm from Osaka." },
      { ja: "ここに5年住んでいます。", en: "I've lived here for five years." },
      { ja: "姉妹が2人います。", en: "I have two sisters." },
      { ja: "読書を楽しんでいます。", en: "I enjoy reading books." },
      { ja: "チョコレートが大好きです。", en: "I love chocolate." }
    ],
    dialogue: {
      title: "1週間の総復習トーク",
      partner: "Emma(友達)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "Hey! It's been a while. What's new?", ja: "やあ!久しぶり。最近どう?" },
        { speaker: "user", choices: [
          { en: "Not much. I'm still working at the office.", ja: "特に変わりないよ。相変わらず会社で働いてる。", best: true },
          { en: "New nothing much.", ja: "新しい特にない。(語順が変)", best: false },
          { en: "I hate you.", ja: "あなたが嫌いです。(場面にそぐわない失礼な返事)", best: false }
        ] },
        { speaker: "partner", en: "Haha, nice. Do you still like playing soccer?", ja: "なるほど。相変わらずサッカーが好き?" },
        { speaker: "user", choices: [
          { en: "Yes, I still love it.", ja: "うん、相変わらず大好きだよ。", best: true },
          { en: "Soccer no.", ja: "サッカーない。(単語だけで不自然)", best: false },
          { en: "I've never played soccer.", ja: "サッカーをしたことがありません。(事実と矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Great! By the way, do you have any siblings?", ja: "いいね!ところで、兄弟姉妹はいるの?" },
        { speaker: "user", choices: [
          { en: "Yes, I have two sisters.", ja: "うん、姉妹が2人いるよ。", best: true },
          { en: "Sisters two yes.", ja: "姉妹2はい。(語順が変)", best: false },
          { en: "No, I have two sisters.", ja: "いいえ、姉妹が2人います。(矛盾)", best: false }
        ] },
        { speaker: "partner", en: "Nice family! Do you like spicy food these days?", ja: "いい家族だね!最近辛い物は好き?" },
        { speaker: "user", choices: [
          { en: "Still no, I don't like spicy food.", ja: "相変わらず、辛い食べ物は好きじゃないな。", best: true },
          { en: "Spicy love always.", ja: "辛い大好きいつも。(不自然な表現)", best: false },
          { en: "I've never eaten food.", ja: "食べ物を食べたことがありません。(意味が通らない)", best: false }
        ] }
      ]
    }
  }
];
