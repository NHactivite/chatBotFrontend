import InputBox from '@/container/InputBox'
import MsgBox from '@/container/MsgBox'
import Sidebar from '@/container/sidebar'

import React from 'react'

const page = () => {
  return (
   <main className="flex flex-col h-screen bg-gray-700">

<section className="flex flex-col lg:flex-row w-full min-h-screen">
  <div className="w-full lg:w-[280px] mt-5">
    <Sidebar />
  </div>
  <div className="flex-1 flex flex-col justify-between items-center p-4 gap-6">
    <MsgBox />
    <InputBox />
  </div>
</section>
  
</main>
  )
}

export default page