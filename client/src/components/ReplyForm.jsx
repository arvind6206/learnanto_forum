import { useState } from "react";
import { addReply } from "../api/forumApi";

export default function ReplyForm({ postId, onReplyAdded }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content) return;
    const newReply = await addReply({ postId, content });
    setContent("");
    onReplyAdded(newReply);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-3 rounded shadow mt-4">
      <textarea
        placeholder="Add a reply..."
        className="border w-full p-2 rounded mb-3"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Reply
      </button>
    </form>
  );
}
