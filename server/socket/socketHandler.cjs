const { saveBoardState } = require("../controllers/boardController.cjs");

const roomUsers = {};

function emitRoomUsers(io, roomCode) {
  const count = roomUsers[roomCode]?.size || 0;

  io.to(roomCode).emit("room-users", {
    roomCode,
    count,
  });
}

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-room", (roomCode) => {
      socket.join(roomCode);
      socket.currentRoom = roomCode;

      if (!roomUsers[roomCode]) {
        roomUsers[roomCode] = new Set();
      }

      roomUsers[roomCode].add(socket.id);

      console.log(`${socket.id} joined room ${roomCode}`);

      emitRoomUsers(io, roomCode);
    });

    socket.on("draw-shape", (data) => {
      socket.to(data.roomCode).emit("draw-shape", data.shape);
    });

    socket.on("update-shape", (data) => {
      socket.to(data.roomCode).emit("update-shape", data.shape);
    });

    socket.on("canvas-state", async (data) => {
      console.log("Saving board:", data.roomCode, data.shapes.length);

      await saveBoardState(data.roomCode, data.shapes);

      socket.to(data.roomCode).emit("canvas-state", data.shapes);
    });

    socket.on("cursor-move", ({ room, cursor }) => {
      socket.to(room).emit("remote-cursor", {
        id: socket.id,
        cursor,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);

      const roomCode = socket.currentRoom;

      if (roomCode && roomUsers[roomCode]) {
        roomUsers[roomCode].delete(socket.id);

        if (roomUsers[roomCode].size === 0) {
          delete roomUsers[roomCode];
        } else {
          emitRoomUsers(io, roomCode);
        }
      }

      io.emit("cursor-disconnect", socket.id);
    });
  });
}

module.exports = socketHandler;