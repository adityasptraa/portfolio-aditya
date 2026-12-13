import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  X,
  Download,
  Printer,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  Loader2,
  MapPin,
} from "lucide-react";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { hero, aboutMe, technologies, cvSkills, socialLinks } from "../data";
import { projects } from "../data/projects";
import { allDesigns } from "../data/design";

const slideAboutText =
  "Information Technology student at Bali State Polytechnic with hands-on experience in graphic design, event branding, UI/UX design, and frontend web development. Skilled in translating ideas into clean visual communication and responsive digital interfaces using Adobe Creative Suite, Figma, and React.js.";

export default function PortfolioPdfModal({ isOpen, onClose }) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const posterDesigns = allDesigns.filter((d) => d.category === "Poster");
  const collateralDesigns = allDesigns.filter((d) => d.category !== "Poster");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloaded(false);
    try {
      const { generatePortfolioPdf } = await import(
        "../utils/generatePortfolioPdf"
      );
      await generatePortfolioPdf();
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#07172B]/80 backdrop-blur-sm flex flex-col print-only-container"
        >
          {/* Top Action Toolbar */}
          <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-[#07172B] text-white px-4 sm:px-8 py-3.5 border-b border-blue-900/60 shadow-lg">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-blue-300">
                Portfolio Presentation PDF (Landscape A4)
              </p>
              <h2 className="text-sm sm:text-base font-semibold text-white">
                {hero.firstName} {hero.lastName} — 7 Slides Deck
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-blue-950/80 hover:bg-blue-900 text-blue-100 border border-blue-800 transition"
              >
                <Printer size={16} />
                <span className="hidden sm:inline">Print / Save</span>
              </button>

              <button
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white shadow-sm transition"
              >
                {downloading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Generating PDF...</span>
                  </>
                ) : downloaded ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>PDF Saved</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>Download PDF</span>
                  </>
                )}
              </button>

              <button
                onClick={onClose}
                aria-label="Close PDF Preview"
                className="p-2 rounded-lg text-blue-200 hover:text-white hover:bg-blue-900/60 transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Scrollable Landscape Slides Canvas */}
          <div
            className="flex-1 overflow-y-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 print-only-container"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* SLIDE 1: COVER SLIDE */}
            <article className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#F4F8FD] text-[#07172B] rounded-xl shadow-2xl overflow-hidden border border-[#D0E2F7] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#07172B] text-white border-l-8 border-[#2563EB] p-8 sm:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-widest bg-[#0F2744] text-[#93C5FD] border border-[#2563EB]/60">
                    Portfolio Presentation • 2026
                  </span>

                  <div>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                      {hero.firstName}
                      <span className="block text-[#93C5FD]">
                        {hero.lastName}
                      </span>
                    </h1>
                    <p className="mt-3 text-sm sm:text-base font-semibold text-blue-200">
                      {hero.role.join("  •  ")}
                    </p>
                  </div>

                  <div className="w-16 h-1 bg-[#2563EB] rounded-full" />

                  <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl">
                    {hero.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-blue-900/70 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#93C5FD]">
                    Contact &amp; Links
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-blue-100">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={14} className="text-[#93C5FD]" />
                      aditya1609saputra@gmail.com
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={14} className="text-[#93C5FD]" />
                      +62 851-7444-1396
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#E8F1FB] border-t-4 border-[#2563EB] p-8 flex flex-col items-center justify-between">
                <div className="w-full flex-1 flex items-center justify-center">
                  <div className="w-64 sm:w-72 rounded-2xl bg-white p-3 border border-[#D0E2F7] shadow-lg">
                    <img
                      src={hero.imageProfileLight}
                      alt={`${hero.firstName} ${hero.lastName}`}
                      className="w-full aspect-[4/4.5] object-cover object-top rounded-xl"
                    />
                    <div className="pt-3 px-1 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-[#07172B]">
                          Bali, Indonesia
                        </p>
                        <p className="text-[11px] text-[#4B678A]">
                          Bali State Polytechnic
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        IT &amp; Design
                      </span>
                    </div>
                  </div>
                </div>
                <p className="w-full text-right text-[11px] text-[#4B678A] pt-4">
                  Slide 1 of 7
                </p>
              </div>
            </article>

            {/* SLIDE 2: ABOUT ME, SKILLS & STACK (BREATHABLE) */}
            <article className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#F4F8FD] text-[#07172B] rounded-xl shadow-2xl overflow-hidden border border-[#D0E2F7] border-t-4 border-t-[#2563EB] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D0E2F7] pb-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
                    About Me &amp; Capabilities
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#07172B]">
                    Profile, Skills &amp; Technical Stack
                  </h2>
                </div>
                <p className="text-xs text-[#4B678A]">
                  Information Technology • Bali State Polytechnic
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
                {/* Left: Large Studio Portrait Card */}
                <div className="lg:col-span-4 bg-white border border-[#D0E2F7] rounded-xl p-4 flex flex-col justify-between gap-3">
                  <div className="w-full aspect-[2/3] max-h-[410px] mx-auto rounded-lg overflow-hidden bg-[#E8F1FB] border border-[#D0E2F7]">
                    <img
                      src={aboutMe.imageAboutLight}
                      alt="About Aditya"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-1 space-y-1">
                    <p className="text-sm font-bold text-[#07172B]">
                      {hero.firstName} {hero.lastName}
                    </p>
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      Creative Designer &amp; Frontend Dev
                    </p>
                    <p className="pt-2 border-t border-[#E8F1FB] text-[11px] text-[#4B678A]">
                      <span className="font-semibold text-[#07172B]">
                        Languages:
                      </span>{" "}
                      Indonesian (Fluent) • English (Interm.)
                    </p>
                  </div>
                </div>

                {/* Right: Concise About + Compact 4x4 Tech Grid */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-5">
                  <div className="bg-white border border-[#D0E2F7] rounded-xl p-5 space-y-3.5">
                    <h3 className="text-base font-bold text-[#07172B]">
                      About Me
                    </h3>
                    <p className="text-xs sm:text-sm text-[#1E3A5F] leading-relaxed">
                      {slideAboutText}
                    </p>

                    <div className="pt-3 border-t border-[#E8F1FB] space-y-1.5 text-xs">
                      <p className="text-[#4B678A]">
                        <span className="font-bold text-[#1D4ED8]">
                          Design &amp; Multimedia:{" "}
                        </span>
                        Graphic Design • UI/UX • Photography • Videography •
                        Video Editing • Social Media
                      </p>
                      <p className="text-[#4B678A]">
                        <span className="font-bold text-[#1D4ED8]">
                          Core Skills:{" "}
                        </span>
                        {cvSkills[1].items.slice(0, 6).join(" • ")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        "UI / UX Design",
                        "Graphic & Event Branding",
                        "Frontend Engineering",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#E8F1FB] text-[#1D4ED8] border border-[#D0E2F7]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#07172B] mb-2.5">
                      Technologies &amp; Creative Tools
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {technologies.map((tech) => (
                        <div
                          key={tech.name}
                          className="bg-white border border-[#D0E2F7] rounded-lg px-3 py-2.5 flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#07172B] truncate">
                              {tech.name}
                            </p>
                            <p className="text-[10px] text-[#4B678A]">
                              {tech.level === "learning"
                                ? "Learning"
                                : "Proficient"}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#D0E2F7] flex items-center justify-between text-[11px] text-[#4B678A]">
                <span>
                  {hero.firstName} {hero.lastName} • Portfolio Presentation
                </span>
                <span>Slide 2 of 7</span>
              </div>
            </article>

            {/* SLIDES 3 & 4: PROJECTS */}
            {[projects.slice(0, 3), projects.slice(3, 6)].map(
              (group, groupIdx) => (
                <article
                  key={groupIdx}
                  className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#F4F8FD] text-[#07172B] rounded-xl shadow-2xl overflow-hidden border border-[#D0E2F7] border-t-4 border-t-[#2563EB] p-6 sm:p-8 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D0E2F7] pb-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
                        Featured Projects ({groupIdx + 1} of 2)
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#07172B]">
                        Selected Web &amp; UI/UX Works
                      </h2>
                    </div>
                    <p className="text-xs text-[#4B678A]">
                      Internship, Academic &amp; Collaborative Products
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                    {group.map((project) => {
                      const validUrl =
                        project.figma && project.figma !== "#"
                          ? project.figma
                          : project.live && project.live !== "#"
                            ? project.live
                            : project.github && project.github !== "#"
                              ? project.github
                              : null;

                      return (
                        <div
                          key={project.id}
                          className="bg-white border border-[#D0E2F7] rounded-xl p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-3">
                            <div className="aspect-[16/10] rounded-lg bg-[#E8F1FB] border border-[#D0E2F7] overflow-hidden flex items-center justify-center p-1">
                              <img
                                src={project.image}
                                alt={project.name}
                                className="max-w-full max-h-full object-contain rounded"
                              />
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-[#E8F1FB] text-[#1D4ED8] border border-[#D0E2F7]">
                                {project.title}
                              </span>
                              {project.status && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-[#0F2744]">
                                  {project.status}
                                </span>
                              )}
                            </div>

                            <h3 className="text-base font-bold text-[#07172B] leading-snug">
                              {project.name}
                            </h3>

                            <p className="text-xs text-[#4B678A] leading-relaxed">
                              {project.description}
                            </p>
                          </div>

                          <div className="space-y-2.5 pt-2">
                            <div className="flex flex-wrap gap-1.5">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>

                            <div className="pt-2 border-t border-[#E8F1FB]">
                              {validUrl ? (
                                <a
                                  href={validUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                                >
                                  <ExternalLink size={12} />
                                  {project.figma
                                    ? "Open Figma Design"
                                    : "Open Live Project"}
                                </a>
                              ) : (
                                <span className="text-[11px] text-[#5B7699]">
                                  Academic / Internal Showcase
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-[#D0E2F7] flex items-center justify-between text-[11px] text-[#4B678A]">
                    <span>
                      {hero.firstName} {hero.lastName} • Portfolio Presentation
                    </span>
                    <span>Slide {groupIdx + 3} of 7</span>
                  </div>
                </article>
              )
            )}

            {/* SLIDE 5: GRAPHIC DESIGN — EVENT POSTERS (5 ITEMS) */}
            <article className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#F4F8FD] text-[#07172B] rounded-xl shadow-2xl overflow-hidden border border-[#D0E2F7] border-t-4 border-t-[#2563EB] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D0E2F7] pb-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
                    Graphic Design — Poster (1 of 2)
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#07172B]">
                    Event Posters &amp; Broadcast Flyers
                  </h2>
                </div>
                <p className="text-xs text-[#4B678A]">
                  Category: Poster • Adobe Photoshop
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 flex-1">
                {posterDesigns.map((design) => (
                  <div
                    key={design.id}
                    className="bg-white border border-[#D0E2F7] rounded-xl p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div className="w-full h-64 rounded-lg bg-[#E8F1FB] border border-[#D0E2F7] flex items-center justify-center p-1.5 overflow-hidden">
                      <img
                        src={design.image}
                        alt={design.title}
                        className="max-w-full max-h-full object-contain rounded"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-[#E8F1FB] text-[#1D4ED8] border border-[#D0E2F7]">
                        {design.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-[#07172B] leading-snug">
                        {design.title}
                      </h3>
                      <p className="text-[11px] text-[#4B678A] leading-snug">
                        {design.issuer}
                      </p>
                    </div>
                    <span className="inline-block w-fit px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7]">
                      {design.description}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#D0E2F7] flex items-center justify-between text-[11px] text-[#4B678A]">
                <span>
                  {hero.firstName} {hero.lastName} • Portfolio Presentation
                </span>
                <span>Slide 5 of 7</span>
              </div>
            </article>

            {/* SLIDE 6: GRAPHIC DESIGN — EVENT COLLATERAL (CENTERED 3 + 2) */}
            <article className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#F4F8FD] text-[#07172B] rounded-xl shadow-2xl overflow-hidden border border-[#D0E2F7] border-t-4 border-t-[#2563EB] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D0E2F7] pb-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
                    Graphic Design — Event Collateral (2 of 2)
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#07172B]">
                    Ticket, Merch, Certificate &amp; Nametag
                  </h2>
                </div>
                <p className="text-xs text-[#4B678A]">
                  Categories: Ticket • Merch • Certificate • Nametag
                </p>
              </div>

              <div className="flex flex-col gap-4 flex-1 justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {collateralDesigns.slice(0, 3).map((design) => (
                    <CollateralCard key={design.id} design={design} />
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:max-w-[66.666%] sm:mx-auto w-full">
                  {collateralDesigns.slice(3).map((design) => (
                    <CollateralCard key={design.id} design={design} />
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#D0E2F7] flex items-center justify-between text-[11px] text-[#4B678A]">
                <span>
                  {hero.firstName} {hero.lastName} • Portfolio Presentation
                </span>
                <span>Slide 6 of 7</span>
              </div>
            </article>

            {/* SLIDE 7: CLOSING / THANK YOU SLIDE */}
            <article className="pdf-a4-page mx-auto w-full max-w-[1060px] lg:min-h-[748px] bg-[#07172B] text-white rounded-xl shadow-2xl overflow-hidden border border-[#1E3A5F] border-t-4 border-t-[#2563EB] border-l-8 border-l-[#2563EB] p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
                {/* Left Statement */}
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-block px-3 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-widest bg-[#0F2744] text-[#93C5FD] border border-[#2563EB]/60">
                    Thank You For Viewing
                  </span>

                  <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
                    Let&apos;s Build
                    <span className="block text-[#93C5FD]">
                      Something Memorable.
                    </span>
                  </h2>

                  <div className="w-16 h-1 bg-[#2563EB] rounded-full" />

                  <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed max-w-lg">
                    Open for UI/UX design, creative direction, event branding,
                    multimedia production, and frontend web development
                    collaborations.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {hero.role.map((r) => (
                      <span
                        key={r}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0F2744] text-[#93C5FD] border border-[#1E3A5F]"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Contact Card */}
                <div className="lg:col-span-5 bg-[#0F2744] border border-[#2563EB]/50 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#93C5FD]">
                      Get In Touch
                    </p>
                    <h3 className="text-xl font-bold text-white mt-1">
                      {hero.firstName} {hero.lastName}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs text-blue-200/80 mt-1">
                      <MapPin size={13} className="text-[#93C5FD]" />
                      Denpasar, Bali — Indonesia
                    </p>
                  </div>

                  <div className="border-t border-[#1E3A5F] pt-4 space-y-4 text-sm">
                    <a
                      href="mailto:aditya1609saputra@gmail.com"
                      className="flex items-start gap-3 group"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#07172B] text-[#93C5FD] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <Mail size={15} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-[#93C5FD]">
                          Email
                        </p>
                        <p className="text-xs sm:text-sm text-white group-hover:underline">
                          aditya1609saputra@gmail.com
                        </p>
                      </div>
                    </a>

                    <a
                      href={hero.hire}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#07172B] text-[#93C5FD] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <Phone size={15} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-[#93C5FD]">
                          WhatsApp
                        </p>
                        <p className="text-xs sm:text-sm text-white group-hover:underline">
                          +62 851-7444-1396
                        </p>
                      </div>
                    </a>

                    <a
                      href={socialLinks[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#07172B] text-[#93C5FD] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <FaLinkedin size={15} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-[#93C5FD]">
                          LinkedIn
                        </p>
                        <p className="text-xs sm:text-sm text-white group-hover:underline">
                          linkedin.com/in/adityaasptraa
                        </p>
                      </div>
                    </a>

                    <a
                      href={socialLinks[2].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#07172B] text-[#93C5FD] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <FaInstagram size={15} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase text-[#93C5FD]">
                          Instagram
                        </p>
                        <p className="text-xs sm:text-sm text-white group-hover:underline">
                          @adityaasptraa
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1E3A5F] flex items-center justify-between text-[11px] text-[#93C5FD]">
                <span>
                  {hero.firstName} {hero.lastName} • Portfolio Presentation
                </span>
                <span>Slide 7 of 7</span>
              </div>
            </article>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

function CollateralCard({ design }) {
  return (
    <div className="bg-white border border-[#D0E2F7] rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
      <div className="w-full h-40 rounded-lg bg-[#E8F1FB] border border-[#D0E2F7] flex items-center justify-center p-2 overflow-hidden">
        <img
          src={design.image}
          alt={design.title}
          className="max-w-full max-h-full object-contain rounded"
        />
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#07172B] truncate">
            {design.title}
          </h3>
          <p className="text-xs text-[#4B678A] truncate">{design.issuer}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#E8F1FB] text-[#1D4ED8] border border-[#D0E2F7]">
            {design.category}
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7]">
            {design.description}
          </span>
        </div>
      </div>
    </div>
  );
}
