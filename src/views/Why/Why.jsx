import React from 'react'

import WhyImage from '../../assets/why.png';

import { MdArrowForwardIos } from "react-icons/md";

import whyStyles from './Why.module.scss';

const Why = () => {
  return (
    <div className={whyStyles.content}>
        <img className={whyStyles.image} src={WhyImage} alt='why'/> 
        <div className={whyStyles.text}>
            <h1 className={whyStyles.title}>
                Why The Clueless Company?
            </h1>
            <p className={whyStyles.message}>
            We know how businesses, startups and enterprises work. We have seen 
            businesses grow and fail for several reasons, and our objective is 
            to ensure that you meet your goals for growth.
            </p>
            <p className={whyStyles.message}>
            Here’s why you should pick The Clueless Company over other 
            marketing agencies or sales consultant companies:
            </p>
            <ul className={whyStyles.list}>
                <li className={whyStyles.item}>To grow your business</li>
                <li className={whyStyles.item}>To achieve transparency at your organization</li>
                <li className={whyStyles.item}>For happier, hence successful teams</li>
                <li className={whyStyles.item}>For customer stickiness</li>
                <li className={whyStyles.item}>For team and your own growth</li>
                <li className={whyStyles.item}>To fulfill your dream of a successful business</li>
            </ul>
            <div className={whyStyles.action}>
                <p className={whyStyles.actionText}> Know more about TCC </p>
                <MdArrowForwardIos className={whyStyles.icon}/>
            </div>
        </div>
    </div>
  )
}

export default Why
