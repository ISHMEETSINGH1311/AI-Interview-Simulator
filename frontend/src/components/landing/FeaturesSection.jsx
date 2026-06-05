function FeaturesSection() {

  const features = [

    {
      title: "AI Interview Simulator",
      description:
        "Practice real-world AI-powered interviews with dynamic technical and HR questions.",
      emoji: "🧠",
      color: "from-cyan-500/20 to-blue-500/10",
      border: "border-cyan-500/20"
    },

    {
      title: "Resume Intelligence",
      description:
        "Analyze resumes using ATS scoring, skill detection, and AI recommendations.",
      emoji: "📄",
      color: "from-purple-500/20 to-pink-500/10",
      border: "border-purple-500/20"
    },

    {
      title: "Live Emotion Analysis",
      description:
        "Track confidence, emotions, and speaking clarity during interviews in real time.",
      emoji: "🎤",
      color: "from-orange-500/20 to-yellow-500/10",
      border: "border-orange-500/20"
    },

    {
      title: "Company Interview Tracks",
      description:
        "Practice company-specific interviews inspired by Google, Amazon, Microsoft, and more.",
      emoji: "🏢",
      color: "from-emerald-500/20 to-green-500/10",
      border: "border-emerald-500/20"
    },

    {
      title: "AI Performance Reports",
      description:
        "Get detailed interview analytics, strengths, weaknesses, and hiring probability.",
      emoji: "📊",
      color: "from-blue-500/20 to-indigo-500/10",
      border: "border-blue-500/20"
    },

    {
      title: "Interactive Dashboard",
      description:
        "Monitor interview progress, analytics, and AI insights inside a modern SaaS dashboard.",
      emoji: "🚀",
      color: "from-violet-500/20 to-fuchsia-500/10",
      border: "border-violet-500/20"
    }

  ];

  return (

    <section
      id="features"
      className="relative py-32 px-6 md:px-10"
    >

      <div className="max-w-[1500px] mx-auto">

        {/* HEADER */}

        <div className="text-center mb-20">

          <p className="text-cyan-400 font-bold mb-4 tracking-widest">

            PLATFORM FEATURES

          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">

            Everything You Need

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

              To Crack Interviews
            </span>

          </h2>

          <p className="text-zinc-400 text-xl max-w-4xl mx-auto leading-relaxed">

            AI-powered interview simulations,
            resume intelligence,
            live analytics,
            and performance tracking —
            all inside one modern platform.

          </p>

        </div>

        {/* FEATURES GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <div

              key={index}

              className={`group bg-gradient-to-br ${feature.color} border ${feature.border} rounded-[40px] p-8 hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 backdrop-blur-2xl relative overflow-hidden`}

            >

              {/* GLOW */}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r from-white/5 to-transparent" />

              {/* ICON */}

              <div className="w-24 h-24 rounded-[30px] bg-black/30 flex items-center justify-center text-5xl mb-8">

                {feature.emoji}

              </div>

              {/* TITLE */}

              <h3 className="text-3xl font-black mb-5 leading-tight">

                {feature.title}

              </h3>

              {/* DESCRIPTION */}

              <p className="text-zinc-300 text-lg leading-relaxed mb-8">

                {feature.description}

              </p>

              {/* FOOTER */}

              <div className="flex items-center justify-between">

                <div className="inline-flex px-5 py-3 rounded-2xl bg-black/30 border border-zinc-700 text-zinc-300 font-semibold">

                  AI Powered

                </div>

                <div className="text-3xl group-hover:translate-x-2 transition-all duration-300">

                  →

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default FeaturesSection;