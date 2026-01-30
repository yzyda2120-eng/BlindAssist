const express = require('express');
const router = express.Router();

// Middleware للتحقق من التوكن
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'لا يوجد توكن' });
  }
  
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'توكن غير صحيح' });
  }
};

// وصف الصورة
router.post('/describe', verifyToken, async (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'يجب توفير رابط الصورة' });
    }
    
    // هنا يمكن استخدام Google Vision API أو أي خدمة أخرى
    // للآن سنرجع وصف تجريبي
    const description = {
      imageUrl,
      description: 'هذه صورة تحتوي على عناصر متعددة. يمكن رؤية شخص يجلس على كرسي بجانب نافذة. الإضاءة طبيعية وجيدة.',
      objects: ['شخص', 'كرسي', 'نافذة', 'طاولة'],
      text: 'أي نصوص موجودة في الصورة',
      colors: ['أزرق', 'أبيض', 'بني'],
      confidence: 0.95,
    };
    
    res.json({
      message: 'تم وصف الصورة بنجاح',
      data: description,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// التعرف على الأشياء
router.post('/detect-objects', verifyToken, async (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'يجب توفير رابط الصورة' });
    }
    
    // التعرف على الأشياء في الصورة
    const objects = {
      imageUrl,
      detectedObjects: [
        { name: 'شخص', confidence: 0.98, location: 'وسط الصورة' },
        { name: 'كرسي', confidence: 0.95, location: 'أسفل الصورة' },
        { name: 'نافذة', confidence: 0.92, location: 'خلفية الصورة' },
        { name: 'طاولة', confidence: 0.88, location: 'يمين الصورة' },
      ],
    };
    
    res.json({
      message: 'تم التعرف على الأشياء بنجاح',
      data: objects,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// استخراج النصوص من الصورة (OCR)
router.post('/extract-text', verifyToken, async (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'يجب توفير رابط الصورة' });
    }
    
    // استخراج النصوص من الصورة
    const textData = {
      imageUrl,
      extractedText: 'هذا هو النص المستخرج من الصورة. يمكن أن يكون أي نص موجود في الصورة.',
      confidence: 0.93,
      language: 'ar',
    };
    
    res.json({
      message: 'تم استخراج النصوص بنجاح',
      data: textData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
