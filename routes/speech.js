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

// تحويل النص إلى كلام (Text-to-Speech)
router.post('/text-to-speech', verifyToken, async (req, res) => {
  try {
    const { text, language = 'ar', rate = 1.0 } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'يجب توفير النص' });
    }
    
    // هنا يمكن استخدام Google Text-to-Speech API
    // للآن سنرجع بيانات تجريبية
    const audioData = {
      text,
      language,
      rate,
      audioUrl: 'https://example.com/audio/sample.mp3',
      duration: 5.2,
      format: 'mp3',
    };
    
    res.json({
      message: 'تم تحويل النص إلى كلام بنجاح',
      data: audioData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// تحويل الكلام إلى نص (Speech-to-Text)
router.post('/speech-to-text', verifyToken, async (req, res) => {
  try {
    const { audioUrl, language = 'ar' } = req.body;
    
    if (!audioUrl) {
      return res.status(400).json({ error: 'يجب توفير رابط الملف الصوتي' });
    }
    
    // هنا يمكن استخدام Google Speech-to-Text API
    // للآن سنرجع بيانات تجريبية
    const textData = {
      audioUrl,
      language,
      transcribedText: 'هذا هو النص المستخرج من الملف الصوتي',
      confidence: 0.92,
    };
    
    res.json({
      message: 'تم تحويل الكلام إلى نص بنجاح',
      data: textData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// قراءة الكلام (Speech Synthesis)
router.post('/synthesize', verifyToken, async (req, res) => {
  try {
    const { text, voice = 'female', language = 'ar' } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'يجب توفير النص' });
    }
    
    // توليد الكلام
    const synthesis = {
      text,
      voice,
      language,
      audioUrl: 'https://example.com/audio/synthesis.mp3',
      duration: text.split(' ').length * 0.5, // تقدير المدة
    };
    
    res.json({
      message: 'تم توليد الكلام بنجاح',
      data: synthesis,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
