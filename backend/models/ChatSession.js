const mongoose = require("mongoose");

const chatSessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    examType: { type: String, default: null }, // jee / neet / boards / engineering
    topic: { type: String, default: "general" },
    level: { type: String, default: "beginner" },
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ChatSession", chatSessionSchema);
