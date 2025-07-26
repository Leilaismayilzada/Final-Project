const express = require("express");
const {
  createBlog,
  //getBlogs,
  //getBlogById,
  updateBlog,
  deleteBlog,
} = require("../../../controllers/Blog/BlogController");

const auth = require("../../../middlewares/authMiddleware");
const role = require("../../../middlewares/roleMiddleware");
const router = express.Router();

//router.get("/blogs", getBlogs);
router.post("/", auth, role(["admin"]), createBlog);
//router.get("/blogs/:id", getBlogById);
router.put("/:id", auth, role(["admin"]), updateBlog);
router.delete("/:id", auth, role(["admin"]), deleteBlog);
module.exports = router;
