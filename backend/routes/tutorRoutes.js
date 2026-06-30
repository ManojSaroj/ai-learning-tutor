const express = require("express");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const ChatSession = require("../models/ChatSession");

const router = express.Router();

// Simple auth middleware using JWT
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization; // "Bearer <token>"
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { userId, role, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Gemini helper
async function askGemini({ question, topic, level, examType }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in .env");
  }

  let examContext = "";

  switch (examType) {
    case "jee":
      examContext = `
Target exam: JEE Main / Advanced.
- Use JEE-level depth.
- Focus on Physics, Chemistry, and Maths.
- Show detailed step-by-step derivations or calculations where needed.
- Mention shortcuts or tricks when appropriate.`;
      break;

    case "neet":
      examContext = `
Target exam: NEET UG.
- Strong focus on NCERT alignment, especially Biology.
- Keep explanations crisp but conceptually clear.
- Highlight important lines or facts that are likely to be asked.
- You may generate NEET-style MCQs if the question asks for practice.`;
      break;

    case "boards":
      examContext = `
Target: Class 9–12 Board exams (CBSE / State Boards).
- Use very simple language.
- Explain in a way that a school student would easily understand.
- Structure answers like 2-mark, 3-mark, or 5-mark style where relevant.
- Avoid over-complicated math unless required.`;
      break;

    case "engineering":
      examContext = `
Target: B.Tech / Engineering college students (CSE / IT / ECE / related branches).
- Use precise technical terms (DBMS, OS, CN, DSA, ML, etc.).
- Provide definitions, key points, and real-world use cases.
- When useful, show small code snippets or algorithms.
- Suitable for semester exams, vivas, and interviews.`;
      break;

    default:
      examContext = `
Target: General student.
- Explain clearly and simply.
- Adapt difficulty to the student's level: ${level}.`;
  }

  const systemPrompt = `
You are a friendly AI tutor for students in India.

${examContext}

Additional info:
- Student level: ${level}
- Topic hint: ${topic || "not specified"}

Format your answer as:
1) Short intro
2) Step-by-step explanation
3) Simple example
4) Short recap

Use headings and bullet points where helpful.`;

  const url =
    "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent";

  const body = {
    contents: [
      {
        parts: [
          { text: systemPrompt },
          { text: `Student's question: ${question}` },
        ],
      },
    ],
  };

  const { data } = await axios.post(url, body, {
    params: { key: apiKey },
    headers: { "Content-Type": "application/json" },
  });

  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Sorry, I couldn't generate an answer.";

  return text;
}

// POST /api/tutor/ask
router.post("/ask", authMiddleware, async (req, res) => {
  try {
    const { question, topic, level, examType } = req.body;

    if (!question) {
      return res.status(400).json({ message: "Question is required" });
    }

    const answer = await askGemini({
      question,
      topic: topic || "general",
      level: level || "beginner",
      examType,
    });
    await ChatSession.create({
      user: req.user.userId,
      examType: examType || null,
      topic: topic || "general",
      level: level || "beginner",
      question,
      answer,
    });

    res.json({
      answer,
      topic: topic || "general",
      level: level || "beginner",
      examType: examType || null,
    });
  } catch (err) {
    console.error("Tutor error:", err.response?.data || err.message);
    res.status(500).json({
      message:
        err.response?.data?.error?.message ||
        "AI tutor is currently unavailable. Please try again later.",
    });
  }
});

// GET /api/tutor/history?limit=5
router.get("/history", authMiddleware, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 5, 50);
    const sessions = await ChatSession.find({ user: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json({ sessions });
  } catch (err) {
    console.error("History error:", err.message);
    res.status(500).json({ message: "Failed to fetch history" });
  }
});


module.exports = router;
