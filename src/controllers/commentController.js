const { Comment, Post } = require('../models');

const getAllComments = async (req, res, next) => {
  try {
    const where = { deletedAt: null };
    if (req.query.postId) {
      where.postId = req.query.postId;
    }

    const comments = await Comment.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json(comments);
  } catch (err) {
    next(err);
  }
};

const getCommentById = async (req, res, next) => {
  try {
    const comment = await Comment.findOne({
      where: { id: req.params.id, deletedAt: null },
    });

    if (!comment) {
      return res.status(404).json({ message: 'Comment tidak ditemukan' });
    }

    return res.status(200).json({ data: comment });
  } catch (err) {
    next(err);
  }
};

const createComment = async (req, res, next) => {
  try {
    const { postId, userName, content } = req.body;

    const post = await Post.findOne({ where: { id: postId, deletedAt: null } });
    if (!post) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    const comment = await Comment.create({ postId, userName, content });
    return res.status(201).json({ data: comment });
  } catch (err) {
    next(err);
  }
};

const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findOne({
      where: { id: req.params.id, deletedAt: null },
    });

    if (!comment) {
      return res.status(404).json({ message: 'Comment tidak ditemukan' });
    }

    comment.content = req.body.content;
    await comment.save();

    return res.status(200).json({ data: comment });
  } catch (err) {
    next(err);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findOne({
      where: { id: req.params.id, deletedAt: null },
    });

    if (!comment) {
      return res.status(404).json({ message: 'Comment tidak ditemukan' });
    }

    comment.deletedAt = new Date();
    await comment.save();

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
};
