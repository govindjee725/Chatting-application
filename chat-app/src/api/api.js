const API = "http://localhost:5000/api";

export const uploadImage = async (file) => {
  const form = new FormData();
  form.append("image", file);

  const res = await fetch(`${API}/upload/image`, {
    method: "POST",
    body: form,
  });

  return res.json(); // { url: "https://utfs.io/..." }
};


export const getChats = async () => {
  const res = await fetch(`${API}/chats`);
  return res.json();
};

export const getMessages = async (chatId) => {
  const res = await fetch(`${API}/chats/${chatId}`);
  return res.json();
};

export const sendMessage = async (payload) => {
  const res = await fetch(`${API}/chats`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return res.json();
};
