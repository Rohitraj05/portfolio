import { styles } from "../styles";
import { cn } from "../utils/lib";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaArrowUp, FaDownload, FaHeart } from "react-icons/fa";
import {
  SiReact, SiVite, SiTailwindcss, SiFramer, SiThreedotjs
} from "react-icons/si";
import MyResume from "../assets/Rohit CV.pdf";

const FOOTER_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  { href: "https://github.com/Rohitraj05", icon: <FaGithub size={20} />, label: "GitHub", hoverColor: "hover:text-white hover:bg-gray-800" },
  { href: "https://www.linkedin.com/in/rohit-raj-3247902ba", icon: <FaLinkedin size={20} />, label: "LinkedIn", hoverColor: "hover:text-white hover:bg-blue-600" },
  { href: "https://www.instagram.com/rohit_raj2005", icon: <FaInstagram size={20} />, label: "Instagram", hoverColor: "hover:text-white hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-600" },
  { href: "mailto:rohitraj000200@gmail.com", icon: <FaEnvelope size={20} />, label: "Email", hoverColor: "hover:text-white hover:bg-red-500" },
];

const BUILT_WITH = [
  { icon: <SiReact />, label: "React" },
  { icon: <SiVite />, label: "Vite" },
  { icon: <SiTailwindcss />, label: "Tailwind" },
  { icon: <SiFramer />, label: "Framer Motion" },
  { icon: <SiThreedotjs />, label: "Three.js" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-50 dark:bg-[#050816] border-t border-gray-200 dark:border-cyan-400/20 pt-16 pb-8 relative overflow-hidden">
      {/* Top gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      <div className={cn(styles.paddingX, "max-w-7xl mx-auto")}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4 cursor-pointer group" onClick={scrollToTop}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-premium group-hover:scale-110 transition-transform">
                R
              </div>
              <p className="text-gray-900 dark:text-white text-xl font-bold">
                Rohit<span className="text-cyan-500 dark:text-cyan-400">Raj</span>
              </p>
            </div>
            <p className="text-gray-500 dark:text-secondary text-sm max-w-xs leading-relaxed mb-6">
              A passionate Full Stack Developer building scalable, beautiful, and user-centric digital experiences that make a difference.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 transition-all duration-200 hover:scale-110",
                    s.hoverColor
                  )}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-base mb-5 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-gray-500 dark:text-secondary hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-sm font-medium group flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-cyan-500 dark:bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resume & Contact */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-base mb-5 uppercase tracking-widest text-sm">Get In Touch</h4>
            <div className="flex flex-col gap-4">
              <a href={MyResume} download="Rohit_Raj_Resume.pdf"
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-cyan-500/50 dark:border-cyan-400/50 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-400/10 transition-all text-sm font-semibold group">
                <FaDownload className="group-hover:-translate-y-0.5 transition-transform" /> Download Resume
              </a>
              <a href="mailto:rohitraj000200@gmail.com"
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-purple-400/50 hover:text-purple-600 dark:hover:text-purple-400 transition-all text-sm font-semibold group">
                <FaEnvelope className="group-hover:scale-110 transition-transform" /> Send Email
              </a>
            </div>
          </div>
        </div>

        {/* Built With */}
        <div className="py-6 border-t border-b border-gray-200 dark:border-white/5 flex flex-wrap items-center justify-center gap-4">
          <span className="text-gray-400 dark:text-gray-500 text-sm flex items-center gap-1.5 font-medium">
            Built with <FaHeart className="text-red-500 text-xs" /> using
          </span>
          {BUILT_WITH.map((tech) => (
            <div key={tech.label} className="flex items-center gap-1.5 bg-gray-100 dark:bg-white/5 px-3 py-1.5 rounded-full text-gray-600 dark:text-gray-400 text-xs font-medium border border-gray-200 dark:border-white/10">
              <span className="text-base">{tech.icon}</span> {tech.label}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
            © {year}{" "}
            <span className="text-gray-900 dark:text-white font-semibold">Rohit Raj</span>. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 px-4 py-2 rounded-full text-sm font-medium border border-gray-200 dark:border-white/10 hover:border-cyan-400/50 transition-all"
          >
            Back to Top <FaArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
