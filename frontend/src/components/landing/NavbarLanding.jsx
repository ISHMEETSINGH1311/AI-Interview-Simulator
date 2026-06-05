import { useState } from "react";

import { Link } from "react-router-dom";

function NavbarLanding() {

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const navLinks = [

    {
      name: "Features",
      link: "#features"
    },

    {
      name: "Dashboard",
      link: "/dashboard"
    },

    {
      name: "Companies",
      link: "/companies"
    },

    {
      name: "Resume AI",
      link: "/upload-resume"
    }

  ];

  return (

    <div className="fixed top-0 left-0 w-full z-50 px-6 py-5">

      <div className="max-w-[1450px] mx-auto bg-zinc-900/60 border border-zinc-800 rounded-[30px] px-8 py-5 backdrop-blur-2xl">

        <div className="flex items-center justify-between">

          {/* LOGO */}

          <Link to="/">

            <h1 className="text-3xl font-black leading-tight">

              AI Interview

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                Platform

              </span>

            </h1>

          </Link>

          {/* DESKTOP NAV */}

          <div className="hidden lg:flex items-center gap-4">

            {navLinks.map((item, index) => (

              <a

                key={index}

                href={item.link}

                className="px-6 py-4 rounded-2xl text-zinc-300 hover:text-white hover:bg-zinc-800/80 transition-all duration-300 font-semibold"

              >

                {item.name}

              </a>

            ))}

          </div>

          {/* CTA */}

          <div className="hidden lg:flex items-center gap-4">

            <Link

              to="/companies"

              className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-7 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300"

            >

              Launch Platform

            </Link>

          </div>

          {/* MOBILE */}

          <button

            onClick={() =>
              setMobileOpen(!mobileOpen)
            }

            className="lg:hidden text-4xl"

          >

            ☰

          </button>

        </div>

        {/* MOBILE MENU */}

        {mobileOpen && (

          <div className="mt-8 flex flex-col gap-4 lg:hidden">

            {navLinks.map((item, index) => (

              <a

                key={index}

                href={item.link}

                className="px-6 py-4 rounded-2xl bg-zinc-800/60"

              >

                {item.name}

              </a>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default NavbarLanding;