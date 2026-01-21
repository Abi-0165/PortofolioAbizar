import React, { useEffect } from "react";
import assets from "../assets/assets/assets";

const ThemeToggleBtn = ({ theme, setTheme }) => {
  
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button 
      onClick={toggleTheme} 
      className="p-2 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
    >
      <img
        src={theme === "dark" ? assets.sun_icon : assets.moon_icon}
        className="w-6 h-6"
        alt="Toggle Theme"
      />
    </button>
  );
};

export default ThemeToggleBtn;