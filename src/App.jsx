"use client"

import { useEffect, useRef, useState } from "react"
import "./App.css"
import { URL } from "./constants"
import RecentSearch from "./components/RecentSearch"
import QuestionAnswer from "./components/QuestionAnswer"

function App() {
  const [question, setQuestion] = useState("")
  const [result, setResult] = useState([])
  const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem("history")))
  const [selectedHistory, setSelectedHistory] = useState("")
  const scrollToAns = useRef()
  const [loader, setLoader] = useState(false)
  const [darkMode, setDarkMode] = useState("dark")
  const [sidebarExpanded, setSidebarExpanded] = useState(true)

  const askQuestion = async () => {
    if (!question && !selectedHistory) {
      return false
    }

    if (question) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"))
        history = history.slice(0, 19)
        history = [question, ...history]
        history = history.map((item) => item.charAt(0).toUpperCase() + item.slice(1).trim())
        history = [...new Set(history)]
        localStorage.setItem("history", JSON.stringify(history))
        setRecentHistory(history)
      } else {
        localStorage.setItem("history", JSON.stringify([question]))
        setRecentHistory([question])
      }
    }

    const payloadData = question ? question : selectedHistory
    const payload = {
      contents: [
        {
          parts: [{ text: payloadData }],
        },
      ],
    }

    setLoader(true)
    let response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
    })

    response = await response.json()
    let dataString = response.candidates[0].content.parts[0].text
    dataString = dataString.split("* ")
    dataString = dataString.map((item) => item.trim())

    setResult([...result, { type: "q", text: question ? question : selectedHistory }, { type: "a", text: dataString }])
    setQuestion("")

    setTimeout(() => {
      scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight
    }, 500)

    setLoader(false)
  }

  const isEnter = (event) => {
    if (event.key == "Enter") {
      askQuestion()
    }
  }

  useEffect(() => {
    console.log(selectedHistory)
    askQuestion()
  }, [selectedHistory])

  useEffect(() => {
    console.log(darkMode)
    if (darkMode == "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div
      className={`flex h-screen text-center transition-all duration-500 ease-in-out
      ${
        darkMode === "dark"
          ? "bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900"
          : "bg-gradient-to-br from-slate-50 via-white to-slate-100"
      }`}
    >
      <RecentSearch
        recentHistory={recentHistory}
        setRecentHistory={setRecentHistory}
        setSelectedHistory={setSelectedHistory}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sidebarExpanded={sidebarExpanded}
        setSidebarExpanded={setSidebarExpanded}
      />

      <div
        className={`flex-1 p-3 sm:p-6 lg:p-10 relative transition-all duration-700 ease-in-out transform ${
          sidebarExpanded ? "ml-64 sm:ml-80 scale-100" : "ml-16 scale-[1.02]"
        }`}
      >
        <h1
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-4 sm:mb-6 lg:mb-8 leading-tight transition-all duration-500 hover:scale-105 animate-pulse hover:animate-none cursor-default`}
        >
          Hello User
        </h1>

        {loader ? (
          <div role="status" className="flex justify-center items-center py-4 sm:py-8 animate-fadeIn">
            <div className="flex items-center gap-2 sm:gap-4 bg-white/95 dark:bg-zinc-800/95 backdrop-blur-md px-4 sm:px-8 py-4 sm:py-6 rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-200/50 dark:border-zinc-700/50 animate-bounce-slow hover:animate-pulse transition-all duration-300 hover:scale-105">
              <div className="relative">
                <svg
                  aria-hidden="true"
                  className="w-6 h-6 sm:w-8 sm:h-8 text-gray-200 animate-spin dark:text-gray-600 fill-indigo-600"
                  viewBox="0 0 100 101"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 90.9186 27.9921 90.9186 50.5908C90.9186 73.1895 72.5987 91.5094 50 91.5094C27.4013 91.5094 9.08144 73.1895 9.08144 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                    fill="currentColor"
                  />
                  <path
                    d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                    fill="currentFill"
                  />
                </svg>
                <div className="absolute inset-0 rounded-full bg-indigo-600/20 animate-ping"></div>
                <div className="absolute inset-0 rounded-full bg-purple-600/10 animate-ping"></div>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-gray-700 dark:text-gray-200 font-semibold text-sm sm:text-lg animate-pulse">
                  AI is thinking...
                </span>
                <div className="flex gap-1 mt-1 sm:mt-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                  <div
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-pink-600 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div
          ref={scrollToAns}
          className="flex-1 overflow-y-auto mb-4 px-2 sm:px-4 scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-zinc-500 scrollbar-track-gray-100 dark:scrollbar-track-zinc-800 rounded-xl max-h-[calc(100vh-280px)] transition-all duration-300 hover:scrollbar-thumb-indigo-500"
          style={{ paddingBottom: "160px" }}
        >
          <div className="dark:text-zinc-200 text-zinc-700 space-y-4 transition-all duration-700 ease-in-out">
            <div className="space-y-6">
              {result.map((item, index) => (
                <div
                  key={index}
                  className="animate-fadeInUp opacity-0 transform translate-y-8 hover:scale-[1.01] transition-all duration-300"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${index * 0.15}s forwards`,
                  }}
                >
                  <QuestionAnswer item={item} index={index} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="fixed bottom-0 right-0 p-2 sm:p-4 md:p-6 transition-all duration-700 ease-in-out z-20 transform hover:scale-[1.01]"
          style={{
            left: sidebarExpanded ? "256px" : "64px",
          }}
        >
          <div className="max-w-4xl mx-auto">
            <div
              className={`backdrop-blur-md p-2 sm:p-3 rounded-2xl sm:rounded-3xl border shadow-2xl transition-all duration-500 hover:shadow-3xl transform hover:scale-[1.02] hover:-translate-y-1
              ${
                darkMode === "dark"
                  ? "bg-zinc-800/95 border-zinc-600/60 shadow-black/30 hover:bg-zinc-800/98"
                  : "bg-white/95 border-gray-200/60 shadow-black/10 hover:bg-white/98"
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <input
                  type="text"
                  value={question}
                  onKeyDown={isEnter}
                  onChange={(event) => setQuestion(event.target.value)}
                  className={`flex-1 h-10 sm:h-12 px-3 sm:px-5 py-2 sm:py-3 outline-none bg-transparent text-sm sm:text-base font-medium rounded-xl sm:rounded-2xl transition-all duration-300 focus:scale-[1.02] focus:shadow-lg
                    ${
                      darkMode === "dark"
                        ? "text-white placeholder-gray-400 focus:bg-zinc-700/50 focus:ring-2 focus:ring-indigo-500/50"
                        : "text-zinc-800 placeholder-gray-500 focus:bg-gray-50/50 focus:ring-2 focus:ring-indigo-500/50"
                    }`}
                  placeholder="Ask me anything..."
                />
                <button
                  onClick={askQuestion}
                  className="h-10 sm:h-12 px-4 sm:px-6 md:px-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 text-xs sm:text-sm md:text-base whitespace-nowrap flex items-center justify-center min-w-[60px] sm:min-w-[80px] group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="group-hover:scale-110 transition-transform duration-300 relative z-10">Ask</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
