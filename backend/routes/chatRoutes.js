import express from "express";
import { getChats, getChatMessages, sendMessage } from "../controllers/chatController.js";

const router = express.Router();

router.get("/", getChats);
router.get("/:id", getChatMessages);
router.post("/", sendMessage);

export default router;
