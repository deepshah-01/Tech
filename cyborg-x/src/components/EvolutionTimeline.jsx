import { motion } from "framer-motion"

const stages = [
  {
    year: "01",
    title: "Human",
    desc: "Biological intelligence operating within natural limitations.",
  },
  {
    year: "02",
    title: "Augmented",
    desc: "Technology begins assisting human performance and cognition.",
  },
  {
    year: "03",
    title: "Neural Sync",
    desc: "Machine intelligence merges with biological processing.",
  },
  {
    year: "04",
    title: "Cyborg",
    desc: "Cybernetic upgrades exceed natural physical limitations.",
  },
  {
    year: "05",
    title: "Beyond Human",
    desc: "The next evolutionary leap powered by biomechanical intelligence.",
  },
]

export default function EvolutionTimeline() {
  return (
    <section className="py-32 px-6 relative">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-24">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Evolution Timeline
          </p>

          <h2 className="text-4xl lg:text-6xl font-black">
            HUMANITY
            <br />
            REDEFINED
          </h2>
        </div>

        <div className="relative">

          {/* center line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-cyan-500/20"></div>

          <div className="space-y-16">

            {stages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className={`flex ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
              >
                <div className="relative bg-[#10141B]/70 border border-cyan-500/10 rounded-[30px] p-8 backdrop-blur-xl w-full lg:w-[45%] max-w-full">

                  {/* glowing dot */}
                  <div className="absolute top-10 w-5 h-5 bg-cyan-400 rounded-full shadow-[0_0_25px_rgba(0,229,255,0.8)]
                  left-[-42px] lg:left-auto"></div>

                  <span className="text-cyan-400 text-sm tracking-[4px]">
                    STAGE {stage.year}
                  </span>

                  <h3 className="text-3xl font-bold mt-4 mb-4">
                    {stage.title}
                  </h3>

                  <p className="text-slate-400 leading-8">
                    {stage.desc}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}