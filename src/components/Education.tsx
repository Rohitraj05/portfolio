import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

interface EducationType {
  degree: string;
  school: string;
  date: string;
  score?: string;
  scoreType: "CGPA" | "Percentage";
  coursework: string[];
  achievements: string[];
  points: string[];
  icon: string;
}

export const EDUCATION: EducationType[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Lovely Professional University, Punjab",
    date: "2025 - 2027 (Pursuing)",
    score: "6.74 CGPA",
    scoreType: "CGPA",
    icon: "🎓",
    coursework: [
      "Advanced DSA",
      "Full Stack Development",
      "Cloud Computing",
      "Machine Learning",
      "Software Engineering",
    ],
    achievements: [
      "Active member of Developer Community",
      "Participated in HackManthan 2025",
    ],
    points: [
      "Currently pursuing MCA with specialization in Full Stack Development.",
      "Building MERN Stack projects and strengthening DSA skills.",
    ],
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "CIMAGE College, Patna",
    date: "2022 - 2025",
    score: "63%",
    scoreType: "Percentage",
    icon: "💻",
    coursework: [
      "Data Structures",
      "DBMS",
      "Operating Systems",
      "Java",
      "Web Technologies",
    ],
    achievements: [
      "Built multiple academic projects.",
      "Developed strong programming fundamentals.",
    ],
    points: [
      "Learned C, C++, Java and Database Management.",
      "Worked on web development and academic software projects.",
    ],
  },
  {
    degree: "Intermediate (PCM)",
    school: "M.P.S. Science College, Muzaffarpur",
    date: "2020 - 2022",
    score: "57%",
    scoreType: "Percentage",
    icon: "📚",
    coursework: [
      "Physics",
      "Chemistry",
      "Mathematics",
    ],
    achievements: [
      "Developed interest in programming and technology.",
    ],
    points: [
      "Completed Higher Secondary Education with Science stream.",
      "Built analytical and logical thinking skills.",
    ],
  },
];

const EducationCard = ({ edu }: { edu: EducationType }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: "linear-gradient(135deg,#111827,#1f2937)",
      color: "#fff",
      borderRadius: "18px",
      border: "1px solid rgba(34,211,238,0.2)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
      backdropFilter: "blur(10px)",
    }}
    contentArrowStyle={{
      borderRight: "7px solid #1f2937",
    }}
    date={edu.date}
    iconStyle={{
      background: "#0f172a",
      color: "#22d3ee",
      border: "2px solid #22d3ee",
      boxShadow: "0 0 15px rgba(34,211,238,.5)",
    }}
    icon={
      <div className="flex justify-center items-center w-full h-full text-xl">
        {edu.icon}
      </div>
    }
  >
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h3 className="text-white text-xl font-bold">
        {edu.degree}
      </h3>

      <p className="text-cyan-400 font-semibold mt-1">
        {edu.school}
      </p>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="inline-flex items-center gap-2 mt-4 px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30"
      >
        <span className="text-xs uppercase text-gray-300">
          {edu.scoreType}
        </span>

        <span className="font-bold text-cyan-400">
          {edu.score}
        </span>
      </motion.div>

      <ul className="mt-5 list-disc ml-5 space-y-2">
        {edu.points.map((point, index) => (
          <li
            key={index}
            className="text-gray-300 text-sm leading-relaxed"
          >
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <p className="uppercase text-xs tracking-widest text-gray-400 mb-3">
          Relevant Coursework
        </p>

        <div className="flex flex-wrap gap-2">
          {edu.coursework.map((course) => (
            <motion.span
              key={course}
              whileHover={{
                scale: 1.05,
              }}
              className="px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/20 text-gray-200 text-xs"
            >
              {course}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="uppercase text-xs tracking-widest text-gray-400 mb-3">
          Achievements
        </p>

        <div className="space-y-2">
          {edu.achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-2 text-cyan-300 text-sm"
            >
              <span>🏆</span>
              <span>{achievement}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  </VerticalTimelineElement>
);

export const Education = () => {
  return (
    <SectionWrapper idName="education">
      <>
        <motion.div
          variants={textVariant()}
          className="text-center"
        >
          <p className={styles.sectionSubText}>
            My Academic Journey
          </p>

          <h2 className={styles.sectionHeadText}>
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-400 text-sm">
            My educational journey has provided a strong foundation in
            computer science, software development, and problem-solving,
            helping me build practical skills through academic learning
            and real-world projects.
          </p>
        </motion.div>

        <div className="mt-16">
          <VerticalTimeline lineColor="rgba(34,211,238,.25)">
            {EDUCATION.map((edu, index) => (
              <EducationCard
                key={index}
                edu={edu}
              />
            ))}
          </VerticalTimeline>
        </div>
      </>
    </SectionWrapper>
  );
};