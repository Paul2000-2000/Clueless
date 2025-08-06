import React from 'react'

import trustedStyles from './Trusted.module.scss';

import CompanyOne from '../../assets/cmp1.png';
import CompanyTwo from '../../assets/cmp2.png';
import CompanyThree from '../../assets/cmp3.png';


const Trusted = () => {
  return (
    <div className={trustedStyles.content}>
        <h1 className={trustedStyles.title}>
            Trusted by various businesses like yours
        </h1>
        <div className={trustedStyles.list}>
            <img src={CompanyOne} className={trustedStyles.image} alt='cmp1'/>
            <img src={CompanyTwo} className={trustedStyles.image} alt='cmp2'/>
            <img src={CompanyThree} className={trustedStyles.image} alt='cmp3'/>
        </div>
      
    </div>
  )
}

export default Trusted
