Yazılım Gerçekleme ve Test dersinde hocamız Dr. Öğr. Üyesi Nurettin Şenyer'in verdiği sekizinci ödev (repli-qa) için, soru anında serbest metin üretmek yerine doğrulanmış katalogdan seçim yapan bir karar yönlendiricisi geliştirdim.

Uygulama web güvenliği ve yazılım testi konularında 10 doğrulanmış kayıt içeriyor. Gelen soru Türkçe karakter normalizasyonundan geçirilip anahtar kelime ve başlık puanlamasıyla eşleştiriliyor; güven eşiğinin altındaki veya kapsam dışı sorularda uydurma yanıt yerine güvenli fallback döndürülüyor.

Doğrulama için 13 etiketli sorudan oluşan tests/golden_eval.json hazırlandı ve node tests/eval.mjs çalıştırıldı: 13/13 doğru yönlendirme (%100, kapsam dışı iki soru güvenli fallback olarak yakalandı). Sonuçlar eval_report.md içinde yer alıyor.

Projeyi Antigravity ile geliştirdim.

Tanıtım videosu: https://youtube.com/shorts/RFYhp1PIoMY
Kaynak kod: https://github.com/SHdikici/repli-qa
Canlı demo: https://repli-qa-shdikici.vercel.app
