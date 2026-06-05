import {

  useLocation,
  useNavigate

} from "react-router-dom";

import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

import {

  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip

} from "recharts";

function Results() {

  const location = useLocation();

  const navigate = useNavigate();

  const params =
    new URLSearchParams(
      location.search
    );

  const score =
    Number(params.get("score")) || 88;

  const technical =
    Number(params.get("technical")) || 90;

  const communication =
    Number(params.get("communication")) || 85;

  const confidence =
    Number(params.get("confidence")) || 92;

  const chartData = [

    {
      name: "Technical",
      value: technical
    },

    {
      name: "Communication",
      value: communication
    },

    {
      name: "Confidence",
      value: confidence
    }

  ];

  const radialData = [

    {
      name: "Score",
      value: score,
      fill: "#22d3ee"
    }

  ];

  const hiringChance =
    Math.floor(

      (technical +
        communication +
        confidence) / 3

    );

  const verdicts = [];

  if (technical > 85) {

    verdicts.push(
      "Strong technical problem solving"
    );

  }

  if (communication > 80) {

    verdicts.push(
      "Excellent communication clarity"
    );

  }

  if (confidence > 85) {

    verdicts.push(
      "High confidence and professionalism"
    );

  }

  if (score > 85) {

    verdicts.push(
      "Highly recommended for shortlist"
    );

  }

  function getGrade() {

    if (score >= 90) return "A+";

    if (score >= 80) return "A";

    if (score >= 70) return "B";

    if (score >= 60) return "C";

    return "D";

  }

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white flex">

        <Sidebar />

        <div className="flex-1 p-6 md:p-10 overflow-hidden">

          <div className="max-w-[1600px] mx-auto">

            {/* HERO */}

            <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 border border-cyan-500/20 rounded-[45px] p-10 mb-10 backdrop-blur-2xl">

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                {/* LEFT */}

                <div>

                  <p className="text-cyan-400 font-bold mb-4">

                    AI PERFORMANCE REPORT

                  </p>

                  <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

                    Interview

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                      Results
                    </span>

                  </h1>

                  <p className="text-zinc-300 text-xl leading-relaxed mb-10">

                    AI-generated interview performance
                    analysis based on your
                    communication,
                    confidence,
                    technical responses,
                    and behavioral patterns.

                  </p>

                  <div className="flex flex-wrap gap-5">

                    <button

                      onClick={() =>
                        navigate("/dashboard")
                      }

                      className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"

                    >

                      Open Dashboard

                    </button>

                    <button

                      onClick={() =>
                        navigate("/companies")
                      }

                      className="border border-zinc-700 bg-zinc-900/40 px-8 py-5 rounded-2xl font-bold text-lg hover:border-cyan-500 hover:bg-zinc-800 transition-all duration-300"

                    >

                      Practice Again

                    </button>

                  </div>

                </div>

                {/* RIGHT */}

                <div className="bg-black/30 rounded-[40px] p-8">

                  <div className="h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <RadialBarChart
                        innerRadius="70%"
                        outerRadius="100%"
                        data={radialData}
                        startAngle={180}
                        endAngle={0}
                      >

                        <RadialBar
                          minAngle={15}
                          dataKey="value"
                          cornerRadius={20}
                        />

                        <text
                          x="50%"
                          y="50%"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-white text-5xl font-black"
                        >

                          {score}%

                        </text>

                      </RadialBarChart>

                    </ResponsiveContainer>

                  </div>

                </div>

              </div>

            </div>

            {/* TOP STATS */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-8 mb-10">

              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Overall Score

                </p>

                <h2 className="text-6xl font-black text-cyan-400">

                  {score}%

                </h2>

              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Technical

                </p>

                <h2 className="text-6xl font-black text-purple-400">

                  {technical}%

                </h2>

              </div>

              <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/10 border border-orange-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Communication

                </p>

                <h2 className="text-6xl font-black text-orange-400">

                  {communication}%

                </h2>

              </div>

              <div className="bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Confidence

                </p>

                <h2 className="text-6xl font-black text-green-400">

                  {confidence}%

                </h2>

              </div>

              <div className="bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border border-yellow-500/20 rounded-[35px] p-8 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-4">

                  Grade

                </p>

                <h2 className="text-6xl font-black text-yellow-400">

                  {getGrade()}

                </h2>

              </div>

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">

              {/* PERFORMANCE */}

              <div className="xl:col-span-2 bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-cyan-400 font-bold mb-2">

                      AI ANALYTICS

                    </p>

                    <h2 className="text-4xl font-black">

                      Performance Breakdown

                    </h2>

                  </div>

                  <div className="text-6xl">

                    📊

                  </div>

                </div>

                <div className="h-[400px]">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >

                    <BarChart data={chartData}>

                      <XAxis dataKey="name" />

                      <YAxis />

                      <Tooltip />

                      <Bar
                        dataKey="value"
                        fill="#22d3ee"
                        radius={[12, 12, 0, 0]}
                      />

                    </BarChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* SIDE REPORT */}

              <div className="space-y-8">

                {/* HIRING */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      Hiring Chance

                    </h2>

                    <div className="text-5xl">

                      🚀

                    </div>

                  </div>

                  <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden mb-6">

                    <div
                      style={{
                        width: `${hiringChance}%`
                      }}
                      className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                    />

                  </div>

                  <h3 className="text-5xl font-black text-cyan-400">

                    {hiringChance}%

                  </h3>

                </div>

                {/* VERDICTS */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      AI Verdict

                    </h2>

                    <div className="text-5xl">

                      ⚡

                    </div>

                  </div>

                  <div className="space-y-5">

                    {verdicts.map((item, index) => (

                      <div

                        key={index}

                        className="bg-black/30 rounded-2xl p-5 flex items-center gap-4"

                      >

                        <div className="w-3 h-3 rounded-full bg-cyan-400" />

                        <p className="text-zinc-300">

                          {item}

                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </PageWrapper>

  );

}

export default Results;