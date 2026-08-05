import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { logo, menu, close } from "../assets";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import MyResume from "../assets/Rohit CV.pdf";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

const NAV_LINKS = [
  { id: "about", title: "About" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "education", title: "Education" },
  { id: "certificates", title: "Certificates" },
  { id: "contact", title: "Contact" },
];

export const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for active sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -70% 0px" }
    );

    NAV_LINKS.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={cn(
        styles.paddingX,
        "w-full flex items-center py-4 fixed top-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] border-b border-gray-200 dark:border-white/10" 
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-3 group"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-premium group-hover:scale-110 transition-transform">
            R
          </div>
          <p className="text-gray-900 dark:text-white text-[18px] font-bold cursor-pointer flex">
            Rohit&nbsp;<span className="sm:block hidden font-normal text-cyan-600 dark:text-cyan-400">| Developer</span>
          </p>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="list-none flex flex-row gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="relative group flex flex-col justify-center">
                <a 
                  href={`#${link.id}`}
                  className={cn(
                    active === link.id ? "text-cyan-600 dark:text-cyan-400 font-semibold" : "text-gray-600 dark:text-gray-400 font-medium",
                    "hover:text-cyan-600 dark:hover:text-cyan-400 text-[16px] transition-colors"
                  )}
                  onClick={(e) => {
                    // Let native scroll handle it smoothly, just update state early
                    setActive(link.id);
                  }}
                >
                  {link.title}
                </a>
                {active === link.id && (
                  <motion.div 
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                  />
                )}
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4 border-l border-gray-300 dark:border-gray-700 pl-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-yellow-400"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            <a
              href={MyResume}
              download="Rohit_Raj_Resume.pdf"
              className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-5 py-2 rounded-full font-medium hover:scale-105 transition-transform shadow-premium"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle & Theme */}
        <div className="lg:hidden flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-yellow-400"
          >
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer dark:invert-0 invert"
            onClick={() => setToggle(!toggle)}
          />
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {toggle && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-[72px] right-0 h-[calc(100vh-72px)] w-64 bg-white dark:bg-[#0a0a0a] shadow-2xl border-l border-gray-200 dark:border-white/10 p-6 flex flex-col z-40 lg:hidden"
            >
              <ul className="list-none flex flex-col gap-6 flex-grow">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a 
                      href={`#${link.id}`}
                      className={cn(
                        active === link.id ? "text-cyan-600 dark:text-cyan-400 font-bold border-l-4 border-cyan-400 pl-3" : "text-gray-600 dark:text-gray-300 font-medium pl-4",
                        "text-[18px] transition-all block py-1"
                      )}
                      onClick={() => {
                        setActive(link.id);
                        setToggle(false);
                      }}
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto pt-6 border-t border-gray-200 dark:border-white/10">
                <a
                  href={MyResume}
                  download="Rohit_Raj_Resume.pdf"
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-5 py-3 rounded-xl font-semibold flex justify-center items-center shadow-premium"
                >
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};
