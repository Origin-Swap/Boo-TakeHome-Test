import { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={() => setIsSidebarExpanded(!isSidebarExpanded)} />

      <Sidebar
        expanded={isSidebarExpanded}
        onClose={() => setIsSidebarExpanded(false)}
      />

      <main
        className={`
          pt-[72px] min-h-screen transition-all duration-300 ease-in-out pl-0
          ${isSidebarExpanded ? 'md:pl-[250px]' : 'md:pl-[80px]'}
        `}
      >
        <div className="max-w-screen-2xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
