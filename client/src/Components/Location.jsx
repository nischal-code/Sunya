import React from 'react'
import { map } from '../assets/assets'

export default function Location() {
  return (
    <div className='flex justify-center '>
      <img src={map.img} className='rounded-2xl overflow-hidden' alt="" />
    </div>
  )
}
