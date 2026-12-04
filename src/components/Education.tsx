"use client";

import { Award, Cpu, GraduationCap, Languages } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-[#E1E5DF] bg-[#F7F6F2] py-16 sm:py-20 md:py-[112px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12">
        <SectionHeading
          eyebrow={portfolioData.education.eyebrow}
          heading={portfolioData.education.heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Cards (7 cols) */}
          <RevealAnimation y={20} className="lg:col-span-7 h-full">
            <div className="h-full rounded-[22px] border border-[#E1E5DF] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#123D32]">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-heading text-[20px] font-bold text-[#1B211E]">
                  Education
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {portfolioData.education.degrees.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-[#E1E5DF] bg-[#F7F6F2] p-5 transition-colors hover:border-[#B9D2C0]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E8EFE9] px-3 py-0.5 text-[11.5px] font-semibold text-[#123D32]">
                        Completed: {edu.completed}
                      </span>
                      <span className="text-[12.5px] text-[#626B65]">
                        {edu.location}
                      </span>
                    </div>
                    <h4 className="mt-3 font-heading text-[17px] sm:text-[18px] font-semibold text-[#1B211E]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-[14px] text-[#626B65]">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealAnimation>

          {/* Certifications & Languages (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <RevealAnimation delay={0.08} y={20}>
              <div className="rounded-[22px] border border-[#E1E5DF] bg-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#123D32]">
                    <Award className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-heading text-[20px] font-bold text-[#1B211E]">
                    Certifications
                  </h3>
                </div>
                <ul className="space-y-3">
                  {portfolioData.education.certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3"
                    >
                      <p className="font-heading text-[14.5px] font-semibold text-[#1B211E]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#626B65]">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.14} y={20}>
              <div className="rounded-[22px] border border-[#E1E5DF] bg-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#123D32]">
                    <Languages className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-heading text-[20px] font-bold text-[#1B211E]">
                    Languages
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {portfolioData.education.languages.map((lang) => (
                    <div
                      key={lang.language}
                      className="rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-3.5 py-2.5"
                    >
                      <p className="font-heading text-[14px] font-semibold text-[#1B211E]">
                        {lang.language}
                      </p>
                      <p className="text-[12px] text-[#626B65]">
                        {lang.proficiency}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* Additional Technical Projects Strip (Full 12 cols) */}
          <RevealAnimation delay={0.18} y={20} className="lg:col-span-12">
            <div className="rounded-[22px] border border-[#E1E5DF] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#123D32]">
                  <Cpu className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-heading text-[20px] font-bold text-[#1B211E]">
                    Additional Technical Projects
                  </h3>
                  <p className="text-[13px] text-[#626B65]">
                    Engineering projects completed during B.E. Electronics &amp; Communication Engineering
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolioData.education.technicalProjects.map((tp) => (
                  <div
                    key={tp.title}
                    className="rounded-2xl border border-[#E1E5DF] bg-[#F7F6F2] p-5 flex flex-col justify-between gap-2 transition-colors hover:border-[#B9D2C0]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-heading text-[16px] font-semibold text-[#1B211E]">
                        {tp.title}
                      </h4>
                      <span className="rounded-full bg-[#E8EFE9] px-2.5 py-0.5 font-heading text-[11.5px] font-semibold text-[#123D32]">
                        {tp.year}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#626B65]">{tp.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
}
