import { motion } from "framer-motion"
import {
  FiCpu,
  FiEye,
  FiShield,
  FiZap,
} from "react-icons/fi"

const upgrades = [
  {
    icon: <FiCpu />,
    title: "Neural Cortex AI",
    desc: "Predictive intelligence for faster decisions and adaptive cognition.",
    stat: "+340% Intelligence",
  },
  {
    icon: <FiEye />,
    title: "Optic-X Vision",
    desc: "Thermal scanning, target tracking and enhanced visual perception.",
    stat: "18X Accuracy",
  },
  {
    icon: <FiShield />,
    title: "Titanium Defense",
    desc: "Military-grade resilience and biometric protection system.",
    stat: "99.7% Stability",
  },
  {
    icon: <FiZap />,
    title: "Reflex Accelerator",
    desc: "Neural speed enhancement for ultra-fast response timing.",
    stat: "+420% Reflex",
  },
]

export default function UpgradeSection() {
  return (
    <section id="systems" className="relative py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Enhancement Systems
          </p>

          <h2 className="text-4xl lg:text-6xl font-black">
            CYBERNETIC
            <br />
            UPGRADES
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Advanced biomechanical modules designed to
            exceed human limitations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {upgrades.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="group bg-[#10141B]/70 border border-cyan-500/10 rounded-[30px] p-8 backdrop-blur-xl hover:border-cyan-400/30 transition overflow-hidden relative"
            >

              {/* glow */}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-cyan-500/5"></div>

              <div className="relative z-10">

                <div className="text-cyan-400 text-5xl mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-400 mb-8 leading-7">
                  {item.desc}
                </p>

                <div className="inline-block px-4 py-2 rounded-full border border-cyan-500/20 text-cyan-400">
                  {item.stat}
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}