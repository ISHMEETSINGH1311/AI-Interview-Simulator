import { motion } from "framer-motion";

function FeaturesPreview() {

  const features = [

    {
      title: "Resume Intelligence",
      desc: "AI-powered resume analysis with skill detection and ATS evaluation.",
      emoji: "📄"
    },

    {
      title: "AI Interview Engine",
      desc: "Real-time interview simulation with NLP-based evaluation.",
      emoji: "🧠"
    },

    {
      title: "Emotion Detection",
      desc: "Face expression and confidence analysis during interviews.",
      emoji: "🎭"
    },

    {
      title: "Smart Proctoring",
      desc: "Tab switching and fullscreen monitoring system.",
      emoji: "🛡"
    },

    {
      title: "Speech Analysis",
      desc: "Communication and speaking confidence evaluation.",
      emoji: "🎤"
    },

    {
      title: "AI Analytics Dashboard",
      desc: "Performance trends, graphs, and interview insights.",
      emoji: "📊"
    }

  ];

  return (

    <section className="relative px-6 py-32">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="text-center mb-20">

          <p className="text-purple-400 font-bold text-lg mb-4">

            PLATFORM FEATURES

          </p>

          <h2 className="text-5xl md:text-6xl font-black mb-6">

            Everything You Need To

            <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">

              Crack Interviews

            </span>

          </h2>

          <p className="text-zinc-400 text-xl max-w-3xl mx-auto">

            Advanced AI-powered tools designed
            to simulate real interview environments
            and maximize your preparation.

          </p>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <motion.div

              key={index}

              initial={{
                opacity: 0,
                y: 40
              }}

              whileInView={{
                opacity: 1,
                y: 0
              }}

              transition={{
                delay: index * 0.08
              }}

              whileHover={{
                y: -10,
                scale: 1.02
              }}

              className="group bg-zinc-900/60 backdrop-blur-2xl border border-zinc-800 rounded-[35px] p-8 hover:border-purple-500 transition-all duration-300 shadow-[0_0_40px_rgba(168,85,247,0.08)]"

            >

              {/* EMOJI */}

              <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-4xl mb-8 shadow-[0_0_40px_rgba(168,85,247,0.3)]">

                {item.emoji}

              </div>

              {/* TITLE */}

              <h3 className="text-3xl font-black mb-5">

                {item.title}

              </h3>

              {/* DESC */}

              <p className="text-zinc-400 text-lg leading-relaxed">

                {item.desc}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default FeaturesPreview;