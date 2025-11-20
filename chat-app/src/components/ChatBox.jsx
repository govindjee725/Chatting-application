const ChatBox = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto space-y-2 mb-4 p-2 bg-white rounded-lg border">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className="bg-blue-100 p-2 rounded-lg w-fit max-w-[80%]"
        >
          {msg.text}
        </div>
      ))}
    </div>
  );
};

export default ChatBox;
