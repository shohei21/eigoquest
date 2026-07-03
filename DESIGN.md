# EigoQuest — 30日間英会話チャレンジ 設計書

## 1. コンセプト

1日30分 × 30日で「日常英会話の基礎(挨拶・買い物・道案内・雑談)」ができるようになることを目指す、ゲーム形式のスマホ学習アプリ。

### ターゲットユーザー
- 高校1年レベルの英語(読み書き)はできる日本人
- 課題: ①聞き取りができない ②言葉がとっさに出てこない
- → アプリは「リスニング」と「瞬間発話」の2つに徹底的にフォーカスする

### 技術方針
- モバイルファーストの PWA(Progressive Web App)
- ビルド不要: 素の HTML / CSS / JS(ES modules は使わず、通常の `<script>` タグ + グローバル変数方式。`window.XXX` にデータを載せる)
- 音声合成: `speechSynthesis`(Web Speech API TTS、lang='en-US')
- 音声認識: `webkitSpeechRecognition` / `SpeechRecognition`(非対応環境では「自己採点モード」= 模範解答を表示して 自分で「言えた/言えなかった」ボタンで採点)
- 進捗保存: `localStorage`(キー: `eigoquest_state_v1`)
- 外部リソース(CDN・外部フォント・外部API)は一切使わない。完全自己完結
- UI言語は日本語。学習コンテンツは英語+日本語訳

## 2. ファイル構成

```
eng_skill/
├── index.html          # SPA のエントリ(全画面をここに内包)
├── manifest.json       # PWA マニフェスト
├── sw.js               # Service Worker(オフラインキャッシュ)
├── css/
│   └── style.css       # 全スタイル(モバイルファースト、ダーク対応不要・明るいゲーム調)
├── js/
│   ├── app.js          # 画面ルーティング・状態管理・レッスンフロー制御
│   ├── audio.js        # TTS / 音声認識ラッパー(window.Audio_ ではなく window.Speech)
│   ├── gamification.js # XP・レベル・ストリーク・バッジ判定(window.Game)
│   └── games/
│       ├── vocab.js     # ゲーム1: 単語クイックマッチ(window.VocabGame)
│       ├── listening.js # ゲーム2: リスニングチャレンジ(window.ListeningGame)
│       ├── speaking.js  # ゲーム3: 瞬間英作文バトル(window.SpeakingGame)
│       └── dialogue.js  # ゲーム4: 会話ロールプレイ(window.DialogueGame)
└── data/
    ├── curriculum_week1.js  # Day 1-7  (window.CURRICULUM_W1 = [...])
    ├── curriculum_week2.js  # Day 8-14 (window.CURRICULUM_W2 = [...])
    ├── curriculum_week3.js  # Day 15-21 (window.CURRICULUM_W3 = [...])
    ├── curriculum_week4.js  # Day 22-30 (window.CURRICULUM_W4 = [...])
    ├── curriculum.js        # window.CURRICULUM = [...W1, ...W2, ...W3, ...W4](週ファイルの後に読み込む)
    └── badges.js            # バッジ定義(window.BADGES)
```

index.html の script 読み込み順: curriculum_week1〜4 → curriculum.js → badges.js → audio.js → gamification.js → games/*.js → app.js

## 3. 30日カリキュラム(コンテンツ設計)

高1レベルの文法知識を前提に、「知っている英語を口から出す」訓練に絞る。1文は最大10語程度、中学〜高1語彙のみ。

| 週 | テーマ | 日 | トピック例 |
|---|---|---|---|
| 1週目 | 自分のことを話す | Day 1-7 | 挨拶/自己紹介/出身と仕事/家族/趣味/好き嫌い/週の復習+ミニテスト |
| 2週目 | 街で使う英語 | Day 8-14 | 買い物(値段)/試着・サイズ/レストラン注文/カフェ/支払い/トラブル(返品等)/週の復習 |
| 3週目 | 移動・旅行 | Day 15-21 | 道を尋ねる/電車・バス/ホテルチェックイン/空港/観光案内/体調・薬局/週の復習 |
| 4週目 | 会話を続ける | Day 22-30 | 天気の雑談/週末の話/感想を言う/相づち・聞き返し/誘う・断る/予定を立てる/意見を言う/総復習/最終チャレンジ |

- Day 7, 14, 21, 29 は復習日(その週の既出コンテンツからランダム出題。data 上は `review: true` + 対象日の範囲を持つ)
- Day 30 は「最終チャレンジ」: 全期間からの混合出題 + 長めのロールプレイ1本

## 4. 1日のレッスンフロー(約30分)

1日 = 4ゲームを順番にクリアする構成。ホーム画面から「今日のレッスン」を押すと 1→2→3→4 の順に進む。途中中断可(ゲーム単位で進捗保存)。

| 順 | ゲーム | 時間目安 | 鍛える力 |
|---|---|---|---|
| 1 | 単語クイックマッチ | 5分 | 今日の語彙の瞬間想起 |
| 2 | リスニングチャレンジ | 10分 | 聞き取り |
| 3 | 瞬間英作文バトル | 10分 | 言葉が出てくる力 |
| 4 | 会話ロールプレイ | 5分 | 実戦形式の総仕上げ |

## 5. 各ゲームの仕様

### ゲーム1: 単語クイックマッチ(vocab.js)
- 今日の単語/フレーズ 8個。英語カードと日本語カードのペアをタップでマッチング(4ペアずつ×2ラウンド)
- 制限時間60秒/ラウンド。速いほどボーナスXP。ミスタップは -1 コンボ
- マッチ成立時に TTS で英語を発音(音を耳に残す)

### ゲーム2: リスニングチャレンジ(listening.js)
- 6問。各問: TTS が英文を読み上げ(再生ボタンで何度でも聞ける。2回目以降は獲得XP減)
- 問題タイプは data の `type` で指定:
  - `choice`: 聞いた文の意味として正しい日本語を4択
  - `fill`: 聞いた文の空所(1語)を4択で埋める
  - `order`: 聞いた文を、シャッフルされた単語チップをタップして語順どおり並べる
- 正解で ○ + コンボ加算、不正解は正解表示 + もう一度再生

### ゲーム3: 瞬間英作文バトル(speaking.js)
- 6問。日本語の文が表示 → 制限時間8秒以内に英語で言う
- 音声認識が使える場合: 認識結果と模範解答を単語単位で照合(小文字化・記号除去後、一致率60%以上で正解)
- 使えない場合(自己採点モード): 時間切れ後に模範解答を表示+TTS再生 → 「言えた/言えなかった」を自己申告
- 正解後は模範解答を TTS で流し、「もう一度まねして言う」シャドーイングステップを挟む

### ゲーム4: 会話ロールプレイ(dialogue.js)
- 店員・友人などのキャラクターと 6〜8 ターンの会話
- 相手のセリフは TTS 再生+英文表示(日本語訳はタップで表示)
- 自分のターン: 3択の返答から選ぶ(1つが最適解、他は不自然/失礼など)。選ぶと TTS が自分のセリフを読み上げ
- 最適解を選ぶと好感度メーター上昇。全ターン終了時に好感度に応じて ★1〜3 評価

## 6. ゲーミフィケーション(gamification.js)

- **XP**: 正解ごとに 10XP(コンボで +2/連続、最大+10)。1日全クリアで +50 ボーナス
- **レベル**: 累計XP。必要XP = 100 × レベル^1.3。レベルごとに称号(Lv1 見習い旅人 → Lv5 街の人気者 → Lv10 会話マスター 等)
- **ストリーク**: 連続学習日数。ホームに 🔥 と日数を大きく表示。カレンダー(30日分のマス)で進捗を可視化
- **バッジ**(badges.js に定義、id/名前/絵文字/条件): 初レッスン、3日連続、7日連続、リスニング満点、スピーキング満点、Week1〜4クリア、30日完走 など12個以上
- **ハート制は採用しない**(挫折防止。ミスのペナルティはコンボリセットのみ)

## 7. データスキーマ(実装者は必ずこの形に従うこと)

### data/curriculum.js
```js
window.CURRICULUM = [
  {
    day: 1,
    week: 1,
    title: "あいさつをマスターしよう",
    topic: "greetings",
    review: false,            // 復習日は true。復習日は reviewDays: [1,2,...] を持ち他フィールドは省略可
    vocab: [                  // 8個
      { en: "Nice to meet you.", ja: "はじめまして" },
      ...
    ],
    listening: [              // 6問
      { type: "choice", audio: "How are you doing today?",
        question: "何と言っている?", choices: ["今日の調子はどう?", "...", "...", "..."], answer: 0 },
      { type: "fill", audio: "It's nice to meet you.",
        sentence: "It's nice to ___ you.", choices: ["meet", "see", "make", "take"], answer: 0 },
      { type: "order", audio: "Where are you from?",
        words: ["Where", "are", "you", "from?"] },   // 正解順で書く。表示時にシャッフル
      ...
    ],
    speaking: [               // 6問
      { ja: "はじめまして。", en: "Nice to meet you." },
      ...
    ],
    dialogue: {
      title: "初対面のあいさつ",
      partner: "Emma(初対面の相手)", partnerEmoji: "👩",
      turns: [
        { speaker: "partner", en: "Hi! I'm Emma. What's your name?", ja: "こんにちは!エマです。お名前は?" },
        { speaker: "user",
          choices: [
            { en: "I'm Ken. Nice to meet you.", ja: "ケンです。はじめまして。", best: true },
            { en: "Yes.", ja: "はい。", best: false },
            { en: "My name Ken is.", ja: "(語順が変)", best: false }
          ] },
        ...  // partner と user を交互に、user ターンは3〜4回
      ]
    }
  },
  ...
];
```

### localStorage 状態(app.js / gamification.js)
```js
{
  xp: 0, level: 1, streak: 0, lastStudyDate: "2026-07-03",
  currentDay: 1,                       // 次に学習する日
  completedDays: [1, 2],
  dayProgress: { day: 3, gamesCleared: ["vocab", "listening"] },  // 中断復帰用
  badges: ["first_lesson"],
  stats: { totalCorrect: 0, totalQuestions: 0, perfectListening: 0, perfectSpeaking: 0 }
}
```

## 8. 画面構成(app.js がハッシュなしの単純な show/hide で切替)

1. **ホーム**: ストリーク🔥・レベル・XPバー・「今日のレッスン(Day N)を始める」大ボタン・30日カレンダーマップ(クリア日は⭐、今日は光る、未来は🔒)
2. **レッスン中**: 上部に進捗バー(4ゲーム中いくつ目か)+コンボ表示。各ゲーム画面
3. **リザルト**: ゲームごとの小リザルト(正解数・獲得XP)→ 1日完了時は大きな祝福画面(紙吹雪CSS アニメ・獲得バッジ表示)
4. **バッジ一覧 / 設定**: 下部タブから。設定には「音声認識を使う/使わない」「読み上げ速度(0.7/0.85/1.0)」「データリセット」

## 9. UI トーン

- 明るく丸みのあるゲーム風。ベース #FFFDF5、アクセントはオレンジ #FF8C42 と緑 #4CAF7D
- 絵文字をアイコンとして多用(画像アセット不要にするため)
- ボタンは大きく(最小 48px 高)、片手タップ前提
- 正解時は小さなバウンスアニメ+効果音代わりの TTS/AudioContext ビープ(外部音源なし。WebAudio で正解「ピンポン」不正解「ブブー」を合成)

## 10. 実装分担

- **Sonnet エージェント A**: アプリ本体(index.html, css, js/ 全部, manifest.json, sw.js)。データは schema に従い window.CURRICULUM / window.BADGES を参照
- **Sonnet エージェント B**: data/curriculum.js(30日分・完全版。省略やプレースホルダ禁止)と data/badges.js
- 統合検証: Fable 5(オーケストレーター)が実施
