import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  name: String,
  avatar: String,
  pinned: { type: Boolean, default: false },
  lastSeen: String,
});

export default mongoose.model("Chat", chatSchema);
