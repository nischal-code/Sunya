import React from 'react'
import { FaPhone } from "react-icons/fa";



export default function MainBtn(props) {
    
  return (
  <div onClick={()=>navigate('/contact')} className='text-white px-3 bg-[#C48E2A] py-2 flex items-center gap-1.5 rounded-4xl'>
            <button>{props.content}</button>
            <div className=' p-0.5 rotate-90'>
                <FaPhone />
            </div>
    </div>
  )
}
