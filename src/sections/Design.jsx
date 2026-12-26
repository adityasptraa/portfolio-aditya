import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { allDesigns, designCategories } from "../data/design";

export default function Design() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDesign, setSelectedDesign] = useState(null);

  const filteredDesigns =
    selectedCategory === "All"
      ? allDesigns
      : allDesigns.filter((d) => d.category === selectedCategory);

  useEffect(() => {
    if (!selectedDesign) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedDesign(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedDesign]);

  return (
    <section
      id="design"
      className="py-16 sm:py-24 border-t border-[#D0E2F7]/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl sm:text-5xl font-bold text-[#07172B]">
            My <span className="text-[#1D4ED8]">Design</span>
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {designCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? "bg-[#07172B] text-white border-[#07172B]"
                    : "bg-white text-[#4B678A] border-[#D0E2F7] hover:border-[#2563EB] hover:text-[#1D4ED8]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDesigns.map((design, idx) => (
          <Motion.article
            key={design.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
            onClick={() => setSelectedDesign(design)}
            className="group cursor-pointer bg-white rounded-2xl border border-[#D0E2F7] hover:border-[#2563EB]/60 shadow-[0_10px_30px_-14px_rgba(7,23,43,0.10)] hover:shadow-[0_18px_40px_-14px_rgba(29,78,216,0.18)] transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Clean Stage */}
            <div className="relative aspect-[4/3] bg-[#E8F1FB] p-4 flex items-center justify-center border-b border-[#D0E2F7] overflow-hidden">
              <img
                src={design.image}
                alt={design.title}
                loading="lazy"
                decoding="async"
                className="max-w-full max-h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-white/95 text-[#1D4ED8] border border-[#D0E2F7] shadow-sm">
                {design.category}
              </span>
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 border border-[#D0E2F7] text-[#1D4ED8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Maximize2 size={14} />
              </span>
            </div>

            {/* Metadata */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#07172B] group-hover:text-[#1D4ED8] transition-colors">
                  {design.title}
                </h3>
                <p className="text-sm text-[#4B678A] mt-0.5">{design.issuer}</p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7]">
                  {design.description}
                </span>
              </div>
            </div>
          </Motion.article>
        ))}
      </div>

      {/* Design Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDesign(null)}
            className="fixed inset-0 z-50 bg-[#07172B]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <Motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl border border-[#D0E2F7] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#D0E2F7]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#E8F1FB] text-[#1D4ED8]">
                      {selectedDesign.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#07172B]">
                      {selectedDesign.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4B678A] mt-0.5">
                    {selectedDesign.issuer} • {selectedDesign.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedDesign(null)}
                  aria-label="Close Design Preview"
                  className="p-2 rounded-lg text-[#4B678A] hover:text-[#07172B] hover:bg-[#E8F1FB] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="bg-[#F4F8FD] p-4 sm:p-6 flex items-center justify-center max-h-[75vh]">
                <img
                  src={selectedDesign.image}
                  alt={selectedDesign.title}
                  decoding="async"
                  className="max-w-full max-h-[65vh] object-contain rounded-lg shadow-sm"
                />
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
