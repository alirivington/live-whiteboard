const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    room: {
      type: String,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      default: "Untitled Board",
    },
    passwordHash: {
      type: String,
      default: null,
    },

      owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    shapes: {
      type: Array,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Board", boardSchema);