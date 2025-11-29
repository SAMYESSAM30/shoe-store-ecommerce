# دليل الإعداد والتشغيل - Setup Guide

## المتطلبات الأساسية

- Node.js (v18 أو أحدث)
- MongoDB (محلي أو Atlas)
- npm أو yarn

## خطوات الإعداد

### 1. إعداد Backend

```bash
cd backend
npm install
```

أنشئ ملف `.env` في مجلد `backend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shoe-store
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=your_stripe_key_here
UPLOAD_PATH=./uploads
```

### 2. إعداد Frontend

```bash
cd frontend
npm install
```

### 3. إعداد Admin Dashboard

```bash
cd admin
npm install
```

### 4. تشغيل MongoDB

إذا كنت تستخدم MongoDB محلياً:

```bash
# على macOS
brew services start mongodb-community

# على Linux
sudo systemctl start mongod

# على Windows
# ابدأ MongoDB من Services
```

أو استخدم MongoDB Atlas (سحابي).

### 5. ملء قاعدة البيانات بالبيانات الأولية

```bash
cd backend
node seed.js
```

سيتم إنشاء:
- فئات المنتجات
- علامات تجارية
- منتجات نموذجية
- مستخدم إداري (admin@shoestore.com / admin123)

### 6. تشغيل التطبيقات

افتح 3 نوافذ terminal:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Admin:**
```bash
cd admin
npm run dev
```

## الوصول للتطبيقات

- **المتجر (Frontend):** http://localhost:3000
- **لوحة التحكم (Admin):** http://localhost:3001
- **API (Backend):** http://localhost:5000

## بيانات تسجيل الدخول الافتراضية

### Admin Dashboard:
- Email: `admin@shoestore.com`
- Password: `admin123`

## المميزات الرئيسية

### للمتسوقين:
✅ تصفح المنتجات مع فلاتر متقدمة
✅ بحث ذكي
✅ عرض تفصيلي للمنتجات
✅ سلة تسوق
✅ عملية شراء كاملة
✅ تتبع الطلبات
✅ ملف شخصي

### للإدارة:
✅ لوحة تحكم شاملة
✅ إدارة المنتجات
✅ إدارة الفئات والعلامات التجارية
✅ إدارة الطلبات
✅ إدارة المستخدمين
✅ تحليلات وإحصائيات
✅ رسوم بيانية

## ملاحظات مهمة

1. **الصور:** حالياً تستخدم placeholder images. يمكنك رفع صور حقيقية من خلال لوحة التحكم.

2. **الدفع:** تم إعداد نظام دفع تجريبي. لتفعيل الدفع الحقيقي، ستحتاج إلى:
   - Stripe Account
   - أو أي gateway دفع آخر
   - تحديث الكود في `backend/routes/orderRoutes.js`

3. **الأمان:** في الإنتاج، تأكد من:
   - تغيير `JWT_SECRET` إلى قيمة قوية
   - استخدام HTTPS
   - إعداد CORS بشكل صحيح
   - حماية ملفات الرفع

4. **قاعدة البيانات:** في الإنتاج، استخدم MongoDB Atlas أو أي خدمة قاعدة بيانات موثوقة.

## استكشاف الأخطاء

### MongoDB Connection Error
- تأكد من تشغيل MongoDB
- تحقق من `MONGODB_URI` في `.env`

### Port Already in Use
- غير المنفذ في `package.json` أو `vite.config.js`

### Module Not Found
- تأكد من تثبيت جميع الحزم: `npm install`

## الدعم

للمساعدة أو الاستفسارات، راجع ملف README.md الرئيسي.

