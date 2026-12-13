import { motion as Motion } from "framer-motion";
import { Clapperboard } from "lucide-react";
import { technologies } from "../data";
import {
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaLaravel,
  FaBootstrap,
  FaReact,
} from "react-icons/fa";
import { DiJavascript1 } from "react-icons/di";
import {
  SiTailwindcss,
  SiCodeigniter,
  SiMysql,
  SiAdobepremierepro,
  SiAdobephotoshop,
  SiDavinciresolve,
  SiCanva,
  SiFigma,
} from "react-icons/si";

const iconMap = {
  FaHtml5,
  FaCss3Alt,
  DiJavascript1,
  FaPhp,
  FaLaravel,
  FaBootstrap,
  FaReact,
  SiAdobepremierepro,
  SiTailwindcss,
  SiCodeigniter,
  SiMysql,
  SiAdobephotoshop,
  SiDavinciresolve,
  SiCanva,
  SiFigma,
  Clapperboard,
};

export default function TechnologiesSection() {
  return (
    <section
      id="technologies"
      className="py-16 sm:py-24 border-t border-[#D0E2F7]/80"
    >
      <div className="mb-10">
        <h2 className="text-2xl sm:text-5xl font-bold text-[#07172B]">
          My <span className="text-[#1D4ED8]">Technologies</span>
        </h2>
      </div>

      <Motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ y: 24, opacity: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5"
      >
        {technologies.map((tech) => {
          const Icon = iconMap[tech.icon];
          return (
            <div
              key={tech.name}
              className="group relative flex flex-col items-center justify-center p-5 rounded-2xl bg-white border border-[#D0E2F7] hover:border-[#2563EB] hover:-translate-y-1 hover:shadow-[0_12px_28px_-10px_rgba(29,78,216,0.18)] transition-all duration-200"
            >
              {tech.level === "learning" && (
                <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-[#E8F1FB] text-[#1D4ED8]">
                  Learning
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-[#F4F8FD] group-hover:bg-[#E8F1FB] flex items-center justify-center mb-3 transition-colors">
                {Icon && (
                  <Icon className="text-2xl text-[#1E3A5F] group-hover:text-[#1D4ED8] transition-colors" />
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#07172B] text-center">
                {tech.name}
              </p>
            </div>
          );
        })}
      </Motion.div>
    </section>
  );
}
