import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid gap-12 lg:grid-cols-2"
        >
          {/* Left Side */}
          <div>
            <p className="uppercase tracking-[0.3em] text-zinc-500">
              Portfolio
            </p>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight">
              Designing &
              <br />
              Developing the Web
            </h2>

            <p className="mt-6 max-w-xl text-zinc-400 leading-8">
              Transforming ideas into modern digital products through clean
              code, intuitive interfaces and continuous learning.
            </p>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center">
            <h3 className="text-lg font-semibold">Technologies I Work With</h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "React",
                "TypeScript",
                "Next.js",
                "Tailwind CSS",
                "Node.js",
                "MongoDB",
                "Git",
                "GitHub",
              ].map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border
                    border-white/10
                    px-4
                    py-2
                    text-sm
                    text-zinc-400
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="my-14 border-t border-white/10"></div>

        {/* Bottom */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Socials */}
          <div className="flex gap-5">
            <a
              href="https://github.com/Juzer786"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-3
                text-zinc-400
                transition
                hover:text-white
              "
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/juzar-maghoiwala-856b482a8"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-3
                text-zinc-400
                transition
                hover:text-white
              "
            >
              <FaLinkedin />
              LinkedIn
            </a>

            <a
              href="mailto:juzermaghoiwala@gmail.com"
              className="
                flex items-center gap-3
                text-zinc-400
                transition
                hover:text-white
              "
            >
              <FaEnvelope />
              Email
            </a>
          </div>

          {/* Copyright */}
          <div>
            <p className="text-sm text-zinc-500">
              Designed & Developed by Juzar Maghoiwala.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
