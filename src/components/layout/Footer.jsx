import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
const Footer = () => {
  const [legalModal, setLegalModal] = useState(null);
  return <>
      <footer className="bg-[#0A0A0C] text-[#F3F2EE] border-t border-[#24242B] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {
    /* Left links */
  }
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 text-sm text-[#9A9891]">
            <button
    type="button"
    onClick={() => setLegalModal("privacy")}
    className="hover:text-[#F3F2EE] transition-colors cursor-pointer whitespace-nowrap"
  >
              Privacy Policy
            </button>
            <button
    type="button"
    onClick={() => setLegalModal("terms")}
    className="hover:text-[#F3F2EE] transition-colors cursor-pointer whitespace-nowrap"
  >
              Terms of Service
            </button>
            <a
    href="https://buildwithdevang.tech/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 hover:text-[#FF5C3A] transition-colors cursor-pointer whitespace-nowrap"
  >
              Portfolio <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

          </div>

          {
    /* Center Copyright */
  }
          <p className="text-sm text-[#9A9891]">Copyright 2026 Devang Panchal. All rights reserved.</p>

          {
    /* Right social icons */
  }
          <div className="flex items-center gap-3">
            <a
    href="https://github.com/devangpanchal23"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Devang Panchal on GitHub"
    className="w-10 h-10 rounded-xl bg-[#121216] border border-[#24242B] inline-flex items-center justify-center text-[#9A9891] hover:text-[#FF5C3A] hover:border-[#FF5C3A]/60 transition-all duration-200 hover:scale-105"
  >
              <Github className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </footer>

      {
    /* Privacy Policy / Terms Modal */
  }
      {legalModal && <div
    className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    aria-labelledby="legal-modal-title"
    onClick={() => setLegalModal(null)}
  >
          <div
    onClick={(e) => e.stopPropagation()}
    className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#121216] text-[#141416] dark:text-[#F3F2EE] border border-[#E3E0D8] dark:border-[#24242B] shadow-2xl p-6 sm:p-8 animate-fade-in-up"
  >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E3E0D8] dark:border-[#24242B]">
              <h2 id="legal-modal-title" className="font-display text-xl font-bold">
                {legalModal === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h2>
              <button
    type="button"
    onClick={() => setLegalModal(null)}
    aria-label="Close legal modal"
    className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C5B57] dark:text-[#9A9891] hover:bg-[#F2F0EA] dark:hover:bg-[#1A1A20] transition-colors cursor-pointer"
  >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5C5B57] dark:text-[#9A9891]">
              {legalModal === "privacy" ? <>
                  <p>
                    This personal portfolio and question tracker runs in your browser. Theme preferences and
                    logged question progress are stored locally in your device&apos;s
                    <code className="font-mono text-xs mx-1 px-1.5 py-0.5 rounded bg-[#F2F0EA] dark:bg-[#0E0E12] text-[#E5482B] dark:text-[#FF5C3A]">
                      localStorage
                    </code>
                    and are never transmitted to third-party analytics servers.
                  </p>
                </> : <>
                  <p>
                    Portfolio information and project details are provided by Devang Panchal.
                  </p>
                  <p>
                    Code snippets in the Question Checker may be freely referenced for interview preparation
                    and personal practice.
                  </p>
                </>}
            </div>

            <div className="mt-6 flex justify-end">
              <button
    type="button"
    onClick={() => setLegalModal(null)}
    className="px-4 py-2 rounded-xl bg-[#141416] dark:bg-[#FF5C3A] text-white dark:text-[#0A0A0C] text-sm font-semibold hover:opacity-90 transition-transform duration-200 active:scale-[0.97] cursor-pointer"
  >
                Close
              </button>
            </div>
          </div>
        </div>}
    </>;
};
export {
  Footer
};
