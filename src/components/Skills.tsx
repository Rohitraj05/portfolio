import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motion";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiDocker,
  SiVercel,
  SiNetlify,
  SiFirebase,
  SiGit,
  SiGithub,
  SiFigma,
  SiC,
  SiCplusplus,
  SiOpenjdk,
} from "react-icons/si";
 

type Skill = {
  name: string;
  icon: React.ReactNode;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  percent: number;
  projects: number;
  color: string;
};

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "text-red-400 bg-red-400/10",
  Intermediate: "text-yellow-400 bg-yellow-400/10",
  Advanced: "text-green-400 bg-green-400/10",
  Expert: "text-cyan-400 bg-cyan-400/10",
};

const SKILLS_DATA: { category: string; emoji: string; skills: Skill[] }[] = [
  {
  category: "Programming Languages",
  emoji: "💻",
  skills: [
    {
      name: "C",
      icon: <SiC />,
      level: "Advanced",
      percent: 80,
      projects: 5,
      color: "#A8B9CC",
    },
    {
      name: "C++",
      icon: <SiCplusplus />,
      level: "Advanced",
      percent: 85,
      projects: 8,
      color: "#00599C",
    },
    {
      name: "Core Java",
      icon: <SiOpenjdk />,
      level: "Advanced",
      percent: 80,
      projects: 5,
      color: "#ED8B00",
    },
    {
      name: "JavaScript",
      icon: <SiJavascript />,
      level: "Advanced",
      percent: 85,
      projects: 8,
      color: "#F7DF1E",
    },
    {
      name: "TypeScript",
      icon: <SiTypescript />,
      level: "Intermediate",
      percent: 65,
      projects: 4,
      color: "#3178C6",
    },
  ],
},
  {
    category: "Frontend",
    emoji: "🎨",
    skills: [
      { name: "HTML", icon: <SiHtml5 />, level: "Expert", percent: 95, projects: 10, color: "#e34f26" },
      { name: "CSS", icon: <SiCss />, level: "Advanced", percent: 88, projects: 10, color: "#1572b6" },
      { name: "React", icon: <SiReact />, level: "Advanced", percent: 85, projects: 8, color: "#61dafb" },
      { name: "Next.js", icon: <SiNextdotjs />, level: "Intermediate", percent: 60, projects: 2, color: "#ffffff" },
      { name: "Redux", icon: <SiRedux />, level: "Intermediate", percent: 65, projects: 3, color: "#764abc" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Advanced", percent: 90, projects: 8, color: "#06b6d4" },
      { name: "Bootstrap", icon: <SiBootstrap />, level: "Advanced", percent: 80, projects: 5, color: "#7952b3" },
    ],
  },
  {
    category: "Backend",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, level: "Advanced", percent: 80, projects: 6, color: "#339933" },
      { name: "Express.js", icon: <SiExpress />, level: "Advanced", percent: 80, projects: 6, color: "#ffffff" },
    ],
  },
  {
    category: "Databases",
    emoji: "🗄️",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, level: "Advanced", percent: 80, projects: 5, color: "#47a248" },
      { name: "MySQL", icon: <SiMysql />, level: "Intermediate", percent: 60, projects: 2, color: "#4479a1" },
    ],
  },
  {
    category: "Cloud & Hosting",
    emoji: "☁️",
    skills: [
      { name: "Vercel", icon: <SiVercel />, level: "Advanced", percent: 85, projects: 6, color: "#ffffff" },
      { name: "Netlify", icon: <SiNetlify />, level: "Advanced", percent: 85, projects: 5, color: "#00c7b7" },
      { name: "Firebase", icon: <SiFirebase />, level: "Intermediate", percent: 65, projects: 3, color: "#ffca28" },
    ],
  },
  {
    category: "Tools",
    emoji: "🛠️",
    skills: [
      { name: "Postman", icon: <SiPostman />, level: "Advanced", percent: 85, projects: 6, color: "#ff6c37" },
      { name: "Docker", icon: <SiDocker />, level: "Beginner", percent: 30, projects: 1, color: "#2496ed" },
    ],
  },
  {
    category: "Version Control",
    emoji: "🔀",
    skills: [
      { name: "Git", icon: <SiGit />, level: "Advanced", percent: 85, projects: 10, color: "#f05032" },
      { name: "GitHub", icon: <SiGithub />, level: "Advanced", percent: 90, projects: 10, color: "#ffffff" },
    ],
  },
  {
    category: "Design",
    emoji: "✏️",
    skills: [
      { name: "Figma", icon: <SiFigma />, level: "Intermediate", percent: 55, projects: 2, color: "#f24e1e" },
    ],
  },
];

const ProgressBar = ({ percent, color }: { percent: number; color: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex-1 bg-gray-200 dark:bg-white/10 rounded-full h-2 overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={inView ? { width: `${percent}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
      />
    </div>
  );
};

const SkillRow = ({ skill, index }: { skill: Skill; index: number }) => (
  <motion.div
    variants={fadeIn("right", "spring", index * 0.08, 0.5)}
    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group border border-transparent hover:border-gray-200 dark:hover:border-white/10"
  >
    {/* Icon */}
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-transform group-hover:scale-110"
      style={{ color: skill.color, background: `${skill.color}22` }}
    >
      {skill.icon}
    </div>

    {/* Name + bar */}
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between mb-2 gap-2">
        <span className="font-semibold text-gray-900 dark:text-white text-sm truncate">{skill.name}</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${LEVEL_COLORS[skill.level]}`}>
            {skill.level}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{skill.percent}%</span>
        </div>
      </div>
      <ProgressBar percent={skill.percent} color={skill.color} />
      <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1.5">{skill.projects} projects</p>
    </div>
  </motion.div>
);

export const Skills = () => {
  return (
    <SectionWrapper idName="skills">
      <>
        <motion.div variants={textVariant()} className="text-center">
          <p className={styles.sectionSubText}>What I bring to the table</p>
          <h2 className={styles.sectionHeadText}>
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Skills.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKILLS_DATA.map((category, catIndex) => (
            <motion.div
              key={category.category}
              variants={fadeIn("up", "spring", catIndex * 0.1, 0.6)}
              className="glassmorphism-card p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-cyan-400/30 transition-all duration-300 shadow-premium"
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-200 dark:border-white/10">
                <span className="text-3xl">{category.emoji}</span>
                <h3 className="text-base font-bold text-gray-900 dark:text-white">{category.category}</h3>
                <span className="ml-auto text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-full">
                  {category.skills.length} skills
                </span>
              </div>
              <div className="flex flex-col gap-1">
                {category.skills.map((skill, i) => (
                  <SkillRow key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
