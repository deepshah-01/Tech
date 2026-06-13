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

  useEffect(() => {
    if (!open) {
      setProgress(0)
    }
  }, [open])

  if (!open) return null

  return (
    // modal JSX
  )
}