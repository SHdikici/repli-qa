# SPEC — repli-qa (YZM301 Ödev 8)

## Amaç
"Üretme, Seç!" yaklaşımıyla, kullanıcının web güvenliği ve yazılım testi sorularını anında üretim yapan bir LLM yerine **hazır ve doğrulanmış bir katalogdan** (`catalog.json`) deterministik Hibrit Yönlendirici ile seçip yanıtlayan uygulama.

## Yönlendirme (Routing) Katmanı
1. Metin normalizasyonu (küçük harf, Türkçe karakter sadeleştirme, noktalama temizleme).
2. Ağırlıklı anahtar kelime + tam ifade eşleşmesi.
3. Güven eşiği (`MIN_SCORE = 2.0`): altındaki veya kapsam dışı sorularda **güvenli fallback** kaydı döndürülür; uydurma yanıt üretilmez.

## Test ve Eval
- `tests/golden_eval.json`: 12 etiketli soru (10 kapsam içi + 2 kapsam dışı fallback).
- `node tests/eval.mjs`: Doğruluk, fallback isabeti ve ortalama gecikmeyi ölçer.
