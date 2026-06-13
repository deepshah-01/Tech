import { useEffect, useState } from "react"

export default function UpgradeModal({ open, onClose }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!open) return

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [open])

  const handleClose = () => {
    setProgress(0)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
      <div className="bg-[#10141B] p-8 rounded-3xl border border-cyan-500/20 w-[90%] max-w-md">
        <h2 className="text-cyan-400 text-2xl font-bold mb-4">
          Neural Link Established
        </h2>

        <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-4 text-slate-300">
          Synchronization: {progress}%
        </p>

        {progress >= 100 && (
          <div className="mt-6">
            <h3 className="text-green-400 font-bold mb-4">
              UPGRADE COMPLETE
            </h3>

            <button
              onClick={handleClose}
              className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-bold"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  )
}