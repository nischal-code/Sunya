import React from 'react'

export default function Head(props) {
  return (
    <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold outlined-text uppercase tracking-widest text-center">
  {props.head}
</div>
  )
}
