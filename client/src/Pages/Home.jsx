import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'

export default function Home() {
  return (
    <div>
<div className='w-screen h-screen top-0 absolute z-0 flex justify-center items-center '>
         <div className='p-50 bg-[#ffff1f] blur-3xl opacity-30 rounded-full'>
         </div>
      </div>
    <div className='relative w-full flex flex-col justify-center z-10'>
      <Hero />
    </div>
    </div>
  )
}
