import { useState } from "react";
import { motion } from "framer-motion";
import { FaSchool, FaUniversity, FaCode } from "react-icons/fa";
import type { Variants } from "framer-motion";

const educationData = [
  {
    year: "2018 - 2020",
    title: "Secondary School (10th Grade)",
    institute: "Saifee Jamali English High School (GSEB)",
    description:
      "Completed SSC education under Gujarat Secondary and Higher Secondary Education Board with strong foundation in core subjects.",
    details:
      "Focused on Mathematics, Science, English, and foundational problem-solving skills.",
    icon: FaSchool,
  },
  {
    year: "2020 - 2022",
    title: "Higher Secondary (Science - Maths)",
    institute: "Nalanda School (GSEB)",
    description:
      "Completed 12th Science stream with Mathematics under GSEB board.",
    details:
      "Studied Physics, Chemistry, Mathematics and Computer fundamentals, building interest in programming and technology.",

    icon: FaUniversity,
  },
  {
    year: "2024 - Present",
    title: "B-tech Computer Science Engineering",
    institute: "ITM SLS Baroda University",
    description:
      "Pursuing B-Tech CSE degree with focus on modern software development and web technologies.",
    details:
      "Currently Passed 2nd year. Working on React, TypeScript, Node.js and full-stack projects. Building real-world applications and improving system design skills.",
    icon: FaCode,
  },
];

// Animations
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Education() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-24 py-16">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
          Education
        </h1>
        <p className="text-gray-400 mt-4">
          My academic journey and continuous learning path
        </p>
      </motion.div>

      {/* TIMELINE */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative ml-6 md:ml-12"
      >
        
        {educationData.map((itemData, index) => {
          const Icon = itemData.icon;
          const isOpen = active === index;

          return (
            <motion.div
              key={index}
              variants={item}
              className="mb-14 ml-6 relative"
            >
              {/* DOT */}
              <span className="absolute -left-3 md:-left-10 top-6 flex items-center justify-center w-8 h-8 bg-white rounded-full shadow-lg">
                <Icon className="text-black text-sm" />
              </span>

              {/* CARD */}
              <div
                onClick={() => setActive(isOpen ? null : index)}
                className="cursor-pointer relative p-6 rounded-2xl border border-gray-800 
                bg-white/5 backdrop-blur-xl 
                hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.08)]
                transition-all duration-300"
              >
                {/* TOP SECTION */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">{itemData.year}</p>

                    <h2 className="text-xl font-semibold mt-1">
                      {itemData.title}
                    </h2>

                    <p className="text-gray-300 text-sm mt-1">
                      {itemData.institute}
                    </p>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <p className="text-gray-400 mt-4 leading-relaxed">
                  {itemData.description}
                </p>

                {/* EXPANDABLE DETAILS */}
                <motion.div
                  initial={false}
                  animate={{
                    maxHeight: isOpen ? 200 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-gray-800 text-gray-300 text-sm leading-relaxed">
                    {itemData.details}
                  </div>
                </motion.div>

                {/* CLICK HINT */}
                <p className="text-xs text-gray-500 mt-4">
                  Click to {isOpen ? "collapse" : "expand"}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* BOTTOM GLOW */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-20 flex justify-center"
      >
        <div className="w-56 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>
      </motion.div>
    </div>
  );
}
