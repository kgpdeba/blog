import express from "express";
import { getChat} from "../controllers/chatController.js";

const routeChat = express.Router();

routeChat.post("/getChat", getChat);

export default routeChat;
