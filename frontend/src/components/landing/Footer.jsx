function Footer() {

  const techStack = [

    "React",
    "FastAPI",
    "Tailwind CSS",
    "Machine Learning",
    "AI",
    "Face API",
    "Speech Recognition",
    "Recharts"

  ];

  return (

    <footer className="relative py-24 px-6 md:px-10">

      <div className="max-w-[1500px] mx-auto bg-zinc-900/60 border border-zinc-800 rounded-[50px] p-10 md:p-16 backdrop-blur-2xl">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* LEFT */}

          <div>

            <p className="text-cyan-400 font-bold mb-4 tracking-widest">

              AI INTERVIEW PLATFORM

            </p>

            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">

              Built For

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                Future Engineers
              </span>

            </h2>

            <p className="text-zinc-400 text-xl leading-relaxed mb-10 max-w-2xl">

              AI-powered interview simulation platform
              designed to help students and developers
              crack technical interviews using resume intelligence,
              real-time analytics,
              emotion tracking,
              and company-specific preparation.

            </p>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-5">

              <a

                href="https://github.com/"
                target="_blank"

                className="bg-gradient-to-r from-purple-500 to-violet-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

              >

                GitHub

              </a>

              <a

                href="https://linkedin.com/"
                target="_blank"

                className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

              >

                LinkedIn

              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <p className="text-purple-400 font-bold mb-6 tracking-widest">

              TECH STACK

            </p>

            <div className="flex flex-wrap gap-4 mb-12">

              {techStack.map((tech, index) => (

                <div

                  key={index}

                  className="px-6 py-4 rounded-2xl bg-black/30 border border-zinc-700 text-lg font-semibold"

                >

                  {tech}

                </div>

              ))}

            </div>

            {/* CREATOR */}

            <div className="bg-black/30 border border-zinc-800 rounded-[35px] p-8">

              <p className="text-zinc-500 mb-3">

                Created By

              </p>

              <h3 className="text-4xl font-black mb-4">

                Ishmeet Singh

              </h3>

              <p className="text-zinc-400 text-lg leading-relaxed">

                First-year BTech CSE student passionate
                about AI,
                Machine Learning,
                Full Stack Development,
                and building startup-grade intelligent systems.

              </p>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="border-t border-zinc-800 mt-14 pt-8 flex flex-col md:flex-row justify-between gap-5">

          <p className="text-zinc-500">

            © 2026 AI Interview Platform. All rights reserved.

          </p>

          <p className="text-zinc-500">

            Made with ❤️ by Ishmeet Singh

          </p>

        </div>

      </div>

    </footer>

  );

}

export default Footer;