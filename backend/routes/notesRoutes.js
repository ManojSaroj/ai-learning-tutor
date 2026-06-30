const express = require("express");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const pdfParse = require("pdf-parse"); // ✅ works with v1.1.1

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// ---------- Auth middleware ----------
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ---------- Gemini summarizer helper ----------
async function summarizeWithGemini(text) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  const systemPrompt = `
You are an AI that summarizes study material (chapters, notes, PDFs) for students in India.

Given some raw extracted text from a PDF, do this:
1) Short summary in 5–8 bullet points.
2) 5–10 key concepts, formulas, or definitions.
3) 3–5 possible exam questions (for boards / college / competitive).

Use clear headings and bullet points.
`;

  const url =
    "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent";

  const body = {
    contents: [
      {
        parts: [
          { text: systemPrompt },
          { text: `Raw PDF text:\n\n${text.slice(0, 12000)}` },
        ],
      },
    ],
  };

  const { data } = await axios.post(url, body, {
    params: { key: apiKey },
    headers: { "Content-Type": "application/json" },
  });

  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Could not generate summary."
  );
}

// ---------- Route: POST /api/notes/summarize-pdf ----------
router.post(
  "/summarize-pdf",
  authMiddleware,
  upload.single("file"), // field name MUST be "file"
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // ✅ With pdf-parse@1.1.1 this is a normal function
      const data = await pdfParse(req.file.buffer);
      const text = data.text || "";

      if (!text.trim()) {
        return res
          .status(400)
          .json({ message: "Could not extract text from the PDF." });
      }

      const summary = await summarizeWithGemini(text);
      return res.json({ summary });
    } catch (err) {
      console.error("PDF summarize error:", err.response?.data || err.message);
      return res.status(500).json({
        message: "Failed to summarize PDF. Please try with a different file.",
      });
    }
  }
);

module.exports = router;
