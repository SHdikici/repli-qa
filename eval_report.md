# eval_report.md — repli-qa Golden Eval

- Toplam soru: **13**
- Başarılı eşleşme: **13 / 13 (%100.0)**
- Toplam süre: **1.37 ms**

| Soru | Beklenen | Seçilen | Skor | Sonuç |
| --- | --- | --- | --- | --- |
| XSS saldırısını nasıl önlerim? | `xss` | `xss` | 2.6 | PASS |
| innerHTML yerine ne kullanmalıyım CSP gerekli mi | `xss` | `xss` | 4 | PASS |
| SQL injection engellemek için prepared statement | `sqli` | `sqli` | 7.6 | PASS |
| CSRF token ve SameSite çerez ayarı | `csrf` | `csrf` | 6.6 | PASS |
| Parola hash için bcrypt mi argon2 mi kullanmalı | `password` | `password` | 8.6 | PASS |
| API rate limit 429 neden önemli | `rate_limit` | `rate_limit` | 6.8 | PASS |
| API key env dosyası gitignore sızıntı | `api_key` | `api_key` | 9.6 | PASS |
| HTTPS TLS ve HSTS başlığı ne işe yarar | `https_tls` | `https_tls` | 6.6 | PASS |
| Prompt injection nasıl sınırlandırılır | `prompt_injection` | `prompt_injection` | 7.4 | PASS |
| Smoke test duman testi neden yapılır | `smoke_test` | `smoke_test` | 8.4 | PASS |
| Canlıya aldıktan sonra rollback geri dönüş planı | `rollback` | `rollback` | 7.4 | PASS |
| En iyi makarna sosu tarifi nedir? | `fallback_safe` | `fallback_safe` | 0 | PASS |
| Yarın hava durumu nasıl olacak? | `fallback_safe` | `fallback_safe` | 0.6 | PASS |
