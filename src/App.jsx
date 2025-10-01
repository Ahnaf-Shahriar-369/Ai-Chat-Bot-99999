"use client"

import { useEffect, useRef, useState } from "react"
import "./App.css"
import { URL } from "./constants"
import RecentSearch from "./components/RecentSearch"
import QuestionAnswer from "./components/QuestionAnswer"
import { BsFillSendFill } from "react-icons/bs"
import { FiMaximize2, FiArrowDown } from "react-icons/fi"
import { AiOutlineClose } from "react-icons/ai"
import { AiOutlinePlus } from "react-icons/ai"

const MAX_PROMPT_LENGTH = 963
const AUTO_GROW_MAX_ROWS = 3

function App() {
  const [question, setQuestion] = useState("")
  const [result, setResult] = useState([])
  const [recentHistory, setRecentHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("history"))
    } catch {
      return []
    }
  })
  const [selectedHistory, setSelectedHistory] = useState("")
  const scrollToAns = useRef()
  const [loader, setLoader] = useState(false)
  const [darkMode, setDarkMode] = useState("dark")
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const [showScrollButton, setShowScrollButton] = useState(false)

  const textareaRef = useRef(null)
  const [showExpandIcon, setShowExpandIcon] = useState(false)
  const [rows, setRows] = useState(1)

  const [showLargeInput, setShowLargeInput] = useState(false)
  const [largeDraft, setLargeDraft] = useState("")

  const adjustTextarea = (value) => {
    if (!textareaRef.current) return
    const el = textareaRef.current
    el.style.height = "auto"
    const computed = window.getComputedStyle(el)
    const lineHeight = Number.parseInt(computed.lineHeight || 20, 10)
    const padding = Number.parseInt(computed.paddingTop || 0, 10) + Number.parseInt(computed.paddingBottom || 0, 10)
    const scrollHeight = el.scrollHeight - padding
    const currentRows = Math.min(Math.max(1, Math.round(scrollHeight / lineHeight)), AUTO_GROW_MAX_ROWS)
    setRows(currentRows)
    if (el.scrollHeight > lineHeight * AUTO_GROW_MAX_ROWS + padding) {
      setShowExpandIcon(true)
      el.style.overflowY = "auto"
      el.style.height = `${lineHeight * AUTO_GROW_MAX_ROWS + padding}px`
    } else {
      setShowExpandIcon(false)
      el.style.overflowY = "hidden"
      el.style.height = `${el.scrollHeight}px`
    }
  }

  useEffect(() => {
    adjustTextarea(question)
  }, [question])

  useEffect(() => {
    const scrollContainer = scrollToAns.current
    if (!scrollContainer) return

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100
      setShowScrollButton(!isNearBottom && result.length > 0)
    }

    scrollContainer.addEventListener("scroll", handleScroll)
    return () => scrollContainer.removeEventListener("scroll", handleScroll)
  }, [result])

  const scrollToBottom = () => {
    if (scrollToAns.current) {
      scrollToAns.current.scrollTo({
        top: scrollToAns.current.scrollHeight,
        behavior: "smooth",
      })
    }
  }

  const askQuestion = async (incomingQuestion) => {
    const payloadQuestion = (incomingQuestion ?? question ?? selectedHistory ?? "").trim()
    if (!payloadQuestion) return false

    if (payloadQuestion && payloadQuestion !== selectedHistory) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"))
        history = history.slice(0, 19)
        history = [payloadQuestion, ...history]
        history = history.map((item) => item.charAt(0).toUpperCase() + item.slice(1).trim())
        history = [...new Set(history)]
        localStorage.setItem("history", JSON.stringify(history))
        setRecentHistory(history)
      } else {
        localStorage.setItem("history", JSON.stringify([payloadQuestion]))
        setRecentHistory([payloadQuestion])
      }
    }

    const payload = {
      contents: [
        {
          parts: [{ text: payloadQuestion }],
        },
      ],
    }

    setLoader(true)
    try {
      let response = await fetch(URL, {
        method: "POST",
        body: JSON.stringify(payload),
      })

      response = await response.json()
      let dataString = response.candidates?.[0]?.content?.parts?.[0]?.text || ""
      dataString = dataString.split("* ").map((item) => item.trim())

      setResult((r) => [...r, { type: "q", text: payloadQuestion }, { type: "a", text: dataString }])
    } catch (err) {
      setResult((r) => [...r, { type: "q", text: payloadQuestion }, { type: "a", text: ["Something went wrong."] }])
    } finally {
      setQuestion("")
      setShowExpandIcon(false)
      setRows(1)
      setLoader(false)
      setTimeout(() => {
        scrollToBottom()
      }, 500)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      if (question.trim().length > 0) {
        askQuestion()
      }
    }
  }

  const handleChange = (e) => {
    const val = e.target.value
    if (val.length > MAX_PROMPT_LENGTH) {
      setQuestion(val.slice(0, MAX_PROMPT_LENGTH))
    } else {
      setQuestion(val)
    }
  }

  const openLargeEditor = () => {
    setLargeDraft(question)
    setShowLargeInput(true)
  }

  const closeLargeEditor = () => {
    setShowLargeInput(false)
  }

  const sendFromLargeEditor = () => {
    const trimmed = largeDraft.trim()
    if (!trimmed) return
    setQuestion(trimmed)
    setShowLargeInput(false)
    askQuestion(trimmed)
  }

  useEffect(() => {
    if (selectedHistory) {
      setQuestion(selectedHistory)
      askQuestion(selectedHistory)
    }
  }, [selectedHistory])

  useEffect(() => {
    if (darkMode === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div
      className={`flex h-screen text-center transition-all duration-500 ease-in-out overflow-hidden
      ${darkMode === "dark" ? "bg-zinc-950" : "bg-gray-50"}`}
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
        className={`flex-1 p-3 sm:p-6 lg:p-10 relative transition-all duration-700 ease-in-out transform flex flex-col items-center
        ${sidebarExpanded ? "ml-64 sm:ml-80" : "ml-0 sm:ml-16"}`}
      >
        <div className="w-full max-w-5xl h-full flex flex-col">
          <h1
            className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode === "dark" ? "from-blue-400 via-cyan-400 to-teal-400" : "from-blue-600 via-cyan-600 to-teal-600"
            } mb-3 sm:mb-4 md:mb-6 lg:mb-8 leading-tight transition-all duration-500 hover:scale-105 animate-gradient cursor-default select-none`}
          >
            Hello User
          </h1>

          {loader ? (
            <div role="status" className="flex justify-center items-center py-4 sm:py-8 animate-fadeIn">
              <div
                className={`flex items-center gap-2 sm:gap-4 backdrop-blur-md px-4 sm:px-8 py-3 sm:py-6 rounded-2xl sm:rounded-3xl shadow-2xl border transition-all duration-300 hover:scale-105 cursor-default ${
                  darkMode === "dark" ? "bg-zinc-900/95 border-zinc-700/50" : "bg-white/95 border-gray-200/50"
                }`}
              >
                <div className="relative">
                  <img src="/echo.png" alt="AI thinking" className="w-8 h-8 sm:w-10 sm:h-10 animate-spin" />
                  <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping"></div>
                </div>
                <div className="flex flex-col items-start">
                  <span
                    className={`font-semibold text-xs sm:text-sm md:text-base lg:text-lg animate-pulse ${
                      darkMode === "dark" ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    AI is thinking...
                  </span>
                  <div className="flex gap-1 mt-1 sm:mt-2">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-500 rounded-full animate-bounce"></div>
                    <div
                      className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-teal-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          <div
            ref={scrollToAns}
            className={`flex-1 overflow-y-auto mb-2 px-2 sm:px-4 scrollbar-thin rounded-xl transition-all duration-300 scroll-smooth ${
              darkMode === "dark"
                ? "scrollbar-thumb-zinc-700 scrollbar-track-zinc-900 hover:scrollbar-thumb-cyan-600"
                : "scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-cyan-500"
            }`}
            style={{ maxHeight: "calc(100vh - 250px)", paddingBottom: "20px" }}
          >
            <div
              className={`space-y-4 transition-all duration-700 ease-in-out ${
                darkMode === "dark" ? "text-zinc-200" : "text-zinc-700"
              }`}
            >
              <div className="space-y-4 sm:space-y-6">
                {result.map((item, index) => (
                  <div
                    key={index}
                    className="animate-fadeInUp opacity-0 transform translate-y-8 hover:scale-[1.01] transition-all duration-300"
                    style={{
                      animation: `fadeInUp 0.8s ease-out ${index * 0.15}s forwards`,
                    }}
                  >
                    <QuestionAnswer item={item} index={index} darkMode={darkMode} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {showScrollButton && (
            <button
              onClick={scrollToBottom}
              className={`fixed bottom-24 sm:bottom-28 right-4 sm:right-8 z-30 p-3 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 animate-fadeIn cursor-pointer ${
                darkMode === "dark"
                  ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                  : "bg-cyan-500 hover:bg-cyan-600 text-white"
              }`}
              title="Scroll to bottom"
            >
              <FiArrowDown className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-2 sm:p-4 md:p-6 transition-all duration-700 ease-in-out z-20 flex justify-center">
          <div
            className={`w-full transition-all duration-700 ${sidebarExpanded ? "sm:ml-64 md:ml-80" : "sm:ml-16"} max-w-5xl`}
          >
            <div
              className={`backdrop-blur-md p-2 sm:p-3 rounded-2xl sm:rounded-3xl border shadow-2xl transition-all duration-500 hover:shadow-3xl transform hover:scale-[1.01] hover:-translate-y-1
              ${
                darkMode === "dark"
                  ? "bg-zinc-900/95 border-zinc-700/60 shadow-black/30 hover:bg-zinc-900/98"
                  : "bg-white/95 border-gray-200/60 shadow-black/10 hover:bg-white/98"
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => {}}
                  className={`h-9 sm:h-10 md:h-12 w-9 sm:w-10 md:w-12 flex items-center justify-center rounded-xl sm:rounded-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer ${
                    darkMode === "dark"
                      ? "bg-zinc-800 hover:bg-zinc-700 text-cyan-400"
                      : "bg-gray-100 hover:bg-gray-200 text-cyan-600"
                  }`}
                  title="Add files or features"
                >
                  <AiOutlinePlus className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </button>

                <div className="relative flex-1">
                  <textarea
                    ref={textareaRef}
                    value={question}
                    onKeyDown={handleKeyDown}
                    onChange={(e) => {
                      handleChange(e)
                      adjustTextarea(e.target.value)
                    }}
                    rows={rows}
                    maxLength={MAX_PROMPT_LENGTH}
                    placeholder="Ask me anything..."
                    className={`w-full resize-none px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 outline-none bg-transparent text-xs sm:text-sm md:text-base font-medium rounded-xl sm:rounded-2xl transition-all duration-300 focus:scale-[1.01] focus:shadow-lg
                      ${
                        darkMode === "dark"
                          ? "text-white placeholder-gray-500 focus:bg-zinc-800/50 focus:ring-2 focus:ring-cyan-500/50"
                          : "text-zinc-800 placeholder-gray-400 focus:bg-gray-50/50 focus:ring-2 focus:ring-cyan-500/50"
                      }`}
                    style={{ minHeight: "32px", maxHeight: "160px", lineHeight: "1.4rem" }}
                    aria-label="Question input"
                  />

                  <div className="absolute right-2 bottom-1 flex items-center gap-1 sm:gap-2">
                    <span
                      className={`text-[10px] sm:text-xs mr-1 sm:mr-2 ${darkMode === "dark" ? "text-gray-500" : "text-gray-400"}`}
                    >
                      {question.length}/{MAX_PROMPT_LENGTH}
                    </span>
                    {showExpandIcon ? (
                      <button
                        onClick={openLargeEditor}
                        title="Expand editor"
                        className={`p-1 rounded-md transition-all duration-300 hover:scale-110 cursor-pointer ${
                          darkMode === "dark"
                            ? "hover:bg-zinc-700/50 text-gray-400"
                            : "hover:bg-gray-200/50 text-gray-500"
                        }`}
                      >
                        <FiMaximize2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    ) : null}
                  </div>
                </div>

                <button
                  onClick={() => askQuestion()}
                  disabled={question.trim().length === 0}
                  className={`h-9 sm:h-10 md:h-12 px-3 sm:px-4 md:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 hover:from-cyan-700 hover:via-blue-700 hover:to-teal-700 text-white rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:scale-[1.05] active:scale-[0.95] transition-all duration-300 text-xs sm:text-sm md:text-base whitespace-nowrap flex items-center justify-center min-w-[50px] sm:min-w-[60px] md:min-w-[80px] group relative overflow-hidden cursor-pointer
                    ${question.trim().length === 0 ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <div className="relative z-10 flex items-center gap-1 sm:gap-2">
                    <BsFillSendFill className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Ask</span>
                  </div>
                </button>
              </div>

              <div className="mt-1.5 sm:mt-2">
                <div
                  className={`h-0.5 sm:h-1 rounded-full overflow-hidden transition-all duration-300 ${darkMode === "dark" ? "bg-zinc-800" : "bg-gray-200"}`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, (question.length / MAX_PROMPT_LENGTH) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showLargeInput ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-pointer"
            onClick={closeLargeEditor}
            aria-hidden="true"
          />
          <div
            className={`relative max-w-4xl w-full rounded-xl p-3 sm:p-4 md:p-6 shadow-2xl z-60 max-h-[90vh] overflow-y-auto ${
              darkMode === "dark" ? "bg-zinc-900" : "bg-white"
            }`}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                className={`text-base sm:text-lg font-semibold ${darkMode === "dark" ? "text-zinc-100" : "text-zinc-800"}`}
              >
                Large Prompt Editor
              </h3>
              <button
                onClick={closeLargeEditor}
                title="Close"
                className={`p-1 rounded-md transition-all duration-300 hover:scale-110 cursor-pointer ${
                  darkMode === "dark" ? "hover:bg-zinc-800/50 text-gray-400" : "hover:bg-gray-200/50 text-gray-600"
                }`}
              >
                <AiOutlineClose className="w-5 h-5" />
              </button>
            </div>

            <textarea
              value={largeDraft}
              onChange={(e) => {
                const v = e.target.value
                setLargeDraft(v.length > MAX_PROMPT_LENGTH ? v.slice(0, MAX_PROMPT_LENGTH) : v)
              }}
              rows={12}
              maxLength={MAX_PROMPT_LENGTH}
              placeholder="Write your long prompt here..."
              className={`w-full mt-3 p-3 rounded-lg text-xs sm:text-sm md:text-base outline-none resize-vertical min-h-[220px] max-h-[420px] scrollbar-thin transition-all duration-300 focus:ring-2 ${
                darkMode === "dark"
                  ? "bg-zinc-800 text-white scrollbar-thumb-zinc-600 focus:ring-cyan-500/50"
                  : "bg-gray-50 text-zinc-800 scrollbar-thumb-gray-300 focus:ring-cyan-500/50"
              }`}
            />

            <div className="flex items-center justify-between mt-3 gap-3 flex-wrap">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => {
                    setLargeDraft("")
                  }}
                  className={`px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all duration-300 hover:scale-105 cursor-pointer ${
                    darkMode === "dark" ? "bg-zinc-800 hover:bg-zinc-700" : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Clear
                </button>
                <div className={`text-xs sm:text-sm ${darkMode === "dark" ? "text-zinc-400" : "text-zinc-500"}`}>
                  {largeDraft.length}/{MAX_PROMPT_LENGTH}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={closeLargeEditor}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border text-xs sm:text-sm transition-all duration-300 hover:scale-105 cursor-pointer ${
                    darkMode === "dark" ? "border-zinc-700 hover:bg-zinc-800" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={sendFromLargeEditor}
                  disabled={largeDraft.trim().length === 0}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700 text-xs sm:text-sm transition-all duration-300 hover:scale-105 cursor-pointer ${largeDraft.trim().length === 0 ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default App
