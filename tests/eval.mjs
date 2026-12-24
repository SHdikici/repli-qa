import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { routeQuestion } from "../router.js";

const catalog = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url), "utf8"));
const golden = JSON.parse(readFileSync(new URL("./golden_eval.json", import.meta.url), "utf8"));

let pass = 0;
const lines = [];
const t0 = performance.now();

for (const row of golden) {
  const res = routeQuestion(row.q, catalog);
  const ok = res.item.id === row.expectedId;
  if (ok) pass++;
  lines.push(`| ${row.q} | \`${row.expectedId}\` | \`${res.item.id}\` | ${res.score} | ${ok ? "PASS" : "FAIL"} |`);
}

const totalMs = (performance.now() - t0).toFixed(2);
const acc = ((pass / golden.length) * 100).toFixed(1);

const report = [
  "# eval_report.md — repli-qa Golden Eval",
  "",
  `- Toplam soru: **${golden.length}**`,
  `- Başarılı eşleşme: **${pass} / ${golden.length} (%${acc})**`,
  `- Toplam süre: **${totalMs} ms**`,
  "",
  "| Soru | Beklenen | Seçilen | Skor | Sonuç |",
  "| --- | --- | --- | --- | --- |",
  ...lines,
  "",
].join("\n");

writeFileSync(new URL("../eval_report.md", import.meta.url), report, "utf8");
console.log(`Golden eval: ${pass}/${golden.length} (%${acc}) in ${totalMs} ms`);
assert.equal(pass, golden.length, "Golden eval tüm soruları geçmeli");
