import express from "express";
import { verifyToken, verifyAdmin } from "../middleware/authmiddleware.js";
import Result from "../models/results.js";
import Student from "../models/student.js";
import Quiz from "../models/quiz.js";

const router = express.Router();

/**
 * GET /api/admin/results
 * Protected: admin JWT required
 * Returns all results populated with student info
 */
router.get("/results", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const allResults = await Result.find()
      .populate("student", "username fullName")
      .sort({ submittedAt: -1 });
    res.json(allResults);
  }  catch (err) {
  console.error("Error fetching results:", err.message);
  res.status(500).json({ message: "Server error", error: err.message });
}
});
/**
 * Optional: Admin can create a quiz via API
 * POST /api/admin/quiz
 * body: { title, questions: [ { question, options:[], answerIndex } ] }
 */
router.post("/quiz", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { title, questions } = req.body;
    if (!questions || !Array.isArray(questions)) return res.status(400).json({ message: "Provide questions array" });

    const quiz = new Quiz({ title, questions });
    await quiz.save();
    res.status(201).json({ message: "Quiz created", quizId: quiz._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
