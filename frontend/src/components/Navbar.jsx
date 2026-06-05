import { Link, useLocation } from "react-router-dom";

import { motion } from "framer-motion";

import {

  BrainCircuit,
  LayoutDashboard,
  Upload,
  Building2,
  History,
  House

} from "lucide-react";

function Navbar() {

  const location = useLocation();

  const navItems = [

    {
      name: "Home",
      path: "/",
      icon: House
    },

    {
      name: "Companies",
      path: "/companies",
      icon: Building2
    },

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },

    {
      name: "Upload Resume",
      path: "/upload",
      icon: Upload
    },

    {
      name: "History",
      path: "/history",
      icon: History
    }

  ];

  return (

    <motion.nav

      initial={{
        opacity: 0,
        y: -20
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      className="sticky top-0 z-50 backdrop-blur-2xl bg-black/60 border-b border-zinc-800"

    >

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* LOGO */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">

            <BrainCircuit size={28} />

          </div>

          <div>

            <h1 className="text-2xl font-black text-white">
              AI Interview
            </h1>

            <p className="text-xs text-zinc-400">
              Intelligence Platform
            </p>

          </div>

        </Link>

        {/* NAV ITEMS */}

        <div className="hidden md:flex items-center gap-3">

          {navItems.map((item, index) => {

            const Icon = item.icon;

            const active =
              location.pathname === item.path;

            return (

              <Link
                key={index}
                to={item.path}
              >

                <motion.div

                  whileHover={{
                    scale: 1.05
                  }}

                  whileTap={{
                    scale: 0.96
                  }}

                  className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300

                  ${active

                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_30px_rgba(168,85,247,0.4)]"

                    : "bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800"

                  }`}

                >

                  <Icon size={18} />

                  <span className="font-semibold">
                    {item.name}
                  </span>

                </motion.div>

              </Link>

            );

          })}

        </div>

      </div>

    </motion.nav>

  );

}

export default Navbar;