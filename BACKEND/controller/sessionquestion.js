// sessionQuestions.js
const studentSessions = {}; // in-memory store: { studentId: [questions] }

export function setStudentQuestions(studentId, questions) {
  studentSessions[studentId] = questions;
}

export function getStudentQuestions(studentId) {
  return studentSessions[studentId];
}

export function clearStudentQuestions(studentId) {
  delete studentSessions[studentId];
}
