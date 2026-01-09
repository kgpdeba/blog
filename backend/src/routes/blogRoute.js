import express from "express";
import {
  addBlog,
  deleteBlog,
  getAllBlog,
  getOneBlog,
  getPaginatedBlog,
  getParticularUserBlog,
  searchBlog,
  searchSortPaginateBlog,
  sortBlog,
  updateBlog,
} from "../controllers/blogController.js";

import { validate } from "../middlewares/validateData.js";
import { blogSchema } from "../validators/dataValidation.js";
import { isLoggedIn } from "../middlewares/loginStatus.js";
import { upload, uploadBlog } from "../controllers/fileController.js";

const route = express.Router();

route.post("/addBlog", isLoggedIn, validate(blogSchema), addBlog);
route.get("/getAllBlog", getAllBlog);
route.get("/getOneBlog/:id", getOneBlog);
route.get("/oneBlog", isLoggedIn, getParticularUserBlog);
route.get("/paginated", isLoggedIn, getPaginatedBlog);
route.post("/search", isLoggedIn, searchBlog);
route.put("/updateBlog/:id", isLoggedIn, validate(blogSchema), updateBlog);
route.delete("/deleteBlog/:id", isLoggedIn, deleteBlog);
route.get("/sort", isLoggedIn, sortBlog);
route.post("/pic/:id", isLoggedIn, upload.single("pic"), uploadBlog);
route.post("/searchSortPaginate", isLoggedIn, searchSortPaginateBlog);

export default route;
