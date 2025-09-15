import mongoose from "mongoose";
import Question from "./models/question.js";
import dotenv from "dotenv";


dotenv.config();


mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("DB Connected"))
  .catch(err => console.error("DB Connection Error:", err));

const seedQuestions = async () => {
    try {
        await Question.deleteMany({}); // Clear old questions

        await Question.insertMany([
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "Home Tool Markup Language",
                    "Hyperlinks and Text Markup Language"
                ],
                correctAnswer: "Hyper Text Markup Language"
            },
            {
                question: "Which company developed JavaScript?",
                options: ["Netscape", "Microsoft", "Google"],
                correctAnswer: "Netscape"
            },
            {
                question: "Which tag is used for the largest heading in HTML?",
                options: ["<h6>", "<h1>", "<head>"],
                correctAnswer: "<h1>"
            }
        ]);

        console.log("Questions added successfully!");
    } catch (error) {
        console.error("Error seeding questions:", error);
    } finally {
        mongoose.connection.close();
    }
};

seedQuestions();
