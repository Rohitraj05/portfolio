import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motion";
import {
  SiGithub, SiLeetcode, SiGeeksforgeeks, SiHackerrank,
  SiCodechef
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";

const CODING_PROFILES = [
  {
    name: "GitHub",
    icon: <SiGithub size={36} />,
    link: "https://github.com/Rohitraj05",
    color: "#ffffff",
    bgColor: "#24292e",
    stats: [
      { label: "Repos", value: "20+" },
      { label: "Contributions", value: "100+" },
    ],
    description: "Open source projects & contributions",
  },
  {
    name: "LeetCode",
    icon: <SiLeetcode size={36} />,
    link: "https://leetcode.com/u/Rohitraj05/",
    color: "#ffa116",
    bgColor: "#1a1a2e",
    stats: [
      { label: "Solved", value: "50+" },
      { label: "Easy", value: "30+" },
      { label: "Medium", value: "20+" },
    ],
    description: "Algorithm & data structures practice",
  },
  {
    name: "GeeksforGeeks",
    icon: <SiGeeksforgeeks size={36} />,
    link: "https://www.geeksforgeeks.org/user/rohitraj05/",
    color: "#2f8d46",
    bgColor: "#1a1a2e",
    stats: [
      { label: "Problems", value: "30+" },
    ],
    description: "CS fundamentals & interview prep",
  },
  {
    name: "HackerRank",
    icon: <SiHackerrank size={36} />,
    link: "https://www.hackerrank.com/rohitraj05",
    color: "#2ec866",
    bgColor: "#1a1a2e",
    stats: [
      { label: "Badges", value: "5+" },
    ],
    description: "Skill certifications & challenges",
  },
  {
    name: "CodeChef",
    icon: <SiCodechef size={36} />,
    link: "https://www.codechef.com/users/rohitraj05",
    color: "#b92b27",
    bgColor: "#1a1a2e",
    stats: [
      { label: "Rating", value: "1200+" },
    ],
    description: "Competitive programming contests",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={36} />,
    link: "https://www.linkedin.com/in/rohit-raj-3247902ba",
    color: "#0077b5",
    bgColor: "#1a1a2e",
    stats: [
      { label: "Connections", value: "200+" },
    ],
    description: "Professional network & portfolio",
  },
];

const ProfileCard = ({ profile, index }: { profile: typeof CODING_PROFILES[0]; index: number }) => (
  <motion.a
    href={profile.link}
    target="_blank"
    rel="noopener noreferrer"
    variants={fadeIn("up", "spring", index * 0.12, 0.75)}
    whileHover={{ scale: 1.04, y: -8 }}
    className="glassmorphism-card flex flex-col p-6 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-cyan-400/50 shadow-premium hover:shadow-cyan-500/20 transition-all duration-300 group cursor-pointer"
  >
    {/* Icon + Name */}
    <div className="flex items-center gap-4 mb-4">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
        style={{ color: profile.color, background: `${profile.color}22` }}
      >
        {profile.icon}
      </div>
      <div>
        <h3 className="text-gray-900 dark:text-white font-bold text-lg group-hover:text-cyan-400 dark:group-hover:text-cyan-400 transition-colors">
          {profile.name}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-xs">{profile.description}</p>
      </div>
    </div>

    {/* Stats */}
    <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-gray-200 dark:border-white/10">
      {profile.stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center bg-gray-100 dark:bg-white/5 px-3 py-2 rounded-xl flex-1 min-w-[60px]">
          <span className="font-bold text-gray-900 dark:text-white text-sm" style={{ color: profile.color }}>
            {stat.value}
          </span>
          <span className="text-gray-500 dark:text-gray-400 text-[10px] uppercase tracking-wide">{stat.label}</span>
        </div>
      ))}
    </div>

    {/* View Profile link */}
    <div className="flex items-center gap-2 mt-3 text-gray-400 dark:text-gray-500 text-xs font-medium group-hover:text-cyan-400 dark:group-hover:text-cyan-400 transition-colors">
      <FaExternalLinkAlt size={10} />
      View Profile
    </div>
  </motion.a>
);

export const CodingProfiles = () => {
  return (
    <SectionWrapper idName="coding-profiles">
      <>
        <motion.div variants={textVariant()} className="text-center">
          <p className={styles.sectionSubText}>My Online Presence</p>
          <h2 className={styles.sectionHeadText}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Coding Profiles.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CODING_PROFILES.map((profile, index) => (
            <ProfileCard key={profile.name} profile={profile} index={index} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
