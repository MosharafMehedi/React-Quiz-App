import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

const categoryList = [
  {
    name: "HTML",
    icon: <i className="fab fa-html5 text-orange-500 text-3xl"></i>,
    desc: "Basic to advanced HTML questions",
  },
  {
    name: "React",
    icon: <i className="fab fa-react text-blue-500 text-3xl"></i>,
    desc: "Challenge your React knowledge",
  },
  {
    name: "Math",
    icon: <i className="fas fa-square-root-alt text-purple-600 text-3xl"></i>,
    desc: "Arithmetic, algebra, and logic problems",
  },
  {
    name: "English",
    icon: <i className="fas fa-book-open text-green-600 text-3xl"></i>,
    desc: "Grammar, vocabulary, and comprehension",
  },
];

const CategorySelect = () => {
  const { selectCategory } = useContext(QuizContext);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-1/2 flex flex-col justify-center items-center p-10 bg-gradient-to-br from-blue-100 to-white shadow-inner">
        <div className="max-w-md text-center space-y-6">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome to the Ultimate Quiz
          </h1>
          <p className="text-lg text-gray-600">
            Ready to test your skills? Choose a category and begin your
            challenge.
          </p>
          <img
            src="quiztime.jpg"
            alt="Quiz"
            className="w-42 mx-auto mt-4 h-50 "
          />
        </div>
      </div>

      {/* Category Cards */}
      <div className="md:w-1/2 p-10 bg-slate-100 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Select Your Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg">
          {categoryList.map((cat) => (
            <div
              key={cat.name}
              onClick={() => selectCategory(cat.name)}
              className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center shadow">
                  {cat.icon}
                </div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {cat.name}
                </h2>
                <p className="text-sm text-gray-500">{cat.desc}</p>
                <button className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-full text-sm group-hover:bg-blue-600">
                  Start Quiz
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySelect;
