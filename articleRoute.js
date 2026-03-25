const express = require('express');
const router = express.Router();
const articleCtrl = require('../controllers/articleController');

router.post('/', articleCtrl.createArticle);          // POST /api/articles [cite: 46]
router.get('/', articleCtrl.getAllArticles);           // GET /api/articles [cite: 53]
router.get('/:id', articleCtrl.getArticleById);        // GET /api/articles/{id} [cite: 57]
router.put('/:id', articleCtrl.updateArticle);         // PUT /api/articles/{id} [cite: 60]
router.delete('/:id', articleCtrl.deleteArticle);      // DELETE /api/articles/{id} [cite: 85]

module.exports = router;