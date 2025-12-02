import React from "react";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { mediaOutlets } from "@/app/constant";
import {
  LuX,
  LuGlobe,
  LuSparkles,
  LuRocket,
  LuGraduationCap,
  LuArrowUpRight,
  LuCheck,
} from "react-icons/lu";

function Form() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[var(--page-bg)] p-4 md:py-10 font-sans selection:bg-[var(--accent-main)] selection:text-white">
      
      <div className="bg-[var(--card-bg)] w-full max-w-3xl rounded-2xl shadow-[0_20px_60px_var(--card-shadow)] overflow-hidden border border-[var(--card-border)] relative">
        
        {/* top accent bar */}
        <div
          className="absolute top-0 left-0 w-full h-1 shadow-[0_0_12px_var(--accent-main-shadow)]"
          style={{ backgroundColor: "var(--accent-main)" }}
        />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-[var(--divider-border)]">
          <div className="flex items-center gap-3 text-[var(--text-heading)]">
            <div
              className="p-2 rounded-lg border"
              style={{
                backgroundColor: "var(--accent-soft-bg)",
                color: "var(--accent-main)",
                borderColor: "var(--accent-border)",
              }}
            >
              <LuGlobe size={20} />
            </div>
            <p className="font-bold text-lg tracking-wide">
              About Kashif Bin Umer
            </p>
          </div>
          <a href="https://www.linkedin.com/in/kashif-bin-umer/">
            <button className="text-[var(--text-muted)] hover:text-[var(--text-muted-strong)] transition-colors duration-200 p-2 rounded-full hover:bg-[var(--button-hover-bg)]">
              <LuX size={24} />
            </button>
          </a>
        </div>

        {/* Body */}
        <div className="p-8 md:p-10 text-[var(--text-body)]">
          {/* Top section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            <div className="relative shrink-0">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80"
                alt="Profile"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl ring-2 ring-[var(--accent-main)] ring-offset-4 ring-offset-[var(--card-bg)]"
              />
              {/* status dot */}
              <span className="absolute bottom-3 right-3 w-4 h-4 rounded-full ring-2 ring-[var(--card-bg)]" style={{ backgroundColor: "var(--accent-main)" }} />
            </div>

            <div className="leading-7 w-full">
              <h2 className="text-2xl font-bold text-[var(--text-heading)] mb-2 text-center md:text-left flex items-center justify-center md:justify-start gap-3">
                <LuSparkles className="text-[var(--accent-secondary)]" size={24} />
                <span>
                  Hi, I'm{" "}
                  <span className="text-[var(--text-heading)]">Kashif Bin Umer</span>
                </span>
              </h2>
              <p className="mb-4 text-center md:text-left text-[var(--text-subtle)]">
                Investor & Startup Founder. Passionate about turning concepts
                into reality.
              </p>

              {/* info box */}
              <div
                className="p-5 rounded-xl border transition-all group"
                style={{
                  backgroundColor: "var(--accent-soft-bg)",
                  borderColor: "var(--accent-border)",
                }}
              >
                <div className="flex gap-3 items-start">
                  <LuArrowUpRight
                    className="mt-1 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    style={{ color: "var(--accent-main)" }}
                    size={20}
                  />
                  <p>
                    Check out{" "}
                    <a
                      href="https://www.easezensolutions.com/"
                      className="font-semibold hover:underline"
                      style={{ color: "var(--accent-main)" }}
                    >
                      EaseZenSolutions
                    </a>{" "}
                    <span className="text-[var(--text-subtle)] text-sm block sm:inline mt-1 sm:mt-0">
                      {" "}
                      (250k+ trusted clients)
                    </span>
                    .<br className="mt-2" />
                    We use AI to help people{" "}
                    <span className="text-[var(--text-heading)] font-semibold">
                      ideate and validate startups
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[var(--divider-border)] my-8" />

          {/* History & Achievements */}
          <div className="space-y-8">
            {/* Internet History Section */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-heading)] mb-4 flex items-center gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: "var(--accent-soft-bg)" }}
                >
                  <LuRocket size={20} style={{ color: "var(--accent-main)" }} />
                </div>
                Internet History
              </h3>
              <div className="pl-0 md:pl-12">
                <p className="text-sm leading-relaxed mb-4 text-[var(--text-body)]">
                  I owned the very first .com registered!{" "}
                  <span className="text-[var(--text-heading)] font-medium">
                    EaseZenSolutions
                  </span>{" "}
                  is a piece of history (est. 2021). Featured in:
                </p>
                {/* Media Badges */}
                <div className="flex flex-wrap gap-2">
                  {mediaOutlets.map((outlet, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-[var(--chip-bg)] text-[var(--chip-text)] text-xs font-medium rounded border border-[var(--chip-border)] hover:border-[var(--chip-border-hover)] transition-all cursor-default"
                    >
                      {outlet}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--section-border)] bg-[var(--section-bg)]">
              <div
                className="bg-[var(--card-bg)] p-2 rounded-lg shrink-0 border"
                style={{ color: "var(--accent-main)", borderColor: "var(--accent-border)" }}
              >
                <LuGraduationCap size={22} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-body-strong)]">
                  Master's degree from{" "}
                  <span className="text-[var(--text-heading)] font-semibold">
                    Southern Methodist University
                  </span>{" "}
                  (Dallas, TX).
                </p>
                <p className="text-xs text-[var(--text-subtle)] mt-1 italic">
                  "Great school, solid people."
                </p>
              </div>
            </div>

            {/* Angel Investor Note */}
            <div className="flex items-center gap-3 justify-center md:justify-start bg-transparent p-3 rounded-lg">
              <LuCheck size={20} style={{ color: "var(--accent-main)" }} />
              <p className="text-sm text-[var(--text-body-strong)]">
                I am also an angel investor. Check my{" "}
                <a
                  href="https://www.linkedin.com/in/kashif-bin-umer/"
                  className="font-semibold hover:underline"
                  style={{ color: "var(--accent-main)" }}
                >
                  Linkedin
                </a>{" "}
                for portfolio details.
              </p>
            </div>

            {/* Footer / Socials */}
            <div className="pt-4 flex justify-center gap-6">
              <a
                href="https://www.linkedin.com/in/kashif-bin-umer/"
                className="group"
              >
                <div className="p-3 rounded-full border border-[var(--icon-border)] bg-[var(--icon-bg)] shadow-sm group-hover:bg-[var(--accent-main)] group-hover:border-[var(--accent-main)] transition-all duration-300">
                  <FaLinkedin
                    size={24}
                    className="text-[var(--accent-main)] group-hover:text-[var(--icon-invert)]"
                  />
                </div>
              </a>
              <a href="#" className="group">
                <div className="p-3 rounded-full border border-[var(--icon-border)] bg-black shadow-sm group-hover:bg-black group-hover:border-black transition-all duration-300">
                  <FaTwitter
                    size={24}
                    className="text-white group-hover:scale-110 transition-transform"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;