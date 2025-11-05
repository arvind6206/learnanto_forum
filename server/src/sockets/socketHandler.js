import { Server } from "socket.io";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE"],
    },
  });

  console.log("🔌 Socket.io initialized");

  io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    // When a new post is created
    socket.on("new_post", (post) => {
      console.log("🆕 New post broadcast:", post.title);
      io.emit("update_posts", post);
    });

    // When a new reply is added
    socket.on("new_reply", (reply) => {
      console.log("💬 New reply broadcast for post:", reply.postId);
      io.emit("update_replies", reply);
    });

    // When a post is upvoted
    socket.on("upvote", (postId) => {
      console.log("🔼 Post upvoted:", postId);
      io.emit("refresh_votes", postId);
    });

    socket.on("disconnect", () => {
      console.log("🔴 User disconnected:", socket.id);
    });
  });

  return io;
};
