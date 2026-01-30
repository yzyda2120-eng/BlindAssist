# BlindAssist - تطبيق مساعد للمكفوفين 👨‍🦯

تطبيق متكامل يهدف إلى مساعدة المكفوفين وضعاف البصر على استخدام التكنولوجيا بسهولة وفعالية.

## 🎯 الأهداف

1. **API للخدمات الأساسية** - توفير خدمات ذكية للمكفوفين
2. **تطبيق أندرويد** - واجهة سهلة الاستخدام مع دعم TalkBack
3. **مجتمع تواصل** - منصة اجتماعية للمكفوفين

## 🚀 الميزات

### المرحلة الأولى: API
- ✅ وصف الصور باستخدام الذكاء الاصطناعي
- ✅ تحويل النص إلى كلام (Text-to-Speech)
- ✅ تحويل الكلام إلى نص (Speech-to-Text)
- ✅ التعرف على الأشياء في الصور
- ✅ استخراج النصوص من الصور (OCR)
- ✅ نظام المصادقة والتسجيل

### المرحلة الثانية: تطبيق الأندرويد (قريباً)
- تطبيق أندرويد متكامل
- دعم كامل لـ TalkBack
- واجهة سهلة الاستخدام

### المرحلة الثالثة: مجتمع التواصل (قريباً)
- منصة اجتماعية
- غرف دردشة صوتية
- مشاركة التجارب والنصائح

## 📋 المتطلبات

- Node.js >= 14
- MongoDB
- npm أو yarn

## 🔧 التثبيت

```bash
# استنساخ المشروع
git clone https://github.com/yourusername/BlindAssist.git
cd BlindAssist

# تثبيت المكتبات
npm install

# إنشاء ملف .env
cp .env.example .env

# تحديث متغيرات البيئة
# ثم قم بتشغيل الخادم
npm start
```

## 📚 API Endpoints

### المصادقة
- `POST /api/auth/register` - التسجيل
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/me` - الحصول على بيانات المستخدم
- `PUT /api/auth/profile` - تحديث البيانات
- `POST /api/auth/logout` - تسجيل الخروج

### معالجة الصور
- `POST /api/image/describe` - وصف الصورة
- `POST /api/image/detect-objects` - التعرف على الأشياء
- `POST /api/image/extract-text` - استخراج النصوص

### معالجة الكلام
- `POST /api/speech/text-to-speech` - تحويل النص إلى كلام
- `POST /api/speech/speech-to-text` - تحويل الكلام إلى نص
- `POST /api/speech/synthesize` - توليد الكلام

### المجتمع
- `GET /api/community/users` - قائمة المستخدمين
- `POST /api/community/posts` - إنشاء منشور
- `GET /api/community/posts` - الحصول على المنشورات
- `POST /api/community/posts/:postId/comments` - إضافة تعليق
- `GET /api/community/posts/:postId/comments` - الحصول على التعليقات
- `POST /api/community/posts/:postId/like` - الإعجاب بمنشور

## 🔐 المصادقة

جميع الطلبات (ما عدا التسجيل وتسجيل الدخول) تتطلب توكن في رأس الطلب:

```
Authorization: Bearer YOUR_TOKEN_HERE
```

## 📝 أمثلة الاستخدام

### التسجيل
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "أحمد محمد",
    "email": "ahmed@example.com",
    "password": "password123",
    "phone": "+966501234567"
  }'
```

### تسجيل الدخول
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "password123"
  }'
```

### وصف الصورة
```bash
curl -X POST http://localhost:5000/api/image/describe \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "imageUrl": "https://example.com/image.jpg"
  }'
```

## 🧪 الاختبار

```bash
# تشغيل الخادم في وضع التطوير
npm run dev
```

ثم قم بزيارة: `http://localhost:5000/api/health`

## 📱 تطبيق الأندرويد

سيتم نشر تطبيق الأندرويد قريباً. تابع المشروع للحصول على التحديثات!

## 🤝 المساهمة

نرحب بمساهماتك! يرجى:

1. عمل Fork للمشروع
2. إنشاء فرع جديد (`git checkout -b feature/AmazingFeature`)
3. الالتزام بالتغييرات (`git commit -m 'Add some AmazingFeature'`)
4. دفع الفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

## 📞 التواصل

- البريد الإلكتروني: info@blindassist.com
- الموقع: https://blindassist.com
- GitHub: https://github.com/blindassist

## 🙏 شكر خاص

شكراً لجميع المساهمين والمستخدمين الذين يساعدوننا على تحسين هذا المشروع!

---

**ملاحظة**: هذا المشروع لا يزال قيد التطوير. نرحب بملاحظاتك واقتراحاتك!
