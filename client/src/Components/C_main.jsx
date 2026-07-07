import React from 'react'
import StartProjectBtn from './StartProjectBtn'
import Client_list from './Client_list'

export default function C_main() {
  return (
    <>
    <div className='w-[80%] self-center'>
        <div className=' mt-14 self-center text-center'>
      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold outlined-text uppercase tracking-widest text-center">
  Clients
</div>
    </div>
      <div className='ml-8 mt-8 z-10 '>
        <p className='text-4xl font-semibold uppercase'>Our Happy Clients</p>
        <div className="max-w-xl w-full px-4 sm:px-6 lg:px-0">
  <p className="mt-8 text-sm sm:text-base lg:text-lg leading-7 text-gray-600">
    At Zinc, we take great pride in helping our clients achieve their goals and
    reach new heights of success. We believe that our clients’ success is our
    success, and nothing makes us happier than seeing our clients grow and
    thrive with the help of our solutions.
  </p>

  <p className="mt-6 sm:mt-8 text-sm sm:text-base lg:text-lg leading-7 text-gray-600">
    Over the years, we have worked with a diverse range of clients from various
    industries, including startups, small businesses, and large corporations.
    We are honored to have helped them achieve significant improvements through
    our data-driven and innovative marketing strategies.
  </p>
</div>
      <div className='flex mt-7'><StartProjectBtn nav="services" content="Services"  /></div>
      </div>
      <div className='w-full flex flex-col items-center mt-16'>
        <div className='text-4xl font-semibold'>Our Clients</div>
        <Client_list />
      </div>
    </div>
    </>
  )
}
