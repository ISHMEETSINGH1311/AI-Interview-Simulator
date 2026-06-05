import { useLocation } from "react-router-dom";

function ResumeAnalysis() {

  const location = useLocation();

  const data = location.state;

  if (!data) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        No Resume Data Found

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold mb-10">
        AI Resume Analysis
      </h1>

      {/* SCORE */}

      <div className="bg-zinc-900 p-8 rounded-3xl mb-10">

        <h2 className="text-3xl font-bold mb-4">
          Resume Strength Score
        </h2>

        <p className="text-7xl font-bold text-green-400">
          {data.resume_score}%
        </p>

      </div>

      {/* DETECTED SKILLS */}

      <div className="bg-zinc-900 p-8 rounded-3xl mb-10">

        <h2 className="text-3xl font-bold mb-6">
          Detected Skills
        </h2>

        <div className="flex flex-wrap gap-4">

          {data.detected_skills.map(

            (skill, index) => (

              <div
                key={index}
                className="bg-green-500 text-black px-5 py-3 rounded-2xl font-bold"
              >
                {skill}
              </div>

            )

          )}

        </div>

      </div>

      {/* MISSING SKILLS */}

      <div className="bg-zinc-900 p-8 rounded-3xl">

        <h2 className="text-3xl font-bold mb-6">
          Missing Skills
        </h2>

        {

          data.missing_skills.length === 0

          ? (

            <p className="text-green-400 text-2xl">
              Excellent Profile Match
            </p>

          )

          : (

            <div className="flex flex-wrap gap-4">

              {data.missing_skills.map(

                (skill, index) => (

                  <div
                    key={index}
                    className="bg-red-500 text-white px-5 py-3 rounded-2xl font-bold"
                  >
                    {skill}
                  </div>

                )

              )}

            </div>

          )

        }

      </div>

    </div>

  );

}

export default ResumeAnalysis;