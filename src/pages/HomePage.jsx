import React from 'react'

import Navbar from '../components/navbar/Navbar'
import Hero from '../views/Hero/Hero'
import About from '../views/About/About'
import Options from '../views/Options/Options'
import Trusted from '../views/Trusted/Trusted'
import Process from '../views/Process/Process'
import Why from '../views/Why/Why'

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

    </div>
  )
}

export default HomePage
