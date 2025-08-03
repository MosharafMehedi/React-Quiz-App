import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

const QuestionCard = () => {
  const {
    questions,
    currentQuestion,
    selectedOption,
    handleOptionSelect,
    goToNext,
  } = useContext(QuizContext);

  const question = questions[currentQuestion];

  return (
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8 space-y-6 animate-fade-in">
      {/* Category */}
      <div className="text-left">
        <p className="text-xl text-blue-500 uppercase tracking-wider font-weight: 700 text-center">
          {question.category}
        </p>
      </div>

      {/* Question Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Question {currentQuestion + 1}
        </h2>
        <span className="text-sm text-gray-500">
          {currentQuestion + 1} of {questions.length}
        </span>
      </div>

      {/* Question Text */}
      <h3 className="text-2xl font-bold text-gray-800">{question.question}</h3>

      {/* Options */}
      <div className="grid gap-4 mt-4">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionSelect(opt)}
            className={`text-left p-4 rounded-xl border transition-all
              ${
                selectedOption === opt
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <div className="pt-4">
        <button
          onClick={goToNext}
          disabled={!selectedOption}
          className={`w-full py-3 rounded-xl text-white text-lg font-semibold transition
            ${
              selectedOption
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gray-300 cursor-not-allowed"
            }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
