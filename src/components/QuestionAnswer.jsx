import Answer from "./Answers"
const QuestionAnswer = ({ item, index }) => {
  return (
    <>
      <div key={index + Math.random()} className={item.type == "q" ? "flex justify-end mb-4" : "mb-6"}>
        {item.type == "q" ? (
          <div
            key={index + Math.random()}
            className="text-right p-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl rounded-br-md max-w-xs shadow-lg transform transition-all duration-200 hover:scale-[1.02]"
          >
            <Answer ans={item.text} totalResult={1} index={index} type={item.type} />
          </div>
        ) : (
          item.text.map((ansItem, ansIndex) => (
            <div
              key={ansIndex + Math.random()}
              className="text-left p-4 bg-white/95 dark:bg-zinc-800/95 backdrop-blur-sm rounded-2xl rounded-tl-md shadow-lg border border-gray-200/50 dark:border-zinc-600/50 mb-3 transform transition-all duration-200 hover:shadow-xl hover:scale-[1.01]"
            >
              <Answer ans={ansItem} totalResult={item.length} type={item.type} index={ansIndex} />
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default QuestionAnswer
