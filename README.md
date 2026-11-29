# FreshCart – Next.js + TypeScript

مشروع متجر إلكتروني مبني باستخدام Next.js App Router وTypeScript وTailwind CSS.

## التشغيل

1. ثبّت Node.js (يفضل إصدار LTS).
2. افتح Terminal داخل مجلد المشروع.
3. ثبّت الحزم:

   ```bash
   npm install
   ```

4. انسخ `.env.example` إلى `.env.local` (أو أنشئ `.env.local`) واترك قيمة API كما هي:

   ```env
   NEXT_PUBLIC_API_URL=https://ecommerce.routemisr.com/api/v1
   ```

5. شغّل المشروع:

   ```bash
   npm run dev
   ```

6. افتح http://localhost:3000

## الموجود حاليًا

- Home page بتعرض منتجات من API.
- صفحة المنتجات `/products`.
- صفحة تفاصيل المنتج `/products/[id]`.
- صفحات Login وRegister مع validation مبدئي.
- Cart وWishlist بواجهات بداية.
- API services وReact Query provider.
- Types وcomponents وhooks وcontext مقسّمة حسب الـ structure.

## ملاحظات مهمة

- بعض خصائص الـ API مثل الدفع والطلبات تحتاج بيانات مستخدم وسلة صحيحة من الـ API. لا تعتبر واجهة Checkout الحالية عملية دفع مكتملة.
- لا يوجد token interceptor أو إعداد timeout إضافي.
- تسجيل الدخول والتسجيل متصلان بالـ API. حماية الصفحات وربط بيانات الحساب والسلة سيتم استكمالهما في مراحل التطوير.
- استخدم بيانات API الحقيقية؛ قد تختلف بعض خصائص الاستجابة، لذلك راجع الـ response عند أول تشغيل.

## Structure

```text
src/
  app/
    (main)/
    (auth)/
    layout.tsx
    globals.css
  components/
    common/
    layout/
    products/
  context/
  hooks/
  providers/
  services/
  types/
  utils/
```
