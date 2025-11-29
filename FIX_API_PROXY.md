# إصلاح مشكلة 403 Forbidden في Admin Dashboard

## المشكلة
عند محاولة تسجيل الدخول في Admin Dashboard على `http://localhost:4174`، كان يظهر خطأ:
```
403 Forbidden
POST http://localhost:4174/api/auth/login
```

## السبب
- في **development mode** (`npm run dev`)، Vite proxy يعمل بشكل تلقائي ويوجه `/api` إلى `http://localhost:5000`
- في **production/preview mode** (`npm run preview`)، Vite proxy **لا يعمل**، لذلك axios كان يحاول الوصول إلى `/api/auth/login` على نفس المنفذ (4174) بدلاً من المنفذ 5000

## الحل
تم إضافة `axios.defaults.baseURL` في `main.jsx` لكل من frontend و admin:

```javascript
// Configure axios baseURL
const isProduction = import.meta.env.PROD
const isPreview = window.location.port === '4174' || window.location.port === '4173'
if (isProduction || isPreview) {
  axios.defaults.baseURL = 'http://localhost:5000'
}
```

هذا يضمن أن جميع طلبات axios في production/preview mode ستذهب مباشرة إلى Backend على المنفذ 5000.

## الملفات المعدلة
1. `admin/src/main.jsx` - إضافة baseURL لـ axios
2. `frontend/src/main.jsx` - إضافة baseURL لـ axios
3. `admin/vite.config.js` - إضافة preview proxy (لكن لا يعمل في Vite)
4. `frontend/vite.config.js` - إضافة preview proxy (لكن لا يعمل في Vite)

## التحقق من الحل
بعد إعادة build وتشغيل الخوادم:
1. ✅ Backend يعمل على `http://localhost:5000`
2. ✅ Frontend يعمل على `http://localhost:4173`
3. ✅ Admin يعمل على `http://localhost:4174`
4. ✅ جميع طلبات API من Admin/Frontend تذهب إلى Backend بشكل صحيح

## ملاحظات
- في **development mode** (`npm run dev`)، لا حاجة لـ baseURL لأن Vite proxy يعمل
- في **production mode** (`npm run preview` أو build حقيقي)، baseURL ضروري
- إذا قمت بتغيير منفذ Backend، تأكد من تحديث baseURL في `main.jsx`

## اختبار
جرب تسجيل الدخول في Admin Dashboard:
- Email: `admin@shoestore.com`
- Password: `admin123`

يجب أن يعمل الآن بدون خطأ 403! ✅

