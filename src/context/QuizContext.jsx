import { createContext, useState } from "react";
import { questions as allQuestions } from "../data/questions";

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const selectCategory = (cat) => {
    setCategory(cat);
    const filtered = allQuestions.filter((q) => q.category === cat);
    setQuestions(filtered);
    resetQuiz(true);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const goToNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
      setSelectedOption("");
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = (soft = false) => {
    setScore(0);
    setCurrentQuestion(0);
    setIsFinished(false);
    setSelectedOption("");
    if (!soft) {
      setCategory("");
      setQuestions([]);
    }
  };

  return (
    <QuizContext.Provider
      value={{
        category,
        questions,
        currentQuestion,
        score,
        isFinished,
        selectedOption,
        handleOptionSelect,
        goToNext,
        resetQuiz,
        selectCategory,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
