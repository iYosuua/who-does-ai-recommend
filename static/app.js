"use strict";

const I18N = {
  ko: {
    title: "AI는 누구를 추천할까?",
    subtitle: "같은 카테고리, 다른 시장: 한국과 북미에서 AI가 추천하는 브랜드를 비교합니다.",
    search: "카테고리 검색… (예: 치킨, 병원, 커피)",
    noResults: "검색 결과가 없습니다. 다른 단어로 시도해 보세요.",
    searching: "GenRank에서 검색 중…",
    bothBadge: "양쪽 등장",
    totalBrands: (n) => `브랜드 ${n}개 중`,
    findingsTitle: "주목할 만한 발견",
    responses: (n) => `응답 ${n}건`,
    findings: [
      ["products-food-coffee", "☕ 커피: 겹치는 브랜드 0개", "한국은 스타벅스, 북미는 Café Bustelo가 1위"],
      ["products-electronics-phones", "📱 스마트폰: 같은 1위", "갤럭시 S26 울트라가 양쪽 모두 정상"],
      ["services-financial-banks", "🏦 은행: 완전히 다른 시장", "카카오뱅크 vs Ally — 겹침 없음"],
    ],
    howTitle: "어떻게 작동하나요?",
    howBody: "GenRank는 AI에게 카테고리별 추천 질문을 던지고, 답변에 등장하는 브랜드와 인용 출처를 집계합니다. 한국 지수는 주간, 북미 지수는 월간으로 갱신되며 방법론 버전이 다를 수 있어, 이 앱은 점수가 아닌 순위와 존재 여부를 비교합니다. 브랜드를 누르면 상세 정보를 볼 수 있습니다.",
    korea: "🇰🇷 한국",
    northAmerica: "🇺🇸 북미",
    edition: (d, m) => `에디션 ${d ?? "-"} · 방법론 ${m ?? "-"} · 주간 지수`,
    editionMonthly: (d, m) => `에디션 ${d ?? "-"} · 방법론 ${m ?? "-"} · 월간 지수`,
    citations: "AI가 인용한 출처",
    note: "점수는 지역 안에서만 비교할 수 있어, 막대는 각 지역의 1위를 100으로 정규화했습니다. 순위와 존재 여부를 비교해 보세요.",
    loading: "불러오는 중…",
    live: "실시간 데이터 · GenRank API",
    sample: "샘플 데이터 (2026-12-21 탐색) · 서버에 GENRANK_API_KEY를 설정하면 실시간",
    nameField: "name_ko",
    hint: "브랜드를 눌러 상세 정보를 보세요",
    brandKicker: (cat, region) => `${cat} · ${region}`,
    factRank: "순위", factScore: "점수", factVsLeader: "1위 대비", factGap: "격차",
    ofTop: (n) => `상위 ${n}개 중`,
    leaderItself: "이 지역의 1위입니다",
    behindLeader: (pct) => `1위 점수의 ${pct}%`,
    aheadOfNext: (name, pts) => `다음 순위 ${name}보다 ${pts}점 앞`,
    alsoIn: (region, rank) => `${region}에서도 ${rank}위입니다. 두 시장 모두에서 AI가 추천합니다.`,
    onlyHere: (region) => `${region} 상위권에서는 뚜렷한 일치 항목이 없습니다. 이 시장에서만 두드러집니다.`,
    prevRank: (r) => `이전 순위 ${r}위`,
    share: "🔗 이 비교 공유하기", copied: "링크가 복사됐습니다!",
    insightNone: (n, ko, en) => `상위 ${n}개 중 겹치는 브랜드가 <strong>하나도 없습니다</strong>: 한국에서는 <strong>${ko}</strong>, 북미에서는 <strong>${en}</strong>가 AI의 선택입니다.`,
    insightSome: (m, n, ko, en) => `상위 ${n}개 중 <strong>${m}개</strong>가 양쪽에 등장합니다. 1위는 한국 <strong>${ko}</strong>, 북미 <strong>${en}</strong>입니다.`,
    insightSameLeader: (m, n, leader) => `<strong>${leader}</strong>가 양쪽 모두 1위입니다. 상위 ${n}개 중 <strong>${m}개</strong>가 겹칩니다.`,
  },
  en: {
    title: "Who does AI recommend?",
    subtitle: "Same category, different market: the brands AI recommends in Korea vs North America.",
    search: "Search any category… (e.g. chicken, hospitals, coffee)",
    noResults: "No categories found. Try another word.",
    searching: "Searching GenRank…",
    bothBadge: "in both",
    totalBrands: (n) => `of ${n} brands`,
    findingsTitle: "Findings worth a look",
    responses: (n) => `${n} responses`,
    findings: [
      ["products-food-coffee", "☕ Coffee: zero overlap", "Starbucks leads Korea, Café Bustelo North America"],
      ["products-electronics-phones", "📱 Smartphones: same leader", "Galaxy S26 Ultra tops both markets"],
      ["services-financial-banks", "🏦 Banks: different worlds", "KakaoBank vs Ally — no overlap"],
    ],
    howTitle: "How does this work?",
    howBody: "GenRank asks AI systems recommendation questions per category and aggregates the brands in their answers plus the sources they cite. The Korea index updates weekly and North America monthly, with different methodology versions, so this app compares ranks and presence, not raw scores. Tap any brand for its detail sheet.",
    korea: "🇰🇷 Korea",
    northAmerica: "🇺🇸 North America",
    edition: (d, m) => `Edition ${d ?? "-"} · methodology ${m ?? "-"} · weekly index`,
    editionMonthly: (d, m) => `Edition ${d ?? "-"} · methodology ${m ?? "-"} · monthly index`,
    citations: "Sources AI cites",
    note: "Scores are only comparable within a region, so bars are normalized to each region's leader (= 100). Compare ranks and presence instead.",
    loading: "Loading…",
    live: "Live data · GenRank API",
    sample: "Sample data (explored 2026-12-21) · set GENRANK_API_KEY on the server for live data",
    nameField: "name_en",
    hint: "Tap a brand for its detail sheet",
    brandKicker: (cat, region) => `${cat} · ${region}`,
    factRank: "Rank", factScore: "Score", factVsLeader: "Vs leader", factGap: "Gap",
    ofTop: (n) => `of top ${n}`,
    leaderItself: "Leader in this region",
    behindLeader: (pct) => `${pct}% of the leader's score`,
    aheadOfNext: (name, pts) => `${pts} pts ahead of ${name}`,
    alsoIn: (region, rank) => `Also #${rank} in ${region}: AI recommends it in both markets.`,
    onlyHere: (region) => `No clear match in the ${region} top list: it stands out in this market only.`,
    prevRank: (r) => `Previously #${r}`,
    share: "🔗 Share this comparison", copied: "Link copied!",
    insightNone: (n, ko, en) => `<strong>Zero overlap</strong> in the top ${n}: AI picks <strong>${ko}</strong> in Korea and <strong>${en}</strong> in North America.`,
    insightSome: (m, n, ko, en) => `<strong>${m} of the top ${n}</strong> appear in both markets. Leaders: <strong>${ko}</strong> in Korea, <strong>${en}</strong> in North America.`,
    insightSameLeader: (m, n, leader) => `<strong>${leader}</strong> leads in both markets, with <strong>${m} of the top ${n}</strong> overlapping.`,
  },
  es: {
    title: "¿A quién recomienda la IA?",
    subtitle: "Misma categoría, distinto mercado: las marcas que la IA recomienda en Corea frente a Norteamérica.",
    search: "Busca cualquier categoría… (ej. pollo, hospitales, café)",
    noResults: "Sin resultados. Prueba con otra palabra.",
    searching: "Buscando en GenRank…",
    bothBadge: "en ambos",
    totalBrands: (n) => `de ${n} marcas`,
    findingsTitle: "Hallazgos que vale la pena ver",
    responses: (n) => `${n} respuestas`,
    findings: [
      ["products-food-coffee", "☕ Café: cero coincidencias", "Starbucks lidera Corea, Café Bustelo Norteamérica"],
      ["products-electronics-phones", "📱 Smartphones: mismo líder", "Galaxy S26 Ultra manda en ambos mercados"],
      ["services-financial-banks", "🏦 Bancos: mundos distintos", "KakaoBank frente a Ally, sin solape"],
    ],
    howTitle: "¿Cómo funciona?",
    howBody: "GenRank hace preguntas de recomendación a sistemas de IA por categoría y agrega las marcas de sus respuestas y las fuentes que citan. El índice de Corea se actualiza semanalmente y el de Norteamérica mensualmente, con versiones de metodología distintas, así que esta app compara rangos y presencia, no puntuaciones brutas. Toca una marca para ver su ficha.",
    korea: "🇰🇷 Corea",
    northAmerica: "🇺🇸 Norteamérica",
    edition: (d, m) => `Edición ${d ?? "-"} · metodología ${m ?? "-"} · índice semanal`,
    editionMonthly: (d, m) => `Edición ${d ?? "-"} · metodología ${m ?? "-"} · índice mensual`,
    citations: "Fuentes que cita la IA",
    note: "Las puntuaciones solo se comparan dentro de cada región, así que las barras se normalizan al líder de cada región (= 100). Compara rangos y presencia.",
    loading: "Cargando…",
    live: "Datos en vivo · API de GenRank",
    sample: "Datos de ejemplo (explorados el 2026-12-21) · define GENRANK_API_KEY en el servidor para datos en vivo",
    nameField: "name_es",
    hint: "Toca una marca para ver su ficha",
    brandKicker: (cat, region) => `${cat} · ${region}`,
    factRank: "Puesto", factScore: "Puntuación", factVsLeader: "Frente al líder", factGap: "Ventaja",
    ofTop: (n) => `del top ${n}`,
    leaderItself: "Líder en esta región",
    behindLeader: (pct) => `${pct}% de la puntuación del líder`,
    aheadOfNext: (name, pts) => `${pts} puntos por delante de ${name}`,
    alsoIn: (region, rank) => `También es nº ${rank} en ${region}: la IA la recomienda en ambos mercados.`,
    onlyHere: (region) => `Sin coincidencia clara en el top de ${region}: destaca solo en este mercado.`,
    prevRank: (r) => `Antes nº ${r}`,
    share: "🔗 Compartir esta comparación", copied: "¡Enlace copiado!",
    insightNone: (n, ko, en) => `<strong>Cero coincidencias</strong> en el top ${n}: la IA elige <strong>${ko}</strong> en Corea y <strong>${en}</strong> en Norteamérica.`,
    insightSome: (m, n, ko, en) => `<strong>${m} del top ${n}</strong> aparecen en ambos mercados. Líderes: <strong>${ko}</strong> en Corea y <strong>${en}</strong> en Norteamérica.`,
    insightSameLeader: (m, n, leader) => `<strong>${leader}</strong> lidera en ambos mercados, con <strong>${m} del top ${n}</strong> en común.`,
  },
};

let lang = "ko";
let categories = [];
let featured = [];
let searchTimer = null;
let currentKey = null;
let currentData = null;
let selectedBrand = null; // {regionKey, index}

const $ = (id) => document.getElementById(id);
const t = () => I18N[lang];

function renderChrome() {
  document.documentElement.lang = lang;
  $("title").textContent = t().title;
  $("subtitle").textContent = t().subtitle;
  $("search").placeholder = t().search;
  $("ko-title").textContent = t().korea;
  $("en-title").textContent = t().northAmerica;
  $("ko-citations-title").textContent = t().citations;
  $("en-citations-title").textContent = t().citations;
  $("note").textContent = t().note;
  $("hint").textContent = t().hint;
  $("share").textContent = t().share;
  $("how-title").textContent = t().howTitle;
  $("findings-title").textContent = t().findingsTitle;
  const fg = $("findings"); fg.innerHTML = "";
  for (const [key, title, body] of t().findings) {
    const card = document.createElement("button");
    card.type = "button"; card.className = "finding";
    const strong = document.createElement("strong"); strong.textContent = title;
    const span = document.createElement("span"); span.textContent = body;
    card.append(strong, span);
    card.addEventListener("click", () => loadCompare(key));
    fg.append(card);
  }
  $("how-body").textContent = t().howBody;
  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === lang));
  renderChips($("search").value);
  if (currentData) renderCompare(currentData);
  if (selectedBrand && currentData) renderBrandSheet();
}

function categoryName(cat) {
  return cat[t().nameField] || cat.name_en || cat.key;
}

function renderChips(filter = "") {
  const q = filter.trim().toLowerCase();
  const box = $("chips");
  box.innerHTML = "";
  const shown = categories
    .filter((c) => !q || [c.name_en, c.name_ko, c.name_es, c.key]
      .some((s) => (s || "").toLowerCase().includes(q)));
  if (!shown.length) {
    const p = document.createElement("p");
    p.className = "no-results";
    p.textContent = t().noResults;
    box.appendChild(p);
    return;
  }
  shown.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = "chip" + (cat.key === currentKey ? " active" : "");
      btn.textContent = categoryName(cat);
      btn.onclick = () => loadCompare(cat.key);
      box.appendChild(btn);
  });
}

function barWidth(item, leaderScore, index) {
  if (item.score != null && leaderScore) {
    return Math.max(4, Math.round((item.score / leaderScore) * 100));
  }
  // No score in the sample snapshot: gentle rank-based decay.
  return Math.max(18, 100 - index * 16);
}

function renderRegion(prefix, region, monthly) {
  $(prefix + "-meta").textContent = (monthly
    ? t().editionMonthly(region.edition, region.methodology)
    : t().edition(region.edition, region.methodology))
    + (region.total_brands ? ` · ${t().totalBrands(region.total_brands)}` : "");
  const list = $(prefix + "-list");
  list.innerHTML = "";
  const leaderScore = region.rankings.length ? region.rankings[0].score : null;
  region.rankings.forEach((item, i) => {
    const li = document.createElement("li");
    const row = document.createElement("button");
    row.type = "button";
    row.className = "row brand-row";
    row.setAttribute("aria-label", item.name);
    row.onclick = () => {
      selectedBrand = { regionKey: prefix, index: i };
      renderBrandSheet();
      $("brand-sheet").scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = item.rank ?? i + 1;
    const name = document.createElement("span");
    name.className = "name";
    name.textContent = item.name;
    row.append(rank, name);
    if (item.previous_rank != null && item.rank != null) {
      const move = document.createElement("span");
      const diff = item.previous_rank - item.rank;
      move.className = "move " + (diff > 0 ? "up" : diff < 0 ? "down" : "flat");
      move.textContent = diff > 0 ? `▲${diff}` : diff < 0 ? `▼${-diff}` : "–";
      move.title = t().prevRank(item.previous_rank);
      row.append(move);
    }
    if (item.score != null) {
      const score = document.createElement("span");
      score.className = "score";
      score.textContent = Number(item.score).toFixed(1);
      row.append(score);
    }
    if (currentData && findCounterpart(prefix, item)) {
      const badge = document.createElement("span");
      badge.className = "both-badge";
      badge.textContent = "✓ " + t().bothBadge;
      row.append(badge);
      li.classList.add("both");
    }
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("div");
    fill.style.width = "0%";
    bar.appendChild(fill);
    li.append(row, bar);
    list.appendChild(li);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => { fill.style.width = barWidth(item, leaderScore, i) + "%"; }));
  });
  const cit = $(prefix + "-citations");
  cit.innerHTML = "";
  const cites = region.citations || [];
  const maxResp = Math.max(1, ...cites.map((d) => d.responses || 0));
  cites.forEach((d) => {
    const li = document.createElement("li");
    const head = document.createElement("div"); head.className = "cite-head";
    const name = document.createElement("span"); name.textContent = d.domain; head.append(name);
    if (d.type) { const ty = document.createElement("span"); ty.className = "cite-type"; ty.textContent = d.type; head.append(ty); }
    if (d.responses != null) { const r = document.createElement("span"); r.className = "cite-resp"; r.textContent = t().responses(d.responses); head.append(r); }
    li.append(head);
    if (d.responses != null) {
      const bar = document.createElement("div"); bar.className = "cite-bar";
      const fill = document.createElement("div"); fill.className = "cite-fill";
      fill.style.width = Math.round((d.responses / maxResp) * 100) + "%";
      bar.append(fill); li.append(bar);
    }
    cit.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderInsight(data) {
  const ko = data.regions.ko.rankings;
  const en = data.regions.en.rankings;
  if (!ko.length || !en.length) { $("insight").innerHTML = ""; return; }
  const n = Math.min(ko.length, en.length);
  const matches = ko.filter((item) => findCounterpart("ko", item)).length;
  const koLeader = escapeHtml(ko[0].name);
  const enLeader = escapeHtml(en[0].name);
  const sameLeader = !!findCounterpart("ko", ko[0]) &&
    normalizeName(findCounterpart("ko", ko[0]).cand.name) === normalizeName(en[0].name);
  $("insight").innerHTML = sameLeader
    ? t().insightSameLeader(matches, n, koLeader)
    : matches === 0
      ? t().insightNone(n, koLeader, enLeader)
      : t().insightSome(matches, n, koLeader, enLeader);
}

function syncUrl() {
  const params = new URLSearchParams();
  if (currentKey) params.set("category", currentKey);
  params.set("lang", lang);
  history.replaceState(null, "", `${location.pathname}?${params}`);
}

function renderCompare(data) {
  const cat = categories.find((c) => c.key === data.category) || data;
  $("category-name").textContent = categoryName(cat);
  renderInsight(data);
  syncUrl();
  renderRegion("ko", data.regions.ko, false);
  renderRegion("en", data.regions.en, true);
  $("mode").textContent = data.live ? t().live : t().sample;
  $("status").textContent = "";
}

// Conservative cross-region matching: exact normalized names plus a small
// alias table for well-known brands whose Korean name is transliterated.
// No match means "no clear match", never a claim the brand is absent.
const ALIASES = [
  ["넷플릭스", "netflix"], ["디즈니", "disney"], ["테슬라", "tesla"],
  ["삼성", "samsung"], ["갤럭시", "galaxy"], ["애플", "apple"],
  ["아이폰", "iphone"], ["울트라", "ultra"], ["프로", "pro"], ["맥스", "max"],
  ["현대", "hyundai"], ["기아", "kia"], ["스타벅스", "starbucks"],
  ["블루보틀", "blue bottle"], ["카카오뱅크", "kakaobank"],
];
function normalizeName(name) {
  let n = (name || "").toLowerCase();
  for (const [ko, en] of ALIASES) n = n.split(ko).join(en);
  return n.replace(/[^a-z0-9]+/g, " ").trim();
}
function findCounterpart(regionKey, item) {
  const otherKey = regionKey === "ko" ? "en" : "ko";
  const target = normalizeName(item.name);
  if (!target) return null;
  const tokens = new Set(target.split(" ").filter((w) => w.length > 1));
  for (const cand of currentData.regions[otherKey].rankings) {
    const c = normalizeName(cand.name);
    if (c === target) return { otherKey, cand };
    const candTokens = new Set(c.split(" ").filter((w) => w.length > 1));
    const shared = [...tokens].filter((w) => candTokens.has(w));
    const extra = [...tokens, ...candTokens].filter(
      (w) => !(tokens.has(w) && candTokens.has(w)));
    // Same product, allowing one extra brand-prefix token on either side
    // (e.g. "apple iphone 18 pro max" vs "iphone 18 pro max"). Anything
    // looser matched sibling models (Galaxy A37 vs S26, iPhone Pro vs
    // Pro Max) in testing against the sample snapshot.
    const BRAND_PREFIXES = new Set(["apple", "samsung", "hyundai", "kia"]);
    if (shared.length >= 2 && extra.length <= 1 &&
        extra.every((w) => BRAND_PREFIXES.has(w))) return { otherKey, cand };
  }
  return null;
}

function fact(label, value) {
  const box = document.createElement("div");
  box.className = "fact";
  const l = document.createElement("span"); l.className = "fact-label"; l.textContent = label;
  const v = document.createElement("strong"); v.textContent = value;
  box.append(l, v);
  return box;
}

function renderBrandSheet() {
  if (!selectedBrand || !currentData) return;
  const { regionKey, index } = selectedBrand;
  const region = currentData.regions[regionKey];
  const item = region.rankings[index];
  if (!item) { $("brand-sheet").hidden = true; return; }
  const cat = categories.find((c) => c.key === currentData.category) || currentData;
  const regionName = regionKey === "ko" ? t().korea : t().northAmerica;
  const otherName = regionKey === "ko" ? t().northAmerica : t().korea;
  const leader = region.rankings[0];
  const next = region.rankings[index + 1];

  $("brand-kicker").textContent = t().brandKicker(categoryName(cat), regionName);
  $("brand-name").textContent = item.name;
  const facts = $("brand-facts");
  facts.innerHTML = "";
  facts.append(fact(t().factRank, `#${item.rank ?? index + 1} ${t().ofTop(region.rankings.length)}`));
  if (item.score != null) facts.append(fact(t().factScore, String(item.score)));
  if (index === 0) {
    facts.append(fact(t().factVsLeader, t().leaderItself));
    if (next && item.score != null && next.score != null)
      facts.append(fact(t().factGap, t().aheadOfNext(next.name, (item.score - next.score).toFixed(1))));
  } else if (item.score != null && leader.score) {
    facts.append(fact(t().factVsLeader,
      t().behindLeader(Math.round((item.score / leader.score) * 100))));
  }
  if (item.previous_rank != null)
    facts.append(fact(t().factRank, t().prevRank(item.previous_rank)));

  const match = findCounterpart(regionKey, item);
  $("brand-verdict").textContent = match
    ? t().alsoIn(otherName, match.cand.rank ?? "-")
    : t().onlyHere(otherName);
  $("brand-citations-title").textContent = t().citations;
  const cit = $("brand-citations");
  cit.innerHTML = "";
  (region.citations || []).forEach((d) => {
    const li = document.createElement("li");
    li.textContent = d.responses ? `${d.domain} · ${d.responses}` : d.domain;
    cit.appendChild(li);
  });
  $("brand-sheet").hidden = false;
}

$("brand-close").addEventListener("click", () => {
  selectedBrand = null;
  $("brand-sheet").hidden = true;
});

async function loadCompare(key) {
  currentKey = key;
  if (!categories.some((c) => c.key === key)) {
    const known = featured.find((c) => c.key === key);
    if (known) categories = [known, ...categories];
  }
  selectedBrand = null;
  $("brand-sheet").hidden = true;
  renderChips($("search").value);
  $("status").textContent = t().loading;
  try {
    const res = await fetch(`/api/compare?category=${encodeURIComponent(key)}`);
    if (!res.ok) throw new Error(res.status);
    currentData = await res.json();
    renderCompare(currentData);
  } catch (err) {
    $("status").textContent = "⚠ " + err.message;
  }
}

async function init() {
  const params = new URLSearchParams(location.search);
  if (I18N[params.get("lang")]) lang = params.get("lang");
  const res = await fetch("/api/categories");
  const data = await res.json();
  categories = data.categories;
  featured = data.categories;
  renderChrome();
  const wanted = categories.find((c) => c.key === params.get("category"));
  if (wanted) loadCompare(wanted.key);
  else if (categories.length) loadCompare(categories[0].key);
}

$("share").addEventListener("click", async () => {
  syncUrl();
  const url = location.href;
  try {
    if (navigator.share) { await navigator.share({ title: document.title, url }); return; }
    throw new Error("no native share");
  } catch (err) {
    if (err && err.name === "AbortError") return;
    try {
      await navigator.clipboard.writeText(url);
      $("share").textContent = t().copied;
      setTimeout(() => { $("share").textContent = t().share;
  $("how-title").textContent = t().howTitle;
  $("findings-title").textContent = t().findingsTitle;
  const fg = $("findings"); fg.innerHTML = "";
  for (const [key, title, body] of t().findings) {
    const card = document.createElement("button");
    card.type = "button"; card.className = "finding";
    const strong = document.createElement("strong"); strong.textContent = title;
    const span = document.createElement("span"); span.textContent = body;
    card.append(strong, span);
    card.addEventListener("click", () => loadCompare(key));
    fg.append(card);
  }
  $("how-body").textContent = t().howBody; }, 2000);
    } catch (_) { prompt("URL", url); }
  }
});

document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.onclick = () => { lang = b.dataset.lang; renderChrome(); syncUrl(); };
});
$("search").addEventListener("input", (e) => {
  const q = e.target.value.trim();
  clearTimeout(searchTimer);
  if (!q) { categories = featured; renderChips(""); return; }
  renderChips(q);
  if (q.length < 2) return;
  searchTimer = setTimeout(async () => {
    $("status").textContent = t().searching;
    try {
      const res = await fetch(`/api/categories?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.categories && data.categories.length) {
        const known = new Map([...featured, ...data.categories].map((c) => [c.key, c]));
        categories = [...known.values()];
        renderChips("");
      } else if (data.live) {
        categories = [];
        renderChips("");
      }
    } catch (_) { /* keep local filtering */ }
    $("status").textContent = "";
  }, 450);
});

init();
