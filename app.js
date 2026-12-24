import { routeQuestion } from "./router.js";

const QUICK = [
  "XSS saldırısını nasıl önlerim?",
  "SQL injection engelleme",
  "API key sızıntısı nasıl önlenir?",
  "Rate limit 429 neden önemli?",
  "En iyi makarna sosu tarifi?",
];

let catalog = null;

function showResult(res) {
  const box = document.getElementById("resultBox");
  box.hidden = false;
  box.className = res.usedFallback ? "result-box fallback" : "result-box";
  box.innerHTML = `
    <span class="badge">${res.item.topic}</span>
    <h3 style="margin:8px 0 6px;font-size:18px;">${res.item.title}</h3>
    <p style="margin:0;font-size:14px;color:#334155;">${res.item.summary}</p>
    <div class="result-meta">
      Seçilen ID: <code>${res.item.id}</code> • Skor: <b>${res.score}</b> •
      ${res.usedFallback ? "Güvenli fallback kullanıldı" : `Eşleşenler: ${res.matchedKeywords.join(", ")}`}
    </div>
  `;
}

async function init() {
  catalog = await (await fetch("./catalog.json")).json();

  document.getElementById("quickRow").innerHTML = QUICK.map(
    (q) => `<button type="button" class="chip" data-q="${q}">${q}</button>`
  ).join("");
  document.querySelectorAll("[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("qInput").value = btn.dataset.q;
      showResult(routeQuestion(btn.dataset.q, catalog));
    });
  });

  document.getElementById("askForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("qInput").value;
    showResult(routeQuestion(q, catalog));
  });

  document.getElementById("catalogList").innerHTML = catalog.items
    .map(
      (i) => `<article class="cat-item"><small>${i.topic}</small><strong>${i.title}</strong><p>${i.summary}</p></article>`
    )
    .join("");
}

init();
