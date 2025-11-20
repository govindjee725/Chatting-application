import React from "react";
import ChatItem from "./ChatItem";
import { FiSearch, FiEdit2, FiFilter } from "react-icons/fi";

export default function ChatList({ chats = [], onSearch, searchValue, activeId, onSelect }) {
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-4 border-b">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Chats</h1>
          <div className="flex gap-2 text-gray-600">
            <button title="New chat" className="p-2 rounded hover:bg-gray-100"><FiEdit2 /></button>
            <button title="Filter" className="p-2 rounded hover:bg-gray-100"><FiFilter /></button>
          </div>
        </div>

        <div className="mt-3">
          <div className="relative">
            <input
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-whatsappGreen"
              placeholder="Search or start a new chat"
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
            />
            <div className="absolute left-3 top-3 text-gray-400 pointer-events-none"><FiSearch /></div>
          </div>
        </div>
      </div>

      <div className="overflow-y-auto flex-1">
        <div className="divide-y">
          {chats.map((c) => (
            <ChatItem key={c._id} chat={c} active={c._id === activeId} onClick={() => onSelect(c._id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
