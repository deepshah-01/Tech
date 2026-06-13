import { TypeAnimation } from "react-type-animation"

export default function Terminal() {
  return (
    <div className="bg-[#10141B] border border-cyan-500/20 rounded-2xl p-5 max-w-xl w-full glow">

      <div className="flex gap-2 mb-4">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
      </div>

      <TypeAnimation
        sequence={[
          "> Initializing protocol...\n",
          800,
          "> Scanning biological structure...\n",
          800,
          "> Compatibility: 97.3%\n",
          800,
          "> Neural synchronization possible\n",
          800,
          "> Upgrade recommended",
        ]}
        speed={50}
        repeat={Infinity}
        className="text-cyan-400 whitespace-pre-line font-mono"
      />
    </div>
  )
}