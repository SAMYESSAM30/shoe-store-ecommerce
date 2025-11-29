# تغيير منفذ Backend من 5000 إلى 5001

## المشكلة
المنفذ 5000 كان مستخدماً من قبل خدمة Apple AirTunes على macOS، مما منع Backend من العمل.

## الحل
تم تغيير منفذ Backend من **5000** إلى **5001**.

## الملفات التي تم تحديثها:

1. **backend/server.js** - تغيير PORT الافتراضي إلى 5001
2. **backend/.env** - تغيير PORT=5001
3. **admin/src/main.jsx** - تحديث baseURL إلى http://localhost:5001
4. **frontend/src/main.jsx** - تحديث baseURL إلى http://localhost:5001
5. **admin/vite.config.js** - تحديث proxy target إلى http://localhost:5001
6. **frontend/vite.config.js** - تحديث proxy target إلى http://localhost:5001
7. **backend/server.js** - تحديث CORS origins
8. **start.sh** - تحديث المنفذ في الرسائل
9. **stop.sh** - تحديث المنفذ في kill commands

## المنافذ الجديدة:

- **Backend API:** http://localhost:5001 ✅
- **Frontend Store:** http://localhost:4173 ✅
- **Admin Dashboard:** http://localhost:4174 ✅

## التحقق من الحل:

```bash
# اختبار Backend
curl http://localhost:5001/api/health

# اختبار Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shoestore.com","password":"admin123"}'
```

## ملاحظة:
إذا كنت تستخدم MongoDB Atlas أو أي إعدادات أخرى، تأكد من تحديث أي إشارات إلى المنفذ 5000 في ملفات الإعداد.

✅ **المشكلة محلولة!**

