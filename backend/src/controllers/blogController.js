import blog from "../models/blogModel.js";
import user from "../models/userModel.js";
import statusCodes from "../config/constants.js";

// add blog based on userId
export const addBlog = async (req, res) => {
  try {
    const userId = req.body.userId;
    const { title, content } = req.body;

    const findTitle = await blog.findOne({ userId, title });

    if (findTitle) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "Blog title already exists",
      });
    }

    const response = await blog.create({ title, content, userId });

    res.status(statusCodes.CREATED).json({
      success: true,
      data: response,
      message: "Blog created successfully",
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// get all blogs
export const getAllBlog = async (req, res) => {
  try {
    const blogs = await blog.find({});

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// get blogs of a particular user
export const getParticularUserBlog = async (req, res) => {
  try {
    const userId = req.body.userId;

    const userBlogs = await blog.find({ userId });

    if (!userBlogs.length) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "No blogs found for this user",
      });
    }

    const userVerify = await user.findById(userId);

    if (!userVerify || !userVerify.isVerified) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "User not logged in",
      });
    }

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blogs fetched successfully",
      data: userBlogs,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Blog fetch failed",
    });
  }
};

// get one blog by blog id
export const getOneBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const particularBlog = await blog.findById(id);

    if (!particularBlog) {
      return res.status(statusCodes.NOT_FOUND).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blog fetched successfully",
      data: particularBlog,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// update blog
export const updateBlog = async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.body.userId;
    const { title, content } = req.body;

    const searchBlog = await blog.findById(id);
    if (!searchBlog) {
      return res.status(statusCodes.NOT_FOUND).json({
        success: false,
        message: "Blog not found",
      });
    }

    if (title && title !== searchBlog.title) {
      const findTitle = await blog.findOne({ userId, title });
      if (findTitle) {
        return res.status(statusCodes.BAD_REQUEST).json({
          success: false,
          message: "Blog title already exists",
        });
      }
    }

    searchBlog.title = title || searchBlog.title;
    searchBlog.content = content || searchBlog.content;

    const updatedBlog = await searchBlog.save();

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Blog update failed",
    });
  }
};

// delete blog
export const deleteBlog = async (req, res) => {
  try {
    const id = req.params.id;

    const searchBlog = await blog.findById(id);
    if (!searchBlog) {
      return res.status(statusCodes.NOT_FOUND).json({
        success: false,
        message: "Blog already deleted",
      });
    }

    await blog.findByIdAndDelete(id);

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Blog delete failed",
    });
  }
};

// search blog by title
export const searchBlog = async (req, res) => {
  try {
    const { userId, searchText } = req.body;

    if (!userId || !searchText) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "userId and searchText are required",
      });
    }

    const blogs = await blog.find({
      userId,
      title: { $regex: searchText, $options: "i" },
    });

    if (!blogs.length) {
      return res.status(statusCodes.NOT_FOUND).json({
        success: false,
        message: "No blogs found",
      });
    }

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// pagination
export const getPaginatedBlog = async (req, res) => {
  try {
    const userId = req.body.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const blogs = await blog.find({ userId }).skip(skip).limit(limit);

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// sort blog
export const sortBlog = async (req, res) => {
  try {
    const userId = req.body.userId;
    const sortCriteria = {
      [req.query.sortField]: req.query.sortOrder === "asc" ? 1 : -1,
    };

    const sortedBlogs = await blog.find({ userId }).sort(sortCriteria);

    res.status(statusCodes.OK).json({
      success: true,
      data: sortedBlogs,
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};

// search + sort + pagination
export const searchSortPaginateBlog = async (req, res) => {
  try {
    const { userId, role, searchText } = req.body;
    const { sortField = "title", sortOrder = "asc", page = 1, limit = 5 } = req.query;

    if (!userId) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "userId is required",
      });
    }

    const filter = {};

    if (role === "user") {
      filter.userId = userId;
      if (searchText) {
        filter.title = { $regex: searchText, $options: "i" };
      }
    } else if (searchText) {
      filter.$or = [
        { title: { $regex: searchText, $options: "i" } },
        { "userId.userName": { $regex: searchText, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;

    const blogs = await blog.find(filter)
      .populate("userId", "userName")
      .sort({ [sortField]: sortOrder === "asc" ? 1 : -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalBlogs = await blog.countDocuments(filter);

    res.status(statusCodes.OK).json({
      success: true,
      message: "Blogs fetched successfully",
      data: blogs,
      pagination: {
        totalBlogs,
        currentPage: Number(page),
        totalPages: Math.ceil(totalBlogs / limit),
        limit: Number(limit),
      },
    });
  } catch (error) {
    res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};
