import {

  useNavigate

} from "react-router-dom";

import {

  useState

} from "react";

import {

  motion

} from "framer-motion";

import {

  Building2,
  Search,
  ArrowRight

} from "lucide-react";

import Layout from "../components/Layout";

import PageWrapper from "../components/PageWrapper";

function Companies() {

  const navigate = useNavigate();

  const [search, setSearch] =
    useState("");

  const companies = [

    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Netflix",
    "Apple",
    "Adobe",
    "Uber",
    "Airbnb",
    "Spotify",
    "LinkedIn",
    "Twitter",
    "Snapchat",
    "Pinterest",
    "Dropbox",
    "Slack",
    "Zoom",
    "PayPal",
    "Oracle",
    "Salesforce",
    "Atlassian",
    "SAP",
    "ServiceNow",
    "VMware",
    "Cisco",
    "Nvidia",
    "Intel",
    "AMD",
    "Qualcomm",
    "IBM",

    "Flipkart",
    "Swiggy",
    "Zomato",
    "Paytm",
    "PhonePe",
    "Razorpay",
    "CRED",
    "Meesho",
    "Myntra",
    "Ola",
    "Dream11",
    "Nykaa",
    "Freshworks",
    "Zoho",

    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "Capgemini",
    "Cognizant",
    "HCL",
    "Tech Mahindra",
    "Deloitte",
    "PwC",
    "EY",
    "KPMG",

    "Goldman Sachs",
    "JPMorgan Chase",
    "Morgan Stanley",
    "American Express",
    "Barclays",
    "HSBC",
    "NatWest",
    "Deutsche Bank",
    "Bank of America",
    "Wells Fargo",
    "Visa",
    "Mastercard",

    "OpenAI",
    "Anthropic",
    "Perplexity",
    "Cohere",
    "Scale AI",
    "Palantir",
    "Stripe",
    "Figma",
    "Notion",
    "Canva",

    "Tesla",
    "BMW",
    "Mercedes-Benz",
    "Ford",
    "Toyota",
    "Honda",

    "eBay",
    "Walmart",
    "Target",
    "Best Buy",

    "McKinsey",
    "BCG",
    "Bain & Company",

    "Verizon",
    "AT&T",
    "Vodafone",
    "Reliance Jio",
    "Airtel",

    "Electronic Arts",
    "Ubisoft",
    "Epic Games",
    "Rockstar Games",
    "Unity",

    "AWS",
    "Google Cloud",
    "Azure",

    "DeepMind",
    "Hugging Face"

  ];

  const expandedCompanies = [

    ...companies,

    ...Array.from(

      { length: 400 },

      (_, i) => `Tech Company ${i + 1}`

    )

  ];

  const filteredCompanies =
    expandedCompanies.filter((company) =>

      company
        .toLowerCase()
        .includes(search.toLowerCase())

    );

  function openCompany(company) {

    navigate("/company-details", {

      state: {

        company

      }

    });

  }

  return (

    <PageWrapper>

      <Layout>

        <div className="min-h-screen text-white p-6 md:p-10">

          {/* HERO */}

          <motion.div

            initial={{
              opacity: 0,
              y: 30
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.5
            }}

            className="mb-14"

          >

            <div className="bg-gradient-to-r from-purple-500/20 via-blue-500/10 to-cyan-500/20 border border-purple-500/20 rounded-[45px] p-10 md:p-14 backdrop-blur-2xl">

              <div className="flex flex-col lg:flex-row justify-between gap-10 items-center">

                <div>

                  <p className="text-cyan-400 font-bold mb-5 tracking-widest">

                    AI COMPANY EXPLORER

                  </p>

                  <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

                    Explore

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400">

                      Interview Companies

                    </span>

                  </h1>

                  <p className="text-zinc-300 text-xl max-w-3xl leading-relaxed">

                    Practice company-specific AI interviews,
                    explore hiring rounds,
                    required skills,
                    difficulty levels,
                    and placement insights.

                  </p>

                </div>

                <div className="text-[140px] opacity-80">

                  🏢

                </div>

              </div>

            </div>

          </motion.div>

          {/* SEARCH */}

          <div className="relative mb-12">

            <Search
              className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500"
              size={28}
            />

            <input

              type="text"

              placeholder="Search companies..."

              value={search}

              onChange={(e) =>
                setSearch(e.target.value)
              }

              className="w-full bg-zinc-900/70 border border-zinc-800 rounded-[25px] pl-16 pr-6 py-5 text-xl outline-none focus:border-purple-500 transition-all"

            />

          </div>

          {/* GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

            {filteredCompanies.map((company, index) => (

              <motion.div

                key={index}

                initial={{
                  opacity: 0,
                  y: 30
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  delay: index * 0.01
                }}

                onClick={() =>
                  openCompany(company)
                }

                className="group cursor-pointer bg-zinc-900/70 border border-zinc-800 rounded-[35px] p-8 hover:border-purple-500/40 hover:-translate-y-2 transition-all duration-300 backdrop-blur-2xl shadow-[0_0_30px_rgba(168,85,247,0.08)]"

              >

                <div className="w-20 h-20 rounded-[25px] bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(168,85,247,0.35)]">

                  <Building2 size={40} />

                </div>

                <h2 className="text-3xl font-black mb-4 group-hover:text-cyan-400 transition">

                  {company}

                </h2>

                <p className="text-zinc-400 text-lg leading-relaxed mb-8">

                  AI-powered interview preparation
                  and company-specific simulation.

                </p>

                <div className="flex items-center gap-3 text-purple-400 font-bold text-lg">

                  Explore

                  <ArrowRight
                    className="group-hover:translate-x-1 transition"
                  />

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </Layout>

    </PageWrapper>

  );

}

export default Companies;