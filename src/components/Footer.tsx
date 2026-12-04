import { Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import { BackToTop } from "@/components/BackToTop";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E1E5DF] bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E1E5DF]">
          {/* Left Identity */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#123D32] font-heading text-[11px] font-bold tracking-wider text-white"
              >
                {portfolioData.person.monogram}
              </span>
              <span className="font-heading text-[20px] font-bold tracking-tight text-[#1B211E]">
                {portfolioData.person.brandMark}
              </span>
            </div>
            <p className="text-[14px] text-[#626B65]">
              {portfolioData.person.title}
            </p>
          </div>

          {/* Center Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-[#626B65]"
          >
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-[#123D32]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Socials + Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ranjith R LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E5DF] bg-white text-[#1B211E] transition-colors hover:border-[#123D32] hover:text-[#123D32]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label="Email Ranjith R"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E5DF] bg-white text-[#1B211E] transition-colors hover:border-[#123D32] hover:text-[#123D32]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <BackToTop variant="footer" />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#626B65]">
          <p>&copy; {currentYear} Ranjith R. All rights reserved.</p>
          <p>Digital Marketing · Performance Media · SEO · WordPress</p>
        </div>
      </div>
    </footer>
  );
}
