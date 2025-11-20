import React from "react";

export default function ChatItem({ chat, active, onClick = () => {} }) {
  const lastMsg = chat.messages?.[chat.messages.length - 1];
  return (
    <div
      onClick={onClick}
      className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 ${active ? "bg-gray-50" : ""}`}
    >
      <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <div className="font-semibold">{chat.name}</div>
          <div className="text-xs text-gray-400">{chat.lastSeen}</div>
        </div>
        <div className="text-sm text-gray-500 mt-1 truncate">
          {lastMsg ? (lastMsg.fromMe ? "You: " + lastMsg.text : lastMsg.text) : "No messages"}
        </div>
      </div>
    </div>
  );
}
