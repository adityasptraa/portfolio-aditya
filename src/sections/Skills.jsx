import { motion as Motion } from "framer-motion";
import { Palette, Users, Code2, Languages } from "lucide-react";
import { cvSkills } from "../data";

const categoryIcons = [Palette, Users, Code2];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-[#D0E2F7]/80"
    >
      <div className="mb-10">
        <h2 className="text-2xl sm:text-5xl font-bold text-[#07172B]">
          My <span className="text-[#1D4ED8]">Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cvSkills.map((group, idx) => {
          const Icon = categoryIcons[idx] || Palette;
          return (
            <Motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="bg-white rounded-2xl border border-[#D0E2F7] hover:border-[#2563EB]/60 shadow-[0_10px_30px_-14px_rgba(7,23,43,0.10)] p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F1FB] border border-[#D0E2F7] text-[#1D4ED8] flex items-center justify-center shrink-0">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#07172B]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#4B678A]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {group.languages && (
                <div className="pt-4 border-t border-[#E8F1FB]">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] mb-2.5">
                    <Languages size={14} />
                    <span>Languages</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {group.languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="rounded-lg bg-[#E8F1FB]/70 border border-[#D0E2F7] px-3 py-2"
                      >
                        <p className="text-xs font-bold text-[#07172B]">
                          {lang.name}
                        </p>
                        <p className="text-[11px] text-[#4B678A]">
                          {lang.level}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Motion.div>
          );
        })}
      </div>
    </section>
  );
}
