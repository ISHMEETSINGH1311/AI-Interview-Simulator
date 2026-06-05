import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

function History() {

  const history =
    JSON.parse(
      localStorage.getItem("history")
    ) || [];

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white flex">

        {/* SIDEBAR */}

        <Sidebar />

        {/* MAIN */}

        <div className="flex-1 p-6 md:p-10 overflow-hidden">

          <div className="max-w-[1500px] mx-auto">

            {/* HERO */}

            <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 border border-cyan-500/20 rounded-[45px] p-10 mb-10 backdrop-blur-2xl">

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">

                {/* LEFT */}

                <div>

                  <p className="text-cyan-400 font-bold mb-4">

                    INTERVIEW RECORDS

                  </p>

                  <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

                    Interview

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                      History
                    </span>

                  </h1>

                  <p className="text-zinc-300 text-xl leading-relaxed max-w-3xl">

                    Track all your previous AI interviews,
                    performance scores,
                    analytics,
                    and interview progress
                    across different companies.

                  </p>

                </div>

                {/* RIGHT */}

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-black/30 rounded-3xl p-7 border border-zinc-800">

                    <p className="text-zinc-400 mb-3">

                      Total Interviews

                    </p>

                    <h2 className="text-5xl font-black text-cyan-400">

                      {history.length}

                    </h2>

                  </div>

                  <div className="bg-black/30 rounded-3xl p-7 border border-zinc-800">

                    <p className="text-zinc-400 mb-3">

                      AI Accuracy

                    </p>

                    <h2 className="text-5xl font-black text-green-400">

                      95%

                    </h2>

                  </div>

                </div>

              </div>

            </div>

            {/* HISTORY SECTION */}

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-[45px] p-8 backdrop-blur-2xl">

              <div className="flex items-center justify-between mb-10">

                <div>

                  <p className="text-purple-400 font-bold mb-2">

                    PERFORMANCE TIMELINE

                  </p>

                  <h2 className="text-5xl font-black">

                    Previous Interviews

                  </h2>

                </div>

                <div className="text-7xl">

                  📈

                </div>

              </div>

              {history.length === 0 ? (

                <div className="bg-black/30 border border-zinc-800 rounded-[35px] p-20 text-center">

                  <div className="text-8xl mb-8">

                    🧠

                  </div>

                  <h2 className="text-4xl font-black mb-5">

                    No Interviews Yet

                  </h2>

                  <p className="text-zinc-400 text-xl">

                    Your AI interview records
                    will appear here.

                  </p>

                </div>

              ) : (

                <div className="space-y-6">

                  {history.map((item, index) => (

                    <div

                      key={index}

                      className="bg-black/30 border border-zinc-800 rounded-[35px] p-8 hover:border-cyan-500/40 hover:-translate-y-2 transition-all duration-300"

                    >

                      <div className="flex flex-col lg:flex-row justify-between gap-8">

                        {/* LEFT */}

                        <div className="flex items-start gap-6">

                          <div className="w-20 h-20 rounded-[25px] bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-4xl font-black shadow-[0_0_30px_rgba(34,211,238,0.35)]">

                            {item.company?.charAt(0)}

                          </div>

                          <div>

                            <h2 className="text-4xl font-black mb-3">

                              {item.company}

                            </h2>

                            <p className="text-zinc-400 text-lg mb-4">

                              {item.date}

                            </p>

                            <div className="flex flex-wrap gap-4">

                              <div className="px-5 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-semibold">

                                AI Evaluated

                              </div>

                              <div className="px-5 py-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 font-semibold">

                                Interview Completed

                              </div>

                            </div>

                          </div>

                        </div>

                        {/* RIGHT */}

                        <div className="flex flex-col items-start lg:items-end justify-between">

                          <div>

                            <p className="text-zinc-400 mb-3 text-lg">

                              Interview Score

                            </p>

                            <h2 className="text-6xl font-black text-green-400">

                              {item.score}%

                            </h2>

                          </div>

                          <div className="w-[220px] h-4 bg-zinc-800 rounded-full overflow-hidden mt-6">

                            <div

                              style={{
                                width: `${item.score}%`
                              }}

                              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"

                            />

                          </div>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </PageWrapper>

  );

}

export default History;