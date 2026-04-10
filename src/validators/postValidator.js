const { body, param, query } = require('express-validator');

const uuidRule = (field) =>
  param(field).isUUID(4).withMessage(`${field} harus berformat UUID v4`);

const createPostRules = [
  body('title').notEmpty().withMessage('title wajib diisi').isString(),
  body('content').notEmpty().withMessage('content wajib diisi').isString(),
  body('username').notEmpty().withMessage('username wajib diisi').isString(),
];

const updatePostRules = [
  uuidRule('id'),
  body('title').optional().notEmpty().withMessage('title tidak boleh kosong').isString(),
  body('content').optional().notEmpty().withMessage('content tidak boleh kosong').isString(),
];

const postIdParamRule = [uuidRule('id')];

module.exports = { createPostRules, updatePostRules, postIdParamRule };
