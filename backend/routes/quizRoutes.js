const express = require("express");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const router = express.Router();

// Reuse same auth middleware style as tutor
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Helper to call Gemini for quiz generation
async function generateQuizWithGemini({
  examType,
  subject,
  topic,
  difficulty,
  numQuestions,
}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set in .env");

  const examLabel = examType || "general";
  const diffLabel = difficulty || "medium";

  const systemPrompt = `
You are an exam-oriented question setter AI.

Task:
Generate a set of multiple-choice questions (MCQs) in strict JSON format.

Exam type: ${examLabel}
Subject: ${subject}
Topic: ${topic || "general"}
Difficulty: ${diffLabel}
Number of questions: ${numQuestions}

Very important:
- Return ONLY valid JSON, no markdown, no explanation outside JSON.
- JSON shape must be:

{
  "questions": [
    {
      "question": "string",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "explanation": "string"
    },
    ...
  ]
}

Rules:
- Exactly ${numQuestions} questions.
- Exactly 4 options per question.
- correctIndex must be 0, 1, 2, or 3.
- Explanation should be short but clear.
`;

  const url =
    "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent";

  const body = {
    contents: [
      {
        parts: [{ text: systemPrompt }],
      },
    ],
  };

  const { data } = await axios.post(url, body, {
    params: { key: apiKey },
    headers: { "Content-Type": "application/json" },
  });

  const raw =
    data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

  // Try to parse JSON safely
  let parsed;
  try {
    // Sometimes model wraps in ```json ... ``` — strip that
    const cleaned = raw
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();
    parsed = JSON.parse(cleaned);
  } catch (err) {
    console.error("Quiz JSON parse error. Raw:", raw);
    throw new Error("Failed to parse quiz JSON from AI.");
  }

  if (!parsed.questions || !Array.isArray(parsed.questions)) {
    throw new Error("AI did not return valid questions array.");
  }

  return parsed.questions;
}

// POST /api/quiz/generate
router.post("/generate", authMiddleware, async (req, res) => {
  try {
    const {
      examType,
      subject,
      topic,
      difficulty = "medium",
      numQuestions = 5,
    } = req.body;

    if (!subject) {
      return res.status(400).json({ message: "Subject is required" });
    }

    const count = Math.min(Math.max(parseInt(numQuestions, 10) || 5, 1), 20);

    const questions = await generateQuizWithGemini({
      examType,
      subject,
      topic,
      difficulty,
      numQuestions: count,
    });

    res.json({ questions });
  } catch (err) {
    console.error("Quiz generation error:", err.response?.data || err.message);
    res.status(500).json({
      message:
        err.response?.data?.error?.message ||
        "Quiz generation failed. Please try again.",
    });
  }
});

module.exports = router;
