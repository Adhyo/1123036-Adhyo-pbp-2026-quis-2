const { Op } = require('sequelize');
const { Post, Comment } = require('../models');

const getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      where: { deletedAt: null },
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ data: posts });
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      where: { id: req.params.id, deletedAt: null },
      include: [
        {
          model: Comment,
          as: 'comments',
          where: { deletedAt: null },
          required: false,
        },
      ],
    });

    if (!post) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    return res.status(200).json({ data: post });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, content, username } = req.body;
    const post = await Post.create({ title, content, username });
    return res.status(201).json({ data: post });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      where: { id: req.params.id, deletedAt: null },
    });

    if (!post) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    const { title, content } = req.body;
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    await post.save();

    return res.status(200).json({ data: post });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      where: { id: req.params.id, deletedAt: null },
    });

    if (!post) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    const now = new Date();
    post.deletedAt = now;
    await post.save();

    await Comment.update(
      { deletedAt: now },
      { where: { postId: req.params.id, deletedAt: null } }
    );

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
