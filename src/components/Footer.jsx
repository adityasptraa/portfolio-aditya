import { FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import { FileDown } from "lucide-react";

const Footer = ({ onOpenPdf }) => {
  return (
    <footer className="mt-16 bg-[#07172B] text-blue-100 border-t-4 border-[#2563EB]">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-blue-900/60">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#93C5FD]">
              Get in Touch
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Let&apos;s Build Something Clean &amp; Memorable
            </h3>
            <p className="mt-3 text-sm sm:text-base text-blue-200/80 leading-relaxed">
              I&apos;m open to collaboration, internship opportunities, or just
              a friendly tech talk. Feel free to reach out!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              onClick={onOpenPdf}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <FileDown size={17} />
              <span>Save Portfolio PDF</span>
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/adityaasptraa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-[#0F2744] hover:bg-[#2563EB] text-blue-200 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaLinkedin size={17} />
            </a>
            <a
              href="mailto:aditya1609saputra@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-lg bg-[#0F2744] hover:bg-[#2563EB] text-blue-200 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaEnvelope size={16} />
            </a>
            <a
              href="https://www.instagram.com/adityaasptraa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg bg-[#0F2744] hover:bg-[#2563EB] text-blue-200 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaInstagram size={17} />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-5 text-xs sm:text-sm text-blue-200/80">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a
              href="#technologies"
              className="hover:text-white transition-colors"
            >
              Technologies
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#design" className="hover:text-white transition-colors">
              Design
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-blue-300/70">
            &copy; {new Date().getFullYear()} Aditya Saputra Pratama
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
