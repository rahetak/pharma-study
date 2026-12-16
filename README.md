# مذاكرة صيدلة — Pharmacy Study

أداة مذاكرة لطلاب كليات الصيدلة: تسأل عن موضوع، تاخد شرح مبسط بالعربي مع المصطلح الإنجليزي، وكل جزء تحته اسم مصدره المفتوح. وتقدر تضيف الأجزاء في «مذكرتي» وترتّبها وتطبعها أو تنزّلها كملف.

A study tool for pharmacy students: ask a question, get a simplified Arabic explanation with the English term, with the open source named under every part. Save parts into a memo, reorder them, print or export.

## التشغيل / Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

موقع static بالكامل (مفيش سيرفر ولا قاعدة بيانات). Static site, no backend, no database.

## الهيكل / Structure

- `index.html` — الواجهة
- `styles.css` — التنسيق (RTL، موبايل أولًا)
- `app.js` — التوجيه، البحث، الأسئلة، الفلاش كاردز، المذكرة
- `data-curriculum.js` — هيكل الكورس (٥ سنوات / فصول / مواد)
- `data-year1.js`, `data-pharm.js`, `data-pharmcx.js`, `data-micro.js` — محتوى الموضوعات
- `sw.js`, `manifest.webmanifest`, `icons/` — PWA (يعمل أوفلاين بعد أول زيارة)

## المحتوى والمصادر / Content & sources

المحتوى ملخص بالعربي (إعادة صياغة) من مصادر مفتوحة مرخّصة، وكل موضوع فيه حقل `src` باسم المصدر ورابطه والقسم المستخدم:

- **StatPearls** — NCBI Bookshelf (CC BY 4.0)
- **OpenStax** — Anatomy and Physiology 2e, Microbiology, Organic Chemistry (CC BY 4.0)

هيكل المواد وأسماؤها الرسمية مأخوذة من لائحة كلية الصيدلة جامعة القاهرة (برنامج PharmD): <https://pharma.cu.edu.eg/English/PharmD_Mainstream/LoadTable.aspx>

قواعد المحتوى: مفيش معلومة طبية من غير مصدر مسمّى، ومفيش جرعات أو أرقام علاجية، والموقع للمذاكرة النظرية فقط.

## الرخصة / License

الكود برخصة **MIT** (شوف `LICENSE`). ملخصات المحتوى مبنية على المصادر المفتوحة المذكورة أعلاه، وتراخيصها (CC BY 4.0) محفوظة لأصحابها، وكل مصدر مذكور في الموقع مع رابط للنسخة الأصلية.
