import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

export default function StartProjectBtn(props) {
  const navigate = useNavigate()
  return (
    <div onClick={()=>navigate('/contact')} className='hover:cursor-pointer text-white px-3 bg-[#C48E2A] py-2 flex items-center gap-1.5 rounded-4xl'>
      <button>{props.content}</button>
      <div className='bg-white p-0.5 rounded-full rotate-315'>
        <img src={assets.right} width={20} alt="" />
      </div>
    </div>
  )
}
