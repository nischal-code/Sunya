import React from 'react'
import Location from '../Components/Location'
import Form from '../Components/Form'

export default function Contact() {
  return (
    <div>
    <div className='xl:mx-36 mt-16 pt-6'>
      <Location />
    </div>
    <div className='flex justify-center'>
      <Form />
    </div>
    </div>
  )
}
