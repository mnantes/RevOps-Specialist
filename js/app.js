mdc.autoInit();

const elTitle = document.getElementById("blockTitle");
const elSubtitle = document.getElementById("blockSubtitle");
const elEnunciado = document.getElementById("blockEnunciado");
const elSummary = document.getElementById("blockSummary");
const elFull = document.getElementById("blockFull");
const btnToggle = document.getElementById("toggleBtn");

const cardEnunciado = document.getElementById("cardEnunciado");
const cardResumen = document.getElementById("cardResumen");

const chartsCard = document.getElementById("chartsCard");
const chartsGrid = document.getElementById("chartsGrid");

let currentBlock = null;
let isOpen = false;

function setText(el, text){
  el.textContent = text || "";
}

function setHtml(el, html){
  el.innerHTML = html || "";
}

function escapeHtml(s){
  return (s || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function normalizeNewlines(text){
  return (text || "").replaceAll("\r\n", "\n").replaceAll("\r", "\n");
}

function toParagraphs(text){
  const safe = escapeHtml(normalizeNewlines(text));
  const parts = safe.split(/\n\s*\n/);
  return parts
    .map(p => `<p>${p.replaceAll("\n", "<br>")}</p>`)
    .join("");
}

function formatFull(text){
  const raw = normalizeNewlines(text);
  const lines = raw.split("\n");

  let html = "";
  let inList = false;

  const flushList = () => {
    if(inList){
      html += "</ol>";
      inList = false;
    }
  };

  const isHeading1 = (s) => /^BLOQUE\s+\d+/i.test(s.trim());
  const isHeading2 = (s) => /^Pregunta\s+\d+/i.test(s.trim());
  const isSection = (s) => /^(Conclusión|Conclusiones|Respuesta)$/i.test(s.trim());
  const isNumbered = (s) => /^\s*\d+\.\s+/.test(s) || /^\s*\d+\)\s+/.test(s);

  for(let i=0; i<lines.length; i++){
    const line = lines[i];
    const t = line.trim();

    if(t === ""){
      flushList();
      html += `<div class="spacer"></div>`;
      continue;
    }

    if(isHeading1(t)){
      flushList();
      html += `<h2>${escapeHtml(t)}</h2>`;
      continue;
    }

    if(isHeading2(t)){
      flushList();
      html += `<h3>${escapeHtml(t)}</h3>`;
      continue;
    }

    if(isSection(t)){
      flushList();
      html += `<h3>${escapeHtml(t)}</h3>`;
      continue;
    }

    if(t.length <= 60 && !t.includes("?") && !t.endsWith(".") && !t.includes(":") && !isNumbered(t)){
      flushList();
      html += `<h4>${escapeHtml(t)}</h4>`;
      continue;
    }

    if(isNumbered(line)){
      if(!inList){
        html += "<ol>";
        inList = true;
      }
      const cleaned = t.replace(/^\d+\.\s+/, "").replace(/^\d+\)\s+/, "");
      html += `<li>${escapeHtml(cleaned)}</li>`;
      continue;
    }

    if(t.endsWith(":") && t.length <= 90){
      flushList();
      html += `<p class="lead"><strong>${escapeHtml(t)}</strong></p>`;
      continue;
    }

    flushList();
    html += `<p>${escapeHtml(t)}</p>`;
  }

  flushList();
  return `<div class="full-prose">${html}</div>`;
}

function renderCharts(block){
  const hasCharts = !!(block && block.charts && block.charts.length > 0);

  if(!hasCharts){
    chartsCard.hidden = true;
    chartsGrid.innerHTML = "";
    return;
  }

  chartsCard.hidden = false;
  chartsGrid.innerHTML = "";

  block.charts.forEach(c => {
    const tile = document.createElement("div");
    tile.className = "chart-tile";
    tile.innerHTML = `
      <img src="${c.src}" alt="${escapeHtml(c.label)}">
      <div class="chart-label">${escapeHtml(c.label)}</div>
    `;
    chartsGrid.appendChild(tile);
  });
}

function showInitialState(){
  currentBlock = null;
  isOpen = false;

  setText(elTitle, "Selecciona un bloque");
  setText(elSubtitle, "Haz clic en un bloque del menú lateral para ver el enunciado, el resumen y la respuesta completa.");

  cardEnunciado.hidden = true;
  cardResumen.hidden = true;
  chartsCard.hidden = true;

  setHtml(elEnunciado, "");
  setHtml(elSummary, "");
  setHtml(elFull, "");
  chartsGrid.innerHTML = "";

  btnToggle.disabled = true;
  elFull.hidden = true;

  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
}

function loadBlock(n){
  const block = (window.BLOCKS || {})[n];
  if(!block){
    showInitialState();
    setText(elTitle, "Bloque no encontrado");
    setText(elSubtitle, "");
    return;
  }

  currentBlock = n;
  isOpen = false;

  setText(elTitle, block.title);
  setText(elSubtitle, block.subtitle);

  cardEnunciado.hidden = false;
  cardResumen.hidden = false;

  setHtml(elEnunciado, toParagraphs(block.enunciado));
  setHtml(elSummary, toParagraphs(block.summary));
  setHtml(elFull, formatFull(block.full));

  elFull.hidden = true;
  btnToggle.disabled = false;
  btnToggle.querySelector(".mdc-button__label").textContent = "Ver la respuesta completa";

  renderCharts(block);

  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const activeBtn = document.querySelector(`.nav-btn[data-block="${n}"]`);
  if(activeBtn) activeBtn.classList.add("active");
}

btnToggle.addEventListener("click", () => {
  if(currentBlock === null) return;

  isOpen = !isOpen;
  elFull.hidden = !isOpen;

  btnToggle.querySelector(".mdc-button__label").textContent =
    isOpen ? "Ocultar respuesta" : "Ver la respuesta completa";
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const n = Number(btn.getAttribute("data-block"));
    loadBlock(n);
  });
});

// estado inicial limpo
showInitialState();
