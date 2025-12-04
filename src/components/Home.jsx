import React from 'react'
import ChatPanel from './ChatPanel'
import ChatWindow from './ChatWindow'

function Home() {
  return (
    <main className='w-screen h-screen flex flex-col'>
    {/* Green header bar */}
  
    
    {/* Main chat area */}
    <div className='flex flex-1 overflow-hidden'>
      {/* ChatPanel - fixed width */}
      <div className='w-[30vw]  border-r border-gray-200 h-full overflow-hidden'>
        <ChatPanel />
      </div>
      
      {/* ChatWindow - flexible remaining space */}
      <div className='flex-1 h-full overflow-hidden'>
        <ChatWindow />
      </div>
    </div>
  </main>)

}

export default Home

