import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#technologies", label: "Technologies" },
  { href: "#projects", label: "Projects" },
  { href: "#design", label: "Design" },
];

export default function Navbar({ onOpenPdf }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollY = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.querySelector(navLinks[i].href);
        if (section && section.offsetTop <= scrollY) {
          setActiveLink(navLinks[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`flex justify-between items-center fixed top-0 left-0 w-full z-40 px-6 sm:px-10 lg:px-20 py-4 transition-all duration-300 ${
          scrolled
            ? "bg-[#F4F8FD]/90 backdrop-blur-md border-b border-[#D0E2F7] shadow-[0_4px_20px_-8px_rgba(7,23,43,0.10)]"
            : "bg-[#F4F8FD]/70 backdrop-blur-md"
        }`}
      >
        {/* Brand */}
        <a href="#home" className="text-2xl font-bold text-[#07172B]">
          Aditya <span className="text-[#1D4ED8]">Saputra</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 text-md font-semibold items-center">
          {navLinks.map(({ href, label }) => {
            const isActive = activeLink === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`transition-colors ${
                    isActive
                      ? "text-[#07172B] border-b-2 pb-1 border-[#1D4ED8]"
                      : "text-[#4B678A] hover:text-[#1D4ED8]"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
          <li>
            <button
              onClick={onOpenPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#07172B] text-white hover:bg-[#1D4ED8] transition-colors shadow-sm"
            >
              <FileDown size={16} />
              <span>Portfolio PDF</span>
            </button>
          </li>
        </ul>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2.5">
          <button
            onClick={onOpenPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#07172B] text-white hover:bg-[#1D4ED8] transition-colors"
          >
            <FileDown size={14} />
            <span>PDF</span>
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open Menu"
            className="p-1.5 rounded-lg text-[#07172B] hover:bg-[#E8F1FB] transition-colors"
          >
            <Menu size={26} />
          </button>
        </div>
      </Motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            className="fixed inset-0 z-50 bg-[#F4F8FD]/95 backdrop-blur-xl flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-[#07172B]">
                Aditya <span className="text-[#1D4ED8]">Saputra</span>
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
                className="p-2 rounded-lg text-[#07172B] hover:bg-[#E8F1FB]"
              >
                <X size={26} />
              </button>
            </div>

            <ul className="flex flex-col gap-3 text-center">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3 rounded-xl text-lg font-semibold transition-colors ${
                      activeLink === href
                        ? "bg-[#E8F1FB] text-[#1D4ED8]"
                        : "text-[#1E3A5F] hover:bg-[#E8F1FB]/60"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenPdf();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#07172B] text-white font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <FileDown size={18} />
              <span>View &amp; Save Portfolio PDF</span>
            </button>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
