import React from 'react'
import ServiceCard from './ServiceCard'
import { caseList } from '../assets/assets'
import CaseCard from './CaseCard'

export default function ServiceComponent() {
  return (
    <>
      <div className="mt-14 lg:mt-20 flex flex-col items-center px-4 sm:px-6 lg:px-12 xl:px-24 2xl:px-32">
        <div className="w-full max-w-344 ">
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold outlined-text uppercase tracking-widest text-center">
            Case Studies
          </div>
          <div className='max-w-160 md:mt-16'>
            <div><p className='font-medium text-3xl'>Turning Creative Ideas into Measurable Results</p></div>
            <div><p className='mt-2 text-xl text-gray-500'>Every project tells a story of collaboration, creativity, and growth. Explore how we've helped brands through video production, social media management, digital marketing, content creation, and post-production to achieve meaningful business results.</p></div>
          </div>
          <CaseCard />
        </div>
      </div>
    </>
  )
}