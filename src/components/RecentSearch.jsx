function RecentSearch({recentHistory, setRecentHistory,setSelectedHistory}) {

    const clearHistory = () => {
        localStorage.clear();
        setRecentHistory([])
      }

    const clearSelectedHistory=(selectedItem)=>{
        let history = JSON.parse(localStorage.getItem('history'));
        console.log(history);
       history= history.filter((item)=>{
           if(item!=selectedItem){
            return item
           }
        })
        setRecentHistory(history)
        localStorage.setItem('history',JSON.stringify(history));
        console.log(history);
        
    }

    return (
        <>
            <div className='col-span-1 dark:bg-zinc-800/90 bg-white/90 backdrop-blur-sm border-r border-gray-200 dark:border-zinc-700 pt-6 shadow-lg'>
                <h1 className='text-xl dark:text-white text-zinc-800 flex text-center justify-center items-center gap-2 px-4 mb-4'>
                    <span className='font-semibold'>Recent Search</span>
                    <button onClick={clearHistory} className='cursor-pointer p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group'>
                        <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="currentColor" className='text-gray-500 group-hover:text-red-500 transition-colors'>
                            <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
                        </svg>
                    </button>
                </h1>
                <ul className='text-left overflow-auto mt-2 px-2'>
                    {
                        recentHistory && recentHistory.map((item, index) => (
                            <div key={index} className="flex justify-between items-center py-2 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-700/50 transition-colors group">
                                <li onClick={() => setSelectedHistory(item)} className='w-full text-left truncate dark:text-zinc-300 text-zinc-700 cursor-pointer group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors text-sm' >{item}</li>
                                <button onClick={()=>clearSelectedHistory(item)} className='cursor-pointer p-1 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors opacity-0 group-hover:opacity-100'>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor" className='text-gray-400 hover:text-red-500 transition-colors'>
                                        <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
                                    </svg>
                                </button>
                            </div>
                        ))
                    }
                </ul>
            </div>
        </>
    )

}

export default RecentSearch