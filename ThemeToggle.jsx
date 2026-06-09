import { Moon, Sun } from "lucide-react";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700 transition"
    >
      {darkMode ? (
        <Sun className="text-yellow-400" size={20} />
      ) : (
        <Moon className="text-white" size={20} />
      )}
    </button>
  );
}

export default ThemeToggle;