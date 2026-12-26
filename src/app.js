const regions = [
  {
    id: "capital",
    name: "수도권",
    animal: "철새",
    type: "commuter-bird",
    x: 43,
    y: 19,
    summary: "출퇴근, 주거, 광역교통처럼 이동과 생활비가 맞물린 지역 의제가 큽니다.",
    issues: ["광역 교통", "주거 공급", "생활 인프라"],
    color: "#1d7a85",
  },
  {
    id: "gangwon",
    name: "강원",
    animal: "산양",
    type: "mountain-goat",
    x: 61,
    y: 16,
    summary: "산림, 관광, 재난 안전, 의료 접근성처럼 넓은 생활권을 다루는 의제가 중요합니다.",
    issues: ["산림·관광", "재난 안전", "의료 접근성"],
    color: "#557a2f",
  },
  {
    id: "chungcheong",
    name: "충청",
    animal: "두루미",
    type: "crane",
    x: 47,
    y: 39,
    summary: "행정, 산업, 교통축이 만나는 균형발전 의제가 강한 지역입니다.",
    issues: ["균형발전", "행정 기능", "산업 연결"],
    color: "#6f65bd",
  },
  {
    id: "yeongnam",
    name: "영남",
    animal: "벌",
    type: "bee",
    x: 64,
    y: 60,
    summary: "제조, 항만, 에너지 전환, 청년 일자리처럼 산업 생태계 의제가 큽니다.",
    issues: ["제조 전환", "항만·물류", "일자리"],
    color: "#b87912",
  },
  {
    id: "honam",
    name: "호남",
    animal: "수달",
    type: "otter",
    x: 38,
    y: 62,
    summary: "농어촌, 물관리, 문화·관광, 지역 의료와 돌봄 의제를 함께 봐야 합니다.",
    issues: ["농어촌", "물관리", "돌봄·의료"],
    color: "#2d7f62",
  },
  {
    id: "jeju",
    name: "제주",
    animal: "말",
    type: "horse",
    x: 39,
    y: 88,
    summary: "관광 수용성, 환경 보전, 교통, 생활물가가 동시에 얽힌 섬 지역 의제가 있습니다.",
    issues: ["환경 보전", "관광", "생활물가"],
    color: "#c05b42",
  },
];

const questions = [
  { id: "mobility", label: "매일의 이동시간을 줄이는 정책", left: "낮음", right: "높음" },
  { id: "housing", label: "주거 안정과 생활비 부담 완화", left: "낮음", right: "높음" },
  { id: "care", label: "돌봄, 의료, 복지 접근성", left: "낮음", right: "높음" },
  { id: "industry", label: "지역 산업과 일자리 투자", left: "낮음", right: "높음" },
  { id: "climate", label: "기후 대응과 도시 안전", left: "낮음", right: "높음" },
  { id: "transparency", label: "예산 공개와 주민참여", left: "낮음", right: "높음" },
];

const profiles = [
  {
    name: "철새형 이동 생활파",
    animal: "철새",
    type: "commuter-bird",
    description: "교통, 주거, 생활권 연결을 가장 크게 보는 유형입니다.",
    vector: { mobility: 95, housing: 82, care: 55, industry: 50, climate: 58, transparency: 62 },
  },
  {
    name: "산양형 안전 기반파",
    animal: "산양",
    type: "mountain-goat",
    description: "재난 안전, 의료 접근성, 기후 적응처럼 지역 기반을 중시하는 유형입니다.",
    vector: { mobility: 55, housing: 50, care: 78, industry: 48, climate: 92, transparency: 70 },
  },
  {
    name: "두루미형 균형 발전파",
    animal: "두루미",
    type: "crane",
    description: "지역 간 균형, 행정 투명성, 산업 연결을 함께 보는 유형입니다.",
    vector: { mobility: 68, housing: 55, care: 58, industry: 78, climate: 62, transparency: 90 },
  },
  {
    name: "벌형 일자리 집중파",
    animal: "벌",
    type: "bee",
    description: "산업 투자, 창업, 고용 확대를 우선 비교하는 유형입니다.",
    vector: { mobility: 58, housing: 45, care: 42, industry: 96, climate: 54, transparency: 60 },
  },
  {
    name: "수달형 생활 돌봄파",
    animal: "수달",
    type: "otter",
    description: "돌봄, 의료, 생활환경처럼 가까운 공공서비스를 중시하는 유형입니다.",
    vector: { mobility: 52, housing: 72, care: 96, industry: 45, climate: 68, transparency: 76 },
  },
];

const dataSlots = [
  {
    title: "광역단체장 후보 카드",
    caption: "공약, 공식 이력, 재산·병역·납세 공개자료, 토론회 답변",
    status: "출처 연결 전",
  },
  {
    title: "광역·기초의원 카드",
    caption: "회의록 발언, 조례 발의, 표결, 예산 심사 내역",
    status: "데이터 모델",
  },
  {
    title: "정정 요청 기록",
    caption: "후보자 측 정정 요청, 반영 여부, 반영 시점 공개",
    status: "운영 원칙",
  },
];

const userVector = Object.fromEntries(questions.map((question) => [question.id, 50]));
let selectedRegionId = regions[0].id;

function animalSvg(type, label = "") {
  const title = label ? `<title>${label}</title>` : "";
  const common = `viewBox="0 0 96 96" role="img" aria-label="${label}"`;
  const svgs = {
    "commuter-bird": `
      <svg ${common}>${title}
        <path class="animal-fill" d="M16 54c16-21 40-27 64-22-15 5-23 15-26 30-12-8-25-10-38-8Z"/>
        <path class="animal-accent" d="M58 34c9-9 18-12 27-10-5 5-10 10-15 17"/>
        <circle class="animal-ink" cx="57" cy="43" r="3"/>
        <path class="animal-line" d="M29 57c8 8 20 12 36 12M42 36c-10-7-19-9-27-8 8 6 15 12 21 19"/>
      </svg>`,
    "mountain-goat": `
      <svg ${common}>${title}
        <path class="animal-fill" d="M24 58c0-18 13-31 30-31 13 0 24 9 24 23 0 18-13 29-31 29-14 0-23-8-23-21Z"/>
        <path class="animal-accent" d="M30 33c-5-14 4-24 16-22-7 7-9 14-6 23M62 31c2-15 14-20 24-13-10 3-15 9-17 19"/>
        <circle class="animal-ink" cx="56" cy="48" r="3"/>
        <path class="animal-line" d="M37 57c6 7 15 10 27 8M43 73l-6 13M63 71l5 13"/>
      </svg>`,
    crane: `
      <svg ${common}>${title}
        <path class="animal-fill" d="M24 66c8-23 24-36 48-39-10 12-14 26-12 43-13 5-25 4-36-4Z"/>
        <path class="animal-accent" d="M61 30c10-8 18-10 25-6-8 4-15 8-21 14"/>
        <circle class="animal-ink" cx="62" cy="39" r="3"/>
        <path class="animal-line" d="M42 71v18M57 70l9 17M31 58c9 4 19 5 31 3"/>
      </svg>`,
    bee: `
      <svg ${common}>${title}
        <ellipse class="animal-fill" cx="50" cy="57" rx="27" ry="21"/>
        <path class="animal-accent" d="M35 39c-13-13-2-27 13-17 2 9-3 14-13 17ZM58 35c4-17 22-17 27-3-7 8-16 9-27 3Z"/>
        <path class="animal-line" d="M39 40v36M53 37v42M67 43v27"/>
        <circle class="animal-ink" cx="30" cy="55" r="3"/>
      </svg>`,
    otter: `
      <svg ${common}>${title}
        <path class="animal-fill" d="M18 57c10-20 28-29 52-28 13 1 18 12 11 22-12 16-42 25-63 6Z"/>
        <path class="animal-accent" d="M21 62c16 10 35 9 57-3-7 13-20 20-39 20-11 0-18-5-18-17Z"/>
        <circle class="animal-ink" cx="59" cy="43" r="3"/>
        <path class="animal-line" d="M65 52c5 0 10 2 15 6M50 55c-6 4-12 5-18 3"/>
      </svg>`,
    horse: `
      <svg ${common}>${title}
        <path class="animal-fill" d="M30 72c-2-22 5-39 22-51 14 5 23 16 26 33-5 13-16 21-32 25l-16-7Z"/>
        <path class="animal-accent" d="M50 22c-10 7-15 17-16 31 8-5 14-12 18-22"/>
        <circle class="animal-ink" cx="61" cy="45" r="3"/>
        <path class="animal-line" d="M47 63c7 3 15 3 24-2M35 72l-7 13M58 76l3 11"/>
      </svg>`,
  };
  return svgs[type] || svgs.otter;
}

function mapSvg() {
  return `
    <svg class="peninsula" viewBox="0 0 280 420" aria-hidden="true">
      <path class="sea-path" d="M46 61C75 16 151 7 205 44c43 29 54 83 35 129-14 33-9 57 7 86 17 31 13 68-13 94-33 32-91 38-133 10-38-25-59-62-53-107 4-34-10-55-29-81C-7 139 11 94 46 61Z"/>
      <path class="land-path" d="M68 61c29-31 86-38 124-12 34 23 43 65 27 102-14 31-10 57 6 83 17 28 11 62-12 83-28 26-75 31-111 8-31-20-47-51-42-88 4-31-8-48-27-75-22-31 3-76 35-101Z"/>
      <path class="ridge-path" d="M143 47c-14 52-15 98 11 139 27 42 28 84-7 132"/>
      <path class="ridge-path" d="M79 109c35 10 64 8 95-12"/>
      <path class="island-path" d="M67 367c24-12 58-10 82 4-12 18-59 25-82-4Z"/>
    </svg>
  `;
}

function renderMap() {
  const map = document.querySelector("#korea-map");
  map.innerHTML = `
    ${mapSvg()}
    ${regions
      .map(
        (region) => `
          <button
            class="region-pin ${region.id === selectedRegionId ? "active" : ""}"
            style="--x:${region.x}%; --y:${region.y}%; --region-color:${region.color}"
            type="button"
            data-region-id="${region.id}"
            aria-label="${region.name} ${region.animal} 정책 의제 보기"
          >
            <span class="pin-animal">${animalSvg(region.type, `${region.name} ${region.animal}`)}</span>
            <span>${region.name}</span>
          </button>
        `,
      )
      .join("")}
  `;
}

function selectRegion(event) {
  const button = event.target.closest("[data-region-id]");
  if (!button) return;
  selectedRegionId = button.dataset.regionId;
  renderMap();
  renderRegionSheet();
}

function renderRegionSheet() {
  const region = regions.find((item) => item.id === selectedRegionId);
  document.querySelector("#region-sheet").innerHTML = `
    <div class="sheet-hero" style="--region-color:${region.color}">
      <div class="animal-medal">${animalSvg(region.type, `${region.animal} 일러스트`)}</div>
      <div>
        <p class="eyebrow">${region.name} 정책 동물</p>
        <h2>${region.animal}</h2>
        <p>${region.summary}</p>
      </div>
    </div>
    <div class="issue-row">
      ${region.issues.map((issue) => `<span>${issue}</span>`).join("")}
    </div>
    <div class="safe-note">
      후보자 이름 옆에는 동물 별칭을 붙이지 않고, 이 지역 의제와 후보 공약의 일치도만 표시합니다.
    </div>
  `;
}

function renderQuiz() {
  const quiz = document.querySelector("#quiz");
  quiz.innerHTML = questions
    .map(
      (question) => `
        <div class="question">
          <label for="${question.id}">
            <span>${question.label}</span>
            <output id="${question.id}-value">${userVector[question.id]}</output>
          </label>
          <input id="${question.id}" name="${question.id}" type="range" min="0" max="100" value="${userVector[question.id]}" />
          <div class="scale"><span>${question.left}</span><span>${question.right}</span></div>
        </div>
      `,
    )
    .join("");

  quiz.addEventListener("input", (event) => {
    if (!event.target.matches("input[type='range']")) return;
    userVector[event.target.name] = Number(event.target.value);
    document.querySelector(`#${event.target.name}-value`).value = event.target.value;
    renderMatches();
  });
}

function calculateMatch(profile) {
  const maxDistance = Math.sqrt(questions.length * 100 ** 2);
  const distance = Math.sqrt(
    questions.reduce((sum, question) => {
      const diff = userVector[question.id] - profile.vector[question.id];
      return sum + diff ** 2;
    }, 0),
  );
  return Math.max(0, (1 - distance / maxDistance) * 100);
}

function renderMatches() {
  const ranked = profiles
    .map((profile) => ({ ...profile, score: calculateMatch(profile) }))
    .sort((a, b) => b.score - a.score);
  const [best] = ranked;

  document.querySelector("#animal-result").innerHTML = `
    <div class="result-hero">
      <div class="animal-medal">${animalSvg(best.type, `${best.animal} 성향`)}</div>
      <div>
        <p class="eyebrow">현재 성향</p>
        <h3>${best.name}</h3>
        <p>${best.description}</p>
      </div>
    </div>
  `;

  document.querySelector("#match-results").innerHTML = ranked
    .map((profile) => {
      const percentage = Math.round(profile.score);
      return `
        <article class="match-row">
          <div class="match-meta">
            <span>${profile.name}</span>
            <strong>${percentage}%</strong>
          </div>
          <div class="bar" aria-hidden="true"><span style="width: ${percentage}%"></span></div>
        </article>
      `;
    })
    .join("");
}

function renderDataSlots() {
  document.querySelector("#data-slots").innerHTML = dataSlots
    .map(
      (slot) => `
        <article class="data-card">
          <span>${slot.status}</span>
          <strong>${slot.title}</strong>
          <p>${slot.caption}</p>
        </article>
      `,
    )
    .join("");
}

document.querySelector("#korea-map").addEventListener("click", selectRegion);
renderMap();
renderRegionSheet();
renderQuiz();
renderMatches();
renderDataSlots();
