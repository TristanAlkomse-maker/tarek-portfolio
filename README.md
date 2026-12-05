# Tarek Mukhtar: Portfolio

Bilingual (English / العربية) portfolio for **Tarek Mukhtar**, Full-Stack Developer.
Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · next-intl v4 · motion · react-hook-form + zod.

---

## English

### Run locally

```bash
npm install
npm run dev          # http://localhost:3100
npm run build && npm start   # production build on port 3100
```

Other scripts:

| Script | What it does |
|---|---|
| `npm run typecheck` | `tsc --noEmit` |
| `npm run images` | Converts raw PNG/JPG assets from `../portfolio-assets` to WebP in `public/images` |
| `npm run qa` | Full-page screenshots of key pages (1440 / 390, dark / light) into `qa/` (server must be running) |
| `node scripts/a11y.mjs` | axe-core WCAG 2.1 AA check on key pages (server must be running) |
| `node scripts/check-messages.mjs` | Verifies `messages/en.json` and `messages/ar.json` have identical keys |

### Where content lives

| What | File |
|---|---|
| Name, title, email, GitHub, WhatsApp, LinkedIn, CV, availability | `src/config/profile.ts` |
| About statistics (hidden while `null`) | `src/config/stats.ts` |
| Projects and case studies (EN + AR) | `src/data/projects.ts` |
| Home "Selected Work" composition | `homeShowcase` in `src/data/projects.ts` |
| Technologies | `src/data/technologies.ts` |
| Expertise areas → related tech and filter | `src/data/expertise.ts` |
| All interface copy (sections, services, philosophy, process, form) | `messages/en.json`, `messages/ar.json` |
| Fonts (local, no network) | `src/fonts/` + `src/lib/fonts.ts` |
| Design tokens (colors, radii) | `src/app/globals.css` |

Set any link in `profile.ts` to `null` to hide it everywhere. Empty case-study fields are simply not rendered.

### Add a project in 3 steps

1. **Images**: put PNG originals in `../portfolio-assets/projects/<slug>/`, add lines for them in `scripts/convert-images.mjs`, run `npm run images`. Desktop captures: 1440×900. Mobile: 390-wide @2x/@3x.
2. **Data**: copy an entry in `src/data/projects.ts`, give it a new `id` and `slug`, fill `title`, `description`, `caseStudy` in both languages, `category`, `technologies`, `visibility` (`public | private | concept`), `status`, links, and `coverImage` + `gallery`. With no screenshots, use `coverType: 'typographic'`.
3. **Check**: `npm run typecheck && npm run build`. The page `/en/projects/<slug>` and `/ar/projects/<slug>` are generated automatically, along with the sitemap entry.

### Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js, no extra settings).
2. Add the environment variables below in *Project → Settings → Environment Variables*.
3. Deploy. Without `NEXT_PUBLIC_SITE_URL`, the Vercel production domain is used for canonical URLs.

### Environment variables

See `.env.example`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public base URL for canonical, hreflang, sitemap, OG |
| `RESEND_API_KEY` | Resend API key (server only, never sent to the browser) |
| `CONTACT_TO_EMAIL` | Where inquiries are delivered (comma-separated allowed) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |

If the Resend variables are missing, `POST /api/contact` returns **503** and the form shows an honest error with a direct email link. A success message only appears after Resend returns 2xx. Spam protection: honeypot field, minimum 3 s fill time and an in-memory rate limit (5 per 10 min per IP).

---

## العربية

### التشغيل محلياً

```bash
npm install
npm run dev          # http://localhost:3100
npm run build && npm start   # نسخة الإنتاج على المنفذ 3100
```

### أين يوجد المحتوى؟

- البيانات الشخصية (الاسم، البريد، GitHub، واتساب، LinkedIn، السيرة الذاتية، حالة التوفر): `src/config/profile.ts`
- الإحصائيات (مخفية ما دامت قيمها `null`): `src/config/stats.ts`
- المشاريع ودراسات الحالة بالعربية والإنجليزية: `src/data/projects.ts`
- التقنيات: `src/data/technologies.ts`
- نصوص الواجهة كلها: `messages/ar.json` و`messages/en.json`

لإخفاء أي رابط اجعل قيمته `null` في `profile.ts`. الحقول الفارغة في دراسة الحالة لا تظهر في الصفحة.

### إضافة مشروع في 3 خطوات

1. **الصور**: ضع الصور الأصلية (PNG) في `../portfolio-assets/projects/<slug>/`، وأضفها إلى `scripts/convert-images.mjs`، ثم شغّل `npm run images`.
2. **البيانات**: انسخ مشروعاً موجوداً في `src/data/projects.ts`، وغيّر `id` و`slug`، واملأ العنوان والوصف ودراسة الحالة باللغتين، والتصنيف والتقنيات ونوع المشروع (`public | private | concept`) والحالة والروابط والصور. إن لم تتوفر صور فاستخدم `coverType: 'typographic'`.
3. **التحقق**: `npm run typecheck && npm run build`. تُنشأ صفحتا المشروع بالعربية والإنجليزية تلقائياً.

### النشر على Vercel

1. ارفع المستودع إلى GitHub واستورده في Vercel (الإعداد الافتراضي Next.js).
2. أضف متغيرات البيئة من `.env.example` في إعدادات المشروع.
3. انشر الموقع.

### متغيرات البيئة

- `NEXT_PUBLIC_SITE_URL`: رابط الموقع النهائي.
- `RESEND_API_KEY`: مفتاح خدمة Resend (يبقى في الخادم فقط).
- `CONTACT_TO_EMAIL`: البريد الذي تصل إليه الرسائل.
- `CONTACT_FROM_EMAIL`: عنوان المرسل على نطاق موثّق في Resend.

إذا لم تُضبط متغيرات Resend، يعرض النموذج رسالة صريحة بأن الرسالة لم تُرسل، مع رابط للمراسلة المباشرة. لا تظهر رسالة النجاح إلا بعد تأكيد Resend.

راجع `TODO-CONTENT.md` لمعرفة المحتوى المطلوب من طارق.
