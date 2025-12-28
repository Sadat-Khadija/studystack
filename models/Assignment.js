const mongoose = require("mongoose");

// Assignment tied to a subject with optional due date and simple status
const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dueDate: { type: Date },
    status: {
      type: String,
      enum: ["todo", "doing", "done"],
      default: "todo",
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
