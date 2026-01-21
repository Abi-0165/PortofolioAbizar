import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Import Komponen
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Work from "./components/Work";

const App = () => {
  // 1. Logic Theme (Dark/Light) dengan LocalStorage agar tidak reset saat refresh
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 2. Variabel Animasi untuk Framer Motion (Reusable)
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className={`${theme} min-h-screen transition-colors duration-500`}>
      {/* Container utama dengan warna background yang halus */}
      <div className="bg-white text-gray-900 dark:bg-[#0b0b0b] dark:text-white selection:bg-primary selection:text-white">
        {/* Navigation */}
        <Navbar theme={theme} setTheme={setTheme} />

        <main>
          {/* Hero Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <Hero />
          </motion.section>

          {/* Skills Section */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <Skills />
          </motion.section>

          {/* Work Section (Experience & Projects) */}
          <Work />

          {/* Contact Section (Data berdasarkan Resume kamu) */}
          <motion.section
            id="contact-us"
            className="py-32 px-6 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h4 className="text-[#5044E5] font-bold mb-4 text-sm tracking-[0.4em] uppercase">
          Get In Touch
        </h4>

        {/* Judul Utama - Black Italic Style */}
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 dark:text-white uppercase leading-none">
          Let's work <br /> 
          <span className="italic text-gray-300 dark:text-gray-800">together.</span>
        </h2>

        {/* Deskripsi - Clean Medium Font */}
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400 mb-12 text-lg md:text-xl leading-relaxed font-medium">
          Saya selalu terbuka untuk kolaborasi di bidang <span className="text-black dark:text-white">IT</span>, 
          <span className="text-black dark:text-white"> event management</span>, atau sekadar berbagi 
          pengalaman tentang sistem informasi.
        </p>

        {/* Buttons - Pill Style */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <a
            href="mailto:abizarsasmita@gmail.com"
            className="w-full md:w-auto bg-[#5044E5] text-white px-12 py-5 rounded-full font-bold text-lg hover:shadow-[0_10px_30px_rgba(80,68,229,0.3)] hover:-translate-y-1 transition-all duration-300"
          >
            Send an Email ↗
          </a>
          <a
            href="https://www.linkedin.com/in/abizar-rasyidin-sasmita-a2b33b281"
            target="_blank"
            rel="noreferrer"
            className="w-full md:w-auto border border-gray-200 dark:border-gray-800 dark:text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
          >
            LinkedIn Profile
          </a>
            </div>
          </motion.section>
        </main>

        {/* Footer Minimalis */}
        <footer className="py-12 border-t border-gray-100 dark:border-gray-900">
          <div className="px-6 md:px-20 lg:px-40 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-bold text-xl">Abizar Sasmita</p>
              <p className="text-sm text-gray-500">
                Information Systems @ UNAIR
              </p>
            </div>

            <div className="flex gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">
                Home
              </a>
              <a
                href="#projects"
                className="hover:text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="hover:text-primary transition-colors"
              >
                Experience
              </a>
            </div>

            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} - Made with React & Tailwind
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
