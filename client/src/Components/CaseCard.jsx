import React from 'react'
import { caseList } from '../assets/assets'

export default function CaseCard() {
  return (
    <div className='flex flex-col rounded-2xl overflow-hidden gap-6 px-4 sm:px-6 md:px-0'>
      {caseList.map((e, key) => {
        const isOdd = e.id % 2 === 1

        return (
          <div
            key={key}
            className={`w-full flex flex-col ${
              isOdd ? 'md:flex-row' : 'md:flex-row-reverse'
            } gap-4 rounded-2xl md:rounded-3xl shadow-lg border border-black/75 overflow-hidden`}
          >
            {/* Image */}
            <div className='w-full md:w-1/2'>
              <img
                src={e.Case}
                className='w-full h-48 sm:h-64 md:h-full object-cover'
                alt={e.name}
              />
            </div>

            {/* Content */}
            <div className='w-full md:w-1/2 flex flex-col p-4 sm:p-5 md:pl-8 md:pr-8'>
              <img src={e.creator} width={100} className='w-20 sm:w-24 md:w-[100px] mb-3' alt="" />

              <p className='text-lg sm:text-xl font-medium'>{e.name}</p>

              <div className='flex flex-wrap gap-2 sm:gap-3 mt-2'>
                {e.work.map((e2, k2) => (
                  <div
                    key={k2}
                    className='border border-[#C48E2A] text-[#C48E2A] px-2 text-xs sm:text-sm py-1 rounded-2xl'
                  >
                    {e2}
                  </div>
                ))}
              </div>

              <p className='mt-3 text-sm sm:text-base text-black/80'>{e.desc}</p>

              <div className='flex flex-wrap sm:flex-nowrap justify-between gap-4 mt-4'>
                {e.title.map((e3, k3) => (
                  <div className='border-l-4 border-black' key={k3}>
                    <div className='ml-3'>
                      <div className='font-semibold text-sm sm:text-base'>{e3[0]}</div>
                      <div className='text-xs sm:text-sm text-black/70'>{e3[1]}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className='self-center mt-5 w-[80%] h-[2px] bg-amber-900' />
            </div>
          </div>
        )
      })}
    </div>
  )
}