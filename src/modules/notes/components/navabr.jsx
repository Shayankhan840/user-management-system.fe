import React from 'react'

export function Navbar({
  title = 'Notes App',
  onDashboardClick,
  onProfileClick,
  onLogout,
}) {
  return (
    <nav className="w-full bg-[#343a40] text-white px-6 py-3.5 flex items-center justify-between shadow-sm select-none">
      {/* Left side: Brand / App Title */}
      <div className="flex items-center">
        <a
          href="#home"
          className="text-white text-lg font-medium tracking-normal hover:text-gray-200 transition-colors"
        >
          {title}
        </a>
      </div>

      {/* Right side: Navigation Links & Logout Button */}
      <div className="flex items-center gap-6 sm:gap-7">
        <button
          type="button"
          onClick={onDashboardClick}
          className="text-gray-200 hover:text-white text-[15px] font-normal transition-colors cursor-pointer"
        >
          Dashboard
        </button>

        <button
          type="button"
          onClick={onProfileClick}
          className="text-gray-200 hover:text-white text-[15px] font-normal transition-colors cursor-pointer"
        >
          Profile
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="bg-white text-gray-800 text-sm font-medium px-3.5 py-1 rounded-[4px] hover:bg-gray-100 active:bg-gray-200 transition-colors shadow-xs cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
