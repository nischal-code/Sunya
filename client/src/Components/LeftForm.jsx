import React from 'react'
import MainBtn from './MainBtn'

export default function LeftForm() {
  return (
    <div className='flex flex-col gap-10'>
          <div className='flex flex-col'>
            <p className='text-4xl tracking-wide'>Turning</p>
            <p className='text-4xl tracking-wide'>Ideas Into Impact.</p>
          </div>
          <div className='flex flex-col gap-6'>
            <div><p>Creating websites that convert, videos that inspire, and marketing campaigns that drive growth.</p></div>
            <div className='flex'><MainBtn content="Call" /></div>
          </div>
          <div className='lg:mt-32 md:absolute md:bottom-5'><p>Sunyacreatives@gmail.com</p></div>
        </div>
  )
}
