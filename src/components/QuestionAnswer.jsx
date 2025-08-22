import Answer from './Answers';
const QuestionAnswer=({item,index})=>{
    return(
        <>
            <div key={index + Math.random()} className={item.type == 'q' ? 'flex justify-end mb-4' : 'mb-6'}>
                    {
                      item.type == 'q' ?
                        <li key={index + Math.random()}
                          className='text-right p-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl rounded-br-md max-w-xs shadow-lg'
                        ><Answer ans={item.text} totalResult={1} index={index} type={item.type} /></li>
                        : item.text.map((ansItem, ansIndex) => (
                          <li key={ansIndex + Math.random()} className='text-left p-4 bg-white/80 dark:bg-zinc-700/80 backdrop-blur-sm rounded-2xl rounded-tl-md shadow-lg border border-gray-200 dark:border-zinc-600'><Answer ans={ansItem} totalResult={item.length} type={item.type} index={ansIndex} /></li>

                        ))
                    }
                  </div>
        </>
    )
}

export default QuestionAnswer;