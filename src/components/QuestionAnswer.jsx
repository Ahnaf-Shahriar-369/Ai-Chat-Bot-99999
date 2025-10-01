import Answer from "./Answers"

const QuestionAnswer = ({ item, index, darkMode }) => {
  return (
    <>
      <div key={index + Math.random()} className={item.type == "q" ? "flex justify-end mb-3 sm:mb-4" : "mb-4 sm:mb-6"}>
        {item.type == "q" ? (
          <div
            key={index + Math.random()}
            className={`text-right p-3 sm:p-4 rounded-2xl rounded-br-md max-w-[85%] sm:max-w-xs shadow-lg transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default ${
              darkMode === "dark"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600"
                : "bg-gradient-to-r from-cyan-500 to-blue-500"
            } text-white`}
          >
            <Answer ans={item.text} totalResult={1} index={index} type={item.type} darkMode={darkMode} />
          </div>
        ) : (
          item.text.map((ansItem, ansIndex) => (
            <div
              key={ansIndex + Math.random()}
              className={`text-left p-3 sm:p-4 backdrop-blur-sm rounded-2xl rounded-tl-md shadow-lg border mb-2 sm:mb-3 transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.01] hover:-translate-y-1 cursor-default ${
                darkMode === "dark" ? "bg-zinc-900/95 border-zinc-700/50" : "bg-white/95 border-gray-200/50"
              }`}
            >
              <Answer ans={ansItem} totalResult={item.length} type={item.type} index={ansIndex} darkMode={darkMode} />
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default QuestionAnswer
