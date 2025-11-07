 import { styles } from "../styles";
import { cn } from "../utils/lib";

const Footer = () => {
  return (
    <footer
      className={cn(
        styles.paddingX,
        "w-full flex flex-col sm:flex-row items-center justify-between py-6 bg-[#0f0f1a] border-t border-gray-700/30"
      )}
    >
      {/* Copyright */}
      <p className="text-gray-300 text-sm sm:text-md font-medium text-center sm:text-left mb-4 sm:mb-0">
        © <span className="text-white font-bold tracking-wide">Rohit&nbsp;Raj</span> — All Rights Reserved
      </p>

      {/* Social Links */}
      <ul className="flex gap-6">
        {/* 🔗 LinkedIn */}
        <li>
          <a
            href="https://www.linkedin.com/in/rohit-raj-3247902ba?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="transition-transform duration-300 hover:scale-110"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
              alt="LinkedIn"
              className="h-6 w-6 invert hover:drop-shadow-[0_0_6px_rgba(0,191,255,0.6)]"
            />
          </a>
        </li>

        {/* 🧠 GitHub */}
        <li>
          <a
            href="https://github.com/Rohitraj05"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="transition-transform duration-300 hover:scale-110"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
              alt="GitHub"
              className="h-6 w-6 invert hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.6)]"
            />
          </a>
        </li>

        {/* 📸 Instagram */}
        <li>
          <a
            href="https://www.instagram.com/rohit_raj2005"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            className="transition-transform duration-300 hover:scale-110"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg"
              alt="Instagram"
              className="h-6 w-6 invert hover:drop-shadow-[0_0_6px_rgba(255,105,180,0.6)]"
            />
          </a>
        </li>

        {/* 📘 Facebook */}
        <li>
          <a
            href="https://www.facebook.com/rohit.raj2005"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            className="transition-transform duration-300 hover:scale-110"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg"
              alt="Facebook"
              className="h-6 w-6 invert hover:drop-shadow-[0_0_6px_rgba(30,144,255,0.6)]"
            />
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;
