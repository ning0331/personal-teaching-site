// 大溪科技中心歷年競賽得獎名單（指導教師：甯怡翔）
const AWARDS_DATA = [
  {
    year: "115 學年度",
    level: "national",
    levelLabel: "全國性",
    competition: "第六屆文文盃-晶創未來悅讀AI半導體全國科普聯賽",
    prize: "銀獎",
    work: "半導體行動誌",
    image: "assets/wenwen-cup-2026-silver-award.jpg",
    imageAlt: "第六屆文文盃半導體 IC 科普國中組銀獎頒獎合照",
    students: "施竣凱、黃品豪",
    advisor: "甯怡翔"
  },
  {
    year: "114 學年度",
    level: "national",
    levelLabel: "全國決賽",
    competition: "114學年度科技教育創意實作競賽(資訊科技國中組)-決賽",
    prize: "黃金鐵三角特別獎",
    work: "",
    students: "施竣凱",
    advisor: "甯怡翔"
  },
  {
    year: "114 學年度",
    level: "regional",
    levelLabel: "市賽",
    competition: "114學年度科技教育創意實作競賽(資訊科技國中組)-市賽",
    prize: "甲等",
    work: "",
    students: "施竣凱",
    advisor: "甯怡翔"
  },
  {
    year: "114 學年度",
    level: "regional",
    levelLabel: "市賽",
    competition: "114學年度科技教育創意實作競賽(資訊科技國中組)-市賽",
    prize: "佳作",
    work: "",
    students: "徐承澤",
    advisor: "甯怡翔"
  },
  {
    year: "114 學年度",
    level: "regional",
    levelLabel: "市賽",
    competition: "114學年度科技教育創意實作競賽(資訊科技國中組)-市賽",
    prize: "佳作",
    work: "",
    students: "黃品豪",
    advisor: "甯怡翔"
  },
  {
    year: "113 學年度",
    level: "regional",
    levelLabel: "桃園市",
    competition: "桃園市科技教育創意實作競賽",
    prize: "銅牌",
    work: "智慧插座",
    students: "徐承澤、黃品豪、徐語彤、陳俐妍",
    advisor: "甯怡翔"
  },
  {
    year: "112 學年度",
    level: "regional",
    levelLabel: "桃園市",
    competition: "桃園市科技教育創意實作競賽",
    prize: "銅牌",
    work: "便捷站牌資訊系統",
    students: "廖博源、郭玉涵、徐承澤、甯昊倫",
    advisor: "甯怡翔"
  },
  {
    year: "111 學年度",
    level: "regional",
    levelLabel: "桃園市",
    competition: "桃園市科技教育創意實作競賽 (資訊科技國中組)",
    prize: "甲等",
    work: "青銀共居 APP 暨簽到扭蛋機",
    students: "廖博源、郭玉涵、江宥霖、黃漢清",
    advisor: "甯怡翔"
  },
  {
    year: "110 學年度",
    level: "regional",
    levelLabel: "桃園市",
    competition: "桃園市科技教育創意實作競賽",
    prize: "甲等",
    work: "智慧捕蚊器",
    students: "葉宥陞、黃威達",
    advisor: "甯怡翔"
  },
  {
    year: "109 學年度",
    level: "national",
    levelLabel: "全國性",
    competition: "全國生科創作競賽",
    prize: "第三名",
    work: "智慧給皂機",
    students: "葉宥陞、黃威達、黃政儒",
    advisor: "甯怡翔"
  },
  {
    year: "109 學年度",
    level: "regional",
    levelLabel: "桃園市",
    competition: "桃園市生科創作競賽",
    prize: "甲等",
    work: "智慧餵魚器",
    students: "吳茂宇、呂紹齊、黃柏霖、楊士軒",
    advisor: "甯怡翔"
  }
];

// 教案資料（點擊卡片可展開完整教案詳情）
const LESSONS_DATA = [
  {
    id: "laser-ema",
    category: "跨領域專題",
    grade: "國中七年級",
    duration: "5 節課（225 分鐘）",
    designer: "孫凱琳、甯怡翔｜大溪國中",
    equipment: "繪馬紙張與畫具、手機、Inkscape、LaserMaker、雷射切割機、木板",
    title: "電切繪馬：視覺藝術與雷雕數位製造",
    summary:
      "結合視覺藝術與資訊、生活科技，從認識日本繪馬文化與手繪許願圖案出發，使用手機掃描與 Inkscape 將點陣圖轉為 SVG 向量檔，再透過 LaserMaker 設定參數以雷雕機輸出木板繪馬。",
    tags: ["雷射切割", "Inkscape", "LaserMaker", "跨領域"],
    competencies: [
      "視 1-IV-1：能使用構成要素和形式原理，表達情感與想法。",
      "運 p-IV-1：能選用適當的資訊科技組織思維，並進行有效的表達。",
      "視 E-IV-2／資 D-IV-1：平面、立體及複合媒材的表現技法；資料數位化之原理與方法。"
    ],
    flow: [
      "第 1 節｜什麼是繪馬？（藝術－視覺）：探討日本繪馬歷史文化與神社祈願意義，並完成許願發想。",
      "第 2 節｜手繪圖案（藝術－視覺）：使用鉛筆或黑筆在繪馬紙張繪製馬匹、花草或心形圖案並預留許願空間。",
      "第 3 節｜掃瞄與轉檔（科技－資訊）：手機拍攝紙張圖像並傳至電腦，使用 Inkscape「路徑／描繪點陣圖」轉存 SVG 向量檔。",
      "第 4 節｜LaserMaker 練習（科技－資訊）：認識工具欄與圖層色板加工面板，匯入向量檔調整排版並模擬造物輸出。",
      "第 5 節｜雷切繪馬（科技－生科）：介紹雷切機安全操作與功率、速度、深雕參數設定，完成木板雷雕繪馬成品。"
    ],
    assessment:
      "兼顧檔案評量與實作評量：第 1–2 節採「課堂互動表現與祈願繪馬設計學習單」；第 3–5 節採「點陣轉向量、LaserMaker 調整與木板雷切成品實作評量」。"
  },
  {
    id: "canva-slides",
    category: "數位表達",
    grade: "國中七年級",
    duration: "3 節課（135 分鐘）",
    designer: "桃園市大溪自造教育及科技中心 甯怡翔",
    equipment: "電腦、Canva 網站、簡報範例、作品檢核學習單",
    title: "用 Canva 製作吸睛簡報",
    summary:
      "幫助學生掌握簡報結構、KISS 與 6×6 編排原則及視覺設計技巧，並實際操作 Canva 線上工具製作 3–5 頁主題簡報，透過演示模式進行發表、自評與同儕回饋。",
    tags: ["Canva", "簡報設計", "KISS 原則", "資訊素養"],
    competencies: [
      "科-J-A2：運用科技工具，理解與歸納問題，進而提出簡易的解決之道。",
      "運 c-IV-1／運 p-IV-1／運 p-IV-3：熟悉資訊科技共創工具、組織思維有效表達與有系統地整理數位資源。",
      "資 D-IV-3／資 T-IV-1：資料處理概念與方法、資料處理應用專題。"
    ],
    flow: [
      "第 1 節｜了解簡報（介紹簡報基本構造與元素）：分享優良範例討論吸睛因素，講解封面/目錄/內容/結尾架構、字體顏色排版與 KISS、6×6 原則。",
      "第 2 節｜認識 Canva：介紹 Canva 平台優勢與介面工具欄，練習帳號登入、模板選擇、文字圖片與顏色設定，並試作簡易簡報。",
      "第 3 節｜製作簡報：個人選定主題製作 3–5 頁簡報，應用簡潔、對比、重點突出與動畫技巧優化後，以「演示模式」分享與互評。"
    ],
    assessment:
      "結合口頭問答、Canva 介面實作操作，以及「作品檢核表：簡報完成度自評」（含學生自評、同學回饋與教師評語），檢核結構完整、設計美感與創意表達。"
  },
  {
    id: "robot-city-boardgame",
    category: "運算思維",
    grade: "國中七年級",
    duration: "3 節課（135 分鐘）",
    designer: "甯怡翔｜科技領域／資訊科技",
    equipment: "電腦、機器人蓋城市桌遊（地圖、控制卡、原料卡、任務卡、暫存卡）",
    title: "機器人蓋城市桌遊學程式邏輯",
    summary:
      "以不插電桌遊「機器人蓋城市」作為遊戲式教具，透過任務卡定義問題、原料卡拆解問題與暫存卡緩衝資料，從個人戰循序結構進階至陣營戰選擇與重複結構，同時破除工程師性別刻板印象。",
    tags: ["不插電程式", "桌遊教學", "結構化邏輯", "性別平權"],
    competencies: [
      "科-J-A1／科-J-B1：具備良好科技態度並運用科技符號與運算思維進行日常表達與溝通。",
      "運 t-IV-1／運 t-IV-4／運 p-IV-1：了解資訊系統運算原理、應用運算思維解析問題與組織表達。",
      "資 A-IV-1／資 P-IV-1／資 P-IV-2（議題融入 性 J11、閱 J3）：演算法與結構化程式設計，並打破性別偏見，理解工程師以能力而非性別為依歸。"
    ],
    flow: [
      "第 1 節｜講解桌遊規則：認識機器人、地圖物件及對應「循序、選擇、重複」之控制卡牌分類與出牌規則，完成課堂挑戰題目。",
      "第 2 節｜個人對戰：採兩兩一組與 2×2 地圖，運用任務卡定義問題、原料卡拆解問題，以循序結構控制卡進行個人積分對戰。",
      "第 3 節｜陣營戰：使用 4×4 地圖與暫存卡，加入選擇及雙層重複結構控制卡，透過隊友換牌與出牌策略討論完成陣營對戰。"
    ],
    assessment:
      "透過課堂口頭問答檢核桌遊與邏輯規則，並以課本附件操作、個人對戰循序演練與陣營戰選擇／重複結構策略討論進行實作評量。"
  },
  {
    id: "webbit-iot",
    category: "物聯網實作",
    grade: "國中九年級",
    duration: "3 節課（135 分鐘）",
    designer: "甯怡翔｜科技領域／資訊科技",
    equipment: "電腦、Webbit 開發板與教育板、Google 試算表",
    title: "Webbit 物聯網：感測器與雲端試算表整合",
    summary:
      "透過 Webbit 模擬器與實體開發板帶領學生實作物聯網，認識光敏與溫敏電阻並撰寫自動小夜燈程式，進階將現場溫度與光線數值寫入 Google 雲端試算表，再讀取資料由小怪獸互動呈現。",
    tags: ["Webbit", "IoT 物聯網", "Google 試算表", "環境教育"],
    competencies: [
      "科-J-A2／科-J-B1：運用科技工具理解歸納問題，並以科技符號與運算思維表達溝通。",
      "運 t-IV-1／運 t-IV-4／運 p-IV-1：理解系統運算原理、運算思維解析與資訊科技組織表達。",
      "資 S-IV-2／資 P-IV-1／資 S-IV-4（議題融入 環境教育）：系統平台架構、程式語言與網路服務，並結合「紫豹在哪裡」認識空污即時監測。"
    ],
    flow: [
      "第 1 節｜講解 Webbit 與物聯網：示範 LINE 遠端互動引起動機，介紹 IoT 架構、Webbit 開發板與編輯器，以模擬器及 USB 連線實作「閃爍的心」LED 程式。",
      "第 2 節｜小夜燈程式實作：導覽「紫豹在哪裡」空污網站，認識光敏與溫敏電阻並偵測環境溫光度，撰寫大於等於 600 流明熄燈、反之亮白燈的小夜燈程式。",
      "第 3 節｜讀取 Google 試算表：建立並設定試算表編輯權限，使用積木將日期、時間、溫度與亮度寫入雲端，再從試算表讀取資訊由小怪獸說出。"
    ],
    assessment:
      "包含口頭問答（物聯網與開發板硬體名稱）、程式實作（開發板控制、小夜燈感測與 Google 試算表讀寫）及課後「檢核自評表」與學習反思。"
  }
];

const state = {
  awardFilter: "all",
  lessonCategory: "all",
  lessonQuery: "",
  activeLesson: null
};

// DOM 元素參考
const awardsListEl = document.getElementById("awardsList");
const lessonsGridEl = document.getElementById("lessonsGrid");
const lessonsEmptyEl = document.getElementById("lessonsEmpty");
const lessonSearchEl = document.getElementById("lessonSearch");
const resetLessonFiltersBtn = document.getElementById("resetLessonFilters");

const modalEl = document.getElementById("lessonModal");
const modalTitleEl = document.getElementById("modalTitle");
const modalBadgesEl = document.getElementById("modalBadges");
const modalBodyEl = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDoneBtn = document.getElementById("modalDoneBtn");
const copyOutlineBtn = document.getElementById("copyOutlineBtn");

const menuToggleBtn = document.getElementById("menuToggle");
const mobileNavEl = document.getElementById("mobileNav");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

// 渲染得獎經歷清單
function renderAwards() {
  const filtered = AWARDS_DATA.filter((award) => {
    if (state.awardFilter === "all") return true;
    return award.level === state.awardFilter;
  });

  awardsListEl.innerHTML = filtered
    .map(
      (award) => `
      <article class="award-item">
        <span class="award-year-pill">${award.year}</span>
        <div>
          <div class="award-item-meta">
            <span class="award-level-tag">${award.levelLabel}</span>
            <span class="award-prize-tag">${award.prize}</span>
            <span class="award-org">大溪科技中心</span>
          </div>
          <h4>${award.competition}</h4>
          <div class="award-details">
            ${award.work ? `<span><strong>作品名稱：</strong>${award.work}</span>` : ""}
            <span><strong>學生：</strong>${award.students}</span>
            <span><strong>指導教師：</strong>${award.advisor}</span>
          </div>
          ${award.image ? `
            <figure class="award-photo">
              <a href="${award.image}" target="_blank" rel="noopener noreferrer" aria-label="開啟完整頒獎合照（新分頁）">
                <img src="${award.image}" alt="${award.imageAlt}" loading="lazy" decoding="async" width="6723" height="4482">
              </a>
              <figcaption>文文盃國中組銀獎頒獎合照｜點擊查看大圖</figcaption>
            </figure>
          ` : ""}
        </div>
      </article>
    `
    )
    .join("");
}

// 渲染教案卡片
function renderLessons() {
  const query = state.lessonQuery.trim().toLowerCase();

  const filtered = LESSONS_DATA.filter((lesson) => {
    const matchCategory =
      state.lessonCategory === "all" || lesson.category === state.lessonCategory;
    if (!matchCategory) return false;
    if (!query) return true;

    const searchable = [
      lesson.title,
      lesson.summary,
      lesson.grade,
      lesson.category,
      lesson.designer,
      lesson.equipment,
      ...lesson.tags
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });

  if (filtered.length === 0) {
    lessonsGridEl.innerHTML = "";
    lessonsEmptyEl.hidden = false;
    return;
  }

  lessonsEmptyEl.hidden = true;
  lessonsGridEl.innerHTML = filtered
    .map(
      (lesson) => `
      <article class="lesson-card">
        <div>
          <div class="lesson-top-meta">
            <span class="lesson-category">${lesson.category}</span>
            <span class="lesson-duration">${lesson.duration}</span>
          </div>
          <h3>${lesson.title}</h3>
          <p>${lesson.summary}</p>
          <div class="lesson-tags">
            ${lesson.tags.map((tag) => `<span class="lesson-tag"># ${tag}</span>`).join("")}
          </div>
        </div>
        <div class="lesson-footer">
          <span class="lesson-grade">${lesson.grade}</span>
          <button
            type="button"
            class="lesson-detail-btn"
            data-lesson-id="${lesson.id}"
          >
            查看教案詳情
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// 開啟教案詳情 Modal
function openLessonModal(lessonId) {
  const lesson = LESSONS_DATA.find((item) => item.id === lessonId);
  if (!lesson) return;

  state.activeLesson = lesson;
  modalTitleEl.textContent = lesson.title;
  modalBadgesEl.innerHTML = `
    <span class="lesson-category">${lesson.category}</span>
    <span class="lesson-tag">${lesson.grade}</span>
    <span class="lesson-tag">${lesson.duration}</span>
  `;

  modalBodyEl.innerHTML = `
    <div class="modal-section">
      <h4>課程簡介</h4>
      <p>${lesson.summary}</p>
    </div>
    <div class="modal-section">
      <h4>設計資訊與教學設備</h4>
      <ul class="modal-list">
        <li><strong>教學設計：</strong>${lesson.designer}</li>
        <li><strong>教學設備／工具：</strong>${lesson.equipment}</li>
      </ul>
    </div>
    <div class="modal-section">
      <h4>對應核心素養與學習重點</h4>
      <ul class="modal-list">
        ${lesson.competencies.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-section">
      <h4>教學流程與節次規劃</h4>
      <ul class="modal-list">
        ${lesson.flow.map((step) => `<li>${step}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-section">
      <h4>評量方式</h4>
      <p>${lesson.assessment}</p>
    </div>
  `;

  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeLessonModal() {
  modalEl.hidden = true;
  document.body.style.overflow = "";
  state.activeLesson = null;
}

// 事件綁定：得獎篩選
document.querySelectorAll("[data-award-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("[data-award-filter]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.awardFilter = btn.dataset.awardFilter;
    renderAwards();
  });
});

// 事件綁定：教案分類篩選
document.querySelectorAll("#lessonFilters [data-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("#lessonFilters [data-category]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.lessonCategory = btn.dataset.category;
    renderLessons();
  });
});

// 事件綁定：教案關鍵字搜尋
lessonSearchEl.addEventListener("input", (event) => {
  state.lessonQuery = event.target.value;
  renderLessons();
});

resetLessonFiltersBtn.addEventListener("click", () => {
  state.lessonCategory = "all";
  state.lessonQuery = "";
  lessonSearchEl.value = "";
  document
    .querySelectorAll("#lessonFilters [data-category]")
    .forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
  renderLessons();
});

// 事件委派：點擊教案卡片開啟詳情
lessonsGridEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-lesson-id]");
  if (!btn) return;
  openLessonModal(btn.dataset.lessonId);
});

closeModalBtn.addEventListener("click", closeLessonModal);
modalDoneBtn.addEventListener("click", closeLessonModal);

modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) {
    closeLessonModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalEl.hidden) {
    closeLessonModal();
  }
});

// 複製教案大綱
copyOutlineBtn.addEventListener("click", async () => {
  if (!state.activeLesson) return;
  const l = state.activeLesson;
  const text = [
    `【教案名稱】${l.title}`,
    `【分類／對象／時數】${l.category}｜${l.grade}｜${l.duration}`,
    `【教學設計】${l.designer}`,
    `【教學設備／工具】${l.equipment}`,
    `【課程簡介】${l.summary}`,
    `【核心素養與學習重點】\n- ${l.competencies.join("\n- ")}`,
    `【教學流程】\n- ${l.flow.join("\n- ")}`,
    `【評量方式】${l.assessment}`
  ].join("\n\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast("已將完整教案大綱複製到剪貼簿！");
  } catch {
    showToast("您的瀏覽器限制剪貼簿存取，請手動選取內容複製。");
  }
});

// 重要科技資源分享資料
const RESOURCES_DATA = [
  {
    tag: "AI 教學工具",
    title: "生生有TOKEN",
    description: "課堂 AI 應用與額度分享管理平台，方便師生快速取得教學所需之生成式 AI 使用資源。",
    primaryUrl: "https://ai.nmking.io/dashboard/shares",
    primaryLabel: "前往平台",
    secondaryUrl: "",
    secondaryLabel: ""
  },
  {
    tag: "研習與中心資訊",
    title: "各科技中心連結",
    description: "彙整各科技中心最新研習場次與跨校交流資訊，快速掌握近期科技教育增能課程與活動。",
    primaryUrl: "https://dcmt.tcjhs.tyc.edu.tw/center/latest-workshops.html?month=2026-12",
    primaryLabel: "查看研習資訊",
    secondaryUrl: "",
    secondaryLabel: ""
  },
  {
    tag: "程式解題",
    title: "法蘭西解題平台",
    description: "線上程式設計與資訊競賽解題練習平台，適合資訊科技課堂演練與選手運算思維培訓。",
    primaryUrl: "https://fustyles.github.io/competition/",
    primaryLabel: "前往解題平台",
    secondaryUrl: "",
    secondaryLabel: ""
  },
  {
    tag: "無人機模擬",
    title: "法蘭西無人機平台",
    description: "無人機足球（Drone Soccer）互動模擬遊戲平台與開源程式碼，提供線上練習與專案參考。",
    primaryUrl: "https://fustyles.github.io/drone_soccer_game/",
    primaryLabel: "開啟遊戲平台",
    secondaryUrl: "https://github.com/fustyles/drone_soccer_game",
    secondaryLabel: "GitHub 原始碼"
  }
];

// 渲染資源分享卡片
const resourcesGridEl = document.getElementById("resourcesGrid");

function renderResources() {
  if (!resourcesGridEl) return;
  resourcesGridEl.innerHTML = RESOURCES_DATA.map(
    (item) => `
      <article class="resource-card">
        <div>
          <div class="resource-top">
            <span class="resource-badge">${item.tag}</span>
            <button type="button" class="resource-copy-btn" data-copy-url="${item.primaryUrl}">
              複製連結
            </button>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <code class="resource-url">${item.primaryUrl}</code>
        </div>
        <div class="resource-actions">
          <a
            href="${item.primaryUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="resource-link resource-link-primary"
          >
            <span>${item.primaryLabel}</span>
            <span aria-hidden="true">↗</span>
          </a>
          ${
            item.secondaryUrl
              ? `<a
                  href="${item.secondaryUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="resource-link resource-link-secondary"
                >
                  <span>${item.secondaryLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>`
              : ""
          }
        </div>
      </article>
    `
  ).join("");
}

if (resourcesGridEl) {
  resourcesGridEl.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-copy-url]");
    if (!btn) return;
    const url = btn.dataset.copyUrl;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`已複製連結：${url}`);
    } catch {
      showToast(`請手動複製連結：${url}`);
    }
  });
}

// 手機版選單開關
menuToggleBtn.addEventListener("click", () => {
  const isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
  menuToggleBtn.setAttribute("aria-expanded", String(!isExpanded));
  mobileNavEl.hidden = isExpanded;
});

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggleBtn.setAttribute("aria-expanded", "false");
    mobileNavEl.hidden = true;
  });
});

// 捲動時更新導覽列高亮
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".desktop-nav .nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((sec) => sectionObserver.observe(sec));

// 區塊進場動畫
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// 初始化渲染
renderAwards();
renderLessons();
renderResources();
