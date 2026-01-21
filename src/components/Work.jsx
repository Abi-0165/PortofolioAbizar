import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import assets from "../assets/assets/assets";

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: "01",
      title: "DocuMate",
      tags: ["Python", "AI", "GitHub API"],
      desc: "Sistem otomatis pembuat dokumentasi profesional dari repositori GitHub berbasis AI. Membantu software engineer menghasilkan dokumentasi proyek secara cepat, terstruktur, dan konsisten dalam format Markdown.",
      img: "documate.jpg",
      link: "https://github.com/AgileSoftDev-2025/DocuMate",
    },
    {
      id: "02",
      title: "TugasKu",
      tags: ["Laravel", "Gamification", "Web"],
      desc: "Aplikasi manajemen tugas yang mengintegrasikan konsep gamification. Dilengkapi fitur sistem streak dan visualisasi progres untuk meningkatkan motivasi belajar mahasiswa.",
      img: "tugasku.jpg",
      link: "https://github.com/pipinsupipin/TugasKuWebFix",
    },
    {
      id: "03",
      title: "Flight Data Visual",
      tags: ["Tableau", "Analysis", "Data"],
      desc: "Analisis operasional penerbangan di Nigeria. Mengubah dataset mentah menjadi dashboard interaktif untuk mengidentifikasi pola tren lalu lintas udara secara real-time.",
      img: "flight.jpg", // Ganti ke avdprak jika sudah ada
      link: "https://public.tableau.com/app/profile/ananda.aqeel/viz/NigeriaAirlinePerformancebyKelompok9AVDPrakI2/D3",
    },
  ];

  const experiences = [
    {
      role: "Co-Manager of Main Event",
      org: "TEDxUniversitas Airlangga",
      date: "Mei 2025 - Nov 2025",
      desc: "Memimpin tim teknis dalam perencanaan main event untuk 100+ peserta, pengembangan konsep standar TED, serta koordinasi rehearsal.",
      logo: "tedx.jpeg"
    },
    {
      role: "1st Field Coordinator",
      org: "Pengmas HIMSI 2025",
      date: "Mar 2025 - Jun 2025",
      desc: "Merancang program pengabdian masyarakat untuk 50+ siswa SMA dengan fokus pada Business Model Canvas (BMC).",
      logo: "himsi.jpg"
    },
    {
      role: "Vice Event Coordinator",
      org: "Get To Know Airlangga 4.0",
      date: "Mei 2024 - Jan 2025",
      desc: "Merencanakan agenda acara untuk 3.000+ peserta se-Jawa Timur dan berkoordinasi dengan vendor eksternal.",
      logo: "gtka.jpeg"
    },
    {
    role: "Staff SERA",
    org: "BEM FST Universitas Airlangga",
    date: "Feb 2024 - Des 2024",
    desc: "Terlibat dalam perencanaan dan pelaksanaan berbagai kegiatan seni dan olahraga fakultas untuk meningkatkan partisipasi serta budaya organisasi mahasiswa.",
    logo: "bemfst.png"
  },
  {
    role: "Staff",
    org: "Dewan Pengawas Organisasi HIMSI",
    date: "Feb 2024 - Des 2024",
    desc: "Mengawasi dan mengevaluasi kinerja serta program kerja HIMSI agar selaras dengan tujuan organisasi dan berjalan sesuai perencanaan.",
    logo: "himsi.jpg"
  },
  {
    role: "Master of Ceremonies",
    org: "Dekan Cup FST 2024",
    date: "Sep 2024 - Nov 2024",
    desc: "Memandu jalannya acara dan pameran seni dengan komunikasi yang interaktif serta menjaga alur acara tetap profesional dan menarik.",
    logo: "decup.jpeg"
  },
  {
    role: "Event Staff",
    org: "Dekan Cup FST 2024",
    date: "Apr 2024 - Nov 2024",
    desc: "Mengonsep dan mengeksekusi rangkaian acara dari pembukaan hingga penutupan, termasuk pengelolaan logistik dan koordinasi antar divisi.",
    logo: "decup.jpeg"
  },
  {
    role: "Liaison Officer",
    org: "Get To Know Airlangga 3.0",
    date: "Des 2023 - Feb 2024",
    desc: "Mendampingi dan mengoordinasikan peserta dari berbagai daerah, memastikan kenyamanan, keterlibatan, serta kelancaran kegiatan selama acara berlangsung.",
    logo: "gtka3.jpeg"
  },
  {
    role: "Head of Inventory Division",
    org: "Campus Expo Sembilan",
    date: "Des 2023 - Jan 2024",
    desc: "Mengelola dan memastikan ketersediaan seluruh perlengkapan acara lintas divisi guna mendukung operasional kegiatan secara optimal.",
    logo: "campex.jpeg"
  },
  {
    role: "Head of Public Relations",
    org: "Wanagala",
    date: "Agu 2023 - Nov 2023",
    desc: "Mengelola strategi komunikasi dan publikasi untuk membangun antusiasme peserta serta meningkatkan exposure acara.",
    logo: "wanagala.jpeg"
  },
  {
    role: "Master of Ceremonies",
    org: "Wanagala",
    date: "Agu 2023 - Nov 2023",
    desc: "Memandu jalannya acara dengan pembawaan komunikatif dan energik guna menciptakan suasana yang hidup dan berkesan.",
    logo: "wanagala.jpeg"
  },
  {
    role: "Head of Publication and Documentation",
    org: "The Competition'9 (C9)",
    date: "Des 2021 - Feb 2022",
    desc: "Mengelola publikasi, dokumentasi, serta produksi konten visual untuk mendukung konsep dan identitas acara secara menyeluruh.",
    logo: "c9.jpeg"
  }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  return (
    <div id="myWork" className="py-24 bg-white dark:bg-[#050505] min-h-screen overflow-hidden">
      
      {/* --- SECTION 1: PROJECTS SLIDER --- */}
      <div className="px-6 md:px-20 lg:px-40">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-sm uppercase tracking-[0.4em] text-[#5044E5] font-bold mb-2">Portfolio</h2>
            <h3 className="text-5xl font-black dark:text-white uppercase tracking-tighter">Selected Projects</h3>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-14 h-14 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all group"
            >
              <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            </button>
            <button 
              onClick={nextSlide}
              className="w-14 h-14 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all group"
            >
              <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="flex flex-col lg:flex-row gap-12 items-center"
            >
              <div className="w-full lg:w-3/5 h-[400px] md:h-[550px] overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-gray-900 relative group shadow-2xl">
                <img 
                  src={projects[currentIndex].img} 
                  alt={projects[currentIndex].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full text-black font-mono font-bold shadow-xl">
                  {projects[currentIndex].id}
                </div>
              </div>

              <div className="w-full lg:w-2/5 space-y-8">
                <div className="flex flex-wrap gap-2">
                  {projects[currentIndex].tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-[#5044E5] bg-[#5044E5]/10 px-3 py-1 rounded-md border border-[#5044E5]/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-4xl md:text-6xl font-bold dark:text-white leading-tight italic">
                  {projects[currentIndex].title}
                </h4>
                <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
                  {projects[currentIndex].desc}
                </p>
                <div className="pt-4">
                  <a 
                    href={projects[currentIndex].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-4 text-lg font-bold group dark:text-white"
                  >
                    <span className="bg-black dark:bg-white text-white dark:text-black w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      ↗
                    </span>
                    VIEW REPOSITORY
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-16 h-[2px] w-full bg-gray-100 dark:bg-gray-800 relative rounded-full">
            <motion.div 
              className="absolute h-full bg-[#5044E5] rounded-full shadow-[0_0_10px_#5044E5]"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / projects.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>
      </div>

      {/* --- SECTION 2: EXPERIENCE --- */}
      <section id="experience" className="mt-32 py-32 px-6 md:px-20 lg:px-40 bg-gray-50 dark:bg-[#0a0a0a] rounded-[3rem] md:rounded-[5rem] mx-4">
        <h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-20 text-center font-semibold italic underline decoration-[#5044E5] decoration-2 underline-offset-8">Organizational Journey</h2>
        
        <div className="max-w-4xl mx-auto space-y-16">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-8 border-l-2 border-[#5044E5]/20 pl-8 md:pl-12 relative group"
            >
              {/* Timeline Indicator */}
              <div className="absolute w-5 h-5 bg-white dark:bg-[#0a0a0a] border-4 border-[#5044E5] rounded-full -left-[11px] top-1 group-hover:scale-125 transition-transform duration-300 z-10 shadow-[0_0_15px_rgba(80,68,229,0.4)]"></div>
              
              {/* Organization Logo */}
              <div className="hidden sm:block flex-shrink-0">
                <div className="w-20 h-20 bg-white dark:bg-gray-900 rounded-2xl p-3 shadow-md border border-gray-100 dark:border-gray-800 group-hover:-rotate-6 transition-transform duration-500 overflow-hidden">
                  <img 
                    src={exp.logo} 
                    alt={exp.org} 
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-3">
                <span className="inline-block text-[#5044E5] font-mono text-sm font-bold bg-[#5044E5]/10 px-4 py-1 rounded-full">
                  {exp.date}
                </span>
                <h3 className="text-3xl font-bold dark:text-white leading-tight group-hover:text-[#5044E5] transition-colors">
                  {exp.role}
                </h3>
                <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                  {exp.org}
                </p>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl text-lg">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
    </div>
  );
};

export default Work;