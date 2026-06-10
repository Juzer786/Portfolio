import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const projects = [
  {
    title: "Eventra",
    description:
      "A full-stack event management and ticket booking platform that enables organizers to create events, manage attendees, and streamline registrations through a modern user experience.",
    image: "/images/project1.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Netzia",
    description:
      "A modern networking and community platform designed to connect people, discover communities, and build meaningful professional relationships.",
    image: "/images/project2.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];

const ProjectsPage = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-20 top-20 h-96 w-96 rounded-full bg-white/5 blur-[150px]" />
        <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-white/5 blur-[150px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-36 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 uppercase tracking-[0.3em] text-zinc-500">
            Portfolio
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              text-6xl
              md:text-8xl
              font-bold
              tracking-tight
              bg-gradient-to-r
              from-white
              via-zinc-300
              to-white
              bg-clip-text
              text-transparent
            "
          >
            Featured Projects
          </motion.h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
            A collection of projects focused on modern UI, performance,
            scalability and user experience. Built using modern web
            technologies and best development practices.
          </p>
        </motion.div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="space-y-16">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.01,
              }}
              className="
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                shadow-2xl
              "
            >
              <div className="grid lg:grid-cols-2">

                {/* Image Section */}
                <div className="flex items-center justify-center bg-zinc-950 p-6">
                  <div className="h-72 w-full overflow-hidden rounded-3xl">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      whileHover={{
                        scale: 1.08,
                      }}
                      transition={{
                        duration: 0.4,
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-8 md:p-14">

                  <span className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-500">
                    Featured Project
                  </span>

                  <h2 className="text-4xl md:text-5xl font-bold">
                    {project.title}
                  </h2>

                  <p className="mt-6 text-zinc-400 leading-8">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{
                          scale: 1.08,
                          y: -2,
                        }}
                        className="
                          rounded-full
                          border border-white/10
                          bg-white/5
                          px-4 py-2
                          text-sm
                          text-zinc-300
                          backdrop-blur-md
                        "
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="mt-10 flex flex-wrap gap-4">

                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="
                        rounded-full
                        bg-white
                        px-8
                        py-3
                        font-medium
                        text-black
                        shadow-lg
                      "
                    >
                      Live Demo
                    </motion.button>

                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="
                        flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/20
                        bg-white/5
                        px-8
                        py-3
                        backdrop-blur-md
                      "
                    >
                      View Details
                      <FaArrowRight />
                    </motion.button>

                  </div>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Bottom Accent */}
      <div className="pb-20 flex justify-center">
        <div className="h-[1px] w-64 bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
      </div>

    </main>
  );
};

export default ProjectsPage;