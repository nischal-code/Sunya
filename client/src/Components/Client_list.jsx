import React from 'react'
import { c_List } from '../assets/assets'

export default function Client_list() {
  return (
    <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-8'>
        {
            c_List.map((e,index)=>{
                return <div key={index} className="appear_scale group relative w-64 h-40 rounded-2xl overflow-hidden"><img src={e} alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-black opacity-60 hover:cursor-pointer transition-opacity duration-500 group-hover:opacity-0"></div>
</div>
            })
        }
    </div>
  )
}
