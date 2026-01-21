import React from "react";
import assets from "../assets/assets/assets";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-20 lg:px-40 pt-20 bg-white dark:bg-[#050505]">
      {/* Container utama dibuat Flex Row untuk side-by-side */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 max-w-7xl mx-auto w-full">
        
        {/* KOLOM KIRI: Teks Perkenalan */}
        <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-sm md:text-base uppercase tracking-[0.4em] text-[#5044E5] font-bold mb-4">
              Information Systems Student
            </h3>
            
            {/* Styling Nama Senada dengan Work.jsx (Bold & Italic) */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85] mb-8 dark:text-white uppercase">
              Abizar <br /> 
              <span className="italic text-gray-300 dark:text-gray-800">Sasmita</span>
            </h1>

            <p className="max-w-2xl mx-auto lg:mx-0 text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
              Mahasiswa Sistem Informasi dengan minat kuat pada{" "}
              <span className="text-black dark:text-white font-semibold">pemrograman web</span>,{" "}
              <span className="text-black dark:text-white font-semibold">machine learning</span>, dan{" "}
              <span className="text-black dark:text-white font-semibold">visualisasi data</span>. 
              Aktif terlibat dalam organisasi dan berpengalaman dalam mengkoordinir event skala besar.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href="#contact-us"
                className="bg-[#5044E5] text-white px-8 py-4 rounded-full font-bold hover:shadow-[0_10px_20px_rgba(80,68,229,0.3)] transition-all"
              >
                Let's Talk
              </a>
              <a
                href="#myWork"
                className="group flex items-center gap-2 border border-gray-300 dark:border-gray-700 dark:text-white px-8 py-4 rounded-full font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                View Projects <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* KOLOM KANAN: Foto Profil (Sesuai Request: Mengikuti Coding Asli) */}
        <div className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2">
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Glow Efek (Asli) */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#5044E5] to-fuchsia-500 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            
            <img
              src="profile1.png"
              alt="Abizar Rasyidin Sasmita"
              className="relative 
                w-[380px]       /* HP */
                md:w-[460px]    /* Tablet */
                lg:w-[500px]    /* Laptop */
                xl:w-[560px]    /* Monitor */
                object-contain 
                transition-transform 
                duration-700 
                hover:scale-[1.05]
                drop-shadow-2xl" 
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;