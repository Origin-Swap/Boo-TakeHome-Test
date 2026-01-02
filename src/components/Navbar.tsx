import { Menu, Search } from 'lucide-react'

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-[62px] bg-gray-50 z-40 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-2 flex-1">
        <button onClick={onMenuClick} className="text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition">
          <Menu size={24} strokeWidth={2.5} />
        </button>

        <div className="text-2xl md:text-3xl font-black tracking-tighter text-gray-900 cursor-pointer select-none font-rounded">
          BOO
        </div>

        <div className="flex items-center gap-3 bg-gray-100/50 hover:bg-gray-100 transition px-4 py-2 rounded-full flex-1 w-full ml-2 border border-transparent shadow-lg shadow-gray-400/10 hover:border-gray-200">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-gray-700 w-full placeholder:text-gray-400 font-medium text-sm"
          />
        </div>
      </div>

      <div className="pl-4 hidden md:block">
        <button className="bg-teal-400 hover:bg-teal-500 text-black px-8 py-2.5 rounded-full text-sm font-bold shadow-teal-200/50 shadow-md transition-all transform active:scale-95">
          SIGN IN
        </button>
      </div>

      <div className="md:hidden pl-2">
      </div>
    </header>
  )
}
