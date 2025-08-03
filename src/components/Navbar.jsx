import { ClipboardList } from "lucide-react"; // or use your desired icon
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-200 shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-center">
        <Link to="/" className="flex items-center space-x-2">
          <ClipboardList className="text-blue-600 w-6 h-6" />
          <span className="text-xl font-bold text-blue-600">Quiz App</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
