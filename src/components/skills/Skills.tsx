import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaFigma } from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiJavascript,
} from "react-icons/si";

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    category: "Database",
    skills: [{ name: "MongoDB", icon: SiMongodb }],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git & GitHub", icon: FaGitAlt },
      { name: "Figma", icon: FaFigma },
      { name: "VS Code", icon: FaGitAlt },
    ],
  },
];

export default function Skills() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white px-6 md:px-20 py-20">
      {/* Background Glow */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />

      

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Skills & Technologies
          </h1>

          <p className="mt-5 text-lg text-zinc-400 max-w-2xl mx-auto">
            Technologies, frameworks and tools I use to build modern web
            applications and digital experiences.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((section, index) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                backdrop-blur-xl
                transition-all
                hover:border-white/30
              "
            >
              <h2 className="mb-8 text-2xl font-semibold">
                {section.category}
              </h2>

              <div className="flex flex-wrap gap-4">
                {section.skills.map((skill, i) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={i}
                      whileHover={{
                        scale: 1.08,
                        y: -4,
                      }}
                      className="
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-white/10
                        bg-zinc-900/60
                        px-4
                        py-3
                        transition-all
                        hover:border-white/40
                      "
                    >
                      <Icon className="text-xl" />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* What I Build */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
    mt-16
    rounded-3xl
    border
    border-white/10
    bg-white/[0.03]
    p-8
    backdrop-blur-xl
  "
        >
          <h2 className="text-3xl font-semibold mb-8">Core Strengths</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="text-xl font-medium mb-2">Responsive Design</h3>
              <p className="text-zinc-400">
                Creating layouts that work seamlessly across desktops, tablets
                and mobile devices.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="text-xl font-medium mb-2">
                Modern UI Development
              </h3>
              <p className="text-zinc-400">
                Building clean, interactive and visually appealing user
                interfaces with modern technologies.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="text-xl font-medium mb-2">
                Performance Optimization
              </h3>
              <p className="text-zinc-400">
                Focusing on speed, smooth animations and efficient user
                experiences.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 p-5">
              <h3 className="text-xl font-medium mb-2">Continuous Learning</h3>
              <p className="text-zinc-400">
                Constantly exploring new technologies and improving development
                practices.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Learning */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="
            mt-10
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            p-8
            backdrop-blur-xl
          "
        >
          <h2 className="text-3xl font-semibold mb-6">Currently Learning</h2>

          <div className="flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 px-5 py-2">
              Advanced React
            </span>

            <span className="rounded-full border border-white/10 px-5 py-2">
              Backend Architecture
            </span>

            <span className="rounded-full border border-white/10 px-5 py-2">
              MongoDB
            </span>

            <span className="rounded-full border border-white/10 px-5 py-2">
              Full Stack Development
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
