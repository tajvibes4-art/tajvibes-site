Taj Vibes — Netlify + Netlify CMS ready static site

هذا المشروع يحوي نسخة بسيطة لموقع Taj Vibes مع لوحة تحكم Netlify CMS لإدارة الأخبار.

المحتويات:
- index.html, about.html, events.html, news.html, contact.html
- styles.css, script.js
- admin/ (Netlify CMS files)
- content/news.json (ملف الأخبار الذي سيحرره الـ CMS)
- netlify.toml

خطوات النشر على Netlify (مفصّلة):

1) إنشاء مستودع GitHub:
   - سجل دخولك في GitHub وأنشئ Repo جديد باسم مثل `tajvibes-site`.
   - ادفع (push) كل ملفات المشروع إلى الفرع `main`.

2) ربط Repo بـ Netlify:
   - سجل دخولك إلى https://app.netlify.com/ وانشئ موقع جديد "New site from Git".
   - اختر Git provider (GitHub) ثم Repo.
   - اضغط Deploy site.

3) تفعيل Netlify Identity وGit Gateway (للوحة CMS):
   - في لوحة تحكم Netlify: Site settings → Identity → Enable Identity.
   - بعد تفعيل Identity: Settings and usage → Services → Enable Git Gateway.

4) دعوة المستخدمين للـ CMS:
   - داخل Identity، ادخل تبويب Invite users وأرسل دعوة لعنوان ايميلك.
   - افتح الرابط الموجود في الايميل وسجل.

5) الوصول للوحة التحكم:
   - افتح https://YOUR_NETLIFY_SITE.netlify.app/admin
   - سجّل دخولك عبر Identity، ستظهر واجهة Netlify CMS.
   - الروح إلى Collection "الأخبار" وعدل content/news.json أو اضف منشورات جديدة.

6) الملاحظات:
   - كل تعديل من خلال /admin سيقوم بعمل commit إلى repo عبر Git Gateway.
   - Netlify سيعيد نشر الموقع تلقائياً.

للمساعدة في رفع المشروع أو ربطه بخدمة Netlify، أقدر أعمل معاك خطوة بخطوة.
