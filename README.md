# Chronicle · ZoZoPeak Color Edition

An independent color edition of [Chronicle](https://github.com/shadcnstore/shadcn-dashboard-landing-template) by ShadcnStore. It combines the original subscription analytics dashboard and its companion SaaS landing page, using black, white, and burgundy in both light and dark modes.

> **Demo data:** The numbers, organizations, and people in the dashboard are fictional. The screenshots are actual Chromium renders of this edition, not mockups. The ZoZoPeak footer is on the preview images only, not inside the interface.

| Screen | Light | Dark |
| --- | --- | --- |
| Dashboard | [![Chronicle dashboard in light mode](preview-dashboard-light.webp)](preview-dashboard-light.webp) | [![Chronicle dashboard in dark mode](preview-dashboard-dark.webp)](preview-dashboard-dark.webp) |
| Landing page | [![Chronicle landing page in light mode](preview-landing-light.webp)](preview-landing-light.webp) | [![Chronicle landing page in dark mode](preview-landing-dark.webp)](preview-landing-dark.webp) |

## What it does

- **Dashboard:** Explore sample recurring revenue, usage, retention, and subscriber activity. The original widgets, navigation, and CSV export are intact.
- **Landing page:** See the original product presentation, pricing sections, and calls to action on the same theme.
- **What changed:** Only the color tokens and swatches in `app/globals.css` and `config/theme.ts`, plus the corresponding test values. Layout, copy, typography, spacing, navigation, motion, and sample data are unchanged. The updated theme uses burgundy on light backgrounds and a lighter burgundy-family accent on dark backgrounds for contrast.

## Run locally

Requires Git, Node.js 24 (the version pinned by upstream), and pnpm.

```bash
git clone --branch zozopeak-monochrome-burgundy https://github.com/yazanzozopeak/design-chronicle.git
cd design-chronicle
pnpm install --frozen-lockfile
pnpm dev
```

Open [the dashboard](http://localhost:3000/) or [the landing page](http://localhost:3000/landing). Use the existing theme switcher to change modes. No API key, account, or database is required. Upstream demo imagery is served from the ShadcnStore CDN and needs network access.

```bash
pnpm test
pnpm build
pnpm typecheck
pnpm lint
```

Verification: 87 unit tests passed. The production build generated 35 pages. Chromium checked both pages in both modes for unchanged geometry, text, fonts, and animations; the dashboard chart, CSV export, and mobile landing page were also checked.

## Related ZoZoPeak projects | مشاريع ZoZoPeak المرتبطة

- [Button Evolution — CSS buttons and complete website templates](https://github.com/yazanzozopeak/button-evolution)
- [Signal — responsive portfolio template](https://github.com/yazanzozopeak/design-signal-public)
- [Public project directory | دليل جميع المشاريع العامة](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)

## Attribution and license

Based on [Chronicle by ShadcnStore](https://github.com/shadcnstore/shadcn-dashboard-landing-template/tree/89c1565641cf0ee75d3ce57592dc863b7bfb541f). The [original MIT license and copyright notice](LICENSE) are retained. The name Chronicle and credit to ShadcnStore are unchanged in the interface. This is an independent color adaptation, not an official ShadcnStore release.

**Contact:** For questions about this color edition, email [support@zozopeak.com](mailto:support@zozopeak.com).

---

<div dir="rtl">

# Chronicle · نسخة ألوان ZoZoPeak

نسخة مستقلة مبنية على [Chronicle الأصلي من ShadcnStore](https://github.com/shadcnstore/shadcn-dashboard-landing-template). فيها لوحة تحليلات الاشتراكات وصفحة الهبوط الأصلية، بألوان **الأسود والأبيض والعنّابي** في الوضعين الفاتح والداكن.

**الصور:** اللقطات الأربع بالأعلى مأخوذة فعلياً من التطبيق بعد تشغيله في Chromium. شارة ZoZoPeak موجودة أسفل صور المعاينة فقط، وليست جزءاً من الواجهة. الأرقام والشركات والأشخاص في اللوحة بيانات تجريبية غير حقيقية.

## شو بتعمل النسخة؟

- **لوحة التحكم:** بتعرض الإيراد الشهري المتكرر والاستخدام والاحتفاظ والعملاء ضمن بيانات تجريبية. التبويبات، الرسوم، القوائم وتصدير CSV ظلّوا شغّالين مثل الأصل.
- **صفحة الهبوط:** بتعرض نفس مقدّمة المنتج والأقسام والأسعار وأزرار الدعوة للإجراء، بنفس ترتيب التصميم الأصلي.
- **شو تغيّر؟** قيم الألوان وعينات الألوان فقط، مع تحديث الاختبارات لتطابقها. ما تغيّر الهيكل أو النص أو الخط أو المسافات أو التنقّل أو الحركة أو البيانات. العنّابي غامق بالوضع الفاتح وإله درجة أفتح بالوضع الداكن ليضل واضح.

## كيف تشغّلها؟

ثبّت Git وNode.js 24 وpnpm، ثم نفّذ أوامر قسم **Run locally** أعلاه: نزّل فرع العنّابي، ادخل للمجلد، ثبّت الحزم، وشغّل `pnpm dev`.

افتح [لوحة التحكم](http://localhost:3000/) أو [صفحة الهبوط](http://localhost:3000/landing). فيك تبدّل الوضع من زر الثيم الموجود أصلاً. ما بدها حساب ولا مفاتيح API ولا قاعدة بيانات. صور الديمو الأصلية مستضافة على CDN تبع ShadcnStore وبدها اتصال بالإنترنت.

## الاختبارات والترخيص

نجح **87 اختباراً**، وطلع البناء بـ**35 صفحة**. فحصنا الصفحتين بالوضعين الفاتح والداكن، وتحققنا من ثبات التصميم والنصوص والخطوط والحركة، ومن الرسم البياني وتصدير CSV وعرض صفحة الهبوط على الموبايل.

المصدر هو [Chronicle من ShadcnStore](https://github.com/shadcnstore/shadcn-dashboard-landing-template/tree/89c1565641cf0ee75d3ce57592dc863b7bfb541f). احتفظنا [بترخيص MIT الأصلي وإشعار الحقوق](LICENSE) وباسم Chronicle ونسبة التصميم لـShadcnStore داخل الواجهة. هاي نسخة ألوان مستقلة، مو إصدار رسمي من ShadcnStore.

**التواصل:** للاستفسارات عن نسخة الألوان، راسلنا على [support@zozopeak.com](mailto:support@zozopeak.com).

</div>
