const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("chat");
});

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // 1️⃣ Normal message to everyone
  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", `${socket.id}: ${msg}`);
  });

  // 2️⃣ Broadcast (everyone except sender)
  socket.on("broadcastMessage", (msg) => {
    console.log(`Broadcast from ${socket.id}: ${msg}`);
    socket.broadcast.emit("chatMessage", `📢 ${socket.id}: ${msg}`);
  });


   // Listen for direct message requests
  socket.on("privateMessage", ({ targetId, msg }) => {
    console.log(`Private message from ${socket.id} → ${targetId}: ${msg}`);
    io.to(targetId).emit("chatMessage", `💌 Private from ${socket.id}: ${msg}`);
  });


    // 4️⃣ Join room

 socket.on("joinRoom", (roomName) => {
    if (!roomName) return;
    socket.join(roomName);
    io.to(roomName).emit("chatMessage", `🏠 ${socket.id} joined room "${roomName}"`);
  });

  socket.on("roomMessage", ({ roomName, msg }) => {
    if (!roomName || !msg) return;
    io.to(roomName).emit("chatMessage", `🏘️ [${roomName}] ${socket.id}: ${msg}`);
  });


  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
