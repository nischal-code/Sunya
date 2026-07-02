import React from 'react'
import { cards } from '../assets/assets'
import StartProjectBtn from './StartProjectBtn'


export default function CardGrid() {
  return (
  <div className="w-[80%] grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
  <div>
    <div className='text-3xl font-semibold tracking-wide'>Clients</div>
    <div className='mt-6'>
      <div><img src={cards[0].image}  alt="" /></div>
      <div className='mt-3'><p className='font-medium text-2xl tracking-widest '>{cards[0].title}</p></div>
      <div className='mt-3'><p>{cards[0].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn content="Explore More" />
      </div>
    </div>
  </div>
  <div>
    <div>
    <div className=''>
      <div><img src={cards[1].image}  alt="" /></div>
      <div className='mt-3'><p className='font-medium text-2xl tracking-widest '>{cards[1].title}</p></div>
      <div className='mt-3'><p>{cards[1].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn content="Explore More" />
      </div>
    </div>
    </div>
    <div>
    <div className='mt-6'>
      <div><img src={cards[2].image}  alt="" /></div>
      <div className='mt-3'><p className='font-medium text-2xl tracking-widest '>{cards[2].title}</p></div>
      <div className='mt-3'><p>{cards[2].description}</p></div>
      <div className='flex mt-4'>
      <StartProjectBtn content="Explore More" />
      </div>
    </div>
    </div>
  </div>

  </div>
  )
}
