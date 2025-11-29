# متجر الأحذية الإلكتروني - Shoe Store E-Commerce

## نظرة عامة
متجر إلكتروني متكامل لبيع الأحذية مع جميع الفئات والعلامات التجارية، مصمم خصيصاً للسوق المصري.

## المميزات الرئيسية

### للمتسوقين:
- ✅ تصفح جميع الفئات والعلامات التجارية
- ✅ بحث متقدم ومتكامل
- ✅ عرض تفصيلي للمنتجات مع صور متعددة
- ✅ سلة تسوق ذكية
- ✅ عملية شراء سلسة
- ✅ دفع إلكتروني آمن
- ✅ تصميم حديث مع أنيميشن جذاب

### للإدارة:
- ✅ Dashboard كامل لإدارة الموقع
- ✅ إدارة المنتجات، الفئات، العلامات التجارية
- ✅ إدارة الطلبات والمستخدمين
- ✅ تحليلات وإحصائيات شاملة
- ✅ واجهة واضحة وسلسة

## التقنيات المستخدمة

### Backend:
- Node.js + Express
- MongoDB
- JWT Authentication
- Multer (لرفع الصور)

### Frontend:
- React + Vite
- Tailwind CSS
- Framer Motion (للأنيميشن)
- React Router
- Axios

### Admin Dashboard:
- React
- Recharts (للرسوم البيانية)
- Tailwind CSS

## البنية الأساسية

```
shoe-store/
├── backend/          # Backend API
├── frontend/         # متجر العملاء
├── admin/            # Dashboard الإدارة
└── README.md
```

## التثبيت والتشغيل

### Backend:
```bash
cd backend
npm install
npm run dev
```

### Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Admin:
```bash
cd admin
npm install
npm run dev
```

## المميزات التنافسية للسوق المصري

1. دعم اللغة العربية بالكامل
2. أسعار تنافسية
3. توصيل سريع
4. دعم العملاء المحلي
5. طرق دفع متعددة (فيزا، ماستركارد، محفظة إلكترونية)
6. عروض وخصومات مستمرة
7. واجهة مستخدم حديثة مع أنيميشن جذاب
8. نظام بحث متقدم
9. إدارة كاملة من لوحة تحكم واحدة

## البنية التفصيلية للمشروع

### Backend API Endpoints:

- **Products:** `/api/products` - إدارة المنتجات
- **Categories:** `/api/categories` - إدارة الفئات
- **Brands:** `/api/brands` - إدارة العلامات التجارية
- **Orders:** `/api/orders` - إدارة الطلبات
- **Users:** `/api/users` - إدارة المستخدمين
- **Auth:** `/api/auth` - المصادقة والتسجيل
- **Upload:** `/api/upload` - رفع الصور
- **Analytics:** `/api/analytics` - التحليلات والإحصائيات

### Frontend Pages:

- **Home:** الصفحة الرئيسية مع المنتجات المميزة
- **Products:** صفحة المنتجات مع فلاتر متقدمة
- **Product Detail:** صفحة تفاصيل المنتج
- **Cart:** سلة التسوق
- **Checkout:** إتمام عملية الشراء
- **Login/Register:** تسجيل الدخول والتسجيل
- **Profile:** الملف الشخصي
- **Orders:** طلبات المستخدم

### Admin Dashboard Pages:

- **Dashboard:** لوحة التحكم الرئيسية مع الإحصائيات
- **Products:** إدارة المنتجات
- **Categories:** إدارة الفئات
- **Brands:** إدارة العلامات التجارية
- **Orders:** إدارة الطلبات
- **Users:** إدارة المستخدمين

## البدء السريع

راجع ملف [SETUP.md](./SETUP.md) للحصول على دليل الإعداد التفصيلي.

## المميزات التقنية

### الأمان:
- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Admin Authorization

### الأداء:
- MongoDB Indexing
- Image Optimization
- Lazy Loading
- Responsive Design

### تجربة المستخدم:
- Framer Motion Animations
- Responsive Design
- RTL Support (Arabic)
- Toast Notifications
- Loading States

## التطوير المستقبلي

- [ ] تكامل مع Stripe/PayPal للدفع
- [ ] نظام تقييمات وتعليقات
- [ ] نظام إشعارات
- [ ] تطبيق موبايل
- [ ] نظام توصيات ذكي
- [ ] برنامج ولاء العملاء
- [ ] تكامل مع خدمات الشحن

## المساهمة

هذا مشروع مفتوح المصدر. نرحب بجميع المساهمات!

## الترخيص

MIT License

