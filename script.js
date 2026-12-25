const year = document.getElementById("year");
const langToggle = document.getElementById("langToggle");

if (year) {
  year.textContent = new Date().getFullYear();
}

const translations = {
  en: {
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_hobbies: "Hobbies",
    nav_contact: "Contact",
    tagline: "Computer Science • UX • VR • AI",
    hero_title: "Building human-centered products with code, design, and immersive tech.",
    hero_intro:
      "I am Aarif Suksai, a Master's student in Computer Science at Shibaura Institute of Technology. I create modern web experiences, AI-powered tools, and VR research prototypes that improve how people interact and communicate.",
    hero_cta_work: "Explore Work",
    hero_cta_contact: "Get In Touch",
    profile_role: "Computer Science Master's Student / Front-End Engineer / UX-VR Researcher",
    summary_title: "Professional Summary",
    summary_body:
      "Currently pursuing a Master's degree in Computer Science at Shibaura Institute of Technology, graduating in September 2027. I am passionate about software development, UX design, and VR technologies. My bachelor's research focused on dynamic audio models to improve voice communication comfort in VR poster sessions.",
    beenos_meta: "Front-End Engineer • Jan 2025 - Mar 2026 • Tokyo",
    beenos_1: "Developed dynamic applications with JavaScript (ES6+), HTML5, and CSS3.",
    beenos_2: "Improved UX through GTM-based behavior analysis and A/B testing.",
    beenos_3: "Built responsive cross-browser interfaces and optimized performance.",
    beenos_4: "Created OCR + LLM API workflow for PDF extraction and structuring.",
    taskally_meta: "iOS App Engineer • Aug 2024 - Present • Tokyo",
    taskally_1: "Built a subscription-based task management app during a hackathon.",
    taskally_2: "Led App Store deployment and landing page design.",
    taskally_3: "Implemented task visualization and smart notifications.",
    mobispace_meta: "Graphic / Brand Designer • Apr 2024 - Present • Tokyo",
    mobispace_1: "Produced logos and campaign visuals aligned with brand goals.",
    mobispace_2: "Designed market-focused creative assets with Adobe and Figma.",
    avilen_meta: "Software Engineer Intern • Dec 2023 - Sep 2024 • Tokyo",
    avilen_1: "Developed SPA features using Next.js, React, TypeScript, Tailwind CSS.",
    avilen_2: "Integrated REST APIs for real-time data rendering.",
    avilen_3: "Handled full lifecycle from requirement definition to release.",
    projects_title: "Featured Projects",
    project_1_body:
      "Optimized speech clarity by adjusting audio rendering based on speaker position and emotional state to reduce listener fatigue.",
    project_2_body:
      "Built a real-time recognition system for image/video streams with 85% accuracy in security-oriented use cases.",
    project_3_body:
      "Designed a real-time ambient light detection device for smart home and energy-saving scenarios.",
    project_4_body:
      "Implemented collaborative filtering methods and applied predictive analytics to medical datasets.",
    education_title: "Education",
    education_master_school: "Shibaura Institute of Technology, Graduate School of Engineering and Science • Tokyo",
    education_master_degree: "Master's in Computer Science (Expected Graduation: September 2027)",
    education_school: "Shibaura Institute of Technology • Tokyo",
    education_degree: "Bachelor of Computer Science (Graduated: September 2025)",
    education_research: "Research: Kansei Engineering in VR, dynamic audio models for speech intelligibility and comfort.",
    skills_title: "Technical Skills",
    hobbies_title: "Hobbies",
    hobbies_intro:
      "Photography is how I slow down outside of code — here are a few recent shots straight from my Instagram.",
    hobbies_follow: "View more on Instagram →",
    awards_title: "Awards",
    awards_1: "Grand Prize Winner - Official Logo Design Contest at SIT",
    awards_2: "Team Leader - Best Team at an Engineering Camp",
    languages_title: "Languages",
    languages_1: "Thai: Native",
    languages_2: "English: Advanced",
    languages_3: "Japanese: Advanced",
    contact_title: "Contact",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_text: "Open to software engineering, UX, and immersive technology opportunities.",
    footer_text: "©",
    footer_built: "Built for GitHub Pages.",
    project_view_details: "View project details →",
    project_view_live: "Open live site ↗",
    live_projects_title: "Live Projects",
    music_mute: "Mute music",
    music_unmute: "Play music",
    music_hold_hint: "hold to choose a song",
    music_panel_title: "Music",
    music_shuffle: "Shuffle",
    music_shuffle_hint: "A random song each time",
    theme_to_dark: "Switch to dark theme",
    theme_to_light: "Switch to light theme",
    welcome_eyebrow: "Welcome",
    welcome_title: "Hello, nice to meet you!",
    welcome_intro:
      "I'm Aarif, a Computer Science master's student who builds web apps, AI tools and VR research. Thanks for stopping by. Here are a few projects you can try live right now — please check them out!",
    welcome_enter: "Enter portfolio",
    welcome_see_all: "See all projects",
    welcome_note: "Music starts when you enter. Tap the speaker to mute, or hold it to choose a song.",
    project_back: "← Back to Projects",
    project_highlights_title: "Highlights"
  },
  ja: {
    nav_experience: "経歴",
    nav_projects: "プロジェクト",
    nav_skills: "スキル",
    nav_hobbies: "趣味",
    nav_contact: "連絡先",
    tagline: "コンピュータサイエンス • UX • VR • AI",
    hero_title: "コードとデザイン、没入型技術で人間中心のプロダクトを創る。",
    hero_intro:
      "芝浦工業大学大学院でコンピュータサイエンスを専攻している修士課程のアーリフ・スックサイです。Web開発、AIツール、VR研究プロトタイプを通して、人の体験を向上させることに取り組んでいます。",
    hero_cta_work: "作品を見る",
    hero_cta_contact: "お問い合わせ",
    profile_role: "コンピュータサイエンス修士課程 / フロントエンドエンジニア / UX・VR研究者",
    summary_title: "プロフィール概要",
    summary_body:
      "芝浦工業大学大学院の修士課程でコンピュータサイエンスを学んでおり、2027年9月に修了予定です。ソフトウェア開発、UXデザイン、VR技術に注力しています。学部では、VRポスターセッションにおける音声コミュニケーションの快適性を高める動的音響モデルを研究しました。",
    beenos_meta: "フロントエンドエンジニア • 2025年1月 - 2026年3月 • 東京",
    beenos_1: "JavaScript (ES6+)、HTML5、CSS3を用いた動的Webアプリを開発。",
    beenos_2: "GTMによる行動分析とA/Bテストを通じてUXを改善。",
    beenos_3: "クロスブラウザ対応のレスポンシブUIを構築し、性能を最適化。",
    beenos_4: "OCRとLLM APIを活用したPDFデータ抽出ワークフローを実装。",
    taskally_meta: "iOSアプリ開発エンジニア • 2024年8月 - 現在 • 東京",
    taskally_1: "ハッカソンでサブスク型タスク管理アプリを開発。",
    taskally_2: "App Store公開とランディングページ設計を主導。",
    taskally_3: "タスク可視化と通知機能を実装し、UXを向上。",
    mobispace_meta: "グラフィック / ブランドデザイナー • 2024年4月 - 現在 • 東京",
    mobispace_1: "ブランド戦略に沿ったロゴやデザイン素材を制作。",
    mobispace_2: "市場に合わせたビジュアルをAdobeとFigmaで設計。",
    avilen_meta: "ソフトウェアエンジニアインターン • 2023年12月 - 2024年9月 • 東京",
    avilen_1: "Next.js、React、TypeScript、Tailwind CSSでSPA機能を開発。",
    avilen_2: "REST API連携によりリアルタイム表示を実装。",
    avilen_3: "要件定義からリリースまで一連の工程を担当。",
    projects_title: "主なプロジェクト",
    project_1_body: "話者位置と感情状態に応じた音響調整モデルにより、VR環境での聞き取りやすさを最適化。",
    project_2_body: "画像・動画ストリーム向けの物体認識システムを開発し、85%の認識精度を達成。",
    project_3_body: "スマートホーム向けに、周囲光をリアルタイム計測するIoTデバイスを設計。",
    project_4_body: "協調フィルタリングを実装し、医療系データセットへ推薦分析を適用。",
    education_title: "学歴",
    education_master_school: "芝浦工業大学大学院 理工学研究科 • 東京",
    education_master_degree: "コンピュータサイエンス 修士課程（2027年9月修了予定）",
    education_school: "芝浦工業大学 • 東京",
    education_degree: "コンピュータサイエンス学士（2025年9月卒業）",
    education_research: "研究: VRにおける感性工学、音声明瞭度と快適性を高める動的音響モデル。",
    skills_title: "技術スキル",
    hobbies_title: "趣味",
    hobbies_intro: "写真は、コードを離れて息抜きする時間です。Instagramに投稿した最近の写真をいくつか紹介します。",
    hobbies_follow: "Instagramでもっと見る →",
    awards_title: "受賞歴",
    awards_1: "芝浦工業大学 公式ロゴデザインコンテスト 最優秀賞",
    awards_2: "エンジニアリングキャンプ 最優秀チーム（リーダー）",
    languages_title: "言語",
    languages_1: "タイ語: ネイティブ",
    languages_2: "英語: 上級",
    languages_3: "日本語: 上級",
    contact_title: "連絡先",
    contact_email: "メール",
    contact_phone: "電話",
    contact_text: "ソフトウェア開発、UX、没入型技術分野の機会を歓迎しています。",
    footer_text: "©",
    footer_built: "GitHub Pages向けに構築。",
    project_view_details: "プロジェクト詳細を見る →",
    project_view_live: "サイトを開く ↗",
    live_projects_title: "公開中のプロジェクト",
    music_mute: "音楽をミュート",
    music_unmute: "音楽を再生",
    music_hold_hint: "長押しで曲を選択",
    music_panel_title: "音楽",
    music_shuffle: "シャッフル",
    music_shuffle_hint: "毎回ランダムに再生",
    theme_to_dark: "ダークテーマに切り替え",
    theme_to_light: "ライトテーマに切り替え",
    welcome_eyebrow: "ようこそ",
    welcome_title: "こんにちは、はじめまして！",
    welcome_intro:
      "大学院でコンピュータサイエンスを学びながら、Webアプリ、AIツール、VR研究に取り組んでいるアーリフです。ご訪問ありがとうございます。今すぐ試せる公開中のプロジェクトをいくつか紹介しますので、ぜひご覧ください！",
    welcome_enter: "ポートフォリオを見る",
    welcome_see_all: "すべてのプロジェクト",
    welcome_note: "入ると音楽が流れます。スピーカーボタンをタップでミュート、長押しで曲を選べます。",
    project_back: "← プロジェクト一覧に戻る",
    project_highlights_title: "ハイライト"
  }
};

const projectDetails = {
  "vr-audio-model": {
    image: "./assets/project-vr.svg",
    en: {
      title: "Dynamic Audio Model for VR Poster Sessions",
      stack: "Unity • Unreal Engine • VR Audio API",
      alt: "VR audio model project thumbnail",
      summary:
        "Optimized speech clarity by adjusting audio rendering based on speaker position and emotional state to reduce listener fatigue.",
      paragraphs: [
        "The project explores how spatial audio rendering can be tuned in real time to keep long VR poster sessions comfortable to listen to. By tracking a speaker's position and inferred emotional state, the system dynamically reshapes reverb, gain, and directionality so speech stays intelligible even in crowded virtual poster halls.",
        "Built across Unity and Unreal Engine prototypes, the model integrates with a custom VR audio API layer that exposes per-speaker audio parameters to the rendering pipeline. Listener fatigue was measured through short comprehension and comfort surveys after extended sessions, guiding iterative tuning of the audio curves."
      ],
      highlights: [
        "Real-time adjustment of speech audio based on speaker position and emotional cues",
        "Prototyped in both Unity and Unreal Engine for cross-engine comparison",
        "Evaluated through listener comfort and intelligibility studies"
      ]
    },
    ja: {
      title: "VRポスターセッション向け動的音響モデル",
      stack: "Unity • Unreal Engine • VR Audio API",
      alt: "VR音響モデルのプロジェクトサムネイル",
      summary: "話者位置と感情状態に応じた音響調整モデルにより、VR環境での聞き取りやすさを最適化。",
      paragraphs: [
        "このプロジェクトでは、長時間にわたるVRポスターセッションを快適に聞き続けられるよう、空間音響のレンダリングをリアルタイムに調整する方法を検証しています。話者の位置と推定される感情状態を追跡し、リバーブ・ゲイン・指向性を動的に変化させることで、混雑した仮想ポスター会場でも音声の明瞭性を維持します。",
        "UnityとUnreal Engine双方でプロトタイプを構築し、話者ごとの音響パラメータをレンダリングパイプラインに渡す独自のVR Audio APIレイヤーと統合しました。長時間セッション後の理解度・快適性アンケートを通じて聴取者の疲労を測定し、音響カーブの調整を繰り返し行いました。"
      ],
      highlights: [
        "話者の位置と感情の手がかりに基づく音声のリアルタイム調整",
        "UnityとUnreal Engine両方でプロトタイプを作成しエンジン間比較を実施",
        "聴取者の快適性と明瞭性に関する調査で評価"
      ]
    }
  },
  "computer-vision": {
    image: "./assets/project-vision.svg",
    en: {
      title: "Computer Vision for Object Recognition",
      stack: "Python • OpenCV",
      alt: "Computer vision project thumbnail",
      summary:
        "Built a real-time recognition system for image/video streams with 85% accuracy in security-oriented use cases.",
      paragraphs: [
        "This project implements a real-time object recognition pipeline for live video streams, aimed at security-oriented monitoring scenarios where fast, reliable detection matters more than exhaustive classification coverage.",
        "Using Python and OpenCV, the system combines classical feature extraction with a lightweight classification stage to keep inference fast on modest hardware, reaching roughly 85% detection accuracy across the tested scenarios while maintaining real-time frame rates."
      ],
      highlights: [
        "Real-time processing of image and video streams",
        "~85% detection accuracy in security-oriented test scenarios",
        "Built with Python and OpenCV for portability"
      ]
    },
    ja: {
      title: "物体認識のためのコンピュータビジョン",
      stack: "Python • OpenCV",
      alt: "コンピュータビジョンのプロジェクトサムネイル",
      summary: "画像・動画ストリーム向けの物体認識システムを開発し、85%の認識精度を達成。",
      paragraphs: [
        "本プロジェクトでは、迅速かつ信頼性の高い検出が重視されるセキュリティ用途の監視シナリオを想定し、ライブ映像ストリーム向けのリアルタイム物体認識パイプラインを実装しました。",
        "PythonとOpenCVを用い、古典的な特徴量抽出と軽量な分類処理を組み合わせることで、性能が限られたハードウェアでも高速な推論を実現し、テストしたシナリオ全体で約85%の検出精度をリアルタイムのフレームレートを維持しながら達成しました。"
      ],
      highlights: [
        "画像・動画ストリームのリアルタイム処理",
        "セキュリティ想定のテストシナリオで約85%の検出精度",
        "移植性を重視しPythonとOpenCVで構築"
      ]
    }
  },
  "iot-light-sensor": {
    image: "./assets/project-iot.svg",
    en: {
      title: "Home IoT Light Sensor with Arduino",
      stack: "Arduino • C/C++",
      alt: "IoT light sensor project thumbnail",
      summary: "Designed a real-time ambient light detection device for smart home and energy-saving scenarios.",
      paragraphs: [
        "A compact Arduino-based device that continuously measures ambient light levels and reports changes in real time, intended as a building block for smart-home automation and energy-saving routines.",
        "Firmware written in C/C++ handles sensor sampling, noise filtering, and threshold-based triggering, so the device can hand off simple on/off or dimming signals to other smart-home components without needing a constant network connection."
      ],
      highlights: [
        "Real-time ambient light sensing with Arduino",
        "Threshold-based triggers for smart-home automation",
        "Designed with energy efficiency in mind"
      ]
    },
    ja: {
      title: "Arduinoによる家庭用IoT照度センサー",
      stack: "Arduino • C/C++",
      alt: "IoT照度センサーのプロジェクトサムネイル",
      summary: "スマートホーム向けに、周囲光をリアルタイム計測するIoTデバイスを設計。",
      paragraphs: [
        "周囲の明るさを常時計測し、変化をリアルタイムで通知する小型のArduinoデバイスです。スマートホームの自動化や省エネ動作の基盤として活用できるよう設計しました。",
        "C/C++で書かれたファームウェアがセンサーのサンプリング、ノイズ除去、しきい値判定によるトリガー処理を担当し、常時ネットワーク接続を必要とせずに、他のスマートホーム機器へオン・オフや調光信号を渡すことができます。"
      ],
      highlights: [
        "Arduinoによるリアルタイムの周囲光検知",
        "スマートホーム自動化のためのしきい値トリガー",
        "省エネルギーを意識した設計"
      ]
    }
  },
  "ml-recommendation": {
    image: "./assets/project-ml.svg",
    en: {
      title: "Machine Learning Recommendation System",
      stack: "Python • Scikit-learn",
      alt: "Machine learning recommendation project thumbnail",
      summary: "Implemented collaborative filtering methods and applied predictive analytics to medical datasets.",
      paragraphs: [
        "This project applies collaborative filtering techniques to build a recommendation engine, then extends the same predictive-analytics approach to medical datasets to explore recommendation-style modeling outside of typical product contexts.",
        "Built with Python and Scikit-learn, the pipeline covers data preprocessing, model training, and evaluation, with an emphasis on comparing collaborative filtering variants for predictive accuracy on sparse, real-world data."
      ],
      highlights: [
        "Collaborative filtering-based recommendation modeling",
        "Predictive analytics applied to medical datasets",
        "Built and evaluated with Python and Scikit-learn"
      ]
    },
    ja: {
      title: "機械学習レコメンデーションシステム",
      stack: "Python • Scikit-learn",
      alt: "機械学習レコメンデーションのプロジェクトサムネイル",
      summary: "協調フィルタリングを実装し、医療系データセットへ推薦分析を適用。",
      paragraphs: [
        "協調フィルタリング手法を用いてレコメンデーションエンジンを構築し、同じ予測分析のアプローチを医療系データセットにも適用することで、一般的な商品推薦以外の領域での応用可能性を検証しました。",
        "PythonとScikit-learnで構築したパイプラインは、データの前処理・モデル学習・評価までを一貫してカバーし、疎な実データに対する予測精度の観点から複数の協調フィルタリング手法を比較することに重点を置きました。"
      ],
      highlights: [
        "協調フィルタリングによるレコメンデーションモデリング",
        "医療系データセットへの予測分析の適用",
        "PythonとScikit-learnによる構築と評価"
      ]
    }
  }
};

// Live projects: public repositories that have GitHub Pages deployed.
// New ones appear automatically. Add an entry here to give a repo a nicer
// title, description and icon; add its name to hiddenRepos to leave it out.
const githubUser = "imlitzia";
const hiddenRepos = ["reefportfolio", `${githubUser}.github.io`];

const liveProjectInfo = {
  "fitness-trainer-web": {
    title: "Fitness Trainer",
    stack: "JavaScript • Pose Estimation • Computer Vision",
    visual: "ml",
    icon: "M6 26v12M12 20v24M52 20v24M58 26v12M12 32h40",
    en: "Browser-based workout coach that tracks your pose to count reps, score form and spot fatigue. Nothing is uploaded.",
    ja: "姿勢推定でレップ数を数え、フォームと疲労を評価するブラウザ上のトレーニングコーチ。映像はアップロードされません。"
  },
  bookme: {
    title: "SlotSync",
    stack: "HTML • JavaScript • Google Calendar",
    visual: "audio",
    icon: "M10 14h44v40H10zM10 26h44M22 8v10M42 8v10M23 40l7 7 12-13",
    en: "Appointment booking page that shows live availability from Google Calendar and prevents double bookings.",
    ja: "Googleカレンダーの空き状況をリアルタイムに表示し、二重予約を防ぐ予約ページ。"
  },
  DayMark: {
    title: "Daymark AI",
    stack: "HTML • JavaScript • Google Calendar",
    visual: "vision",
    icon: "M10 18l5 5 9-10M32 18h22M10 34l5 5 9-10M32 34h22M10 50l5 5 9-10M32 50h22",
    en: "Personal planner that brings calendar, tasks, payments and habits together, with Google Calendar sync.",
    ja: "カレンダー、タスク、支払い、習慣をまとめて管理できるプランナー。Googleカレンダーと同期可能。"
  },
  "Receipt-Book": {
    title: "Receipt Book",
    stack: "JavaScript • PaddleOCR • Google Sheets",
    visual: "iot",
    icon: "M14 8h36v48l-6-5-6 5-6-5-6 5-6-5-6 5zM23 21h18M23 32h18",
    en: "Expense tracker that scans receipts on the device itself and can sync through your own Google Sheet.",
    ja: "端末上でレシートを読み取る家計簿アプリ。自分のGoogleスプレッドシートと同期可能。"
  },
  "JLPT-N2-Flashcards": {
    title: "JLPT Flashcards",
    stack: "HTML • JavaScript • Python",
    visual: "ml",
    icon: "M8 20h36v34H8zM18 20V10h38v34H44M18 32h16M18 42h10",
    en: "Flashcards for JLPT N2 and N1 vocabulary, with starred words, shuffle and review of missed words.",
    ja: "JLPT N2・N1の単語学習用フラッシュカード。スター付け、シャッフル、間違えた単語の復習に対応。"
  },
  rosaria: {
    title: "ROSARIA",
    stack: "HTML • JavaScript",
    visual: "audio",
    icon: "M32 6l7 19 19 7-19 7-7 19-7-19-19-7 19-7z",
    en: "Fan-made character summon simulator with card tiers, a collection to complete and account sign-in.",
    ja: "カードのランクやコレクション、アカウント機能を備えたファンメイドのキャラクター召喚シミュレーター。"
  }
};

// Shown immediately, and kept if the GitHub API cannot be reached.
let liveRepos = Object.keys(liveProjectInfo).map((name) => ({ name }));

function createLiveCard(repo, lang) {
  const info = Object.hasOwn(liveProjectInfo, repo.name) ? liveProjectInfo[repo.name] : {};
  const card = document.createElement("a");
  card.className = "project-card";
  card.href = `https://${githubUser}.github.io/${encodeURIComponent(repo.name)}/`;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.innerHTML = `
    <div class="project-visual" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5"
        stroke-linecap="round" stroke-linejoin="round"><path /></svg>
    </div>
    <div class="project-body">
      <h3></h3>
      <p class="stack"></p>
      <p class="live-description"></p>
      <span class="project-link-label"></span>
    </div>`;

  card.querySelector(".project-visual").classList.add(`project-visual-${info.visual || "vision"}`);
  card.querySelector("path").setAttribute("d", info.icon || "M22 18L8 32l14 14M42 18l14 14-14 14M36 12l-8 40");
  card.querySelector("h3").textContent = info.title || repo.name.replace(/[-_]+/g, " ");
  card.querySelector(".stack").textContent = info.stack || repo.language || "Web";
  card.querySelector(".live-description").textContent = info[lang] || repo.description || "";
  card.querySelector(".project-link-label").textContent = translations[lang].project_view_live;
  return card;
}

function renderLiveProjects(lang) {
  const grid = document.getElementById("liveProjects");
  if (!grid) return;
  grid.replaceChildren(...liveRepos.map((repo) => createLiveCard(repo, lang)));
}

async function loadLiveProjects() {
  if (!document.getElementById("liveProjects")) return;
  try {
    const response = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`);
    if (!response.ok) return;
    const repos = await response.json();
    const deployed = repos.filter((repo) => repo.has_pages && !hiddenRepos.includes(repo.name));
    // Described projects keep their order above; new ones follow.
    const order = Object.keys(liveProjectInfo);
    const rank = (repo) => (order.includes(repo.name) ? order.indexOf(repo.name) : order.length);
    liveRepos = deployed.sort((a, b) => rank(a) - rank(b));
    const lang = document.documentElement.lang === "ja" ? "ja" : "en";
    renderLiveProjects(lang);
    renderWelcomeProjects(lang);
  } catch {
    // Offline or blocked: keep the list already on the page.
  }
}

const projectId = new URLSearchParams(window.location.search).get("id");

function renderProjectDetail(lang) {
  const detailRoot = document.getElementById("projectDetail");
  if (!detailRoot) return;

  const project = projectId && projectDetails[projectId];
  if (!project) {
    const titleEl = document.getElementById("projectTitle");
    if (titleEl) titleEl.textContent = lang === "ja" ? "プロジェクトが見つかりません" : "Project not found";
    document.title = "Project not found | Aarif Suksai";
    return;
  }

  const content = project[lang] || project.en;

  document.title = `${content.title} | Aarif Suksai`;

  const stackEl = document.getElementById("projectStack");
  const titleEl = document.getElementById("projectTitle");
  const summaryEl = document.getElementById("projectSummary");
  const imageEl = document.getElementById("projectImage");
  const paragraphsEl = document.getElementById("projectParagraphs");
  const highlightsEl = document.getElementById("projectHighlights");

  if (stackEl) stackEl.textContent = content.stack;
  if (titleEl) titleEl.textContent = content.title;
  if (summaryEl) summaryEl.textContent = content.summary;
  if (imageEl) {
    imageEl.src = project.image;
    imageEl.alt = content.alt;
  }
  if (paragraphsEl) {
    paragraphsEl.innerHTML = "";
    content.paragraphs.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      paragraphsEl.appendChild(p);
    });
  }
  if (highlightsEl) {
    highlightsEl.innerHTML = "";
    content.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });
  }
}

function applyLanguage(lang) {
  const map = translations[lang];
  if (!map) return;

  document.documentElement.lang = lang;
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && map[key]) {
      el.textContent = map[key];
    }
  });

  renderProjectDetail(lang);
  renderLiveProjects(lang);
  renderWelcomeProjects(lang);
  updateThemeButton();
  updateMusicButton();

  if (langToggle) {
    langToggle.textContent = lang === "en" ? "日本語" : "English";
  }

  localStorage.setItem("portfolio_lang", lang);
}

// Background music: shuffles the songs in assets/audio at 30% volume.
// The deploy workflow writes assets/audio/playlist.json from that folder,
// so adding a song only takes dropping the file in and pushing.
// Browsers only allow sound after the visitor interacts with the page,
// so playback starts on the first click, tap or key press.
// Tap the speaker to mute; hold it (or press the up arrow on it) to pick a song.
const musicVolume = 0.3;
const musicFadeMs = 3000;
const musicDir = "./assets/audio/";
const musicHoldMs = 500;
const musicButton = document.getElementById("musicToggle");
const music = new Audio();
music.preload = "none";

let musicMuted = localStorage.getItem("portfolio_music_muted") === "true";
let musicChoice = localStorage.getItem("portfolio_music_choice") || "shuffle"; // "shuffle" or a file name
let playlist = [];
let playlistReady = false;
let currentTrack = null;
let pendingStart = false;
let musicGain = null; // Web Audio gain, so the volume also applies on iPhone
let fadeTimer = 0;

function songTitle(file) {
  return file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function setMusicLevel(level) {
  if (musicGain) musicGain.gain.value = level;
  else music.volume = level;
}

function getMusicLevel() {
  return musicGain ? musicGain.gain.value : music.volume;
}

function fadeMusic(target, done, duration = musicFadeMs) {
  clearInterval(fadeTimer);
  const start = getMusicLevel();
  const startTime = Date.now();
  fadeTimer = setInterval(() => {
    const t = Math.min((Date.now() - startTime) / duration, 1);
    setMusicLevel(start + (target - start) * t);
    if (t < 1) return;
    clearInterval(fadeTimer);
    if (done) done();
  }, 50);
}

function setupMusicGain() {
  // Web Audio cannot read local files, so opening index.html from disk
  // falls back to the element's own volume.
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (musicGain || !AudioCtx || location.protocol === "file:") return;
  const context = new AudioCtx();
  musicGain = context.createGain();
  context.createMediaElementSource(music).connect(musicGain).connect(context.destination);
}

function pickNextTrack() {
  if (musicChoice !== "shuffle") return musicChoice;
  const others = playlist.filter((file) => file !== currentTrack);
  const pool = others.length ? others : playlist;
  return pool[Math.floor(Math.random() * pool.length)];
}

function setTrack(file, resumeAt = 0) {
  currentTrack = file;
  music.pause();
  music.src = musicDir + encodeURIComponent(file);
  // A chosen song repeats; in shuffle the next song starts when this one ends.
  music.loop = musicChoice !== "shuffle" || playlist.length === 1;
  if (resumeAt) {
    music.addEventListener("loadedmetadata", () => (music.currentTime = resumeAt), { once: true });
  }
  renderMusicPanel();
}

function playCurrent(fadeMs = musicFadeMs) {
  setupMusicGain();
  if (musicGain && musicGain.context.state === "suspended") musicGain.context.resume();
  setMusicLevel(0);
  music
    .play()
    .then(() => fadeMusic(musicVolume, null, fadeMs))
    .catch(() => {}); // Still blocked: the next interaction tries again.
}

function startMusic() {
  if (musicMuted) return;
  if (!playlistReady) {
    pendingStart = true;
    return;
  }
  if (!music.paused) {
    fadeMusic(musicVolume); // Already playing (or fading out): bring it back up.
    return;
  }
  if (!currentTrack) setTrack(pickNextTrack());
  playCurrent();
}

function stopMusic() {
  fadeMusic(0, () => {
    if (musicMuted) music.pause();
  });
}

function switchTrack(file) {
  if (music.paused) {
    setTrack(file);
    playCurrent(1500);
    return;
  }
  fadeMusic(0, () => {
    setTrack(file);
    playCurrent(1500);
  }, 400);
}

music.addEventListener("ended", () => {
  if (music.loop) return;
  setTrack(pickNextTrack());
  playCurrent(1500);
});
music.addEventListener("play", renderMusicPanel);
music.addEventListener("pause", renderMusicPanel);

async function loadPlaylist() {
  try {
    const response = await fetch(`${musicDir}playlist.json`, { cache: "no-cache" });
    const files = response.ok ? await response.json() : [];
    playlist = Array.isArray(files) ? files.filter((file) => typeof file === "string") : [];
  } catch {
    playlist = [];
  }
  if (!playlist.length) playlist = ["background-music.mp3"]; // e.g. opened from disk
  if (musicChoice !== "shuffle" && !playlist.includes(musicChoice)) musicChoice = "shuffle";

  // Carry on with the same song from the same spot after moving between pages.
  const saved = JSON.parse(sessionStorage.getItem("portfolio_music_now") || "null");
  if (saved && playlist.includes(saved.track) && (musicChoice === "shuffle" || musicChoice === saved.track)) {
    setTrack(saved.track, saved.time);
  }

  playlistReady = true;
  renderMusicPanel();
  if (pendingStart) startMusic();
}

window.addEventListener("pagehide", () => {
  if (!currentTrack) return;
  sessionStorage.setItem(
    "portfolio_music_now",
    JSON.stringify({ track: currentTrack, time: music.currentTime })
  );
});

// ----- Song picker panel -----
let musicPanel = null;

function musicText(key) {
  const lang = document.documentElement.lang === "ja" ? "ja" : "en";
  return translations[lang][key];
}

function createMusicOption(value, title, hint) {
  const option = document.createElement("button");
  option.type = "button";
  option.className = "music-option";
  option.dataset.value = value;
  option.innerHTML = `
    <span class="music-option-icon" aria-hidden="true"></span>
    <span class="music-option-text"><strong></strong><span></span></span>
    <span class="music-bars" aria-hidden="true"><i></i><i></i><i></i></span>`;
  option.querySelector("strong").textContent = title;
  option.querySelector(".music-option-text span").textContent = hint;
  option.addEventListener("click", () => chooseMusic(value));
  return option;
}

function renderMusicPanel() {
  if (!musicPanel) return;
  musicPanel.setAttribute("aria-label", musicText("music_panel_title"));
  musicPanel.querySelector(".music-panel-title").textContent = musicText("music_panel_title");
  const list = musicPanel.querySelector(".music-options");
  list.replaceChildren(
    createMusicOption("shuffle", musicText("music_shuffle"), musicText("music_shuffle_hint")),
    ...playlist.map((file) => createMusicOption(file, songTitle(file), ""))
  );
  list.querySelectorAll(".music-option").forEach((option) => {
    const value = option.dataset.value;
    const chosen = value === musicChoice;
    option.classList.toggle("is-chosen", chosen);
    option.setAttribute("aria-pressed", String(chosen));
    const playingThis = value === currentTrack && !music.paused && !musicMuted;
    option.classList.toggle("is-playing", playingThis);
    if (value === "shuffle") option.querySelector(".music-option-icon").textContent = "⇄";
    else option.querySelector(".music-option-icon").textContent = "♪";
  });
}

function openMusicPanel() {
  if (!musicPanel) return;
  renderMusicPanel();
  musicPanel.classList.add("is-open");
  musicButton.setAttribute("aria-expanded", "true");
  const focusTarget =
    musicPanel.querySelector(".music-option.is-chosen") || musicPanel.querySelector(".music-option");
  if (focusTarget) focusTarget.focus({ preventScroll: true });
}

function closeMusicPanel(returnFocus) {
  if (!musicPanel || !musicPanel.classList.contains("is-open")) return;
  musicPanel.classList.remove("is-open");
  musicButton.setAttribute("aria-expanded", "false");
  if (returnFocus) musicButton.focus({ preventScroll: true });
}

function chooseMusic(value) {
  musicChoice = value;
  localStorage.setItem("portfolio_music_choice", value);
  if (musicMuted) {
    musicMuted = false;
    localStorage.setItem("portfolio_music_muted", "false");
    updateMusicButton();
  }
  if (value === "shuffle") {
    if (!currentTrack || music.paused) switchTrack(pickNextTrack());
    else music.loop = playlist.length === 1; // keep this song, then shuffle on
  } else if (value !== currentTrack || music.paused) {
    switchTrack(value);
  } else {
    music.loop = true;
  }
  renderMusicPanel();
}

function updateMusicButton() {
  if (!musicButton) return;
  musicButton.classList.toggle("is-muted", musicMuted);
  musicButton.setAttribute("aria-pressed", String(musicMuted));
  const label = musicText(musicMuted ? "music_unmute" : "music_mute");
  musicButton.setAttribute("aria-label", label);
  musicButton.title = `${label} · ${musicText("music_hold_hint")}`;
  renderMusicPanel();
}

if (musicButton) {
  musicPanel = document.createElement("div");
  musicPanel.className = "music-panel";
  musicPanel.id = "musicPanel";
  musicPanel.setAttribute("role", "dialog");
  musicPanel.innerHTML = `<p class="music-panel-title"></p><div class="music-options"></div>`;
  musicButton.after(musicPanel);
  musicButton.setAttribute("aria-haspopup", "dialog");
  musicButton.setAttribute("aria-expanded", "false");
  musicButton.setAttribute("aria-controls", "musicPanel");

  let holdTimer = 0;
  let heldOpen = false;
  const cancelHold = () => {
    clearTimeout(holdTimer);
    musicButton.classList.remove("is-holding");
  };

  musicButton.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    heldOpen = false;
    musicButton.classList.add("is-holding");
    holdTimer = setTimeout(() => {
      heldOpen = true;
      musicButton.classList.remove("is-holding");
      if (navigator.vibrate) navigator.vibrate(15);
      openMusicPanel();
    }, musicHoldMs);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((type) =>
    musicButton.addEventListener(type, cancelHold)
  );
  musicButton.addEventListener("contextmenu", (event) => event.preventDefault()); // long-press menu on phones

  musicButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (heldOpen) {
      heldOpen = false; // this click ends the hold that opened the panel
      return;
    }
    if (musicPanel.classList.contains("is-open")) {
      closeMusicPanel(false);
      return;
    }
    musicMuted = !musicMuted;
    localStorage.setItem("portfolio_music_muted", String(musicMuted));
    updateMusicButton();
    if (musicMuted) stopMusic();
    else startMusic();
  });

  musicButton.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      openMusicPanel();
    }
  });
  musicPanel.addEventListener("keydown", (event) => {
    const options = [...musicPanel.querySelectorAll(".music-option")];
    const index = options.indexOf(document.activeElement);
    if (event.key === "Escape") closeMusicPanel(true);
    else if (event.key === "ArrowDown") options[Math.min(index + 1, options.length - 1)]?.focus();
    else if (event.key === "ArrowUp") options[Math.max(index - 1, 0)]?.focus();
    else return;
    event.preventDefault();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!musicPanel.contains(event.target) && !musicButton.contains(event.target)) closeMusicPanel(false);
  });
}

const firstInteraction = () => {
  if (!music.paused || musicMuted) return;
  startMusic();
};
["pointerdown", "keydown", "touchend"].forEach((type) =>
  document.addEventListener(type, firstInteraction)
);
music.addEventListener("playing", () =>
  ["pointerdown", "keydown", "touchend"].forEach((type) =>
    document.removeEventListener(type, firstInteraction)
  )
);

loadPlaylist();
startMusic(); // Plays straight away if the browser allows it.

// Theme: light or dark, saved per browser. The <head> script applies it early.
const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
  if (!themeToggle) return;
  const lang = document.documentElement.lang === "ja" ? "ja" : "en";
  const dark = document.documentElement.dataset.theme === "dark";
  const label = translations[lang][dark ? "theme_to_light" : "theme_to_dark"];
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio_theme", next);
    updateThemeButton();
  });
}

// Welcome pop-up: shown once per visit (browser session) on the home page.
// Closing it counts as an interaction, so the music can start right then.
const welcomeDialog = document.getElementById("welcomeDialog");

function renderWelcomeProjects(lang) {
  const list = document.getElementById("welcomeProjects");
  if (!list) return;
  list.replaceChildren(
    ...liveRepos.map((repo) => {
      const card = createLiveCard(repo, lang);
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = card.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "welcome-project";
      const icon = card.querySelector(".project-visual");
      icon.className = icon.className.replace("project-visual", "welcome-icon");
      const text = document.createElement("span");
      text.className = "welcome-project-text";
      const title = document.createElement("strong");
      title.textContent = card.querySelector("h3").textContent;
      const desc = document.createElement("span");
      desc.textContent = card.querySelector(".live-description").textContent;
      text.append(title, desc);
      const arrow = document.createElement("span");
      arrow.className = "welcome-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(icon, text, arrow);
      item.append(link);
      return item;
    })
  );
}

if (welcomeDialog && typeof welcomeDialog.showModal === "function") {
  const onWelcomeClosed = () => {
    document.body.classList.remove("welcome-open");
    startMusic();
  };
  const closeWelcome = () => {
    if (welcomeDialog.open) welcomeDialog.close();
    onWelcomeClosed();
  };
  document.getElementById("welcomeEnter").addEventListener("click", closeWelcome);
  document.getElementById("welcomeClose").addEventListener("click", closeWelcome);
  document.getElementById("welcomeProjectsLink").addEventListener("click", closeWelcome);
  welcomeDialog.addEventListener("click", (event) => {
    if (event.target === welcomeDialog) closeWelcome(); // click on the blurred backdrop
  });
  welcomeDialog.addEventListener("close", onWelcomeClosed); // also covers the Esc key

  if (!sessionStorage.getItem("portfolio_welcome_seen")) {
    sessionStorage.setItem("portfolio_welcome_seen", "true");
    document.body.classList.add("welcome-open");
    welcomeDialog.showModal();
  }
}

const savedLang = localStorage.getItem("portfolio_lang") || "en";
applyLanguage(savedLang);
loadLiveProjects();

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const next = document.documentElement.lang === "ja" ? "en" : "ja";
    applyLanguage(next);
  });
}

const siteHeader = document.getElementById("siteHeader");
if (siteHeader) {
  const toggleHeaderShadow = () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 8);
  };
  toggleHeaderShadow();
  window.addEventListener("scroll", toggleHeaderShadow, { passive: true });
}

function getHeaderOffset() {
  return siteHeader ? siteHeader.getBoundingClientRect().height + 16 : 16;
}

function flashSection(target) {
  target.classList.remove("scroll-target-flash");
  // eslint-disable-next-line no-void
  void target.offsetWidth;
  target.classList.add("scroll-target-flash");
  window.setTimeout(() => target.classList.remove("scroll-target-flash"), 1000);
}

function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  window.setTimeout(() => flashSection(target), 450);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  const id = link.getAttribute("href").slice(1);
  if (!id || !document.getElementById(id)) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToId(id);
    history.pushState(null, "", `#${id}`);
  });
});

if (window.location.hash) {
  const initialId = window.location.hash.slice(1);
  window.setTimeout(() => scrollToId(initialId), 60);
}

const revealTargets = document.querySelectorAll(".reveal");
if (revealTargets.length && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("in-view"));
}
