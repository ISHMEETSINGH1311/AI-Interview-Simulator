function FooterLanding() {

  return (

    <footer className="relative px-6 pt-28 pb-10">

      <div className="max-w-7xl mx-auto">

        <div className="bg-zinc-900/60 backdrop-blur-2xl border border-zinc-800 rounded-[40px] p-10 md:p-16 shadow-[0_0_60px_rgba(168,85,247,0.12)]">

          {/* TOP */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-14">

            {/* ABOUT */}

            <div>

              <h2 className="text-4xl font-black mb-6">

                AI Interview Simulator

              </h2>

              <p className="text-zinc-400 text-lg leading-relaxed">

                AI Interview Simulator is an
                advanced AI-powered interview
                preparation platform featuring
                resume intelligence, smart
                proctoring, NLP evaluation,
                confidence tracking, and
                real-time analytics.

              </p>

            </div>

            {/* TECH STACK */}

            <div>

              <h3 className="text-3xl font-black mb-6">

                Tech Stack

              </h3>

              <div className="flex flex-wrap gap-3">

                {[
                  "React",
                  "FastAPI",
                  "TailwindCSS",
                  "Machine Learning",
                  "NLP",
                  "Face Detection",
                  "Speech Recognition"
                ].map((tech, index) => (

                  <div

                    key={index}

                    className="px-4 py-3 rounded-2xl bg-black/40 border border-zinc-700 text-zinc-300"

                  >

                    {tech}

                  </div>

                ))}

              </div>

            </div>

            {/* SOCIALS */}

            <div>

              <h3 className="text-3xl font-black mb-6">

                Connect

              </h3>

              <div className="flex flex-col gap-4">

                <a

                  href="https://github.com/ISHMEETSINGH1311"

                  target="_blank"

                  className="bg-black/40 border border-zinc-700 px-6 py-4 rounded-2xl hover:border-purple-500 transition-all duration-300"

                >

                  GitHub

                </a>

                <a

                  href="https://www.linkedin.com/in/ishmeet-singh-a2b7a1391/"

                  target="_blank"

                  className="bg-black/40 border border-zinc-700 px-6 py-4 rounded-2xl hover:border-cyan-500 transition-all duration-300"

                >

                  LinkedIn

                </a>

              </div>

            </div>

          </div>

          {/* BOTTOM */}

          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">

            <p className="text-zinc-500">

              © 2026 AI Interview Simulator.
              All rights reserved.

            </p>

            <p className="text-zinc-300 font-semibold">

              Designed & Developed by
              Ishmeet Singh 

            </p>

          </div>

        </div>

      </div>

    </footer>

  );

}

export default FooterLanding;