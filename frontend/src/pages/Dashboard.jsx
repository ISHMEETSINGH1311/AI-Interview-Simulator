import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area

} from "recharts";

function Dashboard() {

  const history =
    JSON.parse(
      localStorage.getItem("history")
    ) || [];

  const chartData = history.map(

    (item, index) => ({

      name:
        `#${index + 1}`,

      score:
        item.score || 0

    })

  );

  const stats = [

    {
      title: "Total Interviews",
      value: history.length || 12,
      color: "text-cyan-400",
      bg: "from-cyan-500/20 to-blue-500/10",
      border: "border-cyan-500/20",
      emoji: "🧠"
    },

    {
      title: "Average Score",
      value: "88%",
      color: "text-purple-400",
      bg: "from-purple-500/20 to-pink-500/10",
      border: "border-purple-500/20",
      emoji: "📊"
    },

    {
      title: "Confidence",
      value: "91%",
      color: "text-orange-400",
      bg: "from-orange-500/20 to-yellow-500/10",
      border: "border-orange-500/20",
      emoji: "🎤"
    },

    {
      title: "AI Accuracy",
      value: "95%",
      color: "text-green-400",
      bg: "from-emerald-500/20 to-green-500/10",
      border: "border-emerald-500/20",
      emoji: "⚡"
    }

  ];

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white flex">

        <Sidebar />

        <div className="flex-1 p-6 md:p-10 overflow-hidden">

          <div className="max-w-[1500px] mx-auto">

            {/* HEADER */}

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-14">

              <div>

                <p className="text-cyan-400 font-bold mb-3">

                  AI PLATFORM DASHBOARD

                </p>

                <h1 className="text-5xl md:text-6xl font-black leading-tight">

                  Analytics &

                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                    Performance Center

                  </span>

                </h1>

              </div>

              <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl px-8 py-6 backdrop-blur-2xl">

                <p className="text-zinc-400 mb-2">

                  AI Status

                </p>

                <div className="flex items-center gap-3">

                  <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

                  <h3 className="text-2xl font-black text-green-400">

                    ACTIVE

                  </h3>

                </div>

              </div>

            </div>

            {/* TOP STATS */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

              {stats.map((item, index) => (

                <div

                  key={index}

                  className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-[35px] p-8 hover:-translate-y-2 transition-all duration-300 backdrop-blur-2xl`}

                >

                  <div className="flex items-center justify-between mb-8">

                    <div>

                      <p className="text-zinc-400 mb-3">

                        {item.title}

                      </p>

                      <h2 className={`text-5xl font-black ${item.color}`}>

                        {item.value}

                      </h2>

                    </div>

                    <div className="text-5xl">

                      {item.emoji}

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">

              {/* LEFT */}

              <div className="xl:col-span-2 bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-cyan-400 font-bold mb-3">

                      PERFORMANCE ANALYTICS

                    </p>

                    <h2 className="text-4xl font-black">

                      Interview Trends

                    </h2>

                  </div>

                  <div className="bg-black/30 px-6 py-4 rounded-2xl">

                    <p className="text-zinc-400 text-sm">

                      Last 30 Days

                    </p>

                  </div>

                </div>

                <div className="h-[420px]">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >

                    <AreaChart data={chartData}>

                      <defs>

                        <linearGradient
                          id="colorScore"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >

                          <stop
                            offset="5%"
                            stopColor="#22d3ee"
                            stopOpacity={0.8}
                          />

                          <stop
                            offset="95%"
                            stopColor="#22d3ee"
                            stopOpacity={0}
                          />

                        </linearGradient>

                      </defs>

                      <XAxis dataKey="name" />

                      <YAxis />

                      <Tooltip />

                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#22d3ee"
                        fillOpacity={1}
                        fill="url(#colorScore)"
                        strokeWidth={4}
                      />

                    </AreaChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* RIGHT */}

              <div className="space-y-8">

                {/* RESUME */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      Resume AI

                    </h2>

                    <div className="text-5xl">
                      📄
                    </div>

                  </div>

                  <div className="space-y-5">

                    <div className="bg-black/30 rounded-2xl p-5">

                      <p className="text-zinc-400 mb-2">

                        Resume Score

                      </p>

                      <h3 className="text-4xl font-black text-green-400">

                        89%

                      </h3>

                    </div>

                    <div className="bg-black/30 rounded-2xl p-5">

                      <p className="text-zinc-400 mb-4">

                        Detected Skills

                      </p>

                      <div className="flex flex-wrap gap-3">

                        {[
                          "React",
                          "FastAPI",
                          "Python",
                          "ML"
                        ].map((skill, index) => (

                          <div

                            key={index}

                            className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/20"

                          >

                            {skill}

                          </div>

                        ))}

                      </div>

                    </div>

                  </div>

                </div>

                {/* AI TIPS */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      AI Suggestions

                    </h2>

                    <div className="text-5xl">
                      ⚡
                    </div>

                  </div>

                  <div className="space-y-4">

                    {[
                      "Improve communication clarity",
                      "Add more technical explanations",
                      "Maintain eye contact",
                      "Reduce filler words"
                    ].map((tip, index) => (

                      <div

                        key={index}

                        className="bg-black/30 rounded-2xl p-5 flex items-center gap-4"

                      >

                        <div className="w-3 h-3 rounded-full bg-cyan-400" />

                        <p className="text-zinc-300">

                          {tip}

                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>

            {/* BOTTOM GRID */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

              {/* COMMUNICATION */}

              <div className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <p className="text-purple-400 font-bold mb-2">

                      SPEECH ANALYSIS

                    </p>

                    <h2 className="text-4xl font-black">

                      Communication Score

                    </h2>

                  </div>

                  <div className="text-6xl">
                    🎤
                  </div>

                </div>

                <div className="h-[320px]">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >

                    <LineChart data={chartData}>

                      <XAxis dataKey="name" />

                      <YAxis />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#a855f7"
                        strokeWidth={4}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>

              {/* QUICK ACTIONS */}

              <div className="bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-orange-400 font-bold mb-2">

                      QUICK ACCESS

                    </p>

                    <h2 className="text-4xl font-black">

                      Platform Actions

                    </h2>

                  </div>

                  <div className="text-6xl">
                    🚀
                  </div>

                </div>

                <div className="grid grid-cols-2 gap-5">

                  {[
                    "Start Interview",
                    "Resume Interview",
                    "Analytics",
                    "History",
                    "Companies",
                    "AI Reports"
                  ].map((action, index) => (

                    <div

                      key={index}

                      className="bg-black/30 border border-zinc-800 rounded-3xl p-7 hover:border-cyan-500 hover:-translate-y-2 transition-all duration-300 cursor-pointer"

                    >

                      <h3 className="text-xl font-bold">

                        {action}

                      </h3>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </PageWrapper>

  );

}

export default Dashboard;