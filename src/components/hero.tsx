import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { ComputersCanvas } from "./canvas";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Resume from '../assets/Rohit CV.pdf'

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Problem Solver",
  "Creative Technologist",
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden bg-white dark:bg-primary transition-colors duration-300">
      {/* Animated Background Gradients & Particles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[120px] animate-pulse delay-700" />
      </div>

      <div
        className={cn(
          styles.paddingX,
          "absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-col items-start gap-5 z-10 pointer-events-none"
        )}
      >
        <motion.div style={{ y: y1, opacity }} className="flex flex-row items-start gap-5 w-full">
          {/* Side Line */}
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_15px_#06b6d4] dark:shadow-[0_0_15px_#22d3ee]" />
            <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-cyan-500 dark:from-cyan-400 to-transparent" />
          </div>

          {/* Text Content */}
          <div className="pointer-events-auto flex-1">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-white/5 border border-green-300 dark:border-white/10 mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 dark:bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600 dark:bg-green-500"></span>
              </span>
              <span className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide">Available for Hire</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-cyan-600 dark:text-cyan-400 text-xl font-medium tracking-wider mb-2"
            >
              Hello, World! 👋
            </motion.div>
            
            <h1 className={cn(styles.heroHeadText, "text-gray-900 dark:text-white leading-tight")}>
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600 dark:from-cyan-400 dark:to-purple-500 drop-shadow-sm">Rohit Raj</span>
            </h1>

            <div className="mt-4 h-10 flex items-center">
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className={cn(styles.heroSubText, "text-gray-600 dark:text-gray-300 font-light")}
              >
                {ROLES[roleIndex]}
              </motion.p>
            </div>

            {/* Buttons & Socials */}
            <div className="mt-8 flex flex-wrap gap-4 items-center z-20 pointer-events-auto">
              <a href={Resume} download className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                <FaDownload /> Download Resume
              </a>
              <a href="#contact" className="px-6 py-3 rounded-full border-2 border-cyan-500 dark:border-cyan-400 text-cyan-600 dark:text-cyan-400 font-semibold hover:bg-cyan-50 dark:hover:bg-cyan-400/10 hover:scale-105 transition-all">
                Hire Me
              </a>
              
              <div className="flex gap-3 items-center ml-2 lg:ml-4">
                <a href="https://github.com/Rohitraj05" target="_blank" rel="noreferrer" className="w-12 h-12 flex justify-center items-center rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 hover:scale-110 transition-all text-gray-700 dark:text-white text-xl">
                  <FaGithub />
                </a>
                <a href="https://www.linkedin.com/in/rohit-raj-3247902ba" target="_blank" rel="noreferrer" className="w-12 h-12 flex justify-center items-center rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 hover:scale-110 transition-all text-blue-600 dark:text-blue-400 text-xl">
                  <FaLinkedin />
                </a>
                <a href="https://leetcode.com/u/Rohit_raj950/" target="_blank" rel="noreferrer" className="w-12 h-12 flex justify-center items-center rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 hover:scale-110 transition-all text-orange-500 dark:text-orange-400 text-xl" title="LeetCode">
                  <SiLeetcode />
                </a>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 flex gap-8 pointer-events-auto">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">10+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Projects</p>
              </div>
              <div className="w-px h-12 bg-gray-300 dark:bg-white/20" />
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">5+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Certifications</p>
              </div>
              <div className="w-px h-12 bg-gray-300 dark:bg-white/20" />
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">2+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Years Coding</p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* 3D Model */}
      <div className="absolute top-0 right-0 w-full h-full z-0 pointer-events-auto">
         <ComputersCanvas />
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-10 pointer-events-auto">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-gray-300 dark:border-cyan-400/50 flex justify-center items-start p-2 hover:border-cyan-500 dark:hover:border-cyan-400 transition-colors bg-white/50 dark:bg-transparent backdrop-blur-sm">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-cyan-500 dark:bg-cyan-400 mb-1 shadow-[0_0_10px_#06b6d4] dark:shadow-[0_0_10px_#22d3ee]"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
