import multer from "multer";
import path from "path";
import blog from "../models/blogModel.js";
import statusCodes from "../config/constants.js";

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 1000000 }, // 1MB limit
});

// upload blog image
export const uploadBlog = async (req, res) => {
  try {
    const id = req.params.id;

    if (!req.file) {
      return res.status(statusCodes.BAD_REQUEST).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const blogData = await blog.findById(id);

    if (!blogData) {
      return res.status(statusCodes.NOT_FOUND).json({
        success: false,
        message: "Blog not found",
      });
    }

    blogData.pic = `http://localhost:3000/uploads/${req.file.filename}`;
    await blogData.save();

    return res.status(statusCodes.OK).json({
      success: true,
      message: "File uploaded successfully",
      data: {
        fileName: req.file.filename,
        fileUrl: blogData.pic,
      },
    });
  } catch (error) {
    return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
};
