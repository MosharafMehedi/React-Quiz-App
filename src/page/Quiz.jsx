import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import QuestionCard from "../components/QuestionCard";
import Result from "../components/Result";

const Quiz = () => {
  const { isFinished, currentQuestion, questions } = useContext(QuizContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-4">
      {isFinished ? <Result /> : <QuestionCard />}
    </div>
  );
};

export default Quiz;
