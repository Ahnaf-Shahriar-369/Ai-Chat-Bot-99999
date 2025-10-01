"use client"

import { useEffect, useState } from "react"
import { checkHeading, replaceHeadingStarts } from "../helper"
import ReactMarkdown from "react-markdown"

const Answer = ({ ans, totalResult, index, type, darkMode }) => {
  const [heading, setHeading] = useState(false)
  const [answer, setAnswer] = useState(ans)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (checkHeading(ans)) {
      setHeading(true)
      setAnswer(replaceHeadingStarts(ans))
    }
  }, [])

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const renderer = {
    code({ inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "")
      const codeString = String(children).replace(/\n$/, "")

      return !inline && match ? (
        <div className="my-4 rounded-lg overflow-hidden group relative">
          <div
            className={`px-4 py-2 text-xs font-mono border-b flex items-center justify-between ${
              darkMode === "dark"
                ? "bg-zinc-800 text-zinc-400 border-zinc-700"
                : "bg-gray-800 text-gray-400 border-gray-700"
            }`}
          >
            <span>{match[1]}</span>
            <button
              onClick={() => copyToClipboard(codeString)}
              className={`px-2 py-1 rounded text-xs transition-all duration-300 hover:scale-105 cursor-pointer opacity-0 group-hover:opacity-100 ${
                copied ? "bg-green-600 text-white" : "bg-zinc-700 hover:bg-zinc-600 text-zinc-300"
              }`}
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className={`p-4 overflow-x-auto ${darkMode === "dark" ? "bg-zinc-900" : "bg-gray-900"}`}>
            <code className="text-sm text-zinc-100 font-mono">{codeString}</code>
          </pre>
        </div>
      ) : (
        <code
          {...props}
          className={`px-1.5 py-0.5 rounded text-sm font-mono transition-colors duration-200 ${
            darkMode === "dark" ? "bg-zinc-800 text-cyan-400" : "bg-gray-200 text-cyan-600"
          }`}
        >
          {children}
        </code>
      )
    },
  }

  return (
    <>
      {index == 0 && totalResult > 1 ? (
        <span
          className={`text-base sm:text-lg font-semibold block ${darkMode === "dark" ? "text-white" : "text-zinc-800"}`}
        >
          {answer}
        </span>
      ) : heading ? (
        <span
          className={`text-sm sm:text-base font-medium block ${darkMode === "dark" ? "text-white" : "text-zinc-800"}`}
        >
          {answer}
        </span>
      ) : (
        <span className={type == "q" ? "text-sm sm:text-base" : "text-xs sm:text-sm"}>
          <ReactMarkdown components={renderer}>{answer}</ReactMarkdown>
        </span>
      )}
    </>
  )
}

export default Answer
