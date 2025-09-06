const http = require("http");
const express = require("express");

const path = require("path");
// socket io ko import kiya 
const { Server } = require("socket.io");
const { log } = require("console");

const app = express();

const server = http.createServer(app);

// making a new instance of socket.io
const io = new Server(server);

io.on("connection", (socket) => {
  socket.on("user-message", (data) => {
    io.emit("message", data); // data contains { message, senderId }
  });
});


app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
  return res.sendFile("/public/index.html");
});

server.listen(9000, () => console.log("server is running at PORT:9000"));
