import { motion } from "framer-motion";
import {
  FaSchool,
  FaLaptopCode,
  FaReact,
  FaBriefcase,
  FaRocket,
} from "react-icons/fa";
import type { Variants } from "framer-motion";


const journeyData = [
  {
    year: "2024",
    title: "Started Programming Journey",
    description:
      "Began learning HTML, CSS and JavaScript. Built first static websites and understood web basics.",
    icon: FaSchool,
  },
  {
    year: "2025 (Early)",
    title: "Frontend Development Focus",
    description:
      "Learned React.js, TypeScript and Tailwind CSS. Started building dynamic web applications.",
    icon: FaLaptopCode,
  },
  {
    year: "2026 (Early)",
    title: "Advanced React & Projects",
    description:
      "Built multiple projects including dashboards, resume systems and UI-heavy applications.",
    icon: FaReact,
  },
  {
    year: "2026 (Mid)",
    title: "Real-world Development Experience",
    description:
      "Worked on full-stack concepts, APIs, authentication systems and improved architecture.",
    icon: FaBriefcase,
  },
  {
    year: "Future",
    title: "Full-Stack Develpment ",
    description:
      "Goal is to build scalable applications and contribute to real-world production systems.",
    icon: FaRocket,
  },
];

// Animation variants
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Journey() {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-20 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
          My Journey
        </h1>
        <p className="text-gray-400 mt-3">
          A timeline of my growth as a developer
        </p>
      </motion.div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative border-l border-gray-700 ml-4 md:ml-10"
      >
        {journeyData.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="mb-12 ml-6 group"
            >
              {/* Dot */}
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-white rounded-full group-hover:scale-125 transition">
                <Icon className="text-black text-sm" />
              </span>

              {/* Card */}
              <div className="bg-gradient-to-b from-zinc-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-white transition-all duration-300">
                {/* Year */}
                <span className="text-gray-500 text-sm">
                  {item.year}
                </span>

                {/* Title */}
                <h2 className="text-xl font-semibold mt-1 group-hover:text-white">
                  {item.title}
                </h2>

                {/* Description */}
                <p className="text-gray-400 mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-16 flex justify-center"
      >
        <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-40"></div>
      </motion.div>
    </div>
  );
}