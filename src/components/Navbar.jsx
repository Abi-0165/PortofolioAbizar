import React from "react";
import assets from "../assets/assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";

const Navbar = ({ theme, setTheme }) => {
  return (
    <nav className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800">
      <img
        /* Gunakan assets object jika logonya ada di sana */
        src={theme === "dark" ? "dark_logo.png":"light_logo.png"} 
        className="w-32 sm:w-40"
        alt="Logo"
      />
      
      {/* Menu Links */}
      <div className="text-gray-700 dark:text-white sm:text-sm max-sm:hidden flex sm:items-center gap-5">
        <a href="#" className="hover:text-primary transition-colors">Home</a>
        <a href="#profile" className="hover:text-primary transition-colors">Profile</a>
        <a href="#myWork" className="hover:text-primary transition-colors">My Work</a>
        <a href="#contact-us" className="hover:text-primary transition-colors">Contact Us</a>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />  
        <a
          href="#contact-us"
          className="text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full hover:opacity-90 transition-all"
        >
          connect <img src={assets.arrow_icon} className="w-3" alt="" />
        </a>
      </div>
    </nav>
  );
};
export default Navbar;
