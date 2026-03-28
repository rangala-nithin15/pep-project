const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const socketIO = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

/* 🔥 SERVE FRONTEND */
const path = require("path");

app.use(express.static(path.join(__dirname, "../frontend")));

/* Upload folder */
app.use("/uploads", express.static("uploads"));

/* Routes */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/files", require("./routes/fileRoutes"));
app.use("/api/meetups", require("./routes/meetupRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));

/* MongoDB */
mongoose.connect("mongodb://127.0.0.1:27017/alumniDB")
.then(()=>console.log("MongoDB Connected"));

/* 🔥 CHAT SYSTEM */
const bannedWords = ["badword1","badword2"];

io.on("connection", socket => {

  const user = "User_" + Math.floor(Math.random()*1000);

  socket.on("sendMessage", msg => {

    if (bannedWords.some(word => msg.includes(word))) {
      socket.emit("warning", "Bad language not allowed!");
      socket.disconnect();
      return;
    }

    io.emit("message", {
      user,
      text: msg
    });
  });

});

/* Start */
server.listen(5000, () => console.log("Server running on 5000"));