import React from 'react'

import processStyles from './Process.module.scss'

import { MdArrowForwardIos } from "react-icons/md";

const Process = () => {
  return (
    <div className={processStyles.content}>
        <h1 className={processStyles.title}>
            Investors invest, and The Clueless Company gives back.
        </h1>
        <h1 className={processStyles.title}>
            How?
        </h1>
        <p className={processStyles.message}>
            As an angel investor or venture capitalist, you want the startups 
            and companies you invest in to become successful. The Clueless Company
            enables investors to gain ROI without any capital expenditure.
        </p>
        <p className={processStyles.message}>
            We pose as a business mentor for startups; wherein we help our 
            investees achieve the goals you set forth through comprehensive 
            business development consulting and strategies.
        </p>
        <div className={processStyles.action}>
            <p className={processStyles.actionText}> Get More Details </p>
            <MdArrowForwardIos className={processStyles.icon}/>
        </div>
    </div>
  )
}

export default Process
