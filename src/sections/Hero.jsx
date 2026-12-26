import { motion as Motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FileDown, FileText, ArrowUpRight } from "lucide-react";
import { hero } from "../data";

export default function Hero({ onOpenPdf }) {
  return (
    <section
      id="home"
      className="py-12 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      {/* Left - Editorial Intro */}
      <Motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F1FB] border border-[#D0E2F7] text-[#1D4ED8] text-xs font-mono font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
          <span>Available for Creative &amp; Frontend Work</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#07172B] leading-[1.1]">
          {hero.firstName}{" "}
          <span className="text-[#1D4ED8]">{hero.lastName}</span>
        </h1>

        <div className="mt-4 flex items-center gap-2 text-lg sm:text-2xl font-semibold text-[#1E3A5F] min-h-[2rem]">
          <span className="font-mono text-sm sm:text-base text-[#2563EB]">
            //
          </span>
          <TypeAnimation
            sequence={hero.role.flatMap((role) => [role, 1600])}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="mt-5 text-base sm:text-lg text-[#4B678A] max-w-xl leading-relaxed">
          {hero.description}
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
          <button
            onClick={onOpenPdf}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#07172B] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <FileDown size={17} />
            <span>Portfolio PDF</span>
          </button>

          <a
            href={hero.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#E8F1FB] text-[#07172B] border border-[#D0E2F7] text-sm font-semibold transition-colors"
          >
            <FileText size={17} className="text-[#1D4ED8]" />
            <span>Curriculum Vitae</span>
          </a>

          <a
            href={hero.hire}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#E8F1FB]/70 hover:bg-[#E8F1FB] text-[#1D4ED8] text-sm font-semibold transition-colors"
          >
            <span>Get in Touch</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </Motion.div>

      {/* Right - Framed Portrait */}
      <Motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
      >
        <div className="relative w-64 sm:w-80 lg:w-[390px] xl:w-[430px]">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#2563EB]/20 via-[#93C5FD]/15 to-transparent blur-xl -z-10" />
          <div className="rounded-[1.75rem] bg-white p-2.5 border border-[#D0E2F7] shadow-[0_20px_50px_-15px_rgba(7,23,43,0.14)]">
            <img
              src={hero.imageProfileLight}
              alt={`${hero.firstName} ${hero.lastName}`}
              decoding="async"
              fetchPriority="high"
              className="w-full aspect-[4/4.5] object-cover object-top rounded-[1.25rem]"
            />
            <div className="px-3 pt-3 pb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#07172B]">
                Bali, Indonesia
              </span>
              <span className="font-mono text-[#1D4ED8]">IT &amp; Design</span>
            </div>
          </div>
        </div>
      </Motion.div>
    </section>
  );
}
