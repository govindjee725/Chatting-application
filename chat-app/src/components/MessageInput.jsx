import React, { useState, useRef } from "react";
import { FiSend, FiImage } from "react-icons/fi";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  const fileRef = useRef(null);

  const send = () => {
    if (!text.trim()) return;
    onSend(text, null);  // text only
    setText("");
  };

  const sendFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    onSend("", file);  // image message
  };

  return (
    <div className="flex items-center gap-3">
      {/* Image Upload */}
      <button
        onClick={() => fileRef.current.click()}
        className="p-2 text-gray-600 hover:text-black"
      >
        <FiImage size={22} />
      </button>

      <input
        type="file"
        ref={fileRef}
        onChange={sendFile}
        hidden
      />

      {/* Text Input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && send()}
        placeholder="Type a message"
        className="flex-1 border rounded px-3 py-2"
      />

      {/* Send Button */}
      <button
        onClick={send}
        className="bg-green-600 text-white px-4 py-2 rounded-full"
      >
        <FiSend size={18} />
      </button>
    </div>
  );
}
