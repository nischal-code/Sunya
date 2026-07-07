import React, { useState } from 'react'
import MainBtn from './MainBtn'
import Phone, { DEFAULT_PHONE } from './Phone'
import ServiceTags from './ServicesTag';
import LeftForm from './LeftForm';
import axios from "axios"


export default function Form() {
    const [services, setServices] = useState([]);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [message, setMessage] = useState("");
    const [phone, setPhone] = useState(DEFAULT_PHONE);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = {
      fullName,
      email,
      phone: `${phone.country.dial}-${phone.number}`,
      company,
      services,
      message
    };
    axios.post("http://localhost:2300/feeding", formData).then((res) => 
      console.log(res.data)
  ).catch((err) =>
    console.error(err)
  );
}

  return (
    <div className='appear_scale md:appear_clip relative border border-gray-200 rounded-2xl sm:rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300 w-[92vw] md:w-[85vw] lg:w-[73.5vw] xl:w-[65vw] max-w-6xl mx-auto mt-8 md:mt-16 px-4 sm:px-6 md:px-8 lg:px-10 pt-6 md:pt-8 lg:pt-10 pb-4 lg:pb-6'>
  <div className='grid md:grid-cols-2 gap-6 lg:gap-10'>
        <LeftForm />

        <form onSubmit={handleSubmit}>
          <div className="relative w-full">
            <input
              type="text" id="fullName" required placeholder=" "
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 outline-none focus:border-[#000000]"
            />
            <label htmlFor="fullName" className="absolute cormorant left-0 top-3 text-gray-500 transition-all duration-200 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#000000] peer-valid:-top-3 peer-valid:text-sm peer-valid:text-[#000000]">
              Full Name*
            </label>
          </div>

          <div className='flex flex-col sm:flex-row gap-5 mt-4'>
            <div className="relative w-full">
              <input
                type="email" id="email" required placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 outline-none focus:border-[#000000]"
              />
              <label htmlFor="email" className="absolute cormorant left-0 top-3 text-gray-500 transition-all duration-200 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#000000] peer-valid:-top-3 peer-valid:text-sm peer-valid:text-[#000000]">
                Email*
              </label>
            </div>
            <div className="relative w-full">
              <input
                type="text" id="company" required placeholder=" "
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 outline-none focus:border-[#000000]"
              />
              <label htmlFor="company" className="absolute cormorant left-0 top-3 text-gray-500 transition-all duration-200 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#000000] peer-valid:-top-3 peer-valid:text-sm peer-valid:text-[#000000]">
                Company Name*
              </label>
            </div>
          </div>
          <div className='mt-4'>
            <Phone value={phone} onChange={setPhone} />
          </div>
          <div className='w-full flex flex-col mt-4'>
            <div>Services</div>
            <ServiceTags value={services} onChange={setServices} />
          </div>
          <div className="relative w-full mt-4">
              <input
                type="text" id="message" required placeholder=" "
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 outline-none focus:border-[#C48E2A]"
              />
              <label htmlFor="message" className="absolute left-0 top-3 text-gray-500 transition-all duration-200 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-[#000000] peer-valid:-top-3 peer-valid:text-sm peer-valid:text-[#000000] cormorant">
                Message*
              </label>
            </div>
          <button type="submit" className="mt-5 text-white px-3 bg-[#C48E2A] py-2 flex items-center gap-1.5 rounded-4xl border border-[#C48E2A] hover:text-[#C48E2A] hover:bg-white transition-all hover:cursor-pointer">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}