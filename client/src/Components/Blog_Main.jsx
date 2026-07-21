import React from 'react'
import { motion } from 'framer-motion'
import Head from './Head'
import { blog, main } from '../assets/assets'
import { Calendar, Video } from 'lucide-react'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 }
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Blog_Main() {
    const base = {
        head:"Why Every Modern Brand Needs High-Quality Video Content",
        desc:"In today's digital world, attention spans are shorter than ever. Whether someone is scrolling through social media, visiting your website, or watching YouTube, video is the fastest way to capture attention and communicate your message.",
    }
  return (
    <div className='w-[80%] mx-auto'>
      <div className='mt-20'><Head head="Blog" /></div>
      <motion.div
        className='flex gap-10 mt-10'
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={fadeUp}>
          <img src={main.BlogMain} alt="" />
        </motion.div>
        <div>
            <motion.div variants={fadeUp} className='flex gap-4 items-center justify-center'>
                <div className='flex'><Calendar />
                <div>2026/07/08</div></div>
                <div className='flex'><Video /><div>Video Production</div></div>
            </motion.div>
            <div className='mt-4'>
                <motion.div variants={fadeUp} className='text-3xl'>{base.head}</motion.div>
            <motion.div variants={fadeUp} className='w-150 mt-4 text-gray-500 text-sm'><p>{base.desc}</p></motion.div>
            </div>
        </div>
      </motion.div>
      <div><div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-10'>
  {blog.map((item, i) => (
    <div key={i}>
      <img src={item.img} alt={item.head} className='w-full h-56 object-cover rounded-md' />
      <h3 className='mt-4 text-lg font-semibold'>{item.head}</h3>
      <p className='mt-2 text-sm text-gray-500'>{item.desc}</p>
    </div>
  ))}
</div></div>
    </div>
  )
}