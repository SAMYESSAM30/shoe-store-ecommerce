# دليل Build و Run - Build and Run Guide

## ✅ تم إنجاز Build بنجاح!

تم عمل build للمشروع بالكامل:
- ✅ **Frontend:** تم البناء بنجاح في `frontend/dist`
- ✅ **Admin:** تم البناء بنجاح في `admin/dist`
- ✅ **Backend:** جاهز للتشغيل

## 🚀 طرق التشغيل

### الطريقة 1: استخدام Scripts (موصى بها)

```bash
# تشغيل كل شيء
./start.sh

# إيقاف كل شيء
./stop.sh
```

### الطريقة 2: التشغيل اليدوي

#### 1. تشغيل Backend:
```bash
cd backend
npm start
```
المنفذ: **http://localhost:5000**

#### 2. تشغيل Frontend (Preview):
```bash
cd frontend
npm run preview
```
المنفذ: **http://localhost:4173**

#### 3. تشغيل Admin (Preview):
```bash
cd admin
npm run preview
```
المنفذ: **http://localhost:4174**

### الطريقة 3: Development Mode

إذا كنت تريد التطوير مع Hot Reload:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - Admin
cd admin
npm run dev
```

## 📍 عناوين الوصول

بعد التشغيل، يمكنك الوصول إلى:

- **المتجر (Frontend):** http://localhost:4173
- **لوحة التحكم (Admin):** http://localhost:4174
- **API (Backend):** http://localhost:5000

## 🔑 بيانات تسجيل الدخول

### Admin Dashboard:
- **Email:** admin@shoestore.com
- **Password:** admin123

> ملاحظة: تأكد من تشغيل `node backend/seed.js` أولاً لإنشاء بيانات تجريبية.

## 📝 ملاحظات مهمة

1. **MongoDB:** تأكد من تشغيل MongoDB قبل تشغيل Backend
2. **المنافذ:** تأكد من أن المنافذ 5000, 4173, 4174 غير مستخدمة
3. **البيانات:** استخدم `node backend/seed.js` لملء قاعدة البيانات

## 🐛 استكشاف الأخطاء

### Backend لا يعمل:
- تحقق من أن MongoDB يعمل
- تحقق من ملف `.env` في مجلد `backend`
- تحقق من المنفذ 5000

### Frontend/Admin لا يعمل:
- تأكد من عمل build أولاً: `npm run build`
- تحقق من المنافذ 4173 و 4174

### مشاكل في الاتصال:
- تأكد من أن Backend يعمل على المنفذ 5000
- تحقق من إعدادات CORS في Backend

## 📊 حالة Build

- ✅ Frontend Build: مكتمل (370.59 kB)
- ✅ Admin Build: مكتمل (772.23 kB)
- ✅ Backend: جاهز للتشغيل

## 🎉 جاهز للاستخدام!

المشروع الآن جاهز للاستخدام. استمتع! 🚀

