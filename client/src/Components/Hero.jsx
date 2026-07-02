import React from 'react'
import StartProjectBtn from './StartProjectBtn'
import { clogo, details } from '../assets/assets';
import CardGrid from './CardGrid';


export default function Hero() {
  let c_array = clogo;
  return (
    <div className='w-[90vw] flex justify-center flex-col self-center mt-26 z-10'>
      <div id="main" className='sora font-bold text-7xl w-[80vw] tracking-[4px] md:text-center self-center'>
        <div>Creative Strategies. Powerful Content. Real <span className='text-[#C48E2A]'>Growth.</span></div>
      </div>
      <div className='self-center w-[60%] text-center mt-10 text-[1.3rem] text-[#595959]'>From Nepal to the world • we design digital presence, produce cinematic video, and manage social growth for businesses that mean business.</div>
      <div className='flex self-center mt-8'>
        <StartProjectBtn content="Start Project"/>
      </div>
      <div className='flex items-center self-center mt-10 gap-5'>
        <div className='py-px w-50 bg-linear-to-l from-black to-transparent rounded-2xl'>
      </div>
      <div>Loved by 100+ big and small brands arounds the world.</div>
      <div className='py-px w-50 bg-linear-to-r from-black to-transparent rounded-2xl'>
      </div>
      </div>
      <div className='flex gap-6 mt-6 flex-wrap justify-center self-center'>
        {
  clogo.map((logo, index) => {
    return (
      <div key={index} className='flex rounded-full border hover:cursor-pointer overflow-hidden items-center bg-white'>
        <img src={logo} width={200} height={200} alt="" />
      </div>
    );
  })
}
      </div>
      <div className='w-[80%] mt-24 self-center grid grid-cols-1 md:grid-cols-3 gap-4'>
      {
        details.map((element,index)=>{
          
          for(let i=0;i<element.length;i++){
            return (
              <div key={index} className='flex flex-col bg-[#F7F7F7] items-center rounded-2xl p-5'>
        <div className='w-25 h-25 rounded-full overflow-hidden border border-b-black'>
        <img src={element[0]} width={100} height={100} alt=""/>
      </div>
      <div>
        <p>
          {element[1]}
        </p>
      </div>
      <div>
          <p className='text-center'>
            {element[2]}
          </p>
        </div>
      </div> 
            )
          }
        })
      }
      </div>
      <div className='flex justify-center'>
        <CardGrid />
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-2 w-[80%] self-center gap-10 mt-10 py-24'>
        <div className='flex items-center'><p className='text-4xl tracking-wide'>Let's take your brand further. </p></div>
        <div className='flex flex-col'><p className='text-2xl text-[#595959]'>We help ambitious brands grow through creative design, innovative technology, and impactful digital experiences.</p><div className='flex mt-5'><StartProjectBtn content="Explore More" /></div></div>
      </div>
    </div>
  )
}
