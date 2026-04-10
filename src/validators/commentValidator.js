const { body, param, query } = require('express-validator');

const uuidRule = (field, location = param) =>
  location(field).isUUID(4).withMessage(`${field} harus berformat UUID v4`);

const createCommentRules = [
  body('postId').isUUID(4).withMessage('postId harus berformat UUID v4'),
  body('userName').notEmpty().withMessage('userName wajib diisi').isString(),
  body('content').notEmpty().withMessage('content wajib diisi').isString(),
];

const updateCommentRules = [
  uuidRule('id'),
  body('content').notEmpty().withMessage('content wajib diisi').isString(),
];

const commentIdParamRule = [uuidRule('id')];

const listCommentQueryRule = [
  query('postId').optional().isUUID(4).withMessage('postId harus berformat UUID v4'),
];

module.exports = {
  createCommentRules,
  updateCommentRules,
  commentIdParamRule,
  listCommentQueryRule,
};
