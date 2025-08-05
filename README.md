# 🎨 LiveSketch (Drawboard)

**Draw anything. Collaborate in real time. Build ideas — together.**

LiveSketch is a full-stack collaborative whiteboard app built using the **MERN stack** with **Socket.IO** and **Canvas API**. Users can draw together in real-time, chat while collaborating, and manage multiple drawing boards securely. This is a demo application showcasing real-time interactions using modern web technologies.


---

## 🚀 Features

- 🎨 **Real-time Collaborative Drawing** using `socket.io`
- 💬 **Real-time Chat** within each drawing board
- 🧠 **User Authentication & Authorization**
- 🗂️ **Board Management** (Create, Join, Delete Drawboards)
- 🔐 **Secure User Sessions**
- 🧼 **Clean and Minimal UI** built with React
- 📱 Fully responsive design for mobile and desktop

---

## 🛠️ Tech Stack

| Technology       | Usage                                 |
|------------------|----------------------------------------|
| **Frontend**     | React, Socket.IO Client, Canvas API    |
| **Backend**      | Node.js, Express.js, MongoDB, Socket.IO |
| **Database**     | MongoDB Atlas (Cloud)                  |
| **Authentication** | JWT, bcrypt                          |
| **Deployment**   | Render (Fullstack)                     |
| **Version Control** | Git + GitHub                        |

---



## ⚙️ Installation & Local Setup

> Prerequisites: Node.js, npm, MongoDB Atlas URI

```bash
# Clone the repository
git clone https://github.com/Jayvasoya1/LiveSketch.git
cd LiveSketch

# Install backend dependencies
npm install

# Move to frontend
cd client
npm install

# Run the application
# From root directory:
npm run dev