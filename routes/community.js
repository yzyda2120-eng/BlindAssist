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

// الحصول على قائمة المستخدمين
router.get('/users', verifyToken, async (req, res) => {
  try {
    // هنا يمكن الحصول على قائمة المستخدمين من قاعدة البيانات
    const users = [
      { id: 1, name: 'أحمد محمد', bio: 'معلم برمجة' },
      { id: 2, name: 'فاطمة علي', bio: 'طالبة جامعية' },
      { id: 3, name: 'محمود حسن', bio: 'مهندس برمجيات' },
    ];
    
    res.json({
      message: 'تم الحصول على قائمة المستخدمين بنجاح',
      data: users,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// إنشاء منشور جديد
router.post('/posts', verifyToken, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'يجب توفير العنوان والمحتوى' });
    }
    
    // إنشاء منشور جديد
    const post = {
      id: Date.now(),
      userId: req.userId,
      title,
      content,
      tags: tags || [],
      createdAt: new Date(),
      likes: 0,
      comments: 0,
    };
    
    res.status(201).json({
      message: 'تم إنشاء المنشور بنجاح',
      data: post,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// الحصول على المنشورات
router.get('/posts', verifyToken, async (req, res) => {
  try {
    const posts = [
      {
        id: 1,
        userId: 1,
        userName: 'أحمد محمد',
        title: 'نصائح للتعامل مع التطبيقات الجديدة',
        content: 'إليك بعض النصائح المفيدة للتعامل مع التطبيقات الجديدة...',
        tags: ['نصائح', 'تطبيقات'],
        createdAt: new Date(),
        likes: 15,
        comments: 3,
      },
      {
        id: 2,
        userId: 2,
        userName: 'فاطمة علي',
        title: 'تجربتي مع تطبيق جديد',
        content: 'اليوم جربت تطبيق جديد وكان رائع جداً...',
        tags: ['تجارب', 'تطبيقات'],
        createdAt: new Date(),
        likes: 8,
        comments: 2,
      },
    ];
    
    res.json({
      message: 'تم الحصول على المنشورات بنجاح',
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// إضافة تعليق على منشور
router.post('/posts/:postId/comments', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'يجب توفير محتوى التعليق' });
    }
    
    const comment = {
      id: Date.now(),
      postId,
      userId: req.userId,
      content,
      createdAt: new Date(),
      likes: 0,
    };
    
    res.status(201).json({
      message: 'تم إضافة التعليق بنجاح',
      data: comment,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// الحصول على التعليقات على منشور
router.get('/posts/:postId/comments', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    
    const comments = [
      {
        id: 1,
        postId,
        userId: 2,
        userName: 'فاطمة علي',
        content: 'شكراً على هذه النصائح المفيدة!',
        createdAt: new Date(),
        likes: 3,
      },
      {
        id: 2,
        postId,
        userId: 3,
        userName: 'محمود حسن',
        content: 'أتفق معك تماماً، هذه النصائح مهمة جداً',
        createdAt: new Date(),
        likes: 2,
      },
    ];
    
    res.json({
      message: 'تم الحصول على التعليقات بنجاح',
      data: comments,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// الإعجاب بمنشور
router.post('/posts/:postId/like', verifyToken, async (req, res) => {
  try {
    const { postId } = req.params;
    
    res.json({
      message: 'تم الإعجاب بالمنشور بنجاح',
      data: { postId, liked: true },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
