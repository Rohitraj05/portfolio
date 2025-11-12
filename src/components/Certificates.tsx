 import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { cn } from "../utils/lib";

// ✅ Imported certificate images
import certificate1 from "../assets/Caertificate1.png";
import certificate2 from "../assets/caerificate2.png";
import certificate3 from "../assets/certificate3.jpeg";

// ✅ Certificate Data
export const CERTIFICATES = [
  {
    title: "Build Storm 2025 – Artificial Intelligence Workshop",
    org: "Play2Unite & Qubicsquare Technologies Pvt. Ltd.",
    description:
      "Actively participated in the Artificial Intelligence Workshop at Build Storm 2025 — a three-day celebration of technology, innovation, and creativity organized by Play2Unite in collaboration with Qubicsquare Technologies Pvt. Ltd. The event, held from 18th to 20th September 2025 at Lovely Professional University, provided hands-on learning in modern web and AI technologies.",
    image: certificate1,
    verify_link: "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
  {
    title: "Build Storm 2025 – Web Development Workshop",
    org: "Play2Unite & Qubicsquare Technologies Pvt. Ltd.",
    description:
      "Actively participated in the Web Development Workshop at Build Storm 2025 — a three-day celebration of technology, innovation, and creativity held at Lovely Professional University. The workshop offered practical learning and collaboration in modern web technologies.",
    image: certificate2,
    verify_link: "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
  {
    title: "HackManthan 2025 – Hackathon Participation",
    org: "Lovely Professional University × GeeksforGeeks × EventEye",
    description:
      "Successfully participated in HackManthan 2025 — a 24-hour hackathon focused on building innovative tech solutions to solve real-world problems using creative approaches and teamwork.",
    image: certificate3,
    verify_link:
      "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
];

// ✅ Certificate Card Component
const CertificateCard = ({ index, title, org, description, image, verify_link }: any) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.3, 0.75)}>
    <Tilt
      options={{ max: 25, scale: 1.05, speed: 400 }}
      className="bg-[#1d1836] p-5 rounded-2xl sm:w-[340px] w-full shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
    >
      <div className="relative w-full h-[220px] overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="mt-5 text-center">
        <h3 className="text-white font-semibold text-[20px]">{title}</h3>
        <p className="text-secondary text-[14px] mt-1 italic">{org}</p>
        <p className="mt-3 text-[14px] text-gray-400 leading-[22px]">{description}</p>

        {verify_link && (
          <a
            href={verify_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-cyan-400 hover:text-cyan-300 underline text-[14px]"
          >
            🔗 Verify Certificate
          </a>
        )}
      </div>
    </Tilt>
  </motion.div>
);

// ✅ Certificates Section
export const Certificates = () => {
  return (
    <SectionWrapper idName="certificates">
      <>
        {/* Section Title */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Achievements</p>
          <h2 className={styles.sectionHeadText}>Certificates</h2>
        </motion.div>

        {/* Intro Paragraph */}
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Here are some of the professional certifications I’ve earned — each representing a key
          milestone in my journey as a developer, innovator, and lifelong learner.
        </motion.p>

        {/* Certificate Grid */}
        <div className="mt-20 flex flex-wrap justify-center gap-10">
          {CERTIFICATES.map((cert, i) => (
            <CertificateCard key={i} index={i} {...cert} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
