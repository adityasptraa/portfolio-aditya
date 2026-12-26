import { motion as Motion } from "framer-motion";
import { FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import { ArrowUpRight, FileText } from "lucide-react";
import { aboutMe, hero, socialLinks } from "../data";

const iconMap = {
  instagram: <FaInstagram size={18} />,
  linkedin: <FaLinkedin size={18} />,
  email: <FaEnvelope size={18} />,
};

const highlights = [
  { label: "UI / UX Design", detail: "Figma & Prototyping" },
  { label: "Frontend Dev", detail: "React & Tailwind CSS" },
  { label: "Creative Visual", detail: "Photoshop & Event Media" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-[#D0E2F7]/80 overflow-hidden"
    >
      <div className="mb-10">
        <h2 className="text-2xl sm:text-5xl font-bold text-[#07172B]">
          About <span className="text-[#1D4ED8]">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Image Frame */}
        <Motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -30 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div className="w-64 sm:w-80 lg:w-full max-w-[420px] rounded-2xl bg-white p-2.5 border border-[#D0E2F7] shadow-[0_16px_40px_-15px_rgba(7,23,43,0.12)]">
            <img
              src={aboutMe.imageAboutLight}
              alt="Aditya Saputra Pratama"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[2/3] object-cover object-top rounded-xl"
            />
          </div>
        </Motion.div>

        {/* Bio & Links */}
        <Motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 30 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 flex flex-col"
        >
          <p className="text-base sm:text-lg text-[#1E3A5F] leading-relaxed text-justify">
            {aboutMe.description}
          </p>

          {/* Focus Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white border border-[#D0E2F7] p-3.5"
              >
                <p className="text-sm font-bold text-[#07172B]">{item.label}</p>
                <p className="text-xs text-[#4B678A] mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Socials & CTA */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D0E2F7]">
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-xl bg-white border border-[#D0E2F7] text-[#1E3A5F] hover:bg-[#1D4ED8] hover:text-white hover:border-[#1D4ED8] flex items-center justify-center transition-colors"
                >
                  {iconMap[icon] || icon}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={hero.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#07172B] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
              >
                <FileText size={16} />
                <span>Curriculum Vitae</span>
              </a>
              <a
                href={hero.hire}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#E8F1FB] text-[#07172B] border border-[#D0E2F7] text-sm font-semibold transition-colors"
              >
                <span>My Contact</span>
                <ArrowUpRight size={16} className="text-[#1D4ED8]" />
              </a>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
