import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  hasAttemptedQuiz: { type: Boolean, default: false }
});

export default mongoose.model("Student", studentSchema);
