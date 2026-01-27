// socket/server.js
import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
app.use(express.json()); // 🔑 important

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// userId => Set(socketIds)
const userSocketMap = {};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId) {
    if (!userSocketMap[userId]) {
      userSocketMap[userId] = new Set();
    }
    userSocketMap[userId].add(socket.id);
    console.log(`User connected: ${userId} => ${socket.id}`);
  }

  socket.on("disconnect", () => {
    if (userId && userSocketMap[userId]) {
      userSocketMap[userId].delete(socket.id);
      if (userSocketMap[userId].size === 0) {
        delete userSocketMap[userId];
      }
      console.log(`User disconnected: ${userId} => ${socket.id}`);
    }
  });
});

/* --------------------------------------------------
   🔥 HTTP BRIDGE ENDPOINT (OPTION 1 CORE)
---------------------------------------------------*/
app.post("/emit-message", (req, res) => {
  const { receiverId, message, notification } = req.body;

  const sockets = userSocketMap[receiverId];

  if (sockets) {
    sockets.forEach((socketId) => {
      io.to(socketId).emit("newMessage", message);
      io.to(socketId).emit("notification", notification);
    });
  }

  res.json({ success: true });
});

export { server };
