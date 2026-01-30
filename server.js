const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// تحميل متغيرات البيئة
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// اتصال قاعدة البيانات
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');
}).catch(err => {
  console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err);
});

// المسارات الأساسية
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'BlindAssist API is running',
    timestamp: new Date().toISOString(),
  });
});

// استيراد المسارات
const authRoutes = require('./routes/auth');
const imageRoutes = require('./routes/image');
const speechRoutes = require('./routes/speech');
const communityRoutes = require('./routes/community');

// استخدام المسارات
app.use('/api/auth', authRoutes);
app.use('/api/image', imageRoutes);
app.use('/api/speech', speechRoutes);
app.use('/api/community', communityRoutes);

// معالج الأخطاء
app.use((err, req, res, next) => {
  console.error('❌ خطأ:', err);
  res.status(err.status || 500).json({
    error: err.message || 'حدث خطأ في الخادم',
    status: err.status || 500,
  });
});

// بدء الخادم
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 BlindAssist API يعمل على http://localhost:${PORT}`);
  console.log(`📝 الصحة: http://localhost:${PORT}/api/health`);
});
