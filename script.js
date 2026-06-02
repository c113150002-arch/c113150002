const siteConfig = {
  fundingGoal: 3200000,
  currentRaised: 1860000,
  marketingBudgetRatio: 0.28,
  marketingAllocation: [
    { label: "社群短影音與素材製作", percent: 32 },
    { label: "校園巡迴與映後活動", percent: 26 },
    { label: "預告片、海報與主視覺", percent: 18 },
    { label: "媒體公關與影展報名", percent: 14 },
    { label: "觀眾互動系統維護", percent: 10 }
  ],
  pledges: [
    {
      title: "牆後聲紋",
      amount: 600,
      description: "列名網站支持者牆，解鎖一段林修宇的隱藏獨白。"
    },
    {
      title: "頂樓暖風",
      amount: 1800,
      description: "獲得數位劇照包、主創電子感謝卡與角色互動限定回覆。"
    },
    {
      title: "操場並肩",
      amount: 5200,
      description: "獲邀參加試映回饋場，名字列入片尾感謝名單。"
    }
  ]
};

const characters = [
  {
    id: "xiu-yu",
    name: "林修宇",
    role: "靠牆者 / 主角",
    color: "#8ae8ff",
    description: "平整制服、左眼淚痣、近乎完美的秩序感。他以沉默保護自己，也被沉默囚禁。",
    prompts: [
      {
        label: "牆後的聲音",
        reply: "我以為只要貼著牆，就能聽見危險靠近。後來才明白，最清楚的聲音，其實是我一直忍住的呼吸。"
      },
      {
        label: "推門那一刻",
        reply: "器材室的門很重，可是比起再一次低頭離開，它輕得幾乎讓我害怕。"
      },
      {
        label: "Default Smile",
        reply: "那不是突然變得勇敢。只是我終於不用把每一次微笑都藏成防禦。"
      }
    ]
  },
  {
    id: "si-rui",
    name: "沈思睿",
    role: "靜默共鳴者",
    color: "#b9bbff",
    description: "不急著詢問，也不急著拯救。他用一本書、一張紙條，替林修宇保留能說話的空間。",
    prompts: [
      {
        label: "紙條",
        reply: "有些人不是不想說話，只是需要有人先承認：沉默裡也有完整的句子。"
      },
      {
        label: "圖書館",
        reply: "圖書館不是安靜的地方，是所有沒被說出口的事情，暫時有地方放下。"
      },
      {
        label: "理解",
        reply: "我不需要他立刻走出來。我只想讓他知道，牆外有人願意等。"
      }
    ]
  },
  {
    id: "ying-yang",
    name: "江映陽",
    role: "陽光驅動者",
    color: "#ffe39a",
    description: "大笑、奔跑、直接。他把林修宇拉到頂樓，也把被封存的溫度拉回故事裡。",
    prompts: [
      {
        label: "頂樓的風",
        reply: "我不是要他馬上不害怕。我只是想讓他知道，外面的風沒有他想像中那麼冷。"
      },
      {
        label: "強行靠近",
        reply: "有時候溫柔太小聲了，所以我負責大聲一點。"
      },
      {
        label: "操場",
        reply: "他終於沒有站在邊線了。那天夕陽很好，我假裝沒有看到他笑。"
      }
    ]
  },
  {
    id: "zi-zhan",
    name: "陸子戰",
    role: "反差守護者",
    color: "#ffd0df",
    description: "外表帶刺、毒舌反擊，卻在握緊拳頭時洩漏脆弱。他讓林修宇看見當年的自己。",
    prompts: [
      {
        label: "毒舌",
        reply: "我講話難聽，是因為先刺人好像就不會先痛。這招很爛，但我用很久了。"
      },
      {
        label: "器材室",
        reply: "他擋在我前面時，我第一個念頭不是感謝，是生氣。因為我差點哭出來。"
      },
      {
        label: "放下戒備",
        reply: "我沒有變乖。我只是發現，有些人靠近不是為了看我笑話。"
      }
    ]
  }
];

const scenes = [
  { title: "01 校園走廊", tone: "冷色調", text: "林修宇靠牆站立，看見衝突卻轉身離開，建立孤島般的防禦感。" },
  { title: "02 圖書館", tone: "沉默對話", text: "沈思睿推來夾著紙條的書，第一次命名牆後的聲音。" },
  { title: "03 頂樓", tone: "陽光驅動", text: "江映陽把林修宇拉到欄杆邊，讓溫暖闖進他的舒適圈。" },
  { title: "04 器材室", tone: "反差守護", text: "陸子戰被嘲弄，林修宇看見過去的自己，選擇推門而入。" },
  { title: "05 操場", tone: "弧光昇華", text: "四人並肩坐下，牆不再是唯一的安全位置。" },
  { title: "06 尾聲", tone: "釋然淺笑", text: "林修宇走向人群，陽光穿過樹葉，他露出不再防禦的微笑。" }
];

const currency = new Intl.NumberFormat("zh-TW", {
  style: "currency",
  currency: "TWD",
  maximumFractionDigits: 0
});

function formatCurrency(value) {
  return currency.format(value).replace("NT$", "NT$");
}

function renderFunding() {
  const percent = Math.min(siteConfig.currentRaised / siteConfig.fundingGoal, 1) * 100;
  document.getElementById("funding-percent").textContent = `${Math.round(percent)}%`;
  document.getElementById("funding-raised").textContent = formatCurrency(siteConfig.currentRaised);
  document.getElementById("funding-goal").textContent = formatCurrency(siteConfig.fundingGoal);
  document.getElementById("funding-bar").style.width = `${percent}%`;
  document.getElementById("funding-note").textContent =
    `距離完整製作仍需 ${formatCurrency(Math.max(siteConfig.fundingGoal - siteConfig.currentRaised, 0))}。`;
}

function renderPledges() {
  const list = document.getElementById("pledge-list");
  list.innerHTML = siteConfig.pledges
    .map((pledge) => `
      <article class="pledge-card">
        <h3>${pledge.title}</h3>
        <strong>${formatCurrency(pledge.amount)}</strong>
        <p>${pledge.description}</p>
      </article>
    `)
    .join("");
}

function renderBudget() {
  const ratioPercent = Math.round(siteConfig.marketingBudgetRatio * 100);
  const marketingBudget = siteConfig.fundingGoal * siteConfig.marketingBudgetRatio;
  document.getElementById("marketing-ratio-text").textContent = `${ratioPercent}%`;
  document.getElementById("marketing-budget").textContent = formatCurrency(marketingBudget);

  document.getElementById("budget-list").innerHTML = siteConfig.marketingAllocation
    .map((item) => `
      <div class="budget-item">
        <span>${item.label}</span>
        <div class="budget-track" aria-label="${item.label} ${item.percent}%">
          <div class="budget-fill" style="width: ${item.percent}%"></div>
        </div>
        <strong>${item.percent}%</strong>
      </div>
    `)
    .join("");
}

function renderCharacters() {
  const tabs = document.getElementById("character-tabs");
  tabs.innerHTML = characters
    .map((character, index) => `
      <button
        class="character-tab"
        type="button"
        role="tab"
        aria-selected="${index === 0}"
        data-character="${character.id}"
      >
        <span>${character.name}</span>
        <span class="signal" style="color: ${character.color}; background: ${character.color}"></span>
      </button>
    `)
    .join("");

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-character]");
    if (!button) return;
    selectCharacter(button.dataset.character);
  });

  selectCharacter(characters[0].id);
}

function selectCharacter(characterId) {
  const character = characters.find((item) => item.id === characterId);
  if (!character) return;

  document.querySelectorAll(".character-tab").forEach((button) => {
    button.setAttribute("aria-selected", String(button.dataset.character === characterId));
  });

  document.getElementById("character-role").textContent = character.role;
  document.getElementById("character-name").textContent = character.name;
  document.getElementById("character-description").textContent = character.description;

  const chips = document.getElementById("prompt-chips");
  chips.innerHTML = character.prompts
    .map((prompt, index) => `
      <button class="prompt-chip ${index === 0 ? "active" : ""}" type="button" data-prompt="${index}">
        ${prompt.label}
      </button>
    `)
    .join("");

  chips.onclick = (event) => {
    const chip = event.target.closest("[data-prompt]");
    if (!chip) return;
    selectPrompt(character, Number(chip.dataset.prompt));
  };

  selectPrompt(character, 0);
}

function selectPrompt(character, promptIndex) {
  const prompt = character.prompts[promptIndex];
  if (!prompt) return;

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.classList.toggle("active", Number(chip.dataset.prompt) === promptIndex);
  });

  document.getElementById("message-label").textContent = `記憶回覆 / ${prompt.label}`;
  document.getElementById("character-message").textContent = prompt.reply;
}

function renderScenes() {
  document.getElementById("scene-list").innerHTML = scenes
    .map((scene) => `
      <article class="scene-card">
        <h3>${scene.title}</h3>
        <p><strong>${scene.tone}</strong></p>
        <p>${scene.text}</p>
      </article>
    `)
    .join("");
}

renderFunding();
renderPledges();
renderBudget();
renderCharacters();
renderScenes();
