const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const ChatSession = require("../models/ChatSession");

const router = express.Router();

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// GET /api/analytics/overview
router.get("/overview", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Ensure proper ObjectId for aggregation
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // Total doubts asked
    const totalCount = await ChatSession.countDocuments({ user: userObjectId });

    // Questions asked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const questionsToday = await ChatSession.countDocuments({
      user: userObjectId,
      createdAt: { $gte: today },
    });

    // Group by examType
    const byExam = await ChatSession.aggregate([
      { $match: { user: userObjectId } },
      {
        $group: {
          _id: "$examType", // null or "jee"/"neet"/"boards"/"engineering"
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      totalCount,
      questionsToday,
      byExam,
    });
  } catch (err) {
    console.error("Analytics error:", err.message);
    res.status(500).json({ message: "Failed to load analytics" });
  }
});

module.exports = router;
