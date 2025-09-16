const quizquestions = [
  { id: 1, question: "Capital of India", options: ["Delhi", "Mumbai", "Kolkata"], correctanswer: "Delhi" },
  { id: 2, question: "2 + 2 =", options: ["3", "4", "5"], correctanswer: "4" },
  { id: 3, question: "Sun rises in", options: ["East", "West"], correctanswer: "East" }
];

let useranswer = ["Delhi", null, "East"]; // skipped Q2 = null

let scoreCounter = 0;

console.log("Q1:", quizquestions[0].question, quizquestions[0].options);
console.log("User Answer:", useranswer[0]);

console.log("Q2:", quizquestions[1].question, quizquestions[1].options);
console.log("User Answer:", useranswer[1]);

console.log("Q3:", quizquestions[2].question, quizquestions[2].options);
console.log("User Answer:", useranswer[2]);


let valid1 = (useranswer[0] != null);
let valid2 = (useranswer[1] != null);
let valid3 = (useranswer[2] != null);

console.log("Validation Q1:", valid1);
console.log("Validation Q2:", valid2);
console.log("Validation Q3:", valid3);

let correct1 = (useranswer[0] == quizquestions[0].correctanswer);
let correct2 = (useranswer[1] == quizquestions[1].correctanswer);
let correct3 = (useranswer[2] == quizquestions[2].correctanswer);

console.log("Is Q1 Correct:", correct1);
console.log("Is Q2 Correct:", correct2);
console.log("Is Q3 Correct:", correct3);

let feedback1 = "Incorrect";
let feedback2 = "Incorrect or unanswered";
let feedback3 = "Incorrect";

feedback1 = (correct1 && valid1 && "correct") || feedback1;
feedback2 = (correct2 && valid2 && "correct" ) || feedback2;
feedback3 = (correct3 && valid3 && "correct") || feedback3;

console.log("Q1 Feedback:", feedback1);
console.log("Q2 Feedback:", feedback2);
console.log("Q3 Feedback:", feedback3);

scoreCounter = scoreCounter + (correct1 * 1);
scoreCounter = scoreCounter + (correct2 * 1);
scoreCounter = scoreCounter + (correct3 * 1);

let unansweredQ2 = "Answered";
unansweredQ2 = (!valid2 && "Unanswered") || unansweredQ2;

let undefinedExample = undefined;

console.log("Q2 Status:", unansweredQ2);
console.log("Undefined Example:", undefinedExample);

console.log("Final Score:", scoreCounter, "/", quizquestions.length);