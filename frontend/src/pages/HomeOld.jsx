import Layout from "../components/Layout";
import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Brain,
  Camera,
  Mic,
  FileText,
  BarChart3,
  ShieldCheck,
  Sparkles,
  ArrowRight

} from "lucide-react";

function Home() {

  const features = [

    {
      title: "AI Interview Engine",
      description:
        "Transformer-based NLP evaluation with semantic similarity scoring.",
      icon: Brain
    },

    {
      title: "Smart Proctoring",
      description:
        "Fullscreen monitoring, tab-switch detection, and face analysis.",
      icon: Camera
    },

    {
      title: "Speech Intelligence",
      description:
        "Voice recording and real-time speech-to-text interview answers.",
      icon: Mic
    },

    {
      title: "Resume Analyzer",
      description:
        "AI-powered skill extraction and resume strength analysis.",
      icon: FileText
    },

    {
      title: "Analytics Dashboard",
      description:
        "Track interview performance and monitor improvement trends.",
      icon: BarChart3
    },

    {
      title: "Secure Evaluation",
      description:
        "Anti-cheating protections with intelligent interview monitoring.",
      icon: ShieldCheck
    }

  ];

  const stats = [

    {
      value: "95%",
      label: "AI Accuracy"
    },

    {
      value: "10K+",
      label: "Mock Interviews"
    },

    {
      value: "24/7",
      label: "AI Availability"
    },

    {
      value: "100%",
      label: "Custom NLP"
    }

  ];

return (
  <Layout>

  <motion.div

    initial={{
        opacity: 0,
        scale: 0.98
     }}

    animate={{
        opacity: 1,
        scale: 1
    }}

    exit={{ opacity: 0 }}

    transition={{ duration: 0.5 }}

    className="min-h-screen bg-black text-white"

  >

      {/* BACKGROUND */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full" />

      </div>

      {/* HERO SECTION */}

      <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center relative">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl"
        >

          <div className="flex items-center justify-center gap-3 mb-8">

            <Sparkles className="text-purple-400" size={28} />

            <p className="uppercase tracking-[0.3em] text-zinc-400 text-sm font-semibold">
              AI Powered Career Intelligence Platform
            </p>

          </div>

          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-8">

            Master Interviews

            <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Using AI
            </span>

          </h1>

          <p className="text-zinc-400 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-12">
            Experience realistic AI-driven mock interviews with NLP evaluation,
            resume analysis, proctoring intelligence, speech recognition,
            and real-time analytics.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap justify-center gap-6 mb-20">

            <Link
              to="/companies"
              className="group bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition flex items-center gap-3"
            >
              Start Interview

              <ArrowRight
                className="group-hover:translate-x-1 transition"
              />

            </Link>

            <Link
              to="/upload"
              className="border border-zinc-700 bg-zinc-900/70 backdrop-blur-xl px-10 py-5 rounded-2xl font-bold text-lg hover:border-purple-500 hover:bg-zinc-800 transition"
            >
              Upload Resume
            </Link>

            <Link
              to="/dashboard"
              className="border border-zinc-700 bg-zinc-900/70 backdrop-blur-xl px-10 py-5 rounded-2xl font-bold text-lg hover:border-blue-500 hover:bg-zinc-800 transition"
            >
              Dashboard
            </Link>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {stats.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl"
              >

                <h2 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {item.value}
                </h2>

                <p className="text-zinc-400 text-lg">
                  {item.label}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

      </section>

      {/* FEATURES SECTION */}

      <section className="px-6 md:px-14 pb-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="text-5xl md:text-6xl font-black text-center mb-6">
            Platform Features
          </h2>

          <p className="text-zinc-400 text-center text-xl max-w-3xl mx-auto mb-20">
            Everything needed to simulate real-world technical interviews
            using modern AI systems.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group bg-zinc-900/70 backdrop-blur-2xl border border-zinc-800 hover:border-purple-500 transition-all duration-300 rounded-3xl p-8"
                >

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-8">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-3xl font-bold mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </motion.div>

      </section>

      {/* CTA SECTION */}

      <section className="px-6 md:px-14 pb-24">

        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-zinc-800 rounded-[40px] p-12 md:p-20 text-center backdrop-blur-2xl">

          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            Ready To Crack
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Your Dream Job?
            </span>
          </h2>

          <p className="text-zinc-400 text-xl max-w-3xl mx-auto mb-12">
            Start practicing with AI-powered interviews, resume analysis,
            emotion detection, and real-time performance evaluation.
          </p>

          <Link
            to="/companies"
            className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition"
          >
            Launch Interview

            <ArrowRight />

          </Link>

        </div>

      </section>

    </motion.div>
  </Layout>

  );

}

export default Home;
