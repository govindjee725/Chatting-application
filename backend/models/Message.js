import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    chatId: { type: mongoose.Schema.Types.ObjectId, ref: "Chat" },
    fromMe: Boolean,
    text: String,
    image: String,         // uploaded image URL
    time: String,
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
