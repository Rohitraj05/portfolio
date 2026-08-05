import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const ABOUT_CARDS = [
  {
    icon: "👨‍💻",
    title: "Who I Am",
    color: "from-cyan-400/30 to-cyan-500/10",
    content:
      "A passionate Full Stack Developer pursuing MCA at Lovely Professional University. I build modern, scalable web applications with clean code and great user experiences.",
  },
  {
    icon: "🚀",
    title: "What I Do",
    color: "from-purple-400/30 to-purple-500/10",
    content:
      "I specialize in the MERN stack — MongoDB, Express.js, React, and Node.js — and build responsive, performant applications from database schema to pixel-perfect UI.",
  },
  {
    icon: "🎯",
    title: "Career Goal",
    color: "from-blue-400/30 to-blue-500/10",
    content:
      "To join a top-tier product company and contribute to engineering systems that impact millions of users. I'm deeply interested in AI, Cloud Computing, and Developer Tools.",
  },
  {
    icon: "💡",
    title: "Interests",
    color: "from-green-400/30 to-green-500/10",
    content:
      "Hackathons, competitive programming, open-source contributions, UI/UX design, and exploring the intersection of machine learning and modern web development.",
  },
];

const TECH_STACK = [
  "React", "Node.js", "MongoDB", "Express", "TypeScript",
  "Tailwind CSS", "Flutter", "Firebase", "Docker", "Git",
];

const SERVICES = [
  { title: "Full Stack Development", icon: "🌐" },
  { title: "Frontend Development", icon: "🎨" },
  { title: "Backend Development", icon: "⚙️" },
  { title: "REST API Development", icon: "🔌" },
  { title: "Responsive Web Design", icon: "📱" },
  { title: "Database Design", icon: "🗄️" },
  { title: "Deployment & DevOps", icon: "🚀" },
  { title: "Performance Optimization", icon: "⚡" },
];

type ServiceCardProps = {
  index: number;
  title: string;
  icon: string;
};

const ServiceCard = ({ index, title, icon }: ServiceCardProps) => (
  <Tilt options={{ max: 25, scale: 1.05, speed: 450 }} className="xs:w-[240px] w-full">
    <motion.div
      variants={fadeIn("up", "spring", 0.15 * index, 0.75)}
      className="w-full rounded-2xl p-[1px] bg-gradient-to-b from-cyan-400/40 to-purple-500/40 shadow-premium hover:shadow-cyan-500/30 transition-all duration-300 group"
    >
      <div className="glassmorphism-card rounded-2xl py-6 px-8 min-h-[200px] flex justify-center items-center flex-col gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-transparent group-hover:from-cyan-400/10 group-hover:to-purple-500/10 transition-all duration-500" />
        <div className="text-5xl group-hover:scale-125 group-hover:-translate-y-1 transition-transform duration-300 z-10">{icon}</div>
        <h3 className="text-gray-900 dark:text-white text-[16px] font-semibold text-center z-10">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

export const About = () => {
  return (
    <SectionWrapper idName="about">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Introduction</p>
          <h2 className={styles.sectionHeadText}>
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Me.</span>
          </h2>
        </motion.div>

        {/* 4-card grid: Who I Am, What I Do, Career Goal, Interests */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {ABOUT_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeIn("up", "spring", i * 0.15, 0.75)}
              whileHover={{ y: -6 }}
              className={`glassmorphism-card rounded-2xl p-6 flex flex-col gap-3 bg-gradient-to-br ${card.color} border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-premium`}
            >
              <div className="text-4xl mb-2">{card.icon}</div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg">{card.title}</h3>
              <p className="text-gray-600 dark:text-secondary text-sm leading-relaxed">{card.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Technologies chip row */}
        <motion.div variants={fadeIn("up", "spring", 0.6, 0.75)} className="mt-10">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-widest mb-4 text-center">Technologies I Use</p>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full text-sm font-medium glassmorphism border border-gray-200 dark:border-white/10 text-gray-700 dark:text-white hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-20 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-white/10 to-transparent" />
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-widest">What I Offer</p>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-white/10 to-transparent" />
        </div>

        {/* Service Cards */}
        <div className="mt-12 flex flex-wrap gap-6 justify-center">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
