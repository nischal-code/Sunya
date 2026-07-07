import React from 'react'
import { Service } from '../assets/assets'

export default function ServiceCard() {
  return (
    <div className="w-full  flex gap-6 lg:gap-8 flex-wrap justify-center">
  {Service.map((e, i) => (
    <div
      key={i}
      className="appear_scale w-70 bg-white rounded-xl shadow-md p-5 lg:p-6 hover:shadow-xl transition duration-300 hover:cursor-pointer"
    >
      <img
        src={e.service}
        alt={e.heading}
        className="w-8 h-8 object-contain mb-4"
      />
      <h1 className="text-lg font-semibold mb-2">{e.heading}</h1>
      <p className="text-gray-600 lg:text-sm">{e.content}</p>
    </div>
  ))}
</div>
  )
}