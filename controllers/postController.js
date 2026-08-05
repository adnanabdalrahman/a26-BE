import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";

/* =========================
   GET all posts
========================= */
export const getPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { id: "asc" },
    });
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/* =========================
   GET single post
========================= */
export const getPost = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const post = await prisma.post.findUnique({
      where: { id },
    });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
/* =========================
   CREATE post
========================= */
export const createPost = async (req, res) => {
  try {
    const { title, short_content, content } = req.body;
    const url = req.file ? req.file.filename : "";

    const post = await prisma.post.create({
      data: {
        url,
        title,
        short_content: short_content,
        content,
      },
    });

    res.status(201).json({
      message: "Post added successfully!",
      post,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/* =========================
   UPDATE post
========================= */
export const updatePost = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, short_content, content } = req.body;

    const foundPost = await prisma.post.findUnique({
      where: { id },
    });

    let url = foundPost.url;
    if (req.file) {
      if (foundPost.url) {
        const oldImage = path.join("uploads", "posts", foundPost.url);

        if (fs.existsSync(oldImage)) {
          fs.unlinkSync(oldImage);
        }
      }

      url = req.file.filename;
    }

    if (!foundPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    const post = await prisma.post.update({
      where: { id },
      data: {
        url,
        title,
        short_content,
        content,
      },
    });

    res.json({
      message: "Post updated successfully!",
      post,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
/* =========================
   DELETE post
========================= */
export const deletePost = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const foundPost = await prisma.post.findUnique({
      where: { id },
    });
    if (!foundPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (foundPost.url) {
      const imagePath = path.join("uploads", "posts", foundPost.url);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    const post = await prisma.post.delete({
      where: { id },
    });

    res.json({
      message: "Post deleted successfully!",
      post: post.title,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
