import mongoose from "mongoose";
import Post from "../models/Post.js";
import { z } from "zod";

const createSchema = z.object({
  title: z.string().min(3).max(200),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional()
});

const updateSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  content: z.string().min(1).optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional()
});

export async function listPosts(req, res, next) {
  try {
    const {
      page = 1,
      limit = 10,
      q
    } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);

    const filter = { published: true };
    if (q) {
      filter.$text = { $search: String(q) };
    }

    const [items, total] = await Promise.all([
      Post.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .populate("author", "username"),
      Post.countDocuments(filter)
    ]);

    res.json({
      items,
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum)
    });
  } catch (err) {
    next(err);
  }
}

export async function getPost(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    let post;
    if (mongoose.isValidObjectId(idOrSlug)) {
      post = await Post.findById(idOrSlug).populate("author", "username");
    } else {
      post = await Post.findOne({ slug: idOrSlug }).populate("author", "username");
    }
    if (!post || (!post.published && (!req.user || String(req.user._id) !== String(post.author._id)))) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json({ post });
  } catch (err) {
    next(err);
  }
}

export async function createPost(req, res, next) {
  try {
    const data = createSchema.parse(req.body);
    const post = await Post.create({
      ...data,
      author: req.user._id
    });
    res.status(201).json({ post });
  } catch (err) {
    err.status = 400;
    next(err);
  }
}

export async function updatePost(req, res, next) {
  try {
    const data = updateSchema.parse(req.body);
    const post = await Post.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true
    }).populate("author", "username");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ post });
  } catch (err) {
    err.status = 400;
    next(err);
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Post deleted" });
  } catch (err) {
    next(err);
  }
}

export async function listMyPosts(req, res, next) {
  try {
    const { page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);
    const [items, total] = await Promise.all([
      Post.find({ author: req.user._id })
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Post.countDocuments({ author: req.user._id })
    ]);
    res.json({
      items,
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum)
    });
  } catch (err) {
    next(err);
  }
}
