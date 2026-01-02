import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  Orbit,
  Heart,
  MessageCircle,
  Bell,
  Grid2X2,
  ClipboardList,
  BookOpen,
  Download,
  X
} from 'lucide-react'

const AppleIcon = ({ size = 22, className }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg"><path d="M17.3333 16.0833C17.3333 18.75 19.5833 19.9167 19.6667 20C19.6667 20 19.25 21.3333 18.25 22.75C17.3333 24.0833 16.4167 24.0833 15.4167 24.0833C14.3333 24.0833 14 23.5 12.8333 23.5C11.6667 23.5 11.25 24.0833 10.25 24.0833C9.25 24.0833 8.25 22.75 7.41667 21.5C5.66667 19 4.33333 15.25 6.08333 12.25C6.91667 10.75 8.41667 9.83333 9.91667 9.83333C11 9.83333 11.9167 10.5 12.5833 10.5C13.25 10.5 14.5 9.58333 15.8333 9.5833C16.3333 9.5833 18 9.75 19 10.8333C18.9167 10.9167 17.3333 11.8333 17.3333 14.3333V16.0833ZM15.25 6.83333C15.75 6.25 16.0833 5.33333 16 4.5C15.1667 4.58333 14.25 5.08333 13.6667 5.75C13.1667 6.33333 12.75 7.25 12.9167 8.08333C13.75 8.16667 14.6667 7.5 15.25 6.83333Z" /></svg>
)

const navItems = [
  { icon: Orbit, label: 'Home', href: '/' },
  { icon: Heart, label: 'Match', href: '/match' },
  { icon: MessageCircle, label: 'Messages', href: '/messages' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: Grid2X2, label: 'Personality Database', href: '/database' },
  { icon: ClipboardList, label: 'Personality Tests', href: '/tests' },
  { icon: BookOpen, label: 'Resources', href: '/resources' },
]

interface SidebarProps {
    expanded: boolean;
    onClose?: () => void;
}

export default function Sidebar({ expanded, onClose }: SidebarProps) {
  const router = useRouter()

  return (
    <>
      <div
        onClick={onClose}
        className={`
            md:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 backdrop-blur-[2px]
            ${expanded ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
        `}
      />

      <aside
        className={`
          fixed z-50 bg-gray-50 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]
          top-0 left-0 h-full w-[280px] shadow-2xl
          ${expanded ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:top-[72px] md:shadow-none md:border-r md:border-gray-100/50
          ${expanded ? 'md:w-[250px]' : 'md:w-[80px]'}
        `}
        style={{ height: '100%', maxHeight: '100vh' }}
      >
         <div className="flex flex-col h-full overflow-y-auto hide-scrollbar py-4">
            <div className={`md:hidden px-6 mb-6 w-full ${!expanded && 'hidden'}`}>
                <div className="flex justify-between items-center mb-6 mt-2">
                     <span className="text-3xl font-black tracking-tighter text-gray-900 font-rounded">BOO</span>
                     <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-500 hover:bg-gray-100">
                        <X size={24} />
                     </button>
                </div>
                <button className="w-full bg-teal-400 active:bg-teal-500 text-black py-3 rounded-full font-bold text-[15px] shadow-lg shadow-teal-200/40">
                    SIGN IN
                </button>
            </div>

            <nav className="flex flex-col w-full px-3 gap-1">
                {navItems.map((item, i) => {
                    const isActive = router.pathname === item.href || (item.href !== '/' && router.pathname.startsWith(item.href))

                    return (
                        <Link
                            key={i}
                            href={item.href}
                            onClick={onClose}
                            className={`
                                relative flex items-center group cursor-pointer rounded-full transition-all duration-200
                                ${expanded
                                    ? 'px-4 py-2 hover:bg-gray-50'
                                    : 'justify-center w-12 h-12 mx-auto hover:bg-gray-50 aspect-square'
                                }
                            `}
                        >
                            {isActive && !expanded && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 w-1 bg-teal-400 rounded-full hidden md:block -ml-2" />
                            )}

                            <div className={`
                                flex items-center justify-center transition-colors duration-200
                                ${isActive ? 'text-teal-500' : 'text-gray-500 group-hover:text-gray-900'}
                            `}>
                                <item.icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                            </div>

                            <div className={`
                                whitespace-nowrap overflow-hidden transition-all duration-300 origin-left
                                ${expanded
                                    ? 'w-auto ml-4 opacity-100'
                                    : 'w-0 ml-0 opacity-0'
                                }
                            `}>
                                <span className={`
                                    text-[12px] tracking-tight
                                    ${isActive ? 'text-teal-500' : 'text-gray-600 group-hover:text-gray-900'}
                                `}>
                                    {item.label}
                                </span>
                            </div>

                            {!expanded && (
                                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap hidden md:block shadow-xl">
                                    {item.label}
                                </div>
                            )}
                        </Link>
                    )
                })}
            </nav>

            <div className="flex-1" />

            <div className={`
                mt-4 flex flex-col gap-3 w-full px-4 pb-2
                ${expanded ? 'items-start' : 'items-center'}
            `}>
                <button className={`
                    flex items-center text-gray-400 hover:text-teal-500 transition-all p-2 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100
                    ${expanded ? 'w-full gap-3 px-3' : 'justify-center w-12 h-12'}
                `}>
                   <div className="w-8 h-8 flex items-center justify-center bg-gray-50 rounded-full">
                        <Download size={18} className="text-gray-600" />
                   </div>
                   {expanded && <span className="text-[14px] font-bold text-gray-500">Google Play</span>}
                </button>

                <button className={`
                    flex items-center text-gray-400 hover:text-teal-500 transition-all p-2 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100
                    ${expanded ? 'w-full gap-3 px-3' : 'justify-center w-12 h-12'}
                `}>
                   <div className="w-8 h-8 flex items-center justify-center bg-gray-50 rounded-full">
                        <AppleIcon size={18} className="text-gray-600" />
                   </div>
                   {expanded && <span className="text-[14px] font-bold text-gray-500">App Store</span>}
                </button>
            </div>
         </div>
      </aside>
    </>
  )
}
