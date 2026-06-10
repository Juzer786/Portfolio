import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import Counter from "../Counter";
import HeroBackground from "../three/HeroBackground.tsx";
import MagneticButton from "../ui/MagneticButton.tsx";


const Hero = () => {
  const { scrollY } = useScroll();

  const textX = useTransform(scrollY, [0, 500], [0, -150]);
  const imageX = useTransform(scrollY, [0, 500], [0, 150]);

  const opacity = useTransform(scrollY, [0, 500], [1, 0.3]);
  return (
    
    <section 
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0A0A0A]"
    >
      <HeroBackground />
      {/* Same Background As Other Pages */}
      <div className="absolute top-40 left-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />

      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-0">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <motion.div
            style={{
              x: textX,
              opacity,
            }}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.p
              className="mb-4 text-zinc-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.6,
              }}
            >
              Computer Science Engineer
            </motion.p>
            <motion.h1
              className="
    text-6xl
    md:text-8xl
    font-bold
    tracking-tight
    leading-none
  "
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                  },
                },
              }}
            >
              <motion.span
                className="block"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 60,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                Juzar
              </motion.span>

              <motion.span
                className="block"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 60,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                Maghoiwala
              </motion.span>
            </motion.h1>
            <p className="mt-6 text-zinc-500 max-w-xl">
              I enjoy turning ideas into interactive web experiences using React
              and TypeScript, focusing on simplicity, performance and modern UI
              design.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex gap-6">
              <MagneticButton>
                <Link to="/projects">
                  <button className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-105">
                    View Projects
                  </button>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <button
                  className="rounded-full border border-zinc-700 px-8 py-4 text-white transition hover:border-white"
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = "/resume.pdf";
                    link.download = "My_Resume.pdf";
                    link.click();
                  }}
                >
                  Download Resume
                </button>
              </MagneticButton>
            </div>
            {/* Social Icons */}
            <div className="mt-12 flex gap-5">
              <a
                href="https://github.com/Juzer786"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center p-3 text-gray-400 hover:text-white border border-gray-800 rounded-xl transition-all duration-300 w-12 h-12"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/juzar-maghoiwala-856b482a8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3 text-gray-400 hover:text-white border border-gray-800 rounded-xl transition-all duration-300 w-12 h-12"
              >
                <FaLinkedin />
              </a>
            </div>
            {/* Stats */}
            <div className="mt-16 flex flex-wrap gap-10">
              <div>
                <h3 className="text-3xl font-bold text-white">
                  <Counter to={2} />+
                </h3>
                <p className="text-zinc-500">Projects</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">3rd</h3>
                <p className="text-zinc-500">Year Student</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  <Counter to={2026} />
                </h3>
                <p className="text-zinc-500">Portfolio</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            style={{
              x: imageX,
              opacity,
            }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="absolute h-[500px] w-[500px] rounded-full bg-white/[0.03] blur-[100px]" />
            <img
              src="/images/profile.png"
              alt="Juzar Maghoiwala"
              className="
    h-[700px]
    w-[700px]
    rounded-full
    object-cover
    border-2
    border-white/10
    shadow-[0_0_40px_rgba(255,255,255,0.04)]
  "
            />
            <div className="relative flex justify-center"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
