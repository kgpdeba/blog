import express from "express";
import dbConnect from "./src/config/dbConnection.js";
import dotenv from "dotenv/config"; // Ensure this is at the top
import route from "./src/routes/userRoute.js";
import routes from "./src/routes/blogRoute.js";
import adminRoute from './src/routes/adminRoute.js';
import routeChat from './src/routes/chatRoute.js' 
import fs from "fs";
import cors from "cors";
import { Server } from 'socket.io';
import http from 'http';
import { saveChat } from "./src/controllers/chatController.js";


const corsOptions = {
    origin: '*', 
    credentials: true,
    optionSuccessStatus: 200,
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());

const PORT = process.env.PORT || 5000; // Default to 5000 if PORT is not set


const dir = "./uploads";
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
}

app.use("/", route);
app.use("/note", routes);
app.use('/admin', adminRoute);
app.use("/chat", routeChat);



// Serve static files
app.use("/uploads", express.static("uploads"));

// const server = http.createServer(app);
// const io = new Server(server, {
//     cors: {
//       origin: "*",
//       methods: ["GET", "POST"],
//       allowedHeaders: ["Authorization"],
//       credentials: true,
//     },
//   });
  
// // Pass io to the chat routes
// app.use("/chat", routeChat);

// io.use((socket, next) => {
//     const accessToken = socket.handshake.headers?.authorization.replace(
//       "Bearer ",
//       ""
//     );
//     console.log(socket);
//     console.log(socket.senderId);
//     jwt.verify(accessToken, process.env.secretKey, async (err, decoded) => {
//       if (err) {
//         return next(new Error("Authentication error"));
//       }
//       socket.senderId = decoded.id;
//       console.log(socket.senderId);
//       next();
//     });
//   });
  
//   io.on("connection", (socket) => {
//     console.log("User connected", socket.senderId);
//     socket.join(socket.senderId);
  
//     socket.on("send_message", async (message) => {
//       socket.to(message.receiverId).emit("message", message);
//       await saveChat(socket.senderId, message.receiverId, message.message);
//     });
//   });

// server.listen(PORT, () => {
//     console.log(`Server up at ${PORT}`);
// });


app.listen(PORT, () => {
    console.log(`Server up at ${PORT}`);
});

dbConnect();
