import { mongoose, Schema } from "mongoose";
import user from "./userModel.js";

const blogModel = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    pic: {
      type: String,
      default: "",
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: user,
      required: true,
    },
  },
  { timestamps: true } // optional but recommended
);

export default mongoose.model("blog", blogModel);
