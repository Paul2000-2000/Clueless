import React from 'react'

import aboutStyles from './About.module.scss'

const About = () => {
  return (
    <div className={aboutStyles.content}>
        <h1 className={aboutStyles.title}>
            About The Clueless Company
        </h1>
        <p className={aboutStyles.message}>
        A majority of startups and companies out there are built on 
        single-dimensional expertise. But, for a business to succeed, 
        you need to take a multi-disciplinary approach. As a business 
        consulting firm, The Clueless Company helps you take that approach 
        in order to align your marketing, sales and customer service strategies
         for optimum yields and brand awareness.
        </p>
    </div>
  )
}

export default About
