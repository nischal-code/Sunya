import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Clients from './Pages/Clients'
import Services from './Pages/Services'
import Case_studies from './Pages/Case_studies'
import About from './Pages/About'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar'
import Bg from './Components/Bg'
import { Footer } from './Components/Footer'

export default function App() {
  return (
    <>
    <Navbar />
    <Bg />
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/clients' element={<Clients />}/>
      <Route path='/services' element={<Services />}/>
      <Route path='/case_studies' element={<Case_studies />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/blog' element={<Blog />}/>
      <Route path='/contact' element={<Contact />}/>
    </Routes>
    <Footer />
    </>
  )
}
