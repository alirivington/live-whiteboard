const Board = require("../models/Board.cjs");
const bcrypt = require("bcryptjs");
async function getBoard(req, res) {
  try {
    const { room } = req.params;

    const board = await Board.findOne({ room });

    res.json({
      room,
      shapes: board ? board.shapes : [],
      title: board?.title || "Untitled Board",
      owner: board?.owner || null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load board." });
  }
}

async function saveBoard(req, res) {
  try {
    const { room } = req.params;
    const { shapes } = req.body;

    const owner = req.user?.id || null;

    let board = await Board.findOne({ room });

    if (!board) {
      board = await Board.create({
        room,
        title: "Untitled Board",
        owner,
        shapes: shapes || [],
      });
    } else {
      board.shapes = shapes || board.shapes;

      if (!board.owner && owner) {
        board.owner = owner;
      }

      await board.save();
    }

    res.json({
      success: true,
      room: board.room,
      title: board.title,
      owner: board.owner,
      shapes: board.shapes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save board." });
  }
}

async function saveBoardState(room, shapes, owner = null) {
  const update = {
    room,
    shapes: shapes || [],
  };

  if (owner) {
    update.$setOnInsert = {
      owner,
      title: "Untitled Board",
    };
  }

  const board = await Board.findOneAndUpdate(
    { room },
    owner
      ? {
          $set: {
            shapes: shapes || [],
          },
          $setOnInsert: {
            room,
            owner,
            title: "Untitled Board",
          },
        }
      : {
          $set: {
            shapes: shapes || [],
          },
        },
    {
      upsert: !owner ? false : true,
      new: true,
    }
  );

  return board;
}
async function createBoard(req, res) {
  try {
    const owner = req.user.id;
    const { password, title } = req.body;

    const room = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();

    const passwordHash = password
      ? await bcrypt.hash(password, 10)
      : null;

    const board = await Board.create({
      room,
      title: title || "Untitled Board",
      owner,
      passwordHash,
      shapes: [],
    });

    res.status(201).json({
      room: board.room,
      title: board.title,
      hasPassword: Boolean(board.passwordHash),
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to create board."
    });
  }
}

async function getMyBoards(req, res) {
  try {
    const boards = await Board.find({
      owner: req.user.id,
    })
      .sort({ updatedAt: -1 })
      .select("room title updatedAt passwordHash");

    res.json(boards);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to load boards.",
    });
  }
}

async function renameBoard(req, res) {
  try {
    const { room } = req.params;
    const { title } = req.body;

    const board = await Board.findOneAndUpdate(
      {
        room,
        owner: req.user.id,
      },
      {
        title,
      },
      {
        new: true,
      }
    );

    if (!board) {
      return res.status(404).json({
        message: "Board not found.",
      });
    }

    res.json({
      room: board.room,
      title: board.title,
      updatedAt: board.updatedAt,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to rename board.",
    });
  }
}

async function deleteBoard(req, res) {
  try {
    const { room } = req.params;

    const board = await Board.findOneAndDelete({
      room,
      owner: req.user.id,
    });

    if (!board) {
      return res.status(404).json({
        message: "Board not found.",
      });
    }

    res.json({
      success: true,
      room,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to delete board.",
    });
  }
}

async function unlockBoard(req, res) {
  try {
    const { room } = req.params;
    const { password } = req.body;

    const board = await Board.findOne({ room });

    if (!board) {
      return res.status(404).json({
        message: "Board not found.",
      });
    }

    if (!board.passwordHash) {
      return res.json({
        success: true,
        hasPassword: false,
      });
    }

    const isMatch = await bcrypt.compare(password, board.passwordHash);

    if (!isMatch) {
      return res.status(401).json({
        message: "Wrong password.",
      });
    }

    res.json({
      success: true,
      hasPassword: true,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to unlock board.",
    });
  }
}

async function getBoardInfo(req, res) {
  try {
    const { room } = req.params;

    const board = await Board.findOne({ room }).select(
      "passwordHash title room owner createdAt updatedAt"
    );

    if (!board) {
      return res.status(404).json({
        message: "Board not found.",
      });
    }

res.json({
  room: board.room,
  title: board.title,
  owner: board.owner,
  hasPassword: Boolean(board.passwordHash),
  createdAt: board.createdAt,
  updatedAt: board.updatedAt,
});
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to load board info.",
    });
  }
}

module.exports = {
  getBoard,
  saveBoard,
  saveBoardState,
  createBoard,
  getMyBoards,
  renameBoard,
  deleteBoard,
  unlockBoard,
  getBoardInfo,
};