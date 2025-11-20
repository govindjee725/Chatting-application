import Chat from "../models/Chat.js";
import Message from "../models/Message.js";

export const getChats = async (req, res) => {
  const chats = await Chat.find();
  res.json(chats);
};

export const getChatMessages = async (req, res) => {
  const messages = await Message.find({ chatId: req.params.id });
  res.json(messages);
};

export const sendMessage = async (req, res) => {
  const message = new Message(req.body);
  await message.save();
  res.json(message);
};
