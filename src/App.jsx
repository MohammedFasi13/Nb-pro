import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from '../Component/Navbar.jsx'
import LandingPage from '../Component/LandingPage.jsx'
import Digency from '../Component/Digency.jsx'
import Divider from '../Component/Divider.jsx'
import Aboutus from '../Component/Aboutus.jsx'
import Testimonial from '../Component/Testimonial.jsx'
import Gallery4 from '../Component/Gallery4.jsx'
import Footer from '../Component/Footer.jsx'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <LandingPage/>
    <Digency/>  
    <Divider/> 
    <Aboutus/>
    <Testimonial/>
    <Gallery4/>
    <Footer/>
    </>
  )
}

export default App
