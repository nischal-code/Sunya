import React from 'react'
import Form from '../Components/Form'
import ServiceComponent from '../Components/ServiceComponent'

export default function Services() {
  return (
    <>
    <div className='flex flex-col justify-center'>
      <ServiceComponent />
    </div>
    <div>
      <Form />
    </div>
    </>
  )
}
