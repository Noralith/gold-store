# انتشار دموی Gold Store

[صفحهٔ اصلی](https://noralith.github.io/gold-store/) · [فروشگاه](https://noralith.github.io/gold-store/#/shop) · [محصول نمونه](https://noralith.github.io/gold-store/#/product/sample-earrings)

## انتشار و به‌روزرسانی

در تنظیمات Pages مخزن `Noralith/gold-store` منبع انتشار GitHub Actions است.
هر Push به `main` گردش‌کار [Deploy Gold Store to Pages](https://github.com/Noralith/gold-store/actions/workflows/deploy.yml) را اجرا می‌کند.
برای انتشار مجدد همان نسخه، در Actions گزینهٔ Run workflow را روی `main` انتخاب کنید.

کار Build روی Ubuntu با Node.js 24 و کش npm به‌ترتیب `npm ci`، `npm run lint` و `npm run build` را اجرا می‌کند.
فقط محتوای `dist` به‌صورت Pages artifact بارگذاری می‌شود. در صورت شکست هر مرحله، کار Deploy اجرا نمی‌شود.
خواندن مخزن به Build و مجوزهای نوشتن Pages و دریافت توکن OIDC به Deploy محدود شده‌اند.
خروجی Build را در Git ثبت نکنید.

## مسیرها و محدودیت‌ها

- در توسعه، `npm run dev` با BrowserRouter از ریشه و مسیرهایی مانند `/shop` استفاده می‌کند.
- در Production، مسیر پایهٔ Vite برابر `/gold-store/` است. مسیر تصویرها از `import.meta.env.BASE_URL` ساخته می‌شود.
- Pages بازنویسی همهٔ مسیرها به فایل ورودی SPA را پشتیبانی نمی‌کند. HashRouter مسیر و فیلترها را پس از `#` نگه می‌دارد. با Refresh مرورگر فقط `/gold-store/` را از سرور می‌خواهد. برای اشتراک‌گذاری، آدرس کامل همراه `#` را کپی کنید.
- برای بررسی محلی پس از Build، `npm run preview` را اجرا و مسیر `/gold-store/` را باز کنید.
- میزبانی ایستا است. ورود، سفارش و پرداخت نمایشی‌اند و داده‌های مرورگر به دستگاه دیگری منتقل نمی‌شوند. از اطلاعات واقعی استفاده نکنید.

## تغییرات و کنترل کیفیت

کامیت انتشار [56340b9](https://github.com/Noralith/gold-store/commit/56340b997cebe9b43dc5860835de078042d8335e) بر پایهٔ نسخهٔ بازآرایی‌شدهٔ `e5ed019` ساخته شد.
تغییر ثبت‌نشدهٔ چیدمان Hero و فایل شخصی وارد انتشار نشدند.

- پیکربندی و مستندات در `.github/workflows/deploy.yml`، `vite.config.js`، `src/main.jsx`، `README.md` و `docs/DEPLOYMENT.md`
- مسیر تصاویر در `src/components/home/{Benefits,BrandIntroduction,Hero}.jsx`، `src/components/layout/{Footer,Header}.jsx` و `src/pages/{FaqPage,LoginPage}.jsx`
- مسیر داده‌های تصویری در `src/data/{about,blog,contact,home,productDetail,shopCatalog,sizeGuide,websiteGuide}.js`

نصب تمیز، Lint و Build محلی موفق بودند. ۱۴۵ فایل عمومی بدون تغییر کپی شدند و CSS با نسخهٔ مبنا یکسان بود.
در Edge محلی، ۱۴ سناریوی تعاملی و ۵۰ بررسی مسیر و Refresh در عرض‌های ۳۹۰، ۷۶۸ و ۱۴۴۰ پیکسل انجام شد.

## نتیجهٔ آزمون عمومی

[انتشار اولیه](https://github.com/Noralith/gold-store/actions/runs/52771663631) موفق بود.
مرورگر برای آیکون پیش‌فرض تب از ریشهٔ دامنه پاسخ ۴۰۴ دریافت کرد.
در [آخرین کامیت کد سایت، 76d2878](https://github.com/Noralith/gold-store/commit/76d28783e98a5921f4769813de80b1b030f877db) یک آیکون خالی در `index.html` تعریف شد.
[انتشار اصلاحیه](https://github.com/Noralith/gold-store/actions/runs/52772081540) و بازآزمایی آن موفق بود.
شناسهٔ کامیت مستندات با `git log -1 -- docs/DEPLOYMENT.md` در دسترس است.

- صفحهٔ اصلی، JS و CSS بدون ورود به GitHub پاسخ ۲۰۰ دادند. هر ۱۴۵ مسیر تصویر در بررسی HEAD پاسخ ۲۰۰ با نوع محتوای تصویری داشتند.
- در نسخهٔ آنلاین ۳۰ حالت مسیریابی دسکتاپ و ۱۰ حالت در هر یک از اندازه‌های موبایل و تبلت با Refresh و بارگذاری عادی آزمایش شد. خطای JavaScript یا ۴۰۴ شبکه در این اجرا ثبت نشد. مسیر ناشناخته صفحهٔ ۴۰۴ خود برنامه را نمایش داد.
- آزمون جداگانهٔ بارگیری اجباری همهٔ تصاویر در صفحهٔ «دربارهٔ ما» کامل نشد. پاسخ HEAD به‌تنهایی نمایش تک‌تک تصاویر را تضمین نمی‌کند.
- تصاویر Hero و محصولات، مگامنو، منوی موبایل، سبد، ورود و حساب دمو، آدرس، علاقه‌مندی، ثبت نظر، اعتبارسنجی فرم تماس، گالری، گردش سفارش و هر دو نتیجهٔ پرداخت دمو آزمایش شدند.
- فیلتر `#/shop?inStock=1` پس از Refresh فعال ماند. آزمون پرسش‌های متداول با انتظار برای آماده‌شدن محتوای Lazy و سپس Back و Forward موفق شد. حرکت اسکرول و حالت کاهش حرکت هم بررسی شدند.
- از ۹ مقایسهٔ تصویر صفحهٔ اصلی، فروشگاه و محصول با نسخهٔ ثبت‌شدهٔ اولیه، ۸ مورد دقیقاً مطابق بودند. در صفحهٔ اصلی تبلت، ۱۲۵ پیکسل از ۷۸۶٬۴۳۲ پیکسل در محدودهٔ تصاویر دسته‌بندی تفاوت داشتند. تغییر چیدمان مشاهده نشد.
