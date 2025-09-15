const quizData = {
  questions: [
  {
    type: "mcq",
    question: "Which of the following is an immutable data type in Python?",
    options: ["list", "tuple", "set", "dictionary"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which of these is a valid list declaration?",
    options: ["list = (1,2,3)", "list = [1,2,3]", "list = {1,2,3}", "list = <1,2,3>"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which of these cannot be used as a variable name?",
    options: ["age", "student1", "1student", "_name"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which symbol is used for single-line comments in Python?",
    options: ["//", "#", "/*", "--"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which function gives the number of elements in a list?",
    options: ["size()", "len()", "count()", "length()"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which method adds an element at the end of a list?",
    options: ["insert()", "append()", "extend()", "push()"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which of these statements creates a tuple?",
    options: ["t = (1,2,3)", "t = [1,2,3]", "t = {1,2,3}", "t = tuple[1,2,3]"],
    answerIndex: 0
  },
  {
    type: "mcq",
    question: "Which operator is used to check membership in a list?",
    options: ["is", "==", "in", "contains"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "What is the output of len((10,20,30))?",
    options: ["2", "3", "30", "Error"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which of these keywords is used for conditional branching?",
    options: ["if", "loop", "def", "break"],
    answerIndex: 0
  },
  {
    type: "mcq",
    question: "What is the correct syntax for an else statement?",
    options: ["else:", "otherwise:", "else()", "end:"],
    answerIndex: 0
  },
  {
    type: "mcq",
    question: "Which of these loops runs at least once even if the condition is false?",
    options: ["for", "while", "do-while", "loop"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which Python loop is used to iterate over a sequence?",
    options: ["while", "for", "loop", "iterate"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "What is the output of 5 % 2?",
    options: ["2", "1", "0", "Error"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which of these variable names is invalid?",
    options: ["first_name", "FirstName", "first-name", "_firstname"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which method removes the last element of a list?",
    options: ["remove()", "discard()", "pop()", "delete()"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which data type can store duplicate values?",
    options: ["set", "list", "dictionary (keys)", "None"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "What is the result of [1,2] + [3,4]?",
    options: ["[1,2,3,4]", "[1,2]+[3,4]", "Error", "(1,2,3,4)"],
    answerIndex: 0
  },
  {
    type: "mcq",
    question: "Which statement will skip the current iteration in a loop?",
    options: ["break", "exit", "continue", "pass"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which statement is used to stop a loop?",
    options: ["stop", "exit", "break", "end"],
    answerIndex: 2
  },
  {
    type: "mcq",
    question: "Which of these is a nested list?",
    options: ["[1,2,3]", "[[1,2],[3,4]]", "(1,2,3)", "{1,2,3}"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which function converts data into a string?",
    options: ["str()", "int()", "repr()", "string()"],
    answerIndex: 0
  },
  {
    type: "mcq",
    question: "Which loop is best when the number of iterations is known?",
    options: ["while", "for", "do-while", "repeat"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "What is the output of bool([])?",
    options: ["True", "False", "Error", "None"],
    answerIndex: 1
  },
  {
    type: "mcq",
    question: "Which function checks the type of a variable?",
    options: ["id()", "type()", "class()", "var()"],
    answerIndex: 1
  },

  {
    type: "short",
    question: "What is the keyword used for conditional branching?",
    answer: "if"
  },
  {
    type: "short",
    question: "Write the symbol used for a single-line comment in Python.",
    answer: "#"
  },
  {
    type: "short",
    question: "What is the output of len([10,20,30,40])?",
    answer: "4"
  },
  {
    type: "short",
    question: "Which keyword is used to exit a loop?",
    answer: "break"
  },
  {
    type: "short",
    question: "What is the output of type((1,2))?",
    answer: "tuple"
  },
  {
    type: "short",
    question: "Give one rule for naming variables in Python.",
    answer: "A variable name cannot start with a number"
  },
  {
    type: "short",
    question: "What will print(range(3)) output?",
    answer: "range(0, 3)"
  },
  {
    type: "short",
    question: "Which function converts string to integer?",
    answer: "int()"
  },
  {
    type: "short",
    question: "What is the output of bool('Python')?",
    answer: "True"
  },
  {
    type: "short",
    question: "Write a keyword used for skipping to the next loop iteration.",
    answer: "continue"
  }
]
}

export default quizData;
