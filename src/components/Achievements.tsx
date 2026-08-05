import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motion";

type Achievement = { value: number; suffix: string; title: string; icon: string };

const ACHIEVEMENTS: Achievement[] = [
  { value: 10, suffix: "+", title: "Projects Completed", icon: "🚀" },
  { value: 5, suffix: "+", title: "Certifications Earned", icon: "🏆" },
  { value: 1000, suffix: "+", title: "Coding Hours", icon: "⏱️" },
  { value: 2, suffix: "+", title: "Hackathons", icon: "💡" },
  { value: 100, suffix: "+", title: "GitHub Contributions", icon: "🐙" },
];

function useCountUp(target: number, isInView: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return count;
}

const AchievementCard = ({ achievement, index }: { achievement: Achievement; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useCountUp(achievement.value, isInView);

  return (
    <motion.div
      ref={ref}
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glassmorphism-card flex flex-col items-center justify-center p-8 rounded-2xl border border-gray-200 dark:border-cyan-400/20 shadow-premium hover:shadow-cyan-500/20 hover:border-cyan-400/60 dark:hover:border-cyan-400/60 transition-all duration-300 cursor-default"
    >
      <div className="text-4xl mb-3">{achievement.icon}</div>
      <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
        {count}{achievement.suffix}
      </h3>
      <p className="text-gray-500 dark:text-secondary text-sm md:text-base font-medium text-center uppercase tracking-wider mt-2">
        {achievement.title}
      </p>
    </motion.div>
  );
};

export const Achievements = () => {
  return (
    <SectionWrapper idName="achievements">
      <>
        <motion.div variants={textVariant()} className="text-center">
          <p className={styles.sectionSubText}>My Impact</p>
          <h2 className={styles.sectionHeadText}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Achievements.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <AchievementCard key={achievement.title} achievement={achievement} index={index} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
