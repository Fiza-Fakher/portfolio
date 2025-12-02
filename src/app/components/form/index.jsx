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
  LuCheck     
} from "react-icons/lu";

function Form() {
 
  return (
    <div className="min-h-screen flex justify-center items-center bg-black p-4 md:py-10 font-sans selection:bg-[var(--bg-accent)] selection:text-black">
      
      <div className="bg-[var(--bg-primary)] w-full max-w-3xl rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] overflow-hidden border border-[var(--border-default)] relative">
        
        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--bg-accent)] shadow-[0_0_10px_var(--bg-accent)]"></div>

        <div className="flex justify-between items-center px-8 py-6 border-b border-[var(--border-default)]">
          <div className="flex items-center gap-3 text-[var(--text-primary)]">
            <div className="p-2 bg-gray-800 rounded-lg text-[var(--text-accent)] border border-gray-700">
                <LuGlobe size={20} />
            </div>
            <p className="font-bold text-lg tracking-wide">About Kashif Bin Umer</p>
          </div>
          <a href="https://www.linkedin.com/in/kashif-bin-umer/">
            <button className="text-gray-400 hover:text-[var(--text-accent)] transition-colors duration-200 p-2 rounded-full hover:bg-gray-800">
              <LuX size={24} />
            </button>
          </a>
        </div>

        <div className="p-8 md:p-10 text-gray-300">
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            <div className="relative shrink-0">
                <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" 
                    alt="Profile"
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl ring-2 ring-[var(--bg-accent)] ring-offset-4 ring-offset-[var(--bg-primary)]"
                />
            </div>
            
            <div className="leading-7 w-full">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2 text-center md:text-left flex items-center justify-center md:justify-start gap-3">
                <LuSparkles className="text-[var(--text-accent)]" size={24} /> 
                <span>
                  Hi, I'm{" "}
                  <span className="text-[var(--text-accent)]">
                    Kashif Bin Umer
                  </span>
                </span>
              </h2>
              <p className="mb-4 text-center md:text-left text-gray-400">
                Investor & Startup Founder. Working on the next big thing.
              </p>
              
              <div className="bg-gray-800/40 p-5 rounded-xl border border-gray-700 hover:border-[color-mix(in_srgb,var(--border-accent)_40%,transparent)] transition-all group">
                <div className="flex gap-3 items-start">
                  <LuArrowUpRight
                    className="text-[var(--text-accent)] mt-1 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    size={20}
                  />
                  <p>
                    Check out{" "}
                    <a
                      href="https://www.easezensolutions.com/"
                      className="text-[var(--text-primary)] font-bold hover:text-[var(--text-accent)] transition-colors decoration-dashed underline-offset-4 border-b border-[color-mix(in_srgb,var(--border-accent)_30%,transparent)] hover:border-[var(--border-accent)] pb-0.5"
                    >
                      EaseZenSolutions
                    </a>{" "}
                    <span className="text-gray-500 text-sm block sm:inline mt-1 sm:mt-0">
                      {" "}
                      (250k+ trusted clients)
                    </span>
                    .<br className="mt-2" />
                    We use AI to help people{" "}
                    <span className="text-[var(--text-primary)] font-medium">
                      ideate and validate startups
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[var(--border-default)] my-8" />

          {/* History & Achievements */}
          <div className="space-y-8">
            
            {/* Internet History Section */}
            <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-3">
                    <div className="bg-[color-mix(in_srgb,var(--bg-accent)_10%,transparent)] p-2 rounded-lg">
                        <LuRocket className="text-[var(--text-accent)]" size={20} />
                    </div>
                    Internet History
                </h3>
                <div className="pl-0 md:pl-12">
                    <p className="text-sm leading-relaxed mb-4 text-gray-400">
                        Owner of the first .com registered!{" "}
                        <span className="text-[var(--text-primary)] font-medium">
                          EaseZenSolutions
                        </span>{" "}
                        is a piece of history.
                        Featured in:
                    </p>
                    {/* Media Badges */}
                    <div className="flex flex-wrap gap-2">
                        {mediaOutlets.map((outlet, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-[var(--bg-overlay)] text-gray-400 text-xs font-medium rounded border border-gray-700 hover:border-[var(--border-accent)] hover:text-[var(--text-accent)] transition-all cursor-default"
                            >
                                {outlet}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Education Section */}
            <div className="flex items-start gap-4 p-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)]">
                <div className="bg-gray-800 p-2 rounded-lg shrink-0 text-[var(--text-accent)]">
                    <LuGraduationCap size={22}/>
                </div>
                <div>
                    <p className="text-sm">
                        Master's degree from{" "}
                        <span className="text-[var(--text-primary)] font-semibold">
                          Southern Methodist University
                        </span>{" "}
                        (Dallas, TX).
                    </p>
                    <p className="text-xs text-gray-500 mt-1 italic">
                        "Great school, solid people."
                    </p>
                </div>
            </div>

            {/* Angel Investor Note */}
            <div className="flex items-center gap-3 justify-center md:justify-start bg-[color-mix(in_srgb,var(--bg-accent)_5%,transparent)] p-3 rounded-lg border border-[color-mix(in_srgb,var(--border-accent)_10%,transparent)]">
                <LuCheck className="text-[var(--text-accent)]" size={20}/>
                <p className="text-sm">
                   Check my{" "}
                   <a
                     href="https://www.linkedin.com/in/kashif-bin-umer/"
                     className="text-[var(--text-accent)] font-semibold hover:underline"
                   >
                     Linkedin
                   </a>{" "}
                   for portfolio details.
                </p>
            </div>

            {/* Footer / Socials */}
            <div className="pt-4 flex justify-center gap-6">
                <a href="https://www.linkedin.com/in/kashif-bin-umer/" className="group">
                    <div className="p-3 rounded-full border border-gray-600 group-hover:bg-[#0077b5] group-hover:border-[#0077b5] transition-all duration-300">
                        <FaLinkedin size={24} className="text-gray-400 group-hover:text-white"/>
                    </div>
                </a>
                <a href="#" className="group">
                    <div className="p-3 rounded-full border border-gray-600 group-hover:bg-[var(--bg-accent)] group-hover:border-[var(--border-accent)] transition-all duration-300">
                         <FaTwitter size={24} className="text-gray-400 group-hover:text-black"/>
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