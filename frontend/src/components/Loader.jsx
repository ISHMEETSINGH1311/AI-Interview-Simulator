import { motion } from "framer-motion";

function Loader({

  text = "INITIALIZING AI SYSTEM..."

}) {

  return (

    <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999] overflow-hidden">

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-[-150px] left-[-150px] w-[450px] h-[450px] bg-cyan-500/20 rounded-full blur-[140px]" />

      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-[140px]" />

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[120px]" />

      {/* FLOATING PARTICLES */}

      <motion.div
        animate={{
          y: [0, -25, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 4
        }}
        className="absolute top-[20%] left-[18%] w-5 h-5 rounded-full bg-cyan-400/40 blur-sm"
      />

      <motion.div
        animate={{
          y: [0, 20, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 5
        }}
        className="absolute bottom-[22%] right-[20%] w-6 h-6 rounded-full bg-purple-400/40 blur-sm"
      />

      <motion.div
        animate={{
          x: [0, 20, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 6
        }}
        className="absolute top-[30%] right-[28%] w-4 h-4 rounded-full bg-blue-400/40 blur-sm"
      />

      {/* CENTER CARD */}

      <div className="relative flex flex-col items-center">

        <motion.div

          initial={{
            opacity: 0,
            scale: 0.8
          }}

          animate={{
            opacity: 1,
            scale: 1
          }}

          transition={{
            duration: 0.6
          }}

          className="relative w-[340px] h-[340px] rounded-full flex items-center justify-center"

        >

          {/* OUTER ROTATION */}

          <motion.div

            animate={{
              rotate: 360
            }}

            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "linear"
            }}

            className="absolute inset-0 rounded-full border-[7px] border-cyan-500/10 border-t-cyan-400 border-r-purple-500 shadow-[0_0_40px_rgba(34,211,238,0.25)]"

          />

          {/* SECOND RING */}

          <motion.div

            animate={{
              rotate: -360
            }}

            transition={{
              repeat: Infinity,
              duration: 8,
              ease: "linear"
            }}

            className="absolute inset-[30px] rounded-full border-[5px] border-purple-500/10 border-b-purple-400 border-l-cyan-400"

          />

          {/* CENTER GLASS */}

          <div className="absolute inset-[55px] rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.15)]">

            {/* AI ICON */}

            <motion.div

              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 8, -8, 0]
              }}

              transition={{
                repeat: Infinity,
                duration: 3
              }}

              className="text-7xl mb-5"

            >

              🧠

            </motion.div>

            {/* TITLE */}

            <h1 className="text-3xl font-black text-center leading-tight">

              AI Interview

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">

                Platform

              </span>

            </h1>

          </div>

        </motion.div>

        {/* LOADING TEXT */}

        <motion.p

          animate={{
            opacity: [0.4, 1, 0.4]
          }}

          transition={{
            repeat: Infinity,
            duration: 2
          }}

          className="mt-14 text-zinc-400 text-xl tracking-[0.3em] text-center"

        >

          {text}

        </motion.p>

        {/* LOADING DOTS */}

        <div className="flex gap-3 mt-6">

          {[0, 1, 2].map((dot) => (

            <motion.div

              key={dot}

              animate={{
                y: [0, -10, 0]
              }}

              transition={{
                repeat: Infinity,
                duration: 0.8,
                delay: dot * 0.15
              }}

              className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"

            />

          ))}

        </div>

      </div>

    </div>

  );

}

export default Loader;