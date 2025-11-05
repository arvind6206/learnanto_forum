# 💬 Learnato Discussion Forum — Microservice

> “Empower learning through conversation.”

A browser-based **discussion forum microservice** built for the **Learnato Hackathon** —  
where learners and instructors can **post questions, reply, and upvote** discussions in real time.  
The service is fully modular, fast, and ready to plug into the Learnato ecosystem.

---

## 🚀 Features

✅ **Create Posts:**  
Learners and instructors can post questions or discussion topics.  

✅ **View & Reply:**  
Each post supports multiple threaded replies.  

✅ **Upvote System:**  
Community-driven ranking with live vote updates.  

✅ **Real-Time Updates:**  
New posts and replies broadcast instantly using **Socket.io**.  

✅ **Responsive Design:**  
Fully mobile-friendly UI using **React + Tailwind CSS**.  

✅ **Authentication (Stretch):**  
Mock user login system using LocalStorage (can extend to Google OAuth).  

✅ **Dockerized Deployment:**  
Easily deployable with `docker-compose` (runs frontend, backend, and MongoDB).

---

## 🧠 Stretch Goals (Bonus)

- 🔁 **Live updates:** Real-time post/reply broadcast via WebSockets.  
- 🔍 **Search bar:** Filter posts by keyword or tag.  
- ✅ **Mark as Answered:** Instructor marks questions as resolved.  
- 🤖 **AI Assistant:** Suggest similar posts or summarize discussions.  
- 🔐 **Authentication:** Mock user login or Google OAuth integration.

---

## 🏗️ Tech Stack

| Layer | Technology | Purpose |
|--------|-------------|----------|
| **Frontend** | React.js + Tailwind CSS | UI & Client-side logic |
| **Backend** | Node.js + Express.js | REST API & business logic |
| **Database** | MongoDB | Stores posts, replies, and users |
| **Real-Time** | Socket.io | Live updates (posts/replies/votes) |
| **Deployment** | Docker + Docker Compose | Easy containerized setup |

---

## 🧩 Project Structure

Learnato-forum/
├── client/ # React frontend
│ ├── src/
│ │ ├── components/ # UI components (PostCard, ReplyForm, etc.)
│ │ ├── pages/ # Home, PostPage, Login, Signup
│ │ ├── api/ # API integration
│ │ └── context/ # AuthContext
│ └── Dockerfile # Docker setup for frontend
│
├── server/ # Node.js backend
│ ├── src/
│ │ ├── routes/ # API routes
│ │ ├── controllers/ # Logic for posts/replies
│ │ ├── models/ # Mongoose schemas
│ │ ├── sockets/ # Socket.io handlers
│ │ ├── config/ # DB + env setup
│ │ └── index.js # Entry point
│ └── Dockerfile # Docker setup for backend
│
├── docker-compose.yml # Runs MongoDB + Backend + Frontend
└── README.md
