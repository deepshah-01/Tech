import { TypeAnimation } from "react-type-animation"
import { motion } from "framer-motion"

export default function FinalCTA() {
  return (
    <section className="relative py-40 px-6 overflow-hidden">

      {/* glow bg */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[160px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-cyan-400 uppercase tracking-[6px] mb-5"
        >
          Final Protocol
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-7xl font-black leading-tight"
        >
          HUMANITY
          <br />
          WAS VERSION 1.0
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-slate-400 text-lg mt-8 max-w-2xl mx-auto leading-8"
        >
          The next evolutionary stage is no longer biological.
          Neural synchronization, cybernetic precision and machine
          intelligence define what comes next.
        </motion.p>

        {/* terminal */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-[#10141B]/80 border border-cyan-500/20 rounded-[35px] p-8 mt-14 text-left backdrop-blur-xl"
        >
          <div className="flex gap-2 mb-5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>

          <TypeAnimation
            sequence={[
              "> Initializing final protocol...\n",
              700,
              "> Subject compatibility: 97.3%\n",
              700,
              "> Neural synchronization available\n",
              700,
              "> Upgrade recommended\n",
              700,
              "> Awaiting command...",
            ]}
            repeat={Infinity}
            speed={50}
            className="text-cyan-400 whitespace-pre-line font-mono text-sm md:text-base"
          />
        </motion.div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="flex gap-5 flex-wrap">
            <button className="bg-cyan-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] transition duration-300">
              BEGIN UPGRADE
            </button>

            <button className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-300 transition duration-300">
              VIEW SYSTEMS
            </button>
          </div>
        </motion.div>

        <p className="text-slate-600 mt-14 text-sm tracking-[4px] uppercase">
          CYBORG X • HUMAN UPGRADE PROTOCOL
        </p>

      </div>
    </section>
  )
}