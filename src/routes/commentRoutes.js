const express = require('express');
const router = express.Router();
const {
  getAllComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
} = require('../controllers/commentController');
const {
  createCommentRules,
  updateCommentRules,
  commentIdParamRule,
  listCommentQueryRule,
} = require('../validators/commentValidator');
const { validateRequest } = require('../middlewares');

router.get('/', listCommentQueryRule, validateRequest, getAllComments);
router.get('/:id', commentIdParamRule, validateRequest, getCommentById);
router.post('/', createCommentRules, validateRequest, createComment);
router.put('/:id', updateCommentRules, validateRequest, updateComment);
router.delete('/:id', commentIdParamRule, validateRequest, deleteComment);

module.exports = router;
