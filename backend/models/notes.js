const mongoose = require("mongoose");
const NoteSchema = new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const Note = mongoose.model("Note", NoteSchema);
module.exports = Note;
