import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QuizProvider } from "./context/QuizContext";
import CategorySelect from "./components/CategorySelect";
import Quiz from "./page/Quiz";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

function App() {
  return (
    <QuizProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <div className="flex-grow">
            <Navbar />
            <Routes>
              <Route path="/" element={<MainRouter />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </QuizProvider>
  );
}

import { useContext } from "react";
import { QuizContext } from "./context/QuizContext";

const MainRouter = () => {
  const { category } = useContext(QuizContext);
  return category ? <Quiz /> : <CategorySelect />;
};

export default App;
