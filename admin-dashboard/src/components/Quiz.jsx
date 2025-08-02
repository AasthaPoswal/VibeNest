import React, { useState } from "react";
import "./Quiz.css";
import confetti from "canvas-confetti";

const questions = [
  {
    id: "q1",
    question: "1. What's your ideal wake-up time?",
    options: [
      { label: "Early (Before 7 AM)", value: "early" },
      { label: "Mid-morning (8–10 AM)", value: "mid" },
      { label: "Late (After 10 AM)", value: "late" },
    ],
  },
  {
    id: "q2",
    question: "2. Are you more of a...",
    options: [
      { label: "Introvert", value: "introvert" },
      { label: "Ambivert", value: "ambivert" },
      { label: "Extrovert", value: "extrovert" },
    ],
  },
  {
    id: "q3",
    question: "3. Your room is usually...",
    options: [
      { label: "Super Neat", value: "neat" },
      { label: "Sometimes Messy", value: "avg" },
      { label: "Organized Chaos", value: "chaotic" },
    ],
  },
  {
    id: "q4",
    question: "4. Your music taste is...",
    options: [
      { label: "Calm/Instrumental", value: "soft" },
      { label: "Mixed Vibes", value: "balanced" },
      { label: "Energetic/Party", value: "loud" },
    ],
  },
  {
    id: "q5",
    question: "5. How often do you socialize at home?",
    options: [
      { label: "Rarely", value: "rarely" },
      { label: "Occasionally", value: "moderate" },
      { label: "Frequently", value: "frequent" },
    ],
  },
];

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");

  const handleOptionChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleNext = () => {
    const currentQuestion = questions[current];
    if (!answers[currentQuestion.id]) {
      alert("Please select an answer to proceed.");
      return;
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const values = Object.values(answers);
      let score = 0;
      values.forEach((val) => {
        if (["early", "introvert", "neat", "soft", "rarely"].includes(val)) score += 1;
        else if (["mid", "ambivert", "avg", "balanced", "moderate"].includes(val)) score += 2;
        else score += 3;
      });

      let finalResult = "";
      if (score <= 8) finalResult = "You're best matched with someone calm, quiet and tidy like you!";
      else if (score <= 12)
        finalResult = "You'd vibe best with someone who balances personal space and fun.";
      else finalResult = "You need a fun, social, energetic roommate who enjoys the buzz like you!";

      setResult(finalResult);

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="quiz-container">
      <h1>Roommate Match Quiz</h1>
      <div className="question-card active">
        <h3>{questions[current].question}</h3>
        {questions[current].options.map((opt) => (
          <label key={opt.value}>
            <input
              type="radio"
              name={questions[current].id}
              value={opt.value}
              checked={answers[questions[current].id] === opt.value}
              onChange={() => handleOptionChange(questions[current].id, opt.value)}
            />
            {opt.label}
          </label>
        ))}
      </div>
      {!result && (
        <button type="button" onClick={handleNext}>
          {current === questions.length - 1 ? "Submit" : "Next"}
        </button>
      )}
      {result && <div id="result">{result}</div>}
    </div>
  );
};

export default Quiz;