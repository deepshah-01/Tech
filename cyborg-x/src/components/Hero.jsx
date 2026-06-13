import React, { useState } from "react"
import { motion } from "framer-motion"
import Terminal from "./Terminal"
import heroImage from "../assets/hero.png"
import UpgradeModal from "./UpgradeModal"

export default function Hero() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  const [openModal, setOpenModal] = useState(false)
  const [modalKey, setModalKey] = useState(0)

  const handleUpgrade = () => {
    setModalKey((k) => k + 1)
    setOpenModal(true)
  }
  
  const handleMouseMove = (e) => {
    // guard for SSR / environments where `window` is undefined
    if (typeof window === "undefined" || !e?.clientX) return
    const { innerWidth, innerHeight } = window

    const x = (e.clientX - innerWidth / 2) / 40
    const y = (e.clientY - innerHeight / 2) / 40

    setPosition({ x, y })
  }

  return (
    <section id="home"
      onMouseMove={handleMouseMove}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      {/* scan overlay */}
      <div className="scan-lines"></div>

      {/* floating glow */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          style={{
            transform: `translate(${position.x * 0.3}px, ${position.y * 0.3}px)`
          }}
        >
          <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
            Human Upgrade Protocol
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6">
            HUMANITY
            <br />
            HAS REACHED
            <br />
            ITS LIMIT
          </h1>

          <p className="text-slate-400 text-lg max-w-lg mb-8 leading-8">
            Biological limitations detected.
            Initiating neural synchronization,
            cybernetic intelligence and body
            enhancement systems.
          </p>

          <div className="flex gap-5 flex-wrap">
            <button onClick={handleUpgrade}>
              BEGIN UPGRADE
            </button>
  
             <button className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-300 transition duration-300">
               VIEW SYSTEMS
             </button>
           </div>

          <div className="flex gap-10 mt-12 flex-wrap">

            <div>
              <h3 className="text-cyan-400 text-2xl font-bold">
                97%
              </h3>
              <p className="text-slate-500 text-sm">
                Neural Sync
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400 text-2xl font-bold">
                +340%
              </h3>
              <p className="text-slate-500 text-sm">
                Reflex Speed
              </p>
            </div>

            <div>
              <h3 className="text-cyan-400 text-2xl font-bold">
                18X
              </h3>
              <p className="text-slate-500 text-sm">
                Visual Accuracy
              </p>
            </div>

          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
          style={{
            transform: `translate(${-position.x}px, ${-position.y}px)`
          }}
        >
          <div className="absolute w-[420px] h-[420px] border border-cyan-500/20 rounded-full animate-spin-slow"></div>

          <div className="absolute w-[320px] h-[320px] border border-cyan-400/10 rounded-full animate-spin-reverse"></div>

          <div className="absolute w-[300px] h-[300px] bg-cyan-500/20 blur-[100px] rounded-full"></div>

          <div className="relative z-10 w-[240px] h-[240px] md:w-[300px] md:h-[300px] rounded-full border border-cyan-500/30 bg-[#10141B]/80 backdrop-blur-xl flex flex-col items-center justify-center glow">

            <div className="absolute -top-5 px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs tracking-[3px] text-cyan-400">
              CYBORG X
            </div>  

            <img
              src={heroImage}
              alt="Cybernetic Human"
              className="w-44 h-44 md:w-52 md:h-52 object-cover rounded-full border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,229,255,0.4)]"
            />

            <p className="text-cyan-400 tracking-[3px] text-sm">
              SYSTEM ONLINE
            </p>

            <h2 className="text-5xl font-bold mt-2">
              97%
            </h2>

            <p className="text-slate-400 mt-2">
              Neural Sync Rate
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] md:w-auto z-10">
        <Terminal />
      </div>

      <UpgradeModal
        key={modalKey}
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </section>
  )
}