import { useState } from "react"
import { motion } from "framer-motion"

const systems = {
  brain: {
    title: "Neural Cortex AI",
    status: "ONLINE",
    description:
      "Predictive intelligence and adaptive cognition system.",
    capabilities: [
      "Memory Enhancement",
      "Decision Prediction",
      "Neural Processing",
    ],
  },

  eyes: {
    title: "Optic-X Vision",
    status: "ACTIVE",
    description:
      "Advanced targeting, thermal and motion scanning.",
    capabilities: [
      "Thermal Vision",
      "Threat Detection",
      "Object Tracking",
    ],
  },

  chest: {
    title: "Energy Core",
    status: "STABLE",
    description:
      "Central bio-energy module powering all enhancements.",
    capabilities: [
      "Power Distribution",
      "Energy Recovery",
      "Bio Stability",
    ],
  },

  arms: {
    title: "Titanium Arms",
    status: "ACTIVE",
    description:
      "Biomechanical force enhancement system.",
    capabilities: [
      "Strength Boost",
      "Impact Resistance",
      "Combat Precision",
    ],
  },

  legs: {
    title: "Velocity System",
    status: "ACTIVE",
    description:
      "Acceleration and mobility optimization.",
    capabilities: [
      "Speed Enhancement",
      "Balance System",
      "Fast Reflexes",
    ],
  },
}

export default function BodyScanner() {
  const [selected, setSelected] = useState("brain")

  const data = systems[selected]

  return (
    <section className="py-32 px-6 relative">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-4">
            Body Scanner
          </p>

          <h2 className="text-4xl lg:text-6xl font-black">
            CYBERNETIC
            <br />
            BODY ANALYSIS
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT BODY */}

          <div className="relative flex justify-center">

            <div className="relative w-[280px] h-[600px]">

              {/* body */}

              <div className="absolute left-1/2 top-16 -translate-x-1/2 w-20 h-20 rounded-full border border-cyan-400/40"></div>

              <div className="absolute left-1/2 top-36 -translate-x-1/2 w-28 h-44 border border-cyan-400/30 rounded-[40px]"></div>

              <div className="absolute left-[55px] top-[170px] w-16 h-40 border border-cyan-400/20 rounded-full rotate-12"></div>

              <div className="absolute right-[55px] top-[170px] w-16 h-40 border border-cyan-400/20 rounded-full -rotate-12"></div>

              <div className="absolute left-[95px] top-[310px] w-16 h-48 border border-cyan-400/20 rounded-full rotate-2"></div>

              <div className="absolute right-[95px] top-[310px] w-16 h-48 border border-cyan-400/20 rounded-full -rotate-2"></div>

              {/* hotspots */}

              <button
                onMouseEnter={() => setSelected("brain")}
                className="scanner-dot left-1/2 top-[70px]"
              />

              <button
                onMouseEnter={() => setSelected("eyes")}
                className="scanner-dot left-1/2 top-[110px]"
              />

              <button
                onMouseEnter={() => setSelected("chest")}
                className="scanner-dot left-1/2 top-[220px]"
              />

              <button
                onMouseEnter={() => setSelected("arms")}
                className="scanner-dot left-[70px] top-[230px]"
              />

              <button
                onMouseEnter={() => setSelected("legs")}
                className="scanner-dot left-1/2 top-[400px]"
              />
            </div>
          </div>

          {/* RIGHT PANEL */}

          <motion.div
            key={selected}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#10141B]/70 border border-cyan-500/10 rounded-[35px] p-10 backdrop-blur-xl"
          >
            <p className="text-cyan-400 tracking-[4px] uppercase mb-3">
              {data.status}
            </p>

            <h3 className="text-4xl font-bold mb-4">
              {data.title}
            </h3>

            <p className="text-slate-400 leading-8 mb-8">
              {data.description}
            </p>

            <div className="space-y-4">
              {data.capabilities.map((item, index) => (
                <div
                  key={index}
                  className="border border-cyan-500/10 rounded-xl px-5 py-4"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}