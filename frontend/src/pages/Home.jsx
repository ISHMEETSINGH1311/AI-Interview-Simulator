import PageWrapper from "../components/PageWrapper";

import FeaturesSection from "../components/landing/FeaturesSection";

import StatsSection from "../components/landing/StatsSection";

import Footer from "../components/landing/Footer";

import NavbarLanding from "../components/landing/NavbarLanding";

import BackgroundEffects from "../components/landing/BackgroundEffects";

function Home() {

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white overflow-hidden relative">

        <BackgroundEffects />

        <NavbarLanding />

        {/* HERO */}

        <section className="relative pt-40 pb-28 px-6">

          <div className="max-w-[1450px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-xl mb-8">

                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />

                <p className="text-zinc-300 font-semibold">

                  AI Powered Interview Platform

                </p>

              </div>

              <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

                Master Interviews

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                  Using AI

                </span>

              </h1>

              <p className="text-zinc-400 text-xl leading-relaxed mb-10 max-w-2xl">

                Advanced AI-powered interview ecosystem
                featuring NLP evaluation,
                resume intelligence,
                emotion detection,
                speech analysis,
                smart proctoring,
                and analytics dashboard.

              </p>

              <div className="flex flex-wrap gap-5">

                <a
                  href="/companies"
                  className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(34,211,238,0.35)]"
                >

                  Start Interview

                </a>

                <a
                  href="#features"
                  className="border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl px-8 py-5 rounded-2xl font-bold text-lg hover:border-cyan-500 hover:bg-zinc-800 transition-all duration-300"
                >

                  Explore Features

                </a>

              </div>

            </div>

            {/* RIGHT */}

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-zinc-900/60 border border-cyan-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  AI Accuracy

                </p>

                <h2 className="text-6xl font-black text-cyan-400">

                  95%

                </h2>

              </div>

              <div className="bg-zinc-900/60 border border-purple-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Interviews

                </p>

                <h2 className="text-6xl font-black text-purple-400">

                  10K+

                </h2>

              </div>

              <div className="col-span-2 bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <p className="text-zinc-400 mb-3">

                      Confidence Score

                    </p>

                    <h2 className="text-5xl font-black">

                      92%

                    </h2>

                  </div>

                  <div className="text-7xl">

                    🧠

                  </div>

                </div>

                <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden">

                  <div className="w-[92%] h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* FEATURES */}

        <FeaturesSection />

        {/* STATS */}

        <StatsSection />

        {/* DASHBOARD PREVIEW */}

        <section className="relative px-6 pb-28">

          <div className="max-w-[1450px] mx-auto">

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-[45px] p-10 backdrop-blur-2xl">

              <div className="flex flex-col lg:flex-row justify-between items-start gap-10 mb-12">

                <div>

                  <p className="text-purple-400 font-bold mb-4">

                    AI ANALYTICS DASHBOARD

                  </p>

                  <h2 className="text-5xl font-black leading-tight">

                    Real-Time Performance

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">

                      Tracking System

                    </span>

                  </h2>

                </div>

                <p className="text-zinc-400 text-xl max-w-2xl leading-relaxed">

                  Track interview performance,
                  communication,
                  technical skills,
                  and AI-generated insights
                  using advanced analytics.

                </p>

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                <div className="bg-black/30 rounded-[30px] p-8">

                  <p className="text-zinc-400 mb-4">

                    Technical Score

                  </p>

                  <h3 className="text-5xl font-black text-cyan-400">

                    88%

                  </h3>

                </div>

                <div className="bg-black/30 rounded-[30px] p-8">

                  <p className="text-zinc-400 mb-4">

                    Communication

                  </p>

                  <h3 className="text-5xl font-black text-purple-400">

                    91%

                  </h3>

                </div>

                <div className="bg-black/30 rounded-[30px] p-8">

                  <p className="text-zinc-400 mb-4">

                    Confidence

                  </p>

                  <h3 className="text-5xl font-black text-orange-400">

                    85%

                  </h3>

                </div>

                <div className="bg-black/30 rounded-[30px] p-8">

                  <p className="text-zinc-400 mb-4">

                    AI Insights

                  </p>

                  <h3 className="text-5xl font-black text-green-400">

                    Live

                  </h3>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* WORKFLOW */}

        <section className="relative px-6 py-24">

          <div className="max-w-[1450px] mx-auto">

            <div className="flex flex-col lg:flex-row gap-10">

              <div className="lg:w-1/2">

                <p className="text-orange-400 font-bold mb-4">

                  HOW IT WORKS

                </p>

                <h2 className="text-5xl font-black leading-tight mb-8">

                  Smart AI Workflow

                </h2>

                <p className="text-zinc-400 text-xl leading-relaxed">

                  Experience a complete AI-powered
                  interview pipeline from resume
                  analysis to final performance reports.

                </p>

              </div>

              <div className="lg:w-1/2 space-y-6">

                {[
                  "Upload Resume",
                  "AI Skill Detection",
                  "Interview Generation",
                  "Real-Time Evaluation",
                  "Analytics & Feedback"
                ].map((step, index) => (

                  <div
                    key={index}
                    className="bg-zinc-900/60 border border-zinc-800 rounded-[30px] p-7 flex items-center gap-6"
                  >

                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center font-black text-xl">

                      {index + 1}

                    </div>

                    <h3 className="text-2xl font-bold">

                      {step}

                    </h3>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="relative px-6 py-28">

          <div className="max-w-[1450px] mx-auto">

            <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 border border-cyan-500/20 rounded-[45px] p-14 text-center backdrop-blur-2xl">

              <h2 className="text-5xl md:text-6xl font-black mb-8">

                Ready To Master

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">

                  Your Interviews?

                </span>

              </h2>

              <p className="text-zinc-300 text-xl max-w-3xl mx-auto mb-10 leading-relaxed">

                Practice with AI-powered interview simulations,
                smart analytics,
                and real-time performance tracking.

              </p>

              <a
                href="/companies"
                className="inline-block bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-all duration-300"
              >

                Launch Platform

              </a>

            </div>

          </div>

        </section>

        {/* FOOTER */}

        <Footer />

      </div>

    </PageWrapper>

  );

}

export default Home;