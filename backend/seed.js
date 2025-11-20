// Run using: node seed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import Chat from "./models/Chat.js";

dotenv.config();

const MONGO = process.env.MONGO_URI;

// Dummy Chat Data
const dummyChats = [
  {
    name: "Shivam (You)",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastSeen: "Yesterday",
    pinned: true,
  },
  {
    name: "Solution Adda",
    avatar: "https://i.pravatar.cc/150?img=2",
    lastSeen: "1:15 AM",
  },
  {
    name: "Suman Jaiswal",
    avatar: "https://i.pravatar.cc/150?img=3",
    lastSeen: "1:14 AM",
  },
  {
    name: "Monika (GCET)",
    avatar: "https://i.pravatar.cc/150?img=4",
    lastSeen: "1:12 AM",
  },
  {
    name: "Deepak Mitra",
    avatar: "https://i.pravatar.cc/150?img=5",
    lastSeen: "12:24 AM",
  },
  {
    name: "Paranox 2.0",
    avatar: "https://i.pravatar.cc/150?img=6",
    lastSeen: "Yesterday",
  },
  {
    name: "TECH Career X1",
    avatar: "https://i.pravatar.cc/150?img=7",
    lastSeen: "Yesterday",
  },
  {
    name: "GCET Batch 2023-27",
    avatar: "https://i.pravatar.cc/150?img=8",
    lastSeen: "Yesterday",
  },
  {
    name: "Abhishek Yadav",
    avatar: "https://i.pravatar.cc/150?img=9",
    lastSeen: "Yesterday",
  },
];

(async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(MONGO);

    console.log("🗑 Clearing old chats...");
    await Chat.deleteMany({});

    console.log("➕ Inserting dummy chats...");
    await Chat.insertMany(dummyChats);

    console.log("✅ Dummy chats inserted successfully!");
    console.log("➡ Now run frontend and check left sidebar chats.");
  } catch (error) {
    console.error(error);
  } finally {
    mongoose.connection.close();
  }
})();
