import React from 'react'
import { cards } from '../assets/assets'
import StartProjectBtn from './StartProjectBtn'


export default function CardGrid() {
  return (
  <div className="w-[90%] md:w-[85%] lg:w-[80%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 mt-8 lg:mt-14">
  <div>
    <div className='text-3xl lg:text-4xl font-semibold tracking-wide'>Clients</div>
    <div className='mt-6'>
      <div><img src={cards[0].image}  alt="" className='w-full' /></div>
      <div className='mt-3'><p className='font-medium text-2xl lg:text-3xl tracking-widest '>{cards[0].title}</p></div>
      <div className='mt-3'><p className='lg:text-lg'>{cards[0].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn nav="services" content="Explore More" />
      </div>
    </div>
  </div>
  <div>
    <div>
    <div className=''>
      <div><img src={cards[1].image}  alt="" className='w-full' /></div>
      <div className='mt-3'><p className='font-medium text-2xl lg:text-3xl tracking-widest '>{cards[1].title}</p></div>
      <div className='mt-3'><p className='lg:text-lg'>{cards[1].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn nav="services" content="Explore More" />
      </div>
    </div>
    </div>
    <div>
    <div className='mt-6'>
      <div><img src={cards[2].image}  alt="" className='w-full' /></div>
      <div className='mt-3'><p className='font-medium text-2xl lg:text-3xl tracking-widest '>{cards[2].title}</p></div>
      <div className='mt-3'><p className='lg:text-lg'>{cards[2].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn nav="services" content="Explore More" />
      </div>
    </div>
    </div>
  </div>

  </div>
  )
}