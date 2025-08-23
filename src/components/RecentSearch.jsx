"use client"

import { useState } from "react"

function RecentSearch({
  
  // setRecentHistory,
  
  darkMode,
  setDarkMode,
  sidebarExpanded,
  setSidebarExpanded,
}) {
  const [isExpanded, setIsExpanded] = useState(sidebarExpanded || true)

  // const clearHistory = () => {
  //   localStorage.clear()
  //   setRecentHistory([])
  // }

  // const clearSelectedHistory = (selectedItem) => {
  //   let history = JSON.parse(localStorage.getItem("history"))
  //   history = history.filter((item) => {
  //     if (item != selectedItem) {
  //       return item
  //     }
  //   })
  //   setRecentHistory(history)
  //   localStorage.setItem("history", JSON.stringify(history))
  // }

  const toggleSidebar = () => {
    const newState = !isExpanded
    setIsExpanded(newState)
    if (setSidebarExpanded) {
      setSidebarExpanded(newState)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(darkMode === "dark" ? "light" : "dark")
  }

  const startNewChat = () => {
    // Do nothing when clicked
    return
  }

  return (
    <div
      className={`fixed left-0 top-0 h-full z-10 transition-all duration-700 ease-in-out transform hover:shadow-2xl ${isExpanded ? "w-64 sm:w-80 translate-x-0" : "w-16 hover:scale-105"} 
        ${darkMode === "dark" ? "bg-zinc-900/95 border-zinc-700 backdrop-blur-md" : "bg-gray-100/95 border-gray-300 backdrop-blur-md"} 
        border-r flex flex-col shadow-lg min-h-screen`}
    >
      <div
        className={`p-3 sm:p-4 border-b transition-all duration-500 ${darkMode === "dark" ? "border-zinc-700" : "border-gray-300"} flex items-center ${isExpanded ? "justify-between" : "justify-center"}`}
      >
        <button
          onClick={toggleSidebar}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 transform hover:scale-125 active:scale-90 hover:rotate-180
            ${
              darkMode === "dark"
                ? "text-gray-300 hover:text-white hover:bg-zinc-700 active:bg-zinc-600 hover:shadow-lg"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200 active:bg-gray-300 hover:shadow-lg"
            }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300"
          >
            <path
              d="M3 12H21M3 6H21M3 18H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {isExpanded && (
          <button
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300 transform hover:scale-125 active:scale-90 animate-fadeIn
              ${
                darkMode === "dark"
                  ? "text-gray-300 hover:text-white hover:bg-zinc-700 active:bg-zinc-600 hover:shadow-lg"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-200 active:bg-gray-300 hover:shadow-lg"
              }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hover:scale-110 transition-transform duration-200"
            >
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
              <path
                d="m21 21-4.35-4.35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="p-3 sm:p-4 transition-all duration-500">
        <button
          onClick={startNewChat}
          className={`w-full flex items-center gap-3 rounded-lg p-2 transition-all duration-300 transform hover:scale-[1.05] active:scale-[0.95] group relative overflow-hidden
            ${
              darkMode === "dark"
                ? "text-gray-300 hover:text-white hover:bg-zinc-700/80 active:bg-zinc-600 hover:shadow-lg"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/80 active:bg-gray-300 hover:shadow-lg"
            }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/0 via-indigo-600/10 to-indigo-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:rotate-90 relative z-10"
          >
            <path
              d="M12 5V19M5 12H19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {isExpanded && (
            <span className="text-sm font-medium transition-all duration-300 group-hover:translate-x-1 relative z-10">
              New chat
            </span>
          )}
        </button>
      </div>

      <div className="flex-1 transition-all duration-500"></div>

      <div
        className={`p-3 sm:p-4 border-t transition-all duration-500 ${darkMode === "dark" ? "border-zinc-700" : "border-gray-300"}`}
      >
        <button
          onClick={toggleDarkMode}
          className={`w-full flex items-center gap-3 rounded-lg p-2 transition-all duration-300 transform hover:scale-[1.05] active:scale-[0.95] group relative overflow-hidden
            ${
              darkMode === "dark"
                ? "text-gray-300 hover:text-white hover:bg-zinc-700/80 active:bg-zinc-600 hover:shadow-lg"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/80 active:bg-gray-300 hover:shadow-lg"
            }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/10 to-yellow-400/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <div className="transition-transform duration-500 group-hover:rotate-45 relative z-10">
            {darkMode === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          {isExpanded && (
            <span className="text-sm font-medium transition-all duration-300 group-hover:translate-x-1 relative z-10">
              {darkMode === "dark" ? "Light mode" : "Dark mode"}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}

export default RecentSearch
