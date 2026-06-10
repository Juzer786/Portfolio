import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function Contact() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0A0A0A] text-white">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />


      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-4 uppercase tracking-[0.3em] text-zinc-500">
            Get In Touch
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Let's Build
            <br />
            Something Great
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
            Whether you're looking for a developer,
            collaborator or someone passionate about creating
            modern digital experiences, I'd love to hear from you.
          </p>
        </motion.div>
      </section>

      {/* Main Grid */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-2">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            {/* Availability */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <h2 className="text-2xl font-semibold">
                Current Status
              </h2>

              <div className="mt-6 space-y-3 text-zinc-400">
                <p>Available for internships</p>
                <p>Available for freelance projects</p>
                <p>Open to collaborations</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm text-zinc-500">
                  Typical response time
                </p>

                <h3 className="mt-2 text-xl font-semibold">
                  Within 24 Hours
                </h3>
              </div>
            </div>

            {/* Contact Cards */}
            <a
              href="mailto:juzermaghoiwala@gmail.com"
              className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-white/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-500">Email</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Send a Direct Message
                  </h3>
                </div>

                <FaEnvelope />
              </div>
            </a>

            <a
              href="https://github.com/Juzer786"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-white/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-500">GitHub</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Explore My Projects
                  </h3>
                </div>

                <FaGithub />
              </div>
            </a>

            <a
              href="https://linkedin.com/in/juzar-maghoiwala-856b482a8"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-white/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-500">LinkedIn</p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Connect Professionally
                  </h3>
                </div>

                <FaLinkedin />
              </div>
            </a>

          </motion.div>

          {/* RIGHT - FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
              backdrop-blur-xl
            "
          >
            <h2 className="text-3xl font-semibold">
              Start a Conversation
            </h2>

            <p className="mt-3 text-zinc-400">
              Tell me about your project, idea or opportunity.
            </p>

            <form className="mt-8 space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/40
                  p-4
                  outline-none
                  transition
                  focus:border-white/30
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/40
                  p-4
                  outline-none
                  transition
                  focus:border-white/30
                "
              />

              <select
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/40
                  p-4
                  outline-none
                  transition
                  focus:border-white/30
                "
              >
                <option>Project Type</option>
                <option>Portfolio Website</option>
                <option>Business Website</option>
                <option>Internship Opportunity</option>
                <option>Collaboration</option>
                <option>Other</option>
              </select>

              <textarea
                rows={6}
                placeholder="Tell me about your project..."
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/40
                  p-4
                  outline-none
                  transition
                  focus:border-white/30
                "
              />

              <button
                type="submit"
                className="
                  flex
                  items-center
                  gap-3
                  rounded-full
                  bg-white
                  px-8
                  py-4
                  font-medium
                  text-black
                  transition
                  hover:scale-105
                "
              >
                Send Inquiry
                <FaArrowRight />
              </button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-10 text-center backdrop-blur-xl">
          <h2 className="text-3xl font-bold">
            Open to Meaningful Opportunities
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-zinc-400 leading-8">
            Currently focused on building modern web applications,
            expanding full-stack skills and contributing to
            impactful projects.
          </p>
        </div>
      </section>

    </main>
  );
}