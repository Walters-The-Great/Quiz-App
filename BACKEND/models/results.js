import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  answers: { type: Object }, // { q0: "selectedOption or index", ... }
  score: { type: Number },
  total: { type: Number },
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Result", resultSchema);
