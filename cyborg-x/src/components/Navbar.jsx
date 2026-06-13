export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-cyan-400 font-bold text-2xl tracking-[3px]">
          CYBORG X
        </h1>

        <div className="flex gap-4 md:gap-8 text-xs md:text-base">
          <a href="#" className="relative hover:text-cyan-400 transition after:absolute after:w-0 after:h-[1px] after:bg-cyan-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
            Systems
          </a>

          <a href="#" className="relative hover:text-cyan-400 transition after:absolute after:w-0 after:h-[1px] after:bg-cyan-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
            Upgrades
          </a>

          <a href="#" className="relative hover:text-cyan-400 transition after:absolute after:w-0 after:h-[1px] after:bg-cyan-400 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
            Protocol
          </a>
        </div>
      </div>
    </nav>
  )
}