"use client";

import { useEffect, useMemo, useState } from "react";

type Resource = {
  key: string;
  icon: string;
  title: string;
  note: string;
  tone: string;
  questions: { title: string; hint: string; options: string[] }[];
  result: {
    label: string;
    title: string;
    summary: string;
    timing: string;
    documents: string[];
    steps: string[];
    officialLabel: string;
    officialUrl: string;
  };
};

const resources: Resource[] = [
  {
    key: "land",
    icon: "🌳",
    title: "土地與禁伐",
    note: "土地權益、禁伐補償與使用問題",
    tone: "forest",
    questions: [
      { title: "你想處理哪一種土地問題？", hint: "先選最接近的即可，之後可以修改。", options: ["申請禁伐補償", "保留地權利或繼承", "土地使用受到限制", "我還不確定"] },
      { title: "這筆土地目前是什麼情況？", hint: "資格仍會由受理機關依土地資料及現勘確認。", options: ["原住民保留地", "可能是，但不確定", "不是原住民保留地"] },
      { title: "你現在最需要哪一步？", hint: "我們會依你的選擇整理下一步。", options: ["先確認可能資格", "先準備申請文件", "找到受理單位"] },
    ],
    result: {
      label: "可能符合・仍須公所審查",
      title: "原住民保留地禁伐補償",
      summary: "如果你是原住民保留地的合法使用權人，且土地符合公告區域、竹木覆蓋及無濫墾濫伐等條件，可能可以提出申請。",
      timing: "每年申請，實際期間依土地所在地受理機關公告",
      documents: ["身分證明文件", "土地登記簿與地籍圖謄本（可查調時得免附）", "非所有權人：權利證明或承租契約", "申請書與受理機關要求資料"],
      steps: ["先確認土地地號及是否為原住民保留地", "聯絡土地所在地鄉鎮市區公所確認當年度期程", "備妥資料送件，等待初審與現地勘查"],
      officialLabel: "前往禁伐補償資訊系統",
      officialUrl: "https://tlbc.cip.gov.tw/",
    },
  },
  {
    key: "education",
    icon: "🎓",
    title: "升學與獎學金",
    note: "入學、學費減免與獎助學金",
    tone: "sun",
    questions: [
      { title: "你目前是哪一個就學階段？", hint: "不同階段適用的獎助方案不同。", options: ["大專校院", "高中職", "國中或國小", "準備升學中"] },
      { title: "目前最接近你的情況？", hint: "這些答案只用來整理初步結果。", options: ["具原住民身分", "具低收或中低收入資格", "想確認成績門檻", "替家中孩子查詢"] },
      { title: "你希望先完成什麼？", hint: "可先收藏，等申請開放再提醒。", options: ["確認申請資格", "查看需要的資料", "掌握開放時間"] },
    ],
    result: {
      label: "高度可能適用・依學校審核",
      title: "大專校院原住民學生獎助學金",
      summary: "具原住民身分、就讀符合規定的大專校院學生，可依成績與經濟條件申請獎學金或助學金；部分回流教育、研究所及延長修業情形不適用。",
      timing: "115學年度第1學期申請期程預計於9月初公告",
      documents: ["學生本人帳號與基本資料", "前一學期成績及班級排名資料", "低收／中低收入證明（申請相關助學金時）", "就讀學校要求的服務學習或附加資料"],
      steps: ["先向學校承辦單位確認校內收件時間", "登入線上系統填寫申請", "依學校通知完成資料確認或服務學習"],
      officialLabel: "前往獎助學金申請系統",
      officialUrl: "https://cipgrant.fju.edu.tw/",
    },
  },
  {
    key: "work",
    icon: "💼",
    title: "工作與創業",
    note: "求職、職訓、貸款與創業資源",
    tone: "clay",
    questions: [
      { title: "你現在最需要哪一類協助？", hint: "可從求職或創業其中一條路開始。", options: ["找工作或換工作", "參加職業訓練", "準備創業", "已經營業，想找補助"] },
      { title: "你目前的狀態是？", hint: "這能幫我們排出比較適合的下一步。", options: ["待業中", "在職但想轉換", "已有公司或行號", "還在規劃階段"] },
      { title: "想先得到什麼？", hint: "不用一次準備所有資料。", options: ["合適的職缺入口", "職涯或創業諮詢", "申請與文件清單"] },
    ],
    result: {
      label: "可立即使用",
      title: "原住民族就業與職涯服務",
      summary: "你可以先使用原住民族專區搜尋職缺，再依所在地洽詢就業服務據點。若準備創業，可另外留意原民會年度創業計畫與貸款輔導。",
      timing: "求職服務全年可使用；補助與訓練依各計畫公告",
      documents: ["履歷與聯絡方式", "原住民身分證明（申請特定措施時）", "職訓或補助計畫指定文件", "創業者：公司／商業登記及營運計畫"],
      steps: ["先建立或更新履歷", "從原住民就業專區篩選地區與職類", "需要陪同協助時，聯絡所在地就業服務據點"],
      officialLabel: "前往原住民就業專區",
      officialUrl: "https://job.taiwanjobs.gov.tw/Internet/special2/aborigine/index.aspx",
    },
  },
  {
    key: "housing",
    icon: "🏠",
    title: "住宅與生活",
    note: "建購、修繕住宅與生活支持",
    tone: "sky",
    questions: [
      { title: "住宅目前遇到什麼情況？", hint: "選擇最接近的情況即可。", options: ["剛建購自有住宅", "老屋需要修繕", "租屋或居住不穩定", "遭遇災害或緊急狀況"] },
      { title: "房屋與戶籍的情況？", hint: "住宅補助通常會查核戶籍、所有權與家庭經濟。", options: ["本人或原住民配偶持有，戶籍同址", "由家人持有", "目前租屋", "不確定所有權狀況"] },
      { title: "你希望先做哪一步？", hint: "地方政府可能另有加碼或不同期程。", options: ["初步確認資格", "取得完整文件清單", "找到戶籍地公所"] },
    ],
    result: {
      label: "可能符合・須查核家庭條件",
      title: "經濟弱勢原住民建購及修繕住宅補助",
      summary: "符合房屋所有權、戶籍同址、家庭收入與財產等條件者，可能可申請建購或修繕住宅補助；最終依所在地政府審核結果為準。",
      timing: "115年度中央方案已截止；可先收藏並準備下年度資料",
      documents: ["全戶戶籍資料", "所得與財產資料或低收／中低收入證明", "建物登記或房屋權利證明", "住宅照片；修繕者另備估價單", "本人帳戶影本與相關切結書"],
      steps: ["先確認房屋所有權、屋齡與戶籍狀況", "向戶籍所在地公所詢問地方方案與下次期程", "依建購或修繕類別準備表單與證明"],
      officialLabel: "查看官方辦法與申請表",
      officialUrl: "https://law.cip.gov.tw/LawContent.aspx?id=FL039593",
    },
  },
  {
    key: "care",
    icon: "👵",
    title: "長照與福利",
    note: "照顧服務、津貼與急難協助",
    tone: "berry",
    questions: [
      { title: "家人目前最需要什麼？", hint: "若有立即安全或醫療危險，請先撥打119。", options: ["居家照顧或喘息", "白天有人陪伴照顧", "交通接送或送餐", "經濟或急難協助"] },
      { title: "需要照顧的家人大約是？", hint: "實際服務會由照管專員到宅評估。", options: ["65歲以上長者", "55歲以上原住民", "失能或身心障礙者", "我不確定是否符合"] },
      { title: "你希望我們先協助什麼？", hint: "申請長照可以先電話諮詢，不用自己判斷等級。", options: ["了解長照申請流程", "尋找部落文健站", "準備電話詢問內容"] },
    ],
    result: {
      label: "建議先申請專業評估",
      title: "長照服務與部落照顧資源",
      summary: "55歲以上原住民若有失能情形，可能適用長照服務。可先撥1966申請評估，也可向所在地公所或文化健康站詢問在地支持。",
      timing: "全年皆可提出長照需求申請",
      documents: ["受照顧者身分證件與健保卡", "原住民身分相關資料（需要時）", "診斷或身障證明（已有即可，非一律必備）", "主要照顧者與聯絡方式"],
      steps: ["撥打1966長照專線，說明照顧困難", "由照管專員聯繫並安排評估", "確認服務項目、額度與負擔比例後開始使用"],
      officialLabel: "前往衛福部長照專區",
      officialUrl: "https://1966.gov.tw/",
    },
  },
  {
    key: "language",
    icon: "🗣️",
    title: "族語與文化",
    note: "族語學習、認證與文化資源",
    tone: "river",
    questions: [
      { title: "你想找哪一類資源？", hint: "學習與認證可以一起規劃。", options: ["報名族語認證", "開始學族語", "找族語老師或課程", "文化與傳統智慧權益"] },
      { title: "目前大約是哪個程度？", hint: "認證可依自己的能力選擇等級。", options: ["剛開始學", "能聽懂或簡單對話", "準備中高級以上", "替家人查詢"] },
      { title: "希望先完成什麼？", hint: "我們會保留官方入口，避免錯過公告。", options: ["看認證與報名資訊", "找免費學習資源", "加入下一梯提醒"] },
    ],
    result: {
      label: "不限身分與年齡",
      title: "原住民族語言能力認證",
      summary: "族語認證不受國籍、族別與年齡限制，可依能力選擇初級、中級、中高級、高級或優級等測驗資訊所列級別。",
      timing: "依各梯次公告開放報名，可先加入提醒",
      documents: ["可用於報名的身分證明", "近期符合規格的照片", "欲報考的語別與級別", "特殊應考服務所需證明（如有）"],
      steps: ["先確認想報考的語別與級別", "閱讀當梯簡章並在線上報名", "使用官方題型與族語學習資源準備"],
      officialLabel: "前往族語認證網站",
      officialUrl: "https://exam.sce.ntnu.edu.tw/abst/",
    },
  },
];

const scenarios = ["我最近失業了", "家中長輩需要照顧", "孩子準備升學", "土地使用受到限制", "我想回部落創業"];

const updates = [
  { date: "9月初", status: "即將公告", title: "115學年度第1學期大專獎助學金", note: "申請期程將於官方系統公告，可先加入提醒。", key: "education" },
  { date: "每年", status: "可先準備", title: "原住民保留地禁伐補償", note: "每年提出申請，請向土地所在地公所確認期程。", key: "land" },
  { date: "已截止", status: "明年提醒", title: "經濟弱勢原住民住宅補助", note: "115年度中央方案已截止，可先整理資料。", key: "housing" },
];

export default function Home() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [, setAnswers] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [reminders, setReminders] = useState<string[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [largeText, setLargeText] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [toast, setToast] = useState("");

  const activeResource = useMemo(() => resources.find((resource) => resource.key === activeKey) ?? null, [activeKey]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setSaved(JSON.parse(localStorage.getItem("origin-guide-saved") || "[]"));
        setReminders(JSON.parse(localStorage.getItem("origin-guide-reminders") || "[]"));
        setLargeText(localStorage.getItem("origin-guide-large-text") === "true");
      } catch { /* Device storage is optional. */ }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!activeResource) return;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveKey(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeResource]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const openResource = (key: string) => {
    setActiveKey(key);
    setStep(0);
    setAnswers([]);
  };

  const chooseAnswer = (answer: string) => {
    setAnswers((current) => [...current.slice(0, step), answer]);
    setStep((current) => current + 1);
  };

  const toggleSaved = (key: string) => {
    const next = saved.includes(key) ? saved.filter((item) => item !== key) : [...saved, key];
    setSaved(next);
    localStorage.setItem("origin-guide-saved", JSON.stringify(next));
    notify(next.includes(key) ? "已收藏到這台裝置" : "已取消收藏");
  };

  const toggleReminder = (key: string) => {
    const next = reminders.includes(key) ? reminders.filter((item) => item !== key) : [...reminders, key];
    setReminders(next);
    localStorage.setItem("origin-guide-reminders", JSON.stringify(next));
    notify(next.includes(key) ? "已加入申請提醒" : "已取消提醒");
  };

  const toggleLargeText = () => {
    const next = !largeText;
    setLargeText(next);
    localStorage.setItem("origin-guide-large-text", String(next));
    notify(next ? "已開啟長輩大字模式" : "已切換為一般字級");
  };

  const toggleSpeech = () => {
    if (!("speechSynthesis" in window)) {
      notify("此瀏覽器目前不支援語音朗讀");
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance("原力指南。您的權益，我們陪你一起找到。不用先懂法規。回答幾個簡單問題，我們會幫你找出可能符合的資源、準備資料，帶你前往官方申請。土地與禁伐、升學與獎學金、工作與創業、住宅與生活、長照與福利、族語與文化。");
    utterance.lang = "zh-TW";
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const savedResources = resources.filter((resource) => saved.includes(resource.key));

  return (
    <main className={largeText ? "large-text" : ""}>
      <a className="skip-link" href="#services">跳到主要服務</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="原力指南首頁">
          <span className="brand-mark" aria-hidden="true">原</span>
          <span><strong>原力指南</strong><small>族人的生活權益助手</small></span>
        </a>
        <nav className="quick-nav" aria-label="快速功能">
          <a href="#services">權益分類</a>
          <a href="#updates">申請提醒 <b>{reminders.length}</b></a>
          <a href="#saved" aria-label={`查看收藏，已有 ${saved.length} 項`}>我的收藏 <b>{saved.length}</b></a>
          <button className={largeText ? "active" : ""} type="button" onClick={toggleLargeText} aria-pressed={largeText}><span aria-hidden="true">字</span> 大字模式</button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-inner">
          <div className="eyebrow"><span>INDIGENOUS RIGHTS GUIDE</span><b>2026</b></div>
          <h1>您的權益，<br /><em>我們陪你一起找到</em></h1>
          <p>不用先懂法規。回答幾個簡單問題，我們會幫你找出可能符合的資源、準備資料，帶你前往官方申請。</p>
          <div className="hero-actions">
            <a className="primary-action" href="#services"><span>開始找資源</span><b aria-hidden="true">↘</b></a>
            <button className="speak-action" type="button" onClick={toggleSpeech} aria-pressed={speaking}><span aria-hidden="true">◖</span> {speaking ? "停止朗讀" : "語音朗讀"}</button>
          </div>
        </div>
        <aside className="hero-guide" aria-label="使用方式">
          <div className="hero-guide-top"><span>HOW IT WORKS</span><b>只要 3 題</b></div>
          <h2>把複雜的申請，<br />整理成清楚的下一步。</h2>
          <ol>
            <li><span>01</span><strong>說說你的情況</strong></li>
            <li><span>02</span><strong>查看可能符合</strong></li>
            <li><span>03</span><strong>帶著清單去申請</strong></li>
          </ol>
          <div className="privacy-note">
            <span aria-hidden="true">✓</span>
            <p><strong>可以先匿名查詢</strong>回答不會上傳，收藏與提醒只存在這台裝置。</p>
          </div>
        </aside>
      </section>

      <section className="scenario-strip" aria-labelledby="scenario-title">
        <div className="scenario-label"><span>QUICK START</span><strong id="scenario-title">不知道分類？從現在遇到的事開始</strong></div>
        <div className="scenario-list">
          {scenarios.map((scenario, index) => <button type="button" key={scenario} onClick={() => openResource(resources[index].key)}><small>0{index + 1}</small><span>{scenario}</span><b aria-hidden="true">↗</b></button>)}
        </div>
      </section>

      <section className="services" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div><span className="section-number">01 / 服務分類</span><h2 id="services-title">找到與你最接近的<br />權益主題</h2></div>
          <p>先選一個最接近的項目。每一區都會透過三個問題，替你整理可能資格、文件與官方入口。</p>
        </div>
        <div className="service-grid">
          {resources.map((resource, index) => (
            <button className={`service-card ${resource.tone}`} key={resource.key} type="button" onClick={() => openResource(resource.key)}>
              <span className="service-index">0{index + 1}</span>
              <span className="service-icon" aria-hidden="true">{resource.icon}</span>
              <span className="service-copy"><strong>{resource.title}</strong><small>{resource.note}</small></span>
              <span className="service-arrow" aria-hidden="true">開始<br />問答 ↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="updates" id="updates" aria-labelledby="updates-title">
        <div className="updates-intro">
          <span className="section-number light">02 / 近期提醒</span>
          <h2 id="updates-title">最近要留意的<br />申請時間</h2>
          <p>我們會標示資料核對日期；正式資格與期限仍以受理機關公告為準。</p>
        </div>
        <div className="update-list">
          {updates.map((update) => (
            <article className="update-item" key={update.key}>
              <div className="update-date"><strong>{update.date}</strong><span>{update.status}</span></div>
              <div><h3>{update.title}</h3><p>{update.note}</p></div>
              <button type="button" className={reminders.includes(update.key) ? "reminded" : ""} onClick={() => toggleReminder(update.key)} aria-pressed={reminders.includes(update.key)}>
                {reminders.includes(update.key) ? "✓ 已提醒" : "+ 加入提醒"}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <div className="section-heading">
          <div><span className="section-number">03 / 申請路徑</span><h2 id="steps-title">不用自己讀完<br />所有法規</h2></div>
          <p>一次只做一件事，幾分鐘就能整理好下一步。</p>
        </div>
        <ol className="step-list">
          <li><span>1</span><div><strong>回答簡單問題</strong><p>用生活中的說法描述你的情況。</p></div></li>
          <li><span>2</span><div><strong>查看可能符合</strong><p>說明判斷依據，也標示仍需確認的地方。</p></div></li>
          <li><span>3</span><div><strong>照清單準備</strong><p>勾選文件，最後前往正確的官方入口。</p></div></li>
        </ol>
      </section>

      <section className="saved-section" id="saved" aria-labelledby="saved-title">
        <div>
          <span className="saved-kicker">我的資源</span>
          <h2 id="saved-title">先收好，需要時再回來</h2>
        </div>
        {savedResources.length ? (
          <div className="saved-list">
            {savedResources.map((resource) => <button key={resource.key} type="button" onClick={() => openResource(resource.key)}><span aria-hidden="true">{resource.icon}</span><strong>{resource.title}</strong><small>查看申請清單 →</small></button>)}
          </div>
        ) : (
          <div className="saved-empty"><span aria-hidden="true">☆</span><p><strong>目前還沒有收藏</strong>完成問答後，可以把資源留在這台裝置。</p></div>
        )}
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark" aria-hidden="true">原</span><div><strong>原力指南</strong><p>讓權益資訊成為真正走得到的路。</p></div></div>
        <div className="footer-meta"><p>服務資料最後核對：2026.08.20</p><p>本網站提供初步引導，不取代政府機關的正式審查與核定。</p></div>
      </footer>

      <nav className="mobile-bar" aria-label="手機快速功能">
        <a href="#services"><span aria-hidden="true">⌂</span>找資源</a>
        <a href="#updates"><span aria-hidden="true">🔔</span>提醒</a>
        <a href="#saved"><span aria-hidden="true">☆</span>收藏</a>
        <button type="button" onClick={toggleLargeText}><span aria-hidden="true">字</span>大字</button>
      </nav>

      {activeResource && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveKey(null); }}>
          <section className="guide-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <div className="dialog-top">
              <div className="dialog-resource"><span aria-hidden="true">{activeResource.icon}</span><div><small>{activeResource.title}</small><strong>{step < 3 ? `需求問答 ${step + 1} / 3` : "你的初步結果"}</strong></div></div>
              <button className="dialog-close" type="button" onClick={() => setActiveKey(null)} aria-label="關閉問答">×</button>
            </div>
            <div className="progress-track" aria-label={`完成進度 ${Math.min(step + 1, 3)} / 3`}><span style={{ width: `${Math.min((step + 1) / 3, 1) * 100}%` }} /></div>

            {step < 3 ? (
              <div className="question-panel">
                <span className="question-kicker">第 {step + 1} 題</span>
                <h2 id="dialog-title">{activeResource.questions[step].title}</h2>
                <p>{activeResource.questions[step].hint}</p>
                <div className="answer-list">
                  {activeResource.questions[step].options.map((option) => <button type="button" key={option} onClick={() => chooseAnswer(option)}><span>{option}</span><b aria-hidden="true">→</b></button>)}
                </div>
              </div>
            ) : (
              <div className="result-panel">
                <div className="result-lead">
                  <span className="result-label">✓ {activeResource.result.label}</span>
                  <h2 id="dialog-title">{activeResource.result.title}</h2>
                  <p>{activeResource.result.summary}</p>
                  <div className="timing"><span aria-hidden="true">◷</span><div><small>申請時間</small><strong>{activeResource.result.timing}</strong></div></div>
                </div>

                <div className="result-block">
                  <div className="result-block-title"><span>01</span><h3>先準備這些資料</h3></div>
                  <div className="document-list">
                    {activeResource.result.documents.map((document) => {
                      const id = `${activeResource.key}-${document}`;
                      return <label key={document} className={checkedDocs[id] ? "checked" : ""}><input type="checkbox" checked={Boolean(checkedDocs[id])} onChange={() => setCheckedDocs((current) => ({ ...current, [id]: !current[id] }))} /><span aria-hidden="true">✓</span>{document}</label>;
                    })}
                  </div>
                </div>

                <div className="result-block">
                  <div className="result-block-title"><span>02</span><h3>接下來這樣做</h3></div>
                  <ol className="next-list">{activeResource.result.steps.map((nextStep, index) => <li key={nextStep}><span>{index + 1}</span>{nextStep}</li>)}</ol>
                </div>

                <div className="official-box">
                  <p><strong>準備好了嗎？</strong>官方網站會進行正式資格確認與收件。</p>
                  <a href={activeResource.result.officialUrl} target="_blank" rel="noreferrer">{activeResource.result.officialLabel}<span aria-hidden="true">↗</span></a>
                </div>
                <p className="result-disclaimer">此結果依你提供的回答初步整理，實際資格、金額與期限以主管機關及受理單位審查為準。</p>
              </div>
            )}

            <div className="dialog-actions">
              <button className="back-button" type="button" onClick={() => step === 0 ? setActiveKey(null) : setStep((current) => current - 1)}>{step === 0 ? "稍後再查" : "← 上一步"}</button>
              {step === 3 && <div><button type="button" className={saved.includes(activeResource.key) ? "saved" : ""} onClick={() => toggleSaved(activeResource.key)}>{saved.includes(activeResource.key) ? "★ 已收藏" : "☆ 收藏資源"}</button><button type="button" className={reminders.includes(activeResource.key) ? "reminded" : ""} onClick={() => toggleReminder(activeResource.key)}>{reminders.includes(activeResource.key) ? "✓ 已設提醒" : "🔔 提醒我"}</button></div>}
            </div>
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
