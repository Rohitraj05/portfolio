 import { motion } from "framer-motion";
import { ComputersCanvas } from "./canvas";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import myimage from "../assets/Myimage1.jpg"
const text = "I'm Rohit Raj";

const letterAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15, // each letter appears after 0.15s
      duration: 0.4,
    },
  }),
};

export const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      {/* Text Section */}
      <div
        className={cn(
          styles.paddingX,
          "absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5"
        )}
      >
        {/* Side Line */}
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        {/* Text Animation */}
        <div>
          <h1 className={cn(styles.heroHeadText, "text-white leading-tight")}>
            {text.split("").map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
                className={char === " " ? "mr-2" : ""}
              >
                <span className="text-[#915eff]">{char}</span>
              </motion.span>
            ))}
          </h1>

          <p className={cn(styles.heroSubText, "mt-2 text-white-100")}>
           an MCA student passionate about <br className="sm:block hidden" />
 full-stack web development
          </p>
        </div>
      </div>

      {/* 3D Model */}
      <ComputersCanvas />

      {/* Scroll Down */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
