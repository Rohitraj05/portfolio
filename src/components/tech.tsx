import { motion } from "framer-motion";
import { BallCanvas } from "./canvas";
import { TECHNOLOGIES } from "../constants";
import { SectionWrapper } from "../hoc";

export const Tech = () => {
  return (
    <SectionWrapper idName="tech">
      <div className="flex flex-row flex-wrap justify-center gap-14 mt-10">
        {/* Iterate over each technology */}
        {TECHNOLOGIES.map((technology, index) => (
          <motion.div
            key={technology.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative w-28 h-28 group"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            {/* 3D Ball */}
            <BallCanvas icon={technology.icon} />
            
            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-tertiary px-3 py-1 rounded-md text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-cyan-400/30 shadow-premium">
              {technology.name}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
