import React from 'react'

import heroStyles from './Hero.module.scss'

const Hero = () => {
  return (
    <div className={heroStyles.content}>
        <h1 className={heroStyles.title}>
            Business Consultation that redefines <span className={heroStyles.sp}>Marketing</span>
        </h1>
        <p className={heroStyles.message}>
            The Clueless Company goes beyond the conventional methods of 
            consulting, and provedes actionable mentoring and strategies
            to the clueless entrepreneurs.
        </p>
        <button className={heroStyles.action}>
            Book a Free Consultation
        </button>
    </div>
  )
}

export default Hero
