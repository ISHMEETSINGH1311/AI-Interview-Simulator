import {
  useLocation,
  useNavigate
} from "react-router-dom";

import PageWrapper from "../components/PageWrapper";

import Sidebar from "../components/Sidebar";

function CompanyDetails() {

  const location = useLocation();

  const navigate = useNavigate();

  const company =
    location.state?.company || "Google";

  const companyData = {

    Google: {
      package: "₹20-60 LPA",
      difficulty: "Hard",
      success: "12%",
      aiScore: "96%",
      rounds: [
        "Online Assessment",
        "DSA Round",
        "System Design",
        "HR Round"
      ],
      pros: [
        "Excellent engineering culture",
        "High compensation",
        "Global opportunities"
      ],
      cons: [
        "Very competitive hiring",
        "High performance expectations"
      ],
      skills: [
        "DSA",
        "System Design",
        "JavaScript",
        "Problem Solving"
      ]
    },

    Amazon: {
      package: "₹18-45 LPA",
      difficulty: "Hard",
      success: "15%",
      aiScore: "94%",
      rounds: [
        "Online Test",
        "Technical Round",
        "Leadership Principles",
        "HR Round"
      ],
      pros: [
        "Fast career growth",
        "Strong tech exposure"
      ],
      cons: [
        "High workload",
        "Pressure environment"
      ],
      skills: [
        "DSA",
        "OOP",
        "Leadership",
        "Backend"
      ]
    },

    Microsoft: {
      package: "₹15-40 LPA",
      difficulty: "Medium",
      success: "22%",
      aiScore: "92%",
      rounds: [
        "Coding Round",
        "Technical Interviews",
        "Managerial Round"
      ],
      pros: [
        "Good work-life balance",
        "Strong brand value"
      ],
      cons: [
        "Slower promotions"
      ],
      skills: [
        "OOP",
        "DBMS",
        "Problem Solving"
      ]
    },

    Meta: {
      package: "₹25-70 LPA",
      difficulty: "Hard",
      success: "10%",
      aiScore: "97%",
      rounds: [
        "Coding",
        "System Design",
        "Behavioral",
        "Product Thinking"
      ],
      pros: [
        "Top compensation",
        "Elite engineering culture"
      ],
      cons: [
        "Highly competitive hiring"
      ],
      skills: [
        "React",
        "Algorithms",
        "Scalability",
        "Frontend"
      ]
    },

    Netflix: {
      package: "₹30-80 LPA",
      difficulty: "Very Hard",
      success: "8%",
      aiScore: "98%",
      rounds: [
        "Architecture",
        "Coding",
        "System Design",
        "Culture Interview"
      ],
      pros: [
        "Highest salaries",
        "Strong engineering freedom"
      ],
      cons: [
        "Very difficult interview process"
      ],
      skills: [
        "Distributed Systems",
        "Backend",
        "Architecture"
      ]
    },

    Adobe: {
      package: "₹15-35 LPA",
      difficulty: "Medium",
      success: "24%",
      aiScore: "91%",
      rounds: [
        "Coding",
        "Technical",
        "Managerial"
      ],
      pros: [
        "Creative engineering culture",
        "Good benefits"
      ],
      cons: [
        "Limited openings"
      ],
      skills: [
        "Frontend",
        "Java",
        "DSA"
      ]
    },

    Uber: {
      package: "₹22-55 LPA",
      difficulty: "Hard",
      success: "14%",
      aiScore: "95%",
      rounds: [
        "Machine Coding",
        "DSA",
        "System Design"
      ],
      pros: [
        "High-scale systems",
        "Excellent backend exposure"
      ],
      cons: [
        "Pressure environment"
      ],
      skills: [
        "Backend",
        "Graphs",
        "Scalability"
      ]
    },

    Flipkart: {
      package: "₹12-32 LPA",
      difficulty: "Medium",
      success: "28%",
      aiScore: "89%",
      rounds: [
        "Coding",
        "LLD",
        "HR"
      ],
      pros: [
        "Strong Indian product company",
        "Good growth opportunities"
      ],
      cons: [
        "Competitive work culture"
      ],
      skills: [
        "Java",
        "DBMS",
        "API Design"
      ]
    },

    TCS: {
      package: "₹3-9 LPA",
      difficulty: "Easy",
      success: "55%",
      aiScore: "82%",
      rounds: [
        "Aptitude",
        "Coding",
        "TR",
        "HR"
      ],
      pros: [
        "Easy entry",
        "Job stability"
      ],
      cons: [
        "Lower salary"
      ],
      skills: [
        "Communication",
        "Programming Basics"
      ]
    },

    Infosys: {
      package: "₹4-10 LPA",
      difficulty: "Easy",
      success: "52%",
      aiScore: "83%",
      rounds: [
        "Aptitude",
        "Technical",
        "HR"
      ],
      pros: [
        "Good training",
        "Mass hiring"
      ],
      cons: [
        "Average compensation"
      ],
      skills: [
        "Java",
        "SQL",
        "Basics"
      ]
    },

    Wipro: {
      package: "₹3-8 LPA",
      difficulty: "Easy",
      success: "58%",
      aiScore: "80%",
      rounds: [
        "Online Test",
        "Technical",
        "HR"
      ],
      pros: [
        "Easy hiring",
        "Corporate exposure"
      ],
      cons: [
        "Lower package"
      ],
      skills: [
        "Basics",
        "Communication"
      ]
    },

    NatWest: {
      package: "₹8-22 LPA",
      difficulty: "Medium",
      success: "30%",
      aiScore: "90%",
      rounds: [
        "Online Assessment",
        "Technical Round",
        "Banking Case Study",
        "HR Round"
      ],
      pros: [
        "Strong finance domain",
        "Good work-life balance",
        "International exposure"
      ],
      cons: [
        "Domain-specific preparation required"
      ],
      skills: [
        "Java",
        "SQL",
        "Problem Solving",
        "Banking Knowledge"
      ]
    }

  };

  const data =
    companyData[company] || {

      package: "₹6-25 LPA",

      difficulty: "Medium",

      success: "35%",

      aiScore: "88%",

      rounds: [
        "Aptitude",
        "Technical",
        "Coding",
        "HR"
      ],

      pros: [
        "Strong learning opportunities",
        "Good exposure"
      ],

      cons: [
        "Competitive hiring process"
      ],

      skills: [
        "Programming",
        "Communication",
        "Problem Solving"
      ]

    };

  function startInterview() {

    navigate("/interview", {

      state: {

        company

      }

    });

  }

  return (

    <PageWrapper>

      <div className="min-h-screen bg-black text-white flex">

        <Sidebar />

        <div className="flex-1 p-6 md:p-10 overflow-hidden">

          <div className="max-w-[1500px] mx-auto">

            <div className="bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 border border-cyan-500/20 rounded-[45px] p-10 mb-10 backdrop-blur-2xl">

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                <div>

                  <p className="text-cyan-400 font-bold mb-4">
                    COMPANY INTERVIEW TRACK
                  </p>

                  <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">
                    {company}
                  </h1>

                  <p className="text-zinc-300 text-xl leading-relaxed mb-10">
                    Practice AI-powered interview simulations
                    designed according to {company}'s
                    hiring process and technical rounds.
                  </p>

                  <button
                    onClick={startInterview}
                    className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300"
                  >
                    Start AI Interview
                  </button>

                </div>

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-black/30 rounded-3xl p-7">
                    <p className="text-zinc-400 mb-3">
                      Package
                    </p>
                    <h2 className="text-4xl font-black text-green-400">
                      {data.package}
                    </h2>
                  </div>

                  <div className="bg-black/30 rounded-3xl p-7">
                    <p className="text-zinc-400 mb-3">
                      Difficulty
                    </p>
                    <h2 className="text-4xl font-black text-orange-400">
                      {data.difficulty}
                    </h2>
                  </div>

                  <div className="bg-black/30 rounded-3xl p-7">
                    <p className="text-zinc-400 mb-3">
                      Success Rate
                    </p>
                    <h2 className="text-4xl font-black text-cyan-400">
                      {data.success}
                    </h2>
                  </div>

                  <div className="bg-black/30 rounded-3xl p-7">
                    <p className="text-zinc-400 mb-3">
                      AI Accuracy
                    </p>
                    <h2 className="text-4xl font-black text-purple-400">
                      {data.aiScore}
                    </h2>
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

export default CompanyDetails;