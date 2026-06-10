import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <motion.div className="fixed top-0 left-0 w-full z-50 flex justify-center">
        <motion.nav
          animate={{
            width: scrolled ? "70%" : "100%",
            borderRadius: scrolled ? 9999 : 0,
            marginTop: scrolled ? 12 : 0,
            scale: scrolled ? 0.9 : 1,
            backgroundColor: scrolled ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.85)",
          }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between px-8 py-5 backdrop-blur-xl border border-white/10 text-white"
        >
          {/* Logo */}
          <h1 className="text-xl font-semibold tracking-widest">
            Juzar Maghoiwala
          </h1>

          {/* DESKTOP LINKS */}
          <ul className="hidden md:flex gap-10">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `text-lg transition ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </motion.nav>
      </motion.div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* BACKDROP OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md"
            />

            {/* SLIDE MENU */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 z-50 w-full h-screen bg-black/90 border-l border-white/10 flex flex-col"
            >
              {/* HEADER */}
              <div className="flex justify-between items-center px-6 py-6 border-b border-white/10">
                <h2 className="text-white text-lg font-semibold">Menu</h2>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-xl text-white"
                >
                  ✕
                </button>
              </div>

              {/* LINKS */}
              <div className="flex flex-col gap-8 mt-16 px-10">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="text-2xl text-zinc-300 hover:text-white transition"
                    >
                      {item.name}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
