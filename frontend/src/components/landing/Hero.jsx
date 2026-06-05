import { motion } from "framer-motion";

function Hero() {

  return (

    <section className="relative min-h-screen flex items-center justify-center px-6 pt-32">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE */}

        <motion.div

          initial={{
            opacity: 0,
            x: -60
          }}

          animate={{
            opacity: 1,
            x: 0
          }}

          transition={{
            duration: 0.8
          }}

        >

          {/* BADGE */}

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-xl mb-8">

            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />

            <p className="text-sm font-semibold text-zinc-300">

              AI Powered Interview Intelligence

            </p>

          </div>

          {/* HEADING */}

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">

            Master Interviews

            <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">

              Using AI

            </span>

          </h1>

          {/* DESCRIPTION */}

          <p className="text-zinc-400 text-xl leading-relaxed max-w-2xl mb-10">

            AI-powered interview simulation platform
            with NLP evaluation, emotion detection,
            speech analysis, resume intelligence,
            and real-time analytics.

          </p>

          {/* BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-5">

            <button className="bg-gradient-to-r from-purple-500 via-violet-500 to-cyan-500 px-8 py-5 rounded-2xl font-bold text-lg shadow-[0_0_50px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300">

              Start Interview

            </button>

            <button className="border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl px-8 py-5 rounded-2xl font-bold text-lg hover:border-purple-500 hover:bg-zinc-800 transition-all duration-300">

              Explore Features

            </button>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div

          initial={{
            opacity: 0,
            x: 60
          }}

          animate={{
            opacity: 1,
            x: 0
          }}

          transition={{
            duration: 0.8
          }}

          className="relative"

        >

          {/* MAIN CARD */}

          <motion.div

            animate={{
              y: [0, -15, 0]
            }}

            transition={{
              duration: 6,
              repeat: Infinity
            }}

            className="bg-zinc-900/60 backdrop-blur-2xl border border-zinc-800 rounded-[40px] p-8 shadow-[0_0_80px_rgba(168,85,247,0.25)]"

          >

            {/* TOP */}

            <div className="flex items-center justify-between mb-8">

              <div>

                <h2 className="text-2xl font-bold mb-2">

                  AI Interview Analysis

                </h2>

                <p className="text-zinc-400">

                  Real-time evaluation engine

                </p>

              </div>

              <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-2xl">

                🧠

              </div>

            </div>

            {/* SCORE */}

            <div className="bg-black/40 border border-zinc-800 rounded-3xl p-6 mb-6">

              <div className="flex items-center justify-between mb-4">

                <p className="text-zinc-400">

                  Confidence Score

                </p>

                <p className="text-green-400 font-bold">

                  92%

                </p>

              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <motion.div

                  initial={{
                    width: 0
                  }}

                  animate={{
                    width: "92%"
                  }}

                  transition={{
                    duration: 2
                  }}

                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"

                />

              </div>

            </div>

            {/* ANALYTICS */}

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-black/40 border border-zinc-800 rounded-3xl p-5">

                <p className="text-zinc-400 mb-2">

                  Technical

                </p>

                <h3 className="text-4xl font-black text-cyan-400">

                  88%

                </h3>

              </div>

              <div className="bg-black/40 border border-zinc-800 rounded-3xl p-5">

                <p className="text-zinc-400 mb-2">

                  Communication

                </p>

                <h3 className="text-4xl font-black text-purple-400">

                  94%

                </h3>

              </div>

            </div>

          </motion.div>

          {/* FLOATING CARD */}

          <motion.div

            animate={{
              y: [0, 15, 0]
            }}

            transition={{
              duration: 5,
              repeat: Infinity
            }}

            className="absolute -bottom-10 -left-10 bg-zinc-900/70 backdrop-blur-2xl border border-zinc-800 rounded-3xl p-5 shadow-[0_0_50px_rgba(34,211,238,0.2)]"

          >

            <p className="text-zinc-400 mb-2">

              AI Accuracy

            </p>

            <h3 className="text-5xl font-black text-cyan-400">

              95%

            </h3>

          </motion.div>

        </motion.div>

      </div>

    </section>

  );

}

export default Hero;