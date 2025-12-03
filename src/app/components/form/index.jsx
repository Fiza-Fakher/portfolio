import React from "react";
import { FaTwitter, FaLinkedin } from "react-icons/fa6";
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
      <div className="bg-[var(--card-bg)] w-full max-w-3xl rounded-3xl shadow-[0_25px_70px_var(--card-shadow)] overflow-hidden border border-[var(--card-border)] relative backdrop-blur-xl">

        {/* Accent Glow Bar */}
        <div
          className="absolute top-0 left-0 w-full h-1 shadow-[0_0_20px_var(--accent-main-shadow)]"
          style={{ backgroundColor: "var(--accent-main)" }}
        />

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-[var(--divider-border)]">
          <div className="flex items-center gap-3 text-[var(--text-heading)]">
            <div
              className="p-2 rounded-xl border shadow-md"
              style={{
                backgroundColor: "var(--accent-soft-bg)",
                color: "var(--accent-main)",
                borderColor: "var(--accent-border)",
              }}
            >
              <LuGlobe size={20} />
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-xl tracking-wide">
                EaseZenSolutions
              </p>
              <p className="text-xs text-[var(--text-subtle)] tracking-wide">
                Kashif Bin Umer · Founder & Angel Investor
              </p>
            </div>
          </div>
          <a href="https://www.linkedin.com/in/kashif-bin-umer/">
            <button className="text-[var(--text-muted)] hover:text-[var(--text-muted-strong)] transition-all duration-300 p-2 rounded-full hover:bg-[var(--button-hover-bg)] hover:rotate-90">
              <LuX size={24} />
            </button>
          </a>
        </div>

        {/* Body */}
        <div className="p-8 md:p-10 text-[var(--text-body)] animate-fadeIn">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
            {/* Avatar */}
            <div className="relative shrink-0">
              <img
                src="profile.png"
                alt="Kashif Bin Umer"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-xl ring-4 ring-[var(--accent-main)] ring-offset-[var(--card-bg)] hover:scale-105 transition-transform duration-300"
              />
              <span
                className="absolute bottom-3 right-3 w-4 h-4 rounded-full ring-2 ring-[var(--card-bg)] animate-ping"
                style={{ backgroundColor: "var(--accent-main)" }}
              />
            </div>

            {/* Intro */}
            <div className="leading-7 w-full">
              <h2 className="text-3xl font-bold text-[var(--text-heading)] mb-3 text-center md:text-left flex items-center justify-center md:justify-start gap-3">
                <LuSparkles
                  className="text-[var(--accent-secondary)] animate-spin-slow"
                  size={26}
                />
                <span>Hi, I'm <span className="text-[var(--text-heading)]">Kashif Bin Umer</span></span>
              </h2>

              <p className="mb-4 text-center md:text-left text-[var(--text-subtle)] leading-relaxed">
                Founder & angel investor at
                <span className="font-semibold text-[var(--text-heading)]"> EaseZenSolutions </span>.
                I back ambitious founders and use AI to transform bold concepts into funded real-world startup products.
              </p>

              {/* Highlight Card */}
              <div
                className="p-6 rounded-2xl border group transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_var(--accent-main-shadow)]"
                style={{
                  backgroundColor: "var(--accent-soft-bg)",
                  borderColor: "var(--accent-border)",
                }}
              >
                <div className="flex gap-4 items-start">
                  <LuArrowUpRight
                    className="mt-1 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    style={{ color: "var(--accent-main)" }}
                    size={22}
                  />
                  <p className="text-sm leading-relaxed">
                    Explore my venture studio,
                    <a
                      href="https://www.easezensolutions.com/"
                      className="font-semibold hover:underline"
                      style={{ color: "var(--accent-main)" }}
                    >
                      EaseZen Solutions
                    </a>
                    <span className="text-[var(--text-subtle)] text-sm block sm:inline ml-1">(250k+ clients worldwide)</span>.
                    <br className="mt-1" />
                    We help founders <span className="font-semibold text-[var(--text-heading)]">ideate, validate & launch startups</span> using AI.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[var(--divider-border)] my-8" />

          {/* Main Content */}
          <div className="space-y-10">
            {/* Journey Section */}
            <div>
              <h3 className="text-xl font-semibold text-[var(--text-heading)] mb-5 flex items-center gap-3">
                <div className="p-2 rounded-xl" style={{ backgroundColor: "var(--accent-soft-bg)" }}>
                  <LuRocket size={22} style={{ color: "var(--accent-main)" }} />
                </div>
                Builder & Internet Journey
              </h3>
              <div className="pl-0 md:pl-12">
                <p className="text-sm leading-relaxed mb-4">
                  From early internet experiments to scaling
                  <span className="text-[var(--text-heading)] font-medium"> EaseZen Solutions</span>,
                  I’ve always been focused on building products that people genuinely love.
                  My work has been featured in:
                </p>

                <div className="flex flex-wrap gap-2">
                  {mediaOutlets.map((outlet, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-[var(--chip-bg)] text-[var(--chip-text)] text-xs font-medium rounded-full border border-[var(--chip-border)] hover:border-[var(--chip-border-hover)] hover:shadow-md transition-all cursor-default"
                    >
                      {outlet}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="flex items-start gap-4 p-5 rounded-xl border border-[var(--section-border)] bg-[var(--section-bg)] shadow-sm">
              <div
                className="bg-[var(--card-bg)] p-2 rounded-lg shrink-0 border shadow"
                style={{ color: "var(--accent-main)", borderColor: "var(--accent-border)" }}
              >
                <LuGraduationCap size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text-body-strong)]">
                  Master&apos;s degree from
                  <span className="text-[var(--text-heading)] font-semibold"> Southern Methodist University </span>
                  (Dallas, TX).
                </p>
                <p className="text-xs text-[var(--text-subtle)] mt-1 italic">
                  "Great school, solid people."
                </p>
              </div>
            </div>

            {/* Angel Investing */}
            <div className="flex items-center gap-3 bg-transparent p-3 rounded-lg">
              <LuCheck size={22} style={{ color: "var(--accent-main)" }} />
              <p className="text-sm text-[var(--text-body-strong)] leading-relaxed">
                Through <span className="font-semibold text-[var(--text-heading)]">EaseZenSolutions</span>, I back early-stage founders as an angel investor.
                Visit my
                <a
                  href="https://www.linkedin.com/in/kashif-bin-umer/"
                  className="font-semibold hover:underline ml-1"
                  style={{ color: "var(--accent-main)" }}
                >
                  LinkedIn
                </a>
                for portfolio details.
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-6 flex justify-center gap-8">
              <a href="https://www.linkedin.com/in/kashif-bin-umer/" className="group">
                <div className="p-3 rounded-full border border-[var(--icon-border)] bg-[var(--icon-bg)] shadow-sm group-hover:bg-[var(--accent-main)] group-hover:border-[var(--accent-main)] transition-all duration-300">
                  <FaLinkedin
                    size={26}
                    className="text-[var(--accent-main)] group-hover:text-[var(--icon-invert)] group-hover:scale-110 transition-transform"
                  />
                </div>
              </a>

              <a href="#" className="group">
                <div className="p-3 rounded-full border border-[var(--icon-border)] bg-black shadow-sm group-hover:bg-black group-hover:border-black transition-all duration-300">
                  <FaTwitter
                    size={26}
                    className="text-white group-hover:scale-125 transition-transform"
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
