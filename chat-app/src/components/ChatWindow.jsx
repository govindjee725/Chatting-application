import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

export default function ChatWindow({ chat, messages, onSend }) {
  const ref = useRef();

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages]);

  if (!chat) return null;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 border-b px-6 py-3">
        <img
          src={chat.avatar}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <div className="font-semibold">{chat.name}</div>
          <div className="text-sm text-gray-400">
            last seen {chat.lastSeen}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={ref}
        className="flex-1 overflow-y-auto px-6 py-6 bg-white"
      >
        <div className="max-w-[700px] mx-auto space-y-4">
         {messages?.length > 0 ? (
  messages.map((m) => {
    console.log("Message received:", m);   // <-- ADD THIS
    return <MessageBubble key={m._id} msg={m} />;
  })
) : (

            <p className="text-gray-400 text-center mt-10">
              Say hi 👋
            </p>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="border-t px-6 py-4">
        <MessageInput onSend={onSend} />
      </div>
    </div>
  );
}
