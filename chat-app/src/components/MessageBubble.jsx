import React from "react";

export default function MessageBubble({ msg }) {
  const isMe = msg.fromMe;

  // Checks all possible image fields
  const image =
    msg.image ||
    msg.img ||
    msg.photo ||
    msg.picture ||
    msg.url ||
    msg.imageUrl ||
    "";

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-2xl shadow max-w-[70%]
          ${isMe ? "bg-green-600 text-white rounded-br-none" : "bg-gray-200 text-black rounded-bl-none"}
        `}
      >
        {/* SHOW IMAGE IF AVAILABLE */}
        {image && (
          <img
            src={image}
            className="rounded mb-2 max-h-64 object-cover"
          />
        )}

        {/* SHOW TEXT */}
        {msg.text && <div>{msg.text}</div>}

        <div className="text-xs opacity-70 mt-1 text-right">
          {msg.time}
        </div>
      </div>
    </div>
  );
}
