import express from "express";
import { verifyToken } from "../middleware/authmiddleware.js";
import quizData from "../models/question.js";
import { setStudentQuestions, clearStudentQuestions,getStudentQuestions } from "../controller/sessionquestion.js";
// Removed MongoDB imports
// import Quiz from "../models/quiz.js";
import Result from "../models/results.js"; // You can still use this if you want to store scores
import Student from "../models/student.js";

const router = express.Router();


/**
 * Assign random questions to student
 */
router.get("/questions", verifyToken, async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Only students can access questions" });
  }

  // check if student already has questions
  let studentQuestions = getStudentQuestions(req.user.id);

  if (!studentQuestions) {
    // shuffle & slice questions
    studentQuestions = quizData.questions
      .sort(() => Math.random() - 0.5) // shuffle
      .slice(0, 100); // pick 10 random

    // save session
    setStudentQuestions(req.user.id, studentQuestions);
  }

  // send questions without answers
  const safeQuestions = studentQuestions.map(q => {
    const { answerIndex, answer, ...rest } = q;
    return rest;
  });

  res.json({ questions: safeQuestions });
});



// Local quiz data (you could also load this from a JSON file)
// const quizData = {
//   questions: [
//       {
//     type: "mcq",
//     question: "Which HTML5 element is used to define self-contained content that could stand independently from the rest of the page?",
//     options: ["<section>", "<article>", "<aside>", "<div>"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "What is the correct way to embed a video file in HTML5?",
//     options: [
//       "<video src='movie.mp4'>Video</video>",
//       "<video><source src='movie.mp4' type='video/mp4'></video>",
//       "<embed src='movie.mp4'>",
//       "<media src='movie.mp4'></media>"
//     ],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which HTML attribute is used to provide an alternative text for an image?",
//     options: ["title", "alt", "src", "description"],
//     answerIndex: 1
//   },
//   {
//   type: "mcq",
//   question: "In HTML5, which attribute is required for the <input type='email'> element to validate email format automatically?",
//   options: ["required", "pattern", "type", "validate"],
//   answerIndex: 2
// },
// {
//   type: "mcq",
//   question: "In CSS, which property will allow an element to stay fixed to the viewport while scrolling?",
//   options: ["position: absolute;", "position: fixed;", "position: sticky;", "position: relative;"],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "What will `typeof NaN` return in JavaScript?",
//   options: ["number", "NaN", "undefined", "object"],
//   answerIndex: 0
// },
// {
//   type: "mcq",
//   question: "In Node.js, which core module is used to handle file system operations?",
//   options: [
//     "path",
//     "fs",
//     "file",
//     "sys"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In software application development, what is the main advantage of using version control systems like Git?",
//   options: [
//     "They compile source code faster",
//     "They provide automated UI design",
//     "They track changes, enable collaboration, and maintain history",
//     "They automatically deploy applications"
//   ],
//   answerIndex: 2
// },
// {
//   type: "mcq",
//   question: "In WordPress, what is the difference between a 'post' and a 'page'?",
//   options: [
//     "Posts are static content, pages are time-sensitive",
//     "Pages are static content, posts are time-sensitive and appear in the blog feed",
//     "Both are static content",
//     "Pages require categories, posts do not"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In Node.js, what is the main purpose of the `require()` function?",
//   options: [
//     "To create a new module",
//     "To load and use modules",
//     "To write files",
//     "To start the server"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "Which skill is considered essential for becoming a successful full-stack web developer?",
//   options: [
//     "Only knowing HTML and CSS",
//     "Understanding both frontend and backend development",
//     "Mastering only a single programming language",
//     "Avoiding database knowledge"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In Express.js, which method is used to send a JSON response?",
//   options: [
//     "res.html()",
//     "res.json()",
//     "res.sendFile()",
//     "res.render()"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In Express.js, which middleware is used to parse incoming JSON payloads?",
//   options: [
//     "express.urlencoded({ extended: true })",
//     "express.raw()",
//     "express.json()",
//     "body-parser.text()"
//   ],
//   answerIndex: 2
// },
//   {
//     type: "mcq",
//     question: "Which HTML tag is semantic for marking navigation links?",
//     options: ["<links>", "<nav>", "<menu>", "<navigation>"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which input type allows selecting multiple files in HTML5?",
//     options: ["<input type='file' multiple>", "<input type='file' multi>", "<input type='multiple-files'>", "<input type='file' select='multiple'>"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "What is the default method used by forms in HTML if the 'method' attribute is omitted?",
//     options: ["GET", "POST", "PUT", "DELETE"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "Which HTML element is used to define metadata about the document?",
//     options: ["<meta>", "<data>", "<head>", "<header>"],
//     answerIndex: 0
//   },

//   // CSS (7 Questions)
  
//   {
//     type: "mcq",
//     question: "Which CSS function is used to make a color partially transparent?",
//     options: ["opacity()", "rgba()", "transparent()", "alpha()"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "What is the default position value for HTML elements?",
//     options: ["relative", "absolute", "static", "inherit"],
//     answerIndex: 2
//   },
//   {
//     type: "mcq",
//     question: "Which CSS property is used to create space between the element's border and content?",
//     options: ["margin", "padding", "spacing", "border-spacing"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which CSS pseudo-class selects an element when a user hovers over it?",
//     options: [":hover", ":focus", ":active", ":over"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "Which unit in CSS is relative to the root element's font size?",
//     options: ["em", "rem", "%", "vw"],
//     answerIndex: 1
//   },
//   {
//   type: "mcq",
//   question: "In Node.js, what is the default scope of variables declared with `var` inside a function?",
//   options: [
//     "Global scope",
//     "Function scope",
//     "Block scope",
//     "Module scope"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In Express.js, which method is used to serve static files like images and CSS?",
//   options: [
//     "app.files()",
//     "app.use(express.static())",
//     "app.serveStatic()",
//     "app.getStatic()"
//   ],
//   answerIndex: 1
// },

//   // JavaScript (7 Questions)
//   {
//     type: "mcq",
//     question: "What is the output of 'typeof NaN' in JavaScript?",
//     options: ["NaN", "number", "undefined", "object"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which method is used to parse a JSON string into an object?",
//     options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.decode()"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "What is the difference between '==' and '===' in JavaScript?",
//     options: [
//       "'==' compares both value and type",
//       "'===' compares only value",
//       "'==' compares only value, '===' compares value and type",
//       "They are the same"
//     ],
//     answerIndex: 2
//   },
//  {
//   type: "mcq",
//   question: "What does `res.sendStatus(404)` do in Express.js?",
//   options: [
//     "Sends a 404 status code and ends the response",
//     "Redirects to a 404 page",
//     "Logs 404 to the console",
//     "Sends HTML with 404 text"
//   ],
//   answerIndex: 0
// },
//   {
//     type: "mcq",
//     question: "What will be the result of '[] + []' in JavaScript?",
//     options: ["[]", "undefined", "''", "NaN"],
//     answerIndex: 2
//   },
//   {
//   type: "mcq",
//   question: "Which method in Node.js is used to read a file asynchronously?",
//   options: [
//     "fs.readFileSync()",
//     "fs.readFile()",
//     "fs.open()",
//     "fs.read()"
//   ],
//   answerIndex: 1
// },
// {
//   type: "mcq",
//   question: "In Express.js, what does `app.listen()` return?",
//   options: [
//     "An HTTP server instance",
//     "A Promise",
//     "A middleware function",
//     "Nothing"
//   ],
//   answerIndex: 0
// },
//   {
//     type: "mcq",
//     question: "What is the default value of 'this' in a function in strict mode?",
//     options: ["global object", "undefined", "null", "window"],
//     answerIndex: 1
//   },

//   // Node.js with Express.js (7 Questions)
//   {
//     type: "mcq",
//     question: "Which method in Express.js is used to define middleware that applies to all HTTP methods?",
//     options: ["app.use()", "app.all()", "app.middleware()", "app.route()"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "What is the default port used by Express.js if no port is specified?",
//     options: ["3000", "8080", "5000", "4000"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "Which module in Node.js is used to handle file paths?",
//     options: ["fs", "path", "url", "http"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "In Express.js, what does 'req.params' contain?",
//     options: ["Query parameters", "Route parameters", "Body data", "Headers"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which HTTP status code represents 'Created'?",
//     options: ["200", "201", "202", "204"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which express.js method is used to import external modules?",
//     options: ["import", "include", "require", "use"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "What does 'next()' do in Express middleware?",
//     options: ["Terminates the request", "Passes control to the next middleware", "Sends a response", "Logs request data"],
//     answerIndex: 1
//   },

//   // Web App Security (7 Questions)
//   {
//     type: "mcq",
//     question: "Which security attack involves injecting malicious scripts into trusted websites?",
//     options: ["SQL Injection", "Cross-Site Scripting (XSS)", "CSRF", "Clickjacking"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "What is the main purpose of HTTPS?",
//     options: ["To speed up websites", "To encrypt communication", "To prevent malware", "To improve SEO"],
//     answerIndex: 1
//   },
//    {
//     type: "mcq",
//     question: "In REST API design, what does the 429 status code signify?",
//     options: ["Unauthorized access", "Rate limit exceeded", "Resource not found", "Server error"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which type of attack tricks a browser into performing unwanted actions for a logged-in user?",
//     options: ["CSRF", "XSS", "MITM", "Phishing"],
//     answerIndex: 0
//   },
//    {
//     type: "mcq",
//     question: "Which of the following is the most secure way to transmit API keys in HTTP requests?",
//     options: ["In URL query parameters", "In the request body as plain text", "In an HTTP header over HTTPS", "In cookies without HTTPS"],
//     answerIndex: 2
//   },
//  {
//     type: "mcq",
//     question: "Which status code is typically returned when a client sends a request with invalid JSON in a REST API?",
//     options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "500 Internal Server Error"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "What does CORS stand for in web security?",
//     options: ["Cross-Origin Resource Sharing", "Cross-Origin Request Security", "Cross-Organized Resource System", "Content-Origin Resource Security"],
//     answerIndex: 0
//   },

//   // Software Applications (5 Questions)
//   {
//     type: "mcq",
//     question: "Which type of software manages computer hardware?",
//     options: ["Application software", "System software", "Utility software", "Middleware"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which of the following authentication mechanisms is recommended for stateless REST APIs?",
//     options: ["Session-based authentication", "JWT (JSON Web Token)", "OAuth 1.0a with cookies", "Basic auth over HTTP"],
//     answerIndex: 1
//   },
//    {
//     type: "mcq",
//     question: "Which HTTP status code indicates a successful resource creation via POST?",
//     options: ["200 OK", "201 Created", "202 Accepted", "204 No Content"],
//     answerIndex: 1
//   },

//  {
//     type: "mcq",
//     question: "What is the primary role of an API token?",
//     options: ["To format responses", "To authenticate and authorize API requests", "To encrypt database data", "To cache server responses"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which tool is used for version control in software development?",
//     options: ["Docker", "Git", "NPM", "Jenkins"],
//     answerIndex: 1
//   },

//   // WordPress (5 Questions)
//   {
//     type: "mcq",
//     question: "Which programming language is WordPress primarily built with?",
//     options: ["Python", "PHP", "Ruby", "Java"],
//     answerIndex: 1
//   },
//    {
//     type: "mcq",
//     question: "Which of the following is the most secure way to hash passwords in a Node.js backend?",
//     options: ["MD5", "SHA1", "bcrypt", "Base64 encoding"],
//     answerIndex: 2
//   },
//   {
//     type: "mcq",
//     question: "Which database management system does WordPress use by default?",
//     options: ["PostgreSQL", "SQLite", "MySQL", "MongoDB"],
//     answerIndex: 2
//   },
//   {
//     type: "mcq",
//     question: "Which method can prevent SQL injection attacks in backend development?",
//     options: [
//       "Using dynamic SQL queries with string concatenation",
//       "Using prepared statements or parameterized queries",
//       "Exposing raw queries to the frontend",
//       "Encrypting the database"
//     ],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "What is the default WordPress content editor called?",
//     options: ["Classic Editor", "Elementor", "Gutenberg", "WPBakery"],
//     answerIndex: 2
//   },

//   // Career Path in Web Development (5 Questions)
//   {
//     type: "mcq",
//     question: "Which role focuses on designing and building the front-end of websites?",
//     options: ["Back-end Developer", "Front-end Developer", "DevOps Engineer", "Database Administrator"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which Node.js debugging tool allows inspection of asynchronous call stacks and profiling CPU/memory?",
//     options: ["node --inspect", "console.log", "nodemon", "pm2"],
//     answerIndex: 0
//   },
//   {
//     type: "mcq",
//     question: "Which skill is essential for a back-end developer?",
//     options: ["CSS animations", "Database management", "Color theory", "Wireframing"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which web development career path involves working with both front-end and back-end technologies?",
//     options: ["UI/UX Designer", "Full-stack Developer", "Security Engineer", "SEO Specialist"],
//     answerIndex: 1
//   },
//   {
//     type: "mcq",
//     question: "Which of these is a common career growth step after becoming a senior web developer?",
//     options: ["Project Manager", "Network Engineer", "Data Analyst", "Technical Writer"],
//     answerIndex: 0
//   },
//     {
//     type: "short",
//     question: "Which method converts a JavaScript object to a JSON string?",
//     answer: "JSON.stringify()"
//   },
//   {
//     type: "short",
//     question: "Which keyword declares a block-scoped variable in JavaScript?",
//     answer: "let"
//   },
//   {
//     type: "short",
//     question: "Which operator is used for strict equality comparison in JavaScript?",
//     answer: "==="
//   },
//   {
//     type: "short",
//     question: "Which JavaScript method adds a new element to the end of an array?",
//     answer: "push()"
//   },
//   {
//     type: "short",
//     question: "Which function executes a piece of code repeatedly with a fixed time delay in JavaScript?",
//     answer: "setInterval()"
//   },
//   {
//     type: "short",
//     question: "Which middleware library is commonly used in Express.js to parse cookies?",
//     answer: "cookie parser"
//   },

//   // Node.js with Express.js (6 Questions)
//   {
//     type: "short",
//     question: "Which core Node.js module is used for file system operations?",
//     answer: "fs"
//   },
//   {
//     type: "short",
//     question: "Which Express.js method is used to define middleware that applies to all routes?",
//     answer: "app.use()"
//   },
//    {
//     type: "short",
//     question: "Which kind of attack injects SQL queries to manipulate or access a database?",
//     answer: "SQL Injection"
//   },
//   {
//     type: "short",
//     question: "Which object in Express.js contains the URL parameters from a route?",
//     answer: "req.params"
//   },
//    {
//     type: "short",
//     question: "Which type of software converts source code into machine-readable code?",
//     answer: "Compiler"
//   },
//   {
//     type: "short",
//     question: "Which method starts an Express.js server and listens on a specified port?",
//     answer: "app.listen()"
//   },

//   // Web App Security (6 Questions)
//    {
//     type: "short",
//     question: "Which HTML5 element is used to define the footer of a document or section?",
//     answer: "<footer>"
//   },
//     {
//     type: "short",
//     question: "Which WordPress feature allows adding functionality without modifying core files?",
//     answer: "Plugins"
//   },
//   {
//     type: "short",
//     question: "Which software ensures high availability and fault tolerance for enterprise applications?",
//     answer: "Middleware"
//   },
//   {
//     type: "short",
//     question: "Which Express.js middleware is used to parse URL-encoded bodies?",
//     answer: "express.urlencoded({ extended: true })"
//   },
//     {
//     type: "short",
//     question: "Which method removes the last element from an array?",
//     answer: "pop()"
//   },
//   {
//     type: "short",
//     question: "Which operator is used to combine multiple conditions logically as OR?",
//     answer: "||"
//   },

//   // Software Application (5 Questions)
//    {
//     type: "short",
//     question: "Which keyword defines a constant value that cannot be reassigned?",
//     answer: "const"
//   },
//   {
//     type: "short",
//     question: "Which authentication method is best suited for stateless REST APIs?",
//     answer: "JSON Web Token"
//   },
//   {
//     type: "short",
//     question: "Which property is used to set multiple backgrounds on a single element?",
//     answer: "background-image"
//   },
//   {
//     type: "short",
//     question: "Which tool is commonly used for version control in software development?",
//     answer: "Git"
//   },
//    {
//     type: "short",
//     question: "Which attribute of <form> specifies the URL to which the form data is submitted?",
//     answer: "action"
//   },


//   // WordPress (5 Questions)
//   {
//     type: "short",
//     question: "Which programming language is WordPress primarily built with?",
//     answer: "PHP"
//   },
//   {
//     type: "short",
//     question: "Which database system does WordPress use by default?",
//     answer: "MySQL"
//   },
//    {
//     type: "short",
//     question: "Which Express.js object represents the HTTP request?",
//     answer: "req"
//   },
//   {
//     type: "short",
//     question: "Which Express.js object represents the HTTP response?",
//     answer: "res"
//   },
//   {
//     type: "short",
//     question: "What is the default branch name in new GitHub repositories?",
//     answer: "main"
//   },
//   {
//     type: "short",
//     question: "Which Git command is used to download the latest changes from the remote without merging?",
//     answer: "git fetch"
//   },
//    {
//     type: "short",
//     question: "What command is used to clone a repository from GitHub?",
//     answer: "git clone"
//   },
//   {
//     type: "short",
//     question: "Which Express.js method is used to send a JSON response?",
//     answer: "res.json"
//   },
//   {
//     type: "short",
//     question: "What is the exact command to initialize a new Git repository in the current folder?",
//     answer: "git init"
//   },
//   {
//     type: "short",
//     question: "What Git command stages all modified and new files for the next commit?",
//     answer: "git add ."
//   },
//    {
//     type: "short",
//     question: "Write the JavaScript code to add two numbers (5 and 7) and store the result in a variable 'sum'. USING LET",
//     answer: "let sum = 5 + 7;"
//   },
//  {
//     type: "short",
//     question: "Which file is used to declare dependencies in a Node.js project?",
//     answer: "package.json"
//   },
//   {
//     type: "short",
//     question: "What Git command pushes the 'main' branch to the remote repository?",
//     answer: "git push origin main"
//   },
//   {
//     type: "short",
//     question: "On Render deployment, what is the environment variable name used to set the server listening port?",
//     answer: "PORT"
//   },
//   {
//     type: "short",
//     question: "On Render, which build command is typically used to install dependencies before deployment for a Node.js app?",
//     answer: "npm install"
//   },
//   {
//     type: "short",
//     question: "On Render deployment, which command is usually set as the 'Start Command' to run an Express.js app?",
//     answer: "node server.js"
//   }
// ]

  


router.get("/status", verifyToken, async (req, res) => {
    try {
        const studentId = req.user.id;
        const existingResult = await Result.findOne({ studentId });

        if (existingResult) {
            return res.json({ attempted: true });
        }
        res.json({ attempted: false });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});



/**
 * Get quiz questions (for students)
 * Returns only questions and options (no answerIndex)
 */
// router.get("/questions", verifyToken, (req, res) => {
//   try {
//     const payload = quizData.questions.map(q => {
//       if (q.type === "mcq") {
//         return { type: q.type, question: q.question, options: q.options };
//       } else {
//         return { type: q.type, question: q.question }; // No answer, no options
//       }
//     });
//     res.json(payload);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

router.get("/questions", verifyToken, (req, res) => {
  try {
    console.log("📥 /questions called");
    console.log("quizData:", quizData);   // log entire quizData

    if (!quizData || !quizData.questions) {
      throw new Error("quizData or quizData.questions is missing!");
    }

    let shuffled = shuffleArray(quizData.questions);
    console.log("Shuffled questions:", shuffled);

    const payload = shuffled.map(q => {
      if (!q.type || !q.question) {
        console.warn("⚠️ Bad question format:", q);
      }
      return {
        type: q.type,
        question: q.question,
        options: q.options || []
      };
    });

    res.json(payload);

  } catch (err) {
    console.error("🔥 Error in /questions route:", err.stack);
    res.status(500).json({ message: err.message, stack: err.stack });
  }
});

/**
 * Alternative route for compatibility: GET /api/quiz
 */
router.get("/", verifyToken, (req, res) => {
  try {
    const payload = quizData.questions.map(q => ({
      question: q.question,
      options: q.options
    }));
    res.json(payload);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * Submit quiz answers
 */
router.post("/submit", verifyToken, async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Only students can submit" });
  }

  const { answers } = req.body;
  if (!answers) return res.status(400).json({ message: "Missing answers" });

  const studentQuestions = getStudentQuestions(req.user.id);
  if (!studentQuestions) {
    return res.status(400).json({ message: "No active quiz session found" });
  }

  let score = 0;

  studentQuestions.forEach((q, i) => {
    const key = `q${i}`;
    const given = answers[key];
    if (given === undefined || given === null) return;

    if (q.type === "mcq") {
      if (typeof given === "number") {
        if (given === q.answerIndex) score++;
      } else {
        const correctOption = q.options[q.answerIndex];
        if (given === correctOption) score++;
      }
    } else if (q.type === "short") {
      function normalizeCode(code) {
        return String(code)
          .toLowerCase()
          .replace(/\s+/g, "")
          .replace(/['"]/g, '"')
          .replace(/;+/g, "")
          .trim();
      }
      if (normalizeCode(given) === normalizeCode(q.answer)) score++;
    }
  });

  const result = new Result({
    student: req.user.id,
    answers,
    score,
    total: studentQuestions.length,
    submittedAt: new Date(),
  });
  await result.save();

  // clear session after submit
  clearStudentQuestions(req.user.id);

  res.json({ message: "Quiz submitted successfully", score, total: studentQuestions.length });
});

export default router;