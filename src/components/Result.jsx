import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

const Result = () => {
  const { score, questions, resetQuiz } = useContext(QuizContext);

  const handleBackHome = () => {
    resetQuiz(); // Reset category & score
  };

  const percentage = Math.round((score / questions.length) * 100);
  const performance =
    percentage >= 90
      ? "Excellent! 🌟"
      : percentage >= 70
      ? "Great Job! 💪"
      : percentage >= 50
      ? "Good Try! 👍"
      : "Keep Practicing! 🔁";

  return (
    <div className="max-w-xl w-full bg-white p-10 rounded-3xl shadow-2xl text-center animate-fade-in space-y-6">
      <h1 className="text-4xl font-bold text-blue-600">🎉 Quiz Completed!</h1>

      {/* Circular Score Display */}
      <div className="flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-green-400 text-white flex items-center justify-center shadow-lg text-3xl font-bold">
          {score}/{questions.length}
        </div>
      </div>

      {/* Percentage & Performance Text */}
      <div className="space-y-1">
        <p className="text-xl text-gray-700 font-medium">{performance}</p>
        <p className="text-sm text-gray-500">You got {percentage}% correct.</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        <button
          onClick={resetQuiz}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          🔁 Retry Quiz
        </button>
        <button
          onClick={handleBackHome}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition"
        >
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};

export default Result;
