import Reply from "../models/Reply.js";

// Add reply to a post
export const addReply = async (req, res) => {
  try {
    const { postId, content } = req.body;
    if (!postId || !content)
      return res.status(400).json({ message: "postId and content are required" });

    const reply = new Reply({ postId, content });
    await reply.save();
    res.status(201).json(reply);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all replies for a post
export const getReplies = async (req, res) => {
  try {
    const replies = await Reply.find({ postId: req.params.postId }).sort({
      createdAt: -1,
    });
    res.json(replies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
