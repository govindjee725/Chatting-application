import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import uploadRoutes from "./routes/uploadRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

import http from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- SOCKET SERVER SETUP ---
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // leave all joined rooms EXCEPT personal room
  socket.on("leaveAllRooms", () => {
    const rooms = Array.from(socket.rooms);
    rooms.forEach((room) => {
      if (room !== socket.id) socket.leave(room);
    });
  });

  // join chat room
  socket.on("joinRoom", (chatId) => {
    socket.join(chatId);
    console.log("Joined room:", chatId);
  });

  // send message
  socket.on("sendMessage", (msgData) => {
    io.to(msgData.chatId).emit("receiveMessage", msgData);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// --- DATABASE CONNECT ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// --- ROUTES ---
app.use("/api/upload", uploadRoutes);
app.use("/api/chats", chatRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running...");
});

// --- START SERVER ---
server.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
