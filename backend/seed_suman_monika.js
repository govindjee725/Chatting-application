import mongoose from "mongoose";
import dotenv from "dotenv";
import Chat from "./models/Chat.js";
dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("Mongo Connected");

  // Remove old individual chats
  await Chat.deleteMany({
    name: { $in: ["Suman Jaiswal", "Monika (GCET)"] }
  });

  // Create private chat
  const chat = await Chat.create({
    name: "Suman ↔ Monika",
    users: ["Suman Jaiswal", "Monika (GCET)"],
    avatar: "/mnt/data/761a4284-84ea-4a8c-8092-9c2ad1180017.png",
    lastSeen: "Now"
  });

  console.log("Created chatID:", chat._id.toString());
  mongoose.connection.close();
});
