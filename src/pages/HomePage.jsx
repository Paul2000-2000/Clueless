import React from 'react'

import Navbar from '../components/navbar/Navbar'
import Hero from '../views/Hero/Hero'
import About from '../views/About/About'
import Options from '../views/Options/Options'
import Trusted from '../views/Trusted/Trusted'
import Process from '../views/Process/Process'
import Why from '../views/Why/Why'
import Blog from '../views/Blog/Blog'
import Faq from '../views/Faq/Faq'
import Book from '../views/Book/Book'
import Footer from '../views/Footer/Footer'

const HomePage = () => {
  return (
    <div>
        
        <Navbar/>
        <Hero/>
        <About/>
        <Options/>
        <Trusted/>
        <Process/>
        <Why/>
        <Blog/>
        <Faq/>
        <Book/>
        <Footer/>

    </div>
  )
}

export default HomePage
