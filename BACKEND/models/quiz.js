// import mongoose from "mongoose";

// const questionSchema = new mongoose.Schema({
//   question: { type: String, required: true },
//   options: [{ type: String }],
//   answerIndex: { type: Number, required: true } // index of correct option in options[]
// });

// const quizSchema = new mongoose.Schema({
//   title: { type: String, default: "LSEI IT Final Assessment" },
//   questions: [questionSchema],
//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("Quiz", quizSchema);


// models/quiz.js
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  type: { type: String, enum: ["multiple-choice", "text"], default: "multiple-choice" },
  options: [String], // Only used if type is multiple-choice
  answer: { type: String, required: true } // For text type, store correct text
});

const quizSchema = new mongoose.Schema({
  title: String,
  questions: [questionSchema]
});

export default mongoose.model("Quiz", quizSchema);
