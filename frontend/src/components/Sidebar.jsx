import { Link, useLocation } from "react-router-dom";

import { useState } from "react";

function Sidebar() {

  const location = useLocation();

  const [open, setOpen] =
    useState(false);

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard",
      emoji: "📊"
    },

    {
      name: "AI Interview",
      path: "/interview",
      emoji: "🧠"
    },

    {
      name: "Resume AI",
      path: "/upload-resume",
      emoji: "📄"
    },

    {
      name: "Companies",
      path: "/companies",
      emoji: "🏢"
    },

    {
      name: "Results",
      path: "/results",
      emoji: "📈"
    },

    {
      name: "History",
      path: "/history",
      emoji: "🕒"
    }

  ];

  return (

    <>

      {/* MOBILE TOPBAR */}

      <div className="lg:hidden fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-2xl border-b border-zinc-800 px-6 py-5 flex items-center justify-between">

        <h1 className="text-2xl font-black">

          AI Platform

        </h1>

        <button

          onClick={() =>
            setOpen(!open)
          }

          className="text-4xl"

        >

          ☰

        </button>

      </div>

      {/* SIDEBAR */}

      <div className={`fixed lg:relative top-0 left-0 z-40 h-screen w-[300px] bg-zinc-950 border-r border-zinc-800 p-6 flex flex-col justify-between transition-all duration-500

      ${open
        ? "translate-x-0"
        : "-translate-x-full lg:translate-x-0"
      }`}>

        {/* TOP */}

        <div>

          {/* LOGO */}

          <div className="mb-14 mt-16 lg:mt-0">

            <Link to="/">

              <h1 className="text-4xl font-black leading-tight">

                AI Interview

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                  Platform

                </span>

              </h1>

            </Link>

          </div>

          {/* NAVIGATION */}

          <div className="space-y-4">

            {menuItems.map((item, index) => (

              <Link

                key={index}

                to={item.path}

                onClick={() =>
                  setOpen(false)
                }

                className={`flex items-center gap-5 px-6 py-5 rounded-3xl transition-all duration-300 group

                ${location.pathname === item.path

                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/20"

                  : "hover:bg-zinc-900 border border-transparent"

                }`}

              >

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl

                ${location.pathname === item.path

                  ? "bg-gradient-to-r from-cyan-500 to-purple-500"

                  : "bg-zinc-900 group-hover:bg-zinc-800"

                }`}>

                  {item.emoji}

                </div>

                <div>

                  <h3 className="text-lg font-bold">

                    {item.name}

                  </h3>

                  <p className="text-zinc-500 text-sm">

                    Open Section

                  </p>

                </div>

              </Link>

            ))}

          </div>

        </div>

        {/* BOTTOM */}

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-[35px] p-6 backdrop-blur-2xl">

          <div className="flex items-center gap-4 mb-5">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-2xl font-black">

              IS

            </div>

            <div>

              <h3 className="text-xl font-black">

                Ishmeet Singh

              </h3>

              <p className="text-zinc-500">

                AI Developer

              </p>

            </div>

          </div>

          <div className="space-y-4">

            <a

              href="https://github.com/"
              target="_blank"

              className="w-full block bg-gradient-to-r from-purple-500 to-violet-500 px-6 py-4 rounded-2xl text-center font-bold hover:scale-105 transition-all duration-300"

            >

              GitHub

            </a>

            <a

              href="https://linkedin.com/"
              target="_blank"

              className="w-full block bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4 rounded-2xl text-center font-bold hover:scale-105 transition-all duration-300"

            >

              LinkedIn

            </a>

          </div>

        </div>

      </div>

    </>

  );

}

export default Sidebar;