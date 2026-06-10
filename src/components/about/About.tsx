import { motion } from "framer-motion";

const journey = [
  {
    year: "2020",
    title: "Secondary Education",
    description: "Completed SSC and developed an interest in technology.",
  },
  {
    year: "2023",
    title: "Engineering Journey",
    description: "Started Bachelor of Engineering in Computer Engineering.",
  },
  {
    year: "2024",
    title: "Web Development",
    description: "Focused on React, TypeScript and modern frontend technologies.",
  },
  {
    year: "2026",
    title: "Building Projects",
    description: "Creating full-stack applications and expanding technical expertise.",
  },
];

const values = [
  {
    title: "Clean Code",
    description:
      "Building maintainable and scalable applications with modern practices.",
  },
  {
    title: "Problem Solving",
    description:
      "Approaching challenges with logic, creativity and efficiency.",
  },
  {
    title: "Continuous Learning",
    description:
      "Exploring new technologies and improving development skills every day.",
  },
  {
    title: "User Experience",
    description:
      "Creating interfaces that feel intuitive, fast and engaging.",
  },
];

const stats = [
  { value: "2+", label: "Projects" },
  { value: "3rd", label: "Year Student" },
  { value: "2026", label: "Portfolio" },
  { value: "100%", label: "Learning Mindset" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-40 left-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-4 uppercase tracking-[0.3em] text-zinc-500">
            About Me
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Building Digital
            <br />
            Experiences
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg text-zinc-400 leading-8">
            Computer Engineering student focused on modern web development,
            user experience and building impactful digital products using
            React, TypeScript and contemporary technologies.
          </p>
        </motion.div>
      </section>

      {/* Quick Facts */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {[
            "Computer Engineering",
            "Frontend Developer",
            "React & TypeScript",
            "Future Full Stack Developer",
          ].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                backdrop-blur-xl
                hover:border-white/30
                transition-all
              "
            >
              <h3 className="text-lg font-medium">{item}</h3>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Journey */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-12 text-4xl font-bold">
          My Journey
        </h2>

        <div className="space-y-8">

          {journey.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="
                flex
                flex-col
                md:flex-row
                gap-8
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                backdrop-blur-xl
              "
            >
              <div className="text-3xl font-bold text-white/80 min-w-[100px]">
                {item.year}
              </div>

              <div>
                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-zinc-400 leading-7">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-12 text-4xl font-bold">
          Core Values
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                backdrop-blur-xl
                hover:border-white/30
              "
            >
              <h3 className="text-2xl font-semibold">
                {value.title}
              </h3>

              <p className="mt-4 text-zinc-400 leading-7">
                {value.description}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-4">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                text-center
                backdrop-blur-xl
              "
            >
              <h3 className="text-4xl font-bold">
                {stat.value}
              </h3>

              <p className="mt-3 text-zinc-400">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.03]
            p-10
            backdrop-blur-xl
          "
        >
          <p className="uppercase tracking-[0.2em] text-zinc-500">
            Education
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Bachelor of Engineering
          </h2>

          <p className="mt-3 text-zinc-400">
            Computer Engineering
          </p>

          <p className="mt-6 max-w-3xl text-zinc-400 leading-8">
            Currently pursuing a degree in Computer Engineering while
            focusing on modern web development, software engineering
            principles and full-stack technologies.
          </p>
        </motion.div>
      </section>

    </main>
  );
}