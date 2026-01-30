const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Middleware للتحقق من التوكن
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'لا يوجد توكن' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'توكن غير صحيح' });
  }
};

// التسجيل
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    
    // التحقق من وجود المستخدم
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'البريد الإلكتروني مستخدم بالفعل' });
    }
    
    // إنشاء مستخدم جديد
    const user = new User({
      name,
      email,
      password,
      phone,
    });
    
    await user.save();
    
    // إنشاء توكن
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      message: 'تم التسجيل بنجاح',
      user: user.toJSON(),
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// تسجيل الدخول
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // البحث عن المستخدم
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });
    }
    
    // التحقق من كلمة المرور
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });
    }
    
    // إنشاء توكن
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      message: 'تم تسجيل الدخول بنجاح',
      user: user.toJSON(),
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// الحصول على بيانات المستخدم الحالي
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'المستخدم غير موجود' });
    }
    
    res.json(user.toJSON());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// تحديث بيانات المستخدم
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, phone, bio, preferences } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        phone,
        bio,
        preferences,
        updatedAt: new Date(),
      },
      { new: true }
    );
    
    res.json({
      message: 'تم تحديث البيانات بنجاح',
      user: user.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// تسجيل الخروج
router.post('/logout', verifyToken, (req, res) => {
  // في التطبيقات الحقيقية، قد تحتاج إلى إضافة التوكن إلى قائمة سوداء
  res.json({ message: 'تم تسجيل الخروج بنجاح' });
});

module.exports = router;
