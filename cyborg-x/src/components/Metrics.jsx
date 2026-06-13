import { motion } from "framer-motion"

const metrics = [
  {
    title: "Neural Sync",
    value: "97%",
    width: "97%",
  },
  {
    title: "Reflex Speed",
    value: "+340%",
    width: "88%",
  },
  {
    title: "Threat Detection",
    value: "99.7%",
    width: "99%",
  },
  {
    title: "Visual Accuracy",
    value: "18X",
    width: "92%",
  },
]

export default function Metrics() {
  return (
    <section className="py-32 px-6 relative">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Upgrade Metrics
          </p>

          <h2 className="text-4xl lg:text-6xl font-black">
            SYSTEM
            <br />
            PERFORMANCE
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Real-time cybernetic enhancement analytics.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="bg-[#10141B]/70 border border-cyan-500/10 rounded-[35px] p-8 backdrop-blur-xl"
            >
              <div className="flex justify-between mb-5">
                <h3 className="text-2xl font-bold">
                  {metric.title}
                </h3>

                <span className="text-cyan-400 text-xl font-bold">
                  {metric.value}
                </span>
              </div>

              <div className="h-4 rounded-full bg-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{
                    width: metric.width,
                  }}
                  transition={{
                    duration: 1.4,
                    delay: index * 0.2,
                  }}
                  viewport={{ once: true }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}