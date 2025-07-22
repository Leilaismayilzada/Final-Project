const express = require("express");
const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require("../../controllers/Blog/BlogController");

const router = express.Router();

router.get("/blogs", getBlogs); // ✅ yalnız bir dənə get route
router.post("/blogs", createBlog);
router.get("/blogs/:id", getBlogById);
router.put("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);

module.exports = router;
