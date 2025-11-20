import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "chat-app",
    });

    res.json({
      url: result.secure_url,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Upload error" });
  }
};
