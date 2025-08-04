import { Link, useNavigate } from "react-router-dom";

function Navbar({ isAuthenticated, onLogout}) {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/dashboard")}>
          ExpenseTracker
        </h1>
        <div className="space-x-4">
          <Link to="/add-transaction" className="hover:text-gray-200">
            add transaction
          </Link>
          <Link to="/report" className="hover:text-gray-200">
            Report
          </Link>

          {isAuthenticated ? (
            <button onClick={onLogout} className="hover:text-gray-200">
              Logout
            </button>
          ) : (
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
