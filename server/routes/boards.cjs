const express = require("express");

const {
  getBoard,
  saveBoard,
  createBoard,
  getMyBoards,
  renameBoard,
  deleteBoard,
  unlockBoard,
  getBoardInfo,
} = require("../controllers/boardController.cjs");

const authMiddleware = require("../middleware/authMiddleware.cjs");

const router = express.Router();

router.post("/create", authMiddleware, createBoard);
router.get("/", authMiddleware, getMyBoards);
router.patch("/:room/rename", authMiddleware, renameBoard);
router.delete("/:room", authMiddleware, deleteBoard);
router.get("/:room/info", getBoardInfo);
router.post("/:room/unlock", unlockBoard);
router.get("/:room", getBoard);
router.put("/:room", saveBoard);

module.exports = router;