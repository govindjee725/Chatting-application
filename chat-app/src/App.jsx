import React, { useState, useEffect } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import { io } from "socket.io-client";
import { getChats, getMessages, sendMessage, uploadImage } from "@/api/api";

export default function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");

  // create socket ONCE
  const [socket] = useState(() =>
    io("http://localhost:5000", { autoConnect: false })
  );

  // connect socket on load
  useEffect(() => {
    socket.connect();
    return () => socket.disconnect();
  }, [socket]);

  // Load chats
  useEffect(() => {
    getChats().then((res) => {
      setChats(res);
      if (res.length > 0) setActiveChatId(res[0]._id);
    });
  }, []);

  // Join correct room
  useEffect(() => {
    if (!activeChatId) return;

    socket.emit("leaveAllRooms");
    socket.emit("joinRoom", activeChatId);

    getMessages(activeChatId).then((res) => {
      setMessages(res);
    });
  }, [activeChatId, socket]);

  // Receive message
  useEffect(() => {
    const handler = (msgData) => {
      if (msgData.chatId === activeChatId) {
        setMessages((prev) => [...prev, msgData]);
      }
    };

    socket.on("receiveMessage", handler);

    return () => socket.off("receiveMessage", handler);
  }, [activeChatId, socket]);

  // Send message
  const handleSend = async (text, imageFile = null) => {
    let imageUrl = "";

    if (imageFile) {
      const upload = await uploadImage(imageFile);
      imageUrl = upload.url;
    }

    const newMsg = {
      chatId: activeChatId,
      fromMe: true,
      text: text || "",
      image: imageUrl,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    await sendMessage(newMsg);
    socket.emit("sendMessage", newMsg);

    setMessages((prev) => [...prev, newMsg]);
  };

  // Filter chat list
  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen flex bg-white">
      <div className="w-[360px] border-r border-gray-200">
        <ChatList
          chats={filteredChats}
          onSearch={setSearch}
          searchValue={search}
          activeId={activeChatId}
          onSelect={(id) => setActiveChatId(id)}
        />
      </div>

      <div className="flex-1">
        {activeChatId ? (
          <ChatWindow
            chat={chats.find((c) => c._id === activeChatId)}
            messages={messages}
            onSend={handleSend}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="mb-6">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="mx-auto">
                  <path
                    d="M17 8.5a6.5 6.5 0 10-3 5.6L21 21l1-4.5A6.5 6.5 0 0017 8.5z"
                    stroke="#C1C1C1"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-700">WhatsApp for Windows</h2>
              <p className="mt-2 text-sm text-gray-500">
                Send and receive messages without keeping your phone online.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
