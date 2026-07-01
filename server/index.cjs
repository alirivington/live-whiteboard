const connectDB = require("./database/mongo.cjs");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const userRoutes = require("./routes/users.cjs");

const boardRoutes = require("./routes/boards.cjs");
const socketHandler = require("./socket/socketHandler.cjs");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/boards", boardRoutes);
app.use("/users", userRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT"],
  },
});

socketHandler(io);

// MongoDB'ye bağlan
connectDB();

server.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});