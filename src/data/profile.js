export const profile = {
  name: "Y・T",
  role: "Frontend Engineer",
  tagline: "製造からエンジニア。不可能を可能に。。",
  location: "Sendai, JP",

  links: {
    // github: "https://github.com/Takeru0412-debug",
    x: "",
    zenn: "",
    // email: "takeruyoshida2002@outlook.com",
  },

  about: [
    "React / Tailwind CSS を中心にUIを作るのが好きです。",
    "社内ローコードツール（Pleasanter）の運営や、データを活用した業務効率化アプリケーションの開発に取り組んでいます。",
  ],

  idCard: {
    school: "Frontend Engineer",
    labelTop: "STUDENT I.D.",
    name: "T・Y",
    year: "23 years old",
    issueDate: "2025-11",

    // 👇 HawkinsIDCard の流れに合わせた順番
    personal: [
      { label: "ROLE", value: "Frontend Engineer" },
      { label: "ENG EXP", value: "2 years (since 2024-3)" },
      { label: "LOCATION", value: "Sendai, JP" },
      { label: "FOCUS", value: "React / UI Design" },
    ],

    notes: [
      "趣味：映画鑑賞、Webアプリ作成、ゲーム（Steam）",
      "好きな食べ物：寿司、海鮮、うどん、ラーメン",
      "嫌いなもの：冬に吹く強い風",
    ],
    signature: "",
  },



  skills: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "VSCode",
    "GitHub",
    "Pleasanter",
    "ChatGPT",
    "Netlify",
  ],

  projects: [
    {
      title: "Tetris Web App",
      description:
        "Reactで制作したテトリス風ゲームアプリ。ゲームロジックの実装とUI表現の両立を意識して開発。",
      tech: ["React", "JavaScript", "Tailwind CSS", "Netlify"],
      links: {
        demo: "https://taupe-treacle-420d1a.netlify.app/",
        repo: "",
      },
      highlight: "個人プロジェクト",
    },
    {
      title: "React Task Board",
      description:
        "カンバン形式のタスク管理アプリ。UIの見やすさと操作性を重視して実装。",
      tech: ["React", "Tailwind CSS", "Netlify"],
      links: {
        demo: "https://reack-task-board.netlify.app/tasks",
        repo: "",
      },
      highlight: "個人プロジェクト",
    },
  ],

  experience: [
    {
      title: "社内システム運営 / 業務効率化アプリケーション開発",
      company: "社内システム（Pleasanter）",
      period: "2025-11 - 現在",
      description: [
        "社内ローコードツール「Pleasanter」の運営業務を担当",
        "Pleasanter内のUI・スタイル調整（CSSカスタマイズ）による画面改善",
        "Pleasanterに蓄積されたデータを活用し、業務効率化アプリケーションを開発",
        "現場ヒアリングを通じた業務課題の洗い出しと改善フローの設計・実装",
        "ChatGPTを活用した実装検討、コード改善、業務効率化の推進",
      ],
      tags: [
        "Pleasanter",
        "React",
        "Tailwind CSS",
        "ChatGPT",
        "VSCode",
        "GitHub",
        "業務改善",
      ],
    },
    {
      title: "テレビ製品の認証・品質検証",
      company: "テレビ関連業務（非公開）",
      period: "2024-10 - 2025-10",
      description: [
        "市場投入前テレビ製品の品質検証、不具合の再現確認および報告書作成",
        "AI高画質機能（ノイズリダクション、アップスケーリング等）の動作確認",
        "Dolby Vision認証における画質評価およびガンマ・パラメータ調整",
        "認証取得用機材の開梱・組み立て・初期設定作業",
        "TeraTermマクロを用いた検証作業の補助・効率化",
      ],
      tags: ["品質検証", "Dolby Vision", "TeraTerm", "Excel"],
    },
    {
      title: "社内研修（フロントエンド / データ分析）",
      company: "研修",
      period: "2024-04 - 2024-09",
      description: [
        "HTML/CSSを用いたWebページ制作（Gridレイアウト、UI調整）",
        "Reactを用いた簡易アプリケーションの作成",
        "GitHub Pagesを利用した成果物の公開",
        "SQL・Python（Pandas）によるデータ抽出・集計の基礎学習",
      ],
      tags: ["HTML", "CSS", "React", "SQL", "Python", "Pandas"],
    },
    {
      title: "データ分析基礎学習 / 自己研鑽",
      company: "自己学習",
      period: "2023-12 - 2024-07",
      description: [
        "Python（Pandas）を用いたデータ加工・集計の学習",
        "Google Colabを用いた分析演習および可視化の基礎",
      ],
      tags: ["Python", "Pandas", "Google Colab"],
    },
    {
      title: "車載用コネクタ・防水コネクタ製造",
      company: "製造業",
      period: "2022-02 - 2024-02",
      description: [
        "量産機の立ち上げおよび条件設定",
        "量産後の品質トラブル対応",
        "日常点検用帳票の作成・改善（Excel）",
      ],
      tags: ["製造", "品質管理", "Excel"],
    },
    {
      title: "飼料製造（家畜・水産向け）",
      company: "製造業",
      period: "2021-04 - 2021-10",
      description: [
        "原材料投入量の計算および投入作業",
        "製造ラインの管理およびトラブル対応",
        "チーム内での引き継ぎ・作業段取りの調整",
      ],
      tags: ["製造", "チームワーク", "Excel"],
    },
  ],

  education: [
    {
      title: "高等学校 普通科卒業",
      period: "2018 - 2021",
      description: [
        "卒業後、製造・品質関連業務に従事",
        "現場経験を通じて業務改善への関心を高める",
      ],
    },
    {
      title: "社内IT研修（フロントエンド / データ分析）",
      period: "2024",
      description: [
        "HTML / CSS / JavaScript の基礎",
        "React を用いたフロントエンド開発",
        "Tailwind CSS によるUI設計",
        "SQL・Python（Pandas）によるデータ分析基礎",
        "GitHub を用いたソースコード管理",
      ],
    },
  ],
};
