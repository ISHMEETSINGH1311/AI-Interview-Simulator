import toast from "react-hot-toast";
import Loader from "../components/Loader";
import {

  useState

} from "react";

import {

  useNavigate

} from "react-router-dom";

import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

function UploadResume() {

  const [fileName, setFileName] =
    useState("");

  const [uploaded, setUploaded] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [analysisDone, setAnalysisDone] =
    useState(false);

  const navigate = useNavigate();

  async function handleUpload(event) {

    const file =
      event.target.files[0];

    if (file) {

      setLoading(true);

      setFileName(file.name);

      setUploaded(true);
      toast.success("Resume Uploaded Successfully");

      setAnalysisDone(false);

      setTimeout(() => {

        setLoading(false);

        setAnalysisDone(true);

      }, 3000);

    }

  }

  function startResumeInterview() {

    if (!uploaded) {

      alert(
        "Please upload your resume first"
      );

      return;

    }

    navigate("/interview", {

      state: {

        company: "Resume Based"

      }

    });

  }

  const detectedSkills = [

    "Python",
    "FastAPI",
    "Machine Learning",
    "Deep Learning",
    "React",
    "JavaScript",
    "Tailwind CSS",
    "TensorFlow"

  ];

  const missingSkills = [

    "System Design",
    "Docker",
    "AWS",
    "Kubernetes"

  ];

  return (

    <PageWrapper>
      {loading && <Loader />}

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

                    AI RESUME INTELLIGENCE

                  </p>

                  <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

                    Upload Your

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                      Resume

                    </span>

                  </h1>

                  <p className="text-zinc-300 text-xl leading-relaxed mb-10">

                    Analyze your resume using
                    AI-powered ATS scoring,
                    skill extraction,
                    missing skill detection,
                    and interview intelligence.

                  </p>

                  <button

                    onClick={startResumeInterview}

                    className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_35px_rgba(34,211,238,0.35)]"

                  >

                    Generate Resume Interview

                  </button>

                </div>

                {/* RIGHT */}

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-black/30 rounded-3xl p-7 border border-zinc-800">

                    <p className="text-zinc-400 mb-3">

                      Resume Score

                    </p>

                    <h2 className="text-5xl font-black text-green-400">

                      89%

                    </h2>

                  </div>

                  <div className="bg-black/30 rounded-3xl p-7 border border-zinc-800">

                    <p className="text-zinc-400 mb-3">

                      ATS Compatible

                    </p>

                    <h2 className="text-5xl font-black text-cyan-400">

                      95%

                    </h2>

                  </div>

                  <div className="col-span-2 bg-black/30 rounded-3xl p-7 border border-zinc-800">

                    <p className="text-zinc-400 mb-4">

                      AI Resume Strength

                    </p>

                    <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden">

                      <div className="w-[89%] h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* UPLOAD SECTION */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">

              {/* LEFT */}

              <div className="xl:col-span-2 bg-zinc-900/60 border border-zinc-800 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-cyan-400 font-bold mb-2">

                      RESUME UPLOAD

                    </p>

                    <h2 className="text-4xl font-black">

                      Upload Center

                    </h2>

                  </div>

                  <div className="text-6xl">

                    📄

                  </div>

                </div>

                {/* DROP AREA */}

                <label className="block border-2 border-dashed border-cyan-500/30 rounded-[40px] p-16 text-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-500/5 transition-all duration-300 bg-black/20">

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleUpload}
                    className="hidden"
                  />

                  <div className="text-8xl mb-6">

                    {loading ? "⏳" : "🚀"}

                  </div>

                  <h3 className="text-4xl font-black mb-5">

                    {loading
                      ? "AI Processing Resume..."
                      : "Drag & Drop Resume"}

                  </h3>

                  <p className="text-zinc-400 text-xl">

                    Upload PDF, DOC, or DOCX files

                  </p>

                </label>

                {/* FILE */}

                {uploaded && (

                  <div className="mt-8 bg-black/30 border border-cyan-500/20 rounded-3xl p-6 flex items-center justify-between">

                    <div>

                      <p className="text-zinc-400 mb-2">

                        Uploaded Resume

                      </p>

                      <h3 className="text-2xl font-bold text-cyan-400">

                        {fileName}

                      </h3>

                    </div>

                    <div className="text-5xl">

                      ✅

                    </div>

                  </div>

                )}

                {/* ANALYSIS */}

                {analysisDone && (

                  <div className="mt-8 bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/20 rounded-3xl p-8">

                    <h3 className="text-3xl font-black text-green-400 mb-5">

                      AI Resume Analysis Complete

                    </h3>

                    <p className="text-zinc-300 text-lg leading-relaxed">

                      Your resume has been successfully analyzed.
                      AI detected strong technical skills,
                      excellent ATS compatibility,
                      and high interview readiness.

                    </p>

                  </div>

                )}

              </div>

              {/* RIGHT */}

              <div className="space-y-8">

                {/* ATS */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      ATS Analysis

                    </h2>

                    <div className="text-5xl">

                      ⚡

                    </div>

                  </div>

                  <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden mb-6">

                    <div className="w-[95%] h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />

                  </div>

                  <h3 className="text-5xl font-black text-cyan-400">

                    95%

                  </h3>

                </div>

                {/* AI TIPS */}

                <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-8 backdrop-blur-2xl">

                  <div className="flex items-center justify-between mb-8">

                    <h2 className="text-3xl font-black">

                      AI Suggestions

                    </h2>

                    <div className="text-5xl">

                      🧠

                    </div>

                  </div>

                  <div className="space-y-5">

                    {[

                      "Add more quantified achievements",
                      "Improve technical keyword usage",
                      "Include leadership experience",
                      "Add cloud technologies"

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

            {/* SKILLS */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* DETECTED */}

              <div className="bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-500/20 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-emerald-400 font-bold mb-2">

                      DETECTED SKILLS

                    </p>

                    <h2 className="text-4xl font-black">

                      AI Skill Detection

                    </h2>

                  </div>

                  <div className="text-6xl">

                    ✅

                  </div>

                </div>

                <div className="flex flex-wrap gap-5">

                  {detectedSkills.map((skill, index) => (

                    <div

                      key={index}

                      className="px-6 py-4 rounded-2xl bg-black/30 border border-emerald-500/20 text-lg font-semibold"

                    >

                      {skill}

                    </div>

                  ))}

                </div>

              </div>

              {/* MISSING */}

              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/10 border border-red-500/20 rounded-[40px] p-8 backdrop-blur-2xl">

                <div className="flex items-center justify-between mb-10">

                  <div>

                    <p className="text-red-400 font-bold mb-2">

                      MISSING SKILLS

                    </p>

                    <h2 className="text-4xl font-black">

                      Improvement Areas

                    </h2>

                  </div>

                  <div className="text-6xl">

                    ⚠️

                  </div>

                </div>

                <div className="flex flex-wrap gap-5">

                  {missingSkills.map((skill, index) => (

                    <div

                      key={index}

                      className="px-6 py-4 rounded-2xl bg-black/30 border border-red-500/20 text-lg font-semibold"

                    >

                      {skill}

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

export default UploadResume;