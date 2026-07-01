import { useState } from "react";
import Hi from "./Hi";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">

      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

          <h1 className="text-3xl font-bold text-blue-600">
            Form Validation
          </h1>

          <div className="space-x-8">

            <button
              onClick={() => setActivePage("home")}
              className={`font-semibold ${
                activePage === "home"
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Home
            </button>

            <button
              onClick={() => setActivePage("contact")}
              className={`font-semibold ${
                activePage === "contact"
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Contact
            </button>

            <button
              onClick={() => setActivePage("feedback")}
              className={`font-semibold ${
                activePage === "feedback"
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Feedback
            </button>

          </div>

        </div>
      </nav>

      {/* Page Content */}
      <div className="flex justify-center items-center py-10">

        <Hi page={activePage} />

      </div>

    </div>
  );
}

export default App;