const questions = [
  {
    id: "housing",
    label: "주거 안정과 청년·신혼부부 주택 공급",
    left: "낮음",
    right: "높음",
  },
  {
    id: "transport",
    label: "대중교통 확충과 생활권 이동시간 단축",
    left: "낮음",
    right: "높음",
  },
  {
    id: "welfare",
    label: "돌봄, 보건, 복지 서비스 확대",
    left: "낮음",
    right: "높음",
  },
  {
    id: "economy",
    label: "지역 산업, 창업, 일자리 투자",
    left: "낮음",
    right: "높음",
  },
  {
    id: "climate",
    label: "기후 대응과 도시 안전 인프라",
    left: "낮음",
    right: "높음",
  },
  {
    id: "governance",
    label: "예산 투명성, 주민참여, 행정 공개",
    left: "낮음",
    right: "높음",
  },
];

const profiles = [
  {
    name: "생활인프라 균형형",
    description: "교통, 주거, 안전처럼 매일 체감되는 도시 서비스를 고르게 중시하는 유형입니다.",
    vector: { housing: 82, transport: 86, welfare: 68, economy: 58, climate: 72, governance: 74 },
  },
  {
    name: "성장·일자리 집중형",
    description: "지역 산업 경쟁력, 투자 유치, 창업 생태계와 고용 확대를 우선 비교하는 유형입니다.",
    vector: { housing: 48, transport: 64, welfare: 42, economy: 92, climate: 52, governance: 62 },
  },
  {
    name: "복지·돌봄 강화형",
    description: "보건, 돌봄, 취약계층 지원과 공공서비스 접근성을 중요하게 보는 유형입니다.",
    vector: { housing: 70, transport: 54, welfare: 94, economy: 46, climate: 66, governance: 78 },
  },
  {
    name: "투명행정·참여형",
    description: "예산 공개, 이해충돌 방지, 주민참여 제도와 데이터 공개를 핵심 기준으로 삼는 유형입니다.",
    vector: { housing: 58, transport: 58, welfare: 62, economy: 55, climate: 70, governance: 95 },
  },
];

const leaderCards = [
  {
    region: "수도권 광역단체장",
    status: "예시 데이터",
    promises: ["주거 공급·재정비", "광역 교통망", "돌봄 공공성"],
    career: ["행정·의정 경력", "공공기관 운영 경험", "검증 가능한 재산·병역·납세 자료"],
  },
  {
    region: "영남권 광역단체장",
    status: "예시 데이터",
    promises: ["첨단산업 클러스터", "지방대학 연계", "기후 재난 대응"],
    career: ["지역 경제 정책 경력", "국회·지방정부 경험", "공식 공보 기반 이력"],
  },
  {
    region: "호남·충청·강원·제주 광역단체장",
    status: "예시 데이터",
    promises: ["균형발전", "관광·농어촌 전략", "생활 의료 접근성"],
    career: ["지자체 사업 추진 이력", "주요 공약 이행률", "공개 토론·질의 응답"],
  },
];

const councilItems = [
  {
    district: "서울 기초의회",
    field: "교통·보행",
    summary: "횡단보도, 마을버스, 주차장, 어린이보호구역 같은 생활 밀착 의제를 비교합니다.",
    score: "검증 전",
  },
  {
    district: "부산 광역의회",
    field: "도시안전",
    summary: "침수, 노후 기반시설, 항만·산업단지 안전 관련 조례와 회의록을 추적합니다.",
    score: "검증 전",
  },
  {
    district: "경기 기초의회",
    field: "주거·교육",
    summary: "신도시 교통, 학교 신설, 청년 주거 정책 질의와 예산 심사 내역을 정리합니다.",
    score: "검증 전",
  },
  {
    district: "대구·광주 광역의회",
    field: "산업·문화",
    summary: "지역 산업 전환, 문화예산, 전통시장 지원 관련 발언과 표결 기록을 확인합니다.",
    score: "검증 전",
  },
];

const userVector = Object.fromEntries(questions.map((question) => [question.id, 50]));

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
  return Math.max(0, Math.round((1 - distance / maxDistance) * 100));
}

function renderMatches() {
  const ranked = profiles
    .map((profile) => ({ ...profile, score: calculateMatch(profile) }))
    .sort((a, b) => b.score - a.score);

  const [best] = ranked;
  document.querySelector("#best-match-title").textContent = `${best.name} · ${best.score}%`;
  document.querySelector("#best-match-desc").textContent = best.description;

  document.querySelector("#match-results").innerHTML = ranked
    .map(
      (profile) => `
        <article class="match-row">
          <div class="match-meta">
            <span>${profile.name}</span>
            <span>${profile.score}%</span>
          </div>
          <div class="bar" aria-hidden="true"><span style="width: ${profile.score}%"></span></div>
        </article>
      `,
    )
    .join("");
}

function renderLeaders() {
  document.querySelector("#leader-grid").innerHTML = leaderCards
    .map(
      (leader) => `
        <article class="leader-card">
          <div>
            <p class="eyebrow">${leader.status}</p>
            <h3>${leader.region}</h3>
          </div>
          <div class="tag-row">
            ${leader.promises.map((promise) => `<span class="tag">${promise}</span>`).join("")}
          </div>
          <ul>
            ${leader.career.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `,
    )
    .join("");
}

function renderCouncilList(keyword = "") {
  const normalizedKeyword = keyword.trim().toLowerCase();
  const filtered = councilItems.filter((item) =>
    [item.district, item.field, item.summary].some((value) =>
      value.toLowerCase().includes(normalizedKeyword),
    ),
  );

  document.querySelector("#council-list").innerHTML =
    filtered
      .map(
        (item) => `
          <article class="council-item">
            <div>
              <strong>${item.district}</strong>
              <p>${item.field}</p>
            </div>
            <p>${item.summary}</p>
            <span class="score-pill">${item.score}</span>
          </article>
        `,
      )
      .join("") || `<article class="council-item"><p>검색 결과가 없습니다.</p></article>`;
}

function bindCouncilSearch() {
  document.querySelector("#council-search").addEventListener("input", (event) => {
    renderCouncilList(event.target.value);
  });
}

renderQuiz();
renderMatches();
renderLeaders();
renderCouncilList();
bindCouncilSearch();
