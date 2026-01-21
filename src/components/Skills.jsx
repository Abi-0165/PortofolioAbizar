import React from "react";
import { 
  Code2, 
  Database, 
  Layout, 
  Zap,
  ShieldCheck
} from "lucide-react"; 
import { motion } from "framer-motion";

const Skills = () => {
  const hardSkills = [
    { 
      name: "Web Development", 
      icon: <Layout size={22} />, 
      desc: "Fokus pada fungsionalitas, user experience, dan integrasi sistem." 
    },
    { 
      name: "Event Planning", 
      icon: <Zap size={22} />, 
      desc: "Berpengalaman mengelola agenda untuk 3.000+ peserta se-Jawa Timur." 
    },
    { 
      name: "Data Analysis", 
      icon: <Database size={22} />, 
      desc: "Menggunakan IBM Granite untuk klasifikasi dan ringkasan data kompleks." 
    },
    { 
      name: "Technical Documentation", 
      icon: <Code2 size={22} />, 
      desc: "Otomasi dokumentasi profesional menggunakan Python dan GitHub API." 
    }
  ];

  const softSkills = [
    "Public Speaking",
    "Leadership",
    "Project Coordination",
    "Strategic Thinking",
    "Teamwork",
    "Problem Solving"
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-20 lg:px-40 bg-white dark:bg-[#050505]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Kolom Kiri: Hard Skills */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm uppercase tracking-[0.4em] text-[#5044E5] mb-4 font-bold">
            Technical Expertise
          </h2>
          <h3 className="text-5xl md:text-6xl font-black tracking-tighter mb-12 dark:text-white uppercase leading-none">
            Hard <br /> 
            <span className="italic text-gray-300 dark:text-gray-800">Skills.</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {hardSkills.map((skill, index) => (
              <div key={index} className="p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 hover:border-[#5044E5] transition-all duration-300 group bg-gray-50/50 dark:bg-[#0a0a0a]">
                <div className="w-12 h-12 bg-white dark:bg-gray-800 text-[#5044E5] rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#5044E5] group-hover:text-white transition-all duration-300">
                  {skill.icon}
                </div>
                <h4 className="font-bold text-xl mb-3 dark:text-white uppercase tracking-tight">{skill.name}</h4>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm font-medium">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Kolom Kanan: Soft Skills & Education */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-sm uppercase tracking-[0.4em] text-gray-400 mb-4 font-bold">
            Complementary
          </h2>
          <h3 className="text-5xl md:text-6xl font-black tracking-tighter mb-10 dark:text-white uppercase leading-none">
            Soft <br /> 
            <span className="italic text-gray-300 dark:text-gray-800">Strengths.</span>
          </h3>

          <div className="flex flex-wrap gap-3 mb-16">
            {softSkills.map((skill, index) => (
              <span key={index} className="px-6 py-3 rounded-full border border-gray-200 dark:border-gray-800 dark:text-gray-300 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>

          {/* Pendidikan: Universitas Airlangga (Elegant Design) */}
          <div className="group relative p-10 rounded-[3rem] bg-black dark:bg-white text-white dark:text-black overflow-hidden transition-transform duration-500 hover:scale-[1.02]">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[1px] w-8 bg-[#5044E5]"></div>
                <h4 className="text-[#5044E5] text-xs font-black uppercase tracking-[0.2em]">Education</h4>
              </div>
              <p className="text-3xl font-black uppercase tracking-tighter mb-1">Information Systems</p>
              <p className="text-lg font-medium opacity-70 italic">Universitas Airlangga (GPA: 3.68/4.00)</p>
            </div>
            
            {/* Dekorasi Ikon Elegan */}
            <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500 rotate-12">
              <ShieldCheck size={160} />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;