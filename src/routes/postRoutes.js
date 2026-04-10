const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const {
  createPostRules,
  updatePostRules,
  postIdParamRule,
} = require('../validators/postValidator');
const { validateRequest } = require('../middlewares');

router.get('/', getAllPosts);
router.get('/:id', postIdParamRule, validateRequest, getPostById);
router.post('/', createPostRules, validateRequest, createPost);
router.put('/:id', updatePostRules, validateRequest, updatePost);
router.delete('/:id', postIdParamRule, validateRequest, deletePost);

module.exports = router;
