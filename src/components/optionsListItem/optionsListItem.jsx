import React from 'react'

import itemListStyle from './optionsListItem.module.scss';

import { CiHeadphones } from "react-icons/ci";

const optionsListItem = () => {
  return (
    <div className={itemListStyle.content}>
        <CiHeadphones className={itemListStyle.icon}/>
        <h2 className={itemListStyle.title}>
            Customer Service Consulting
        </h2>
        <p className={itemListStyle.description}>
            We are your mentors for customer engagement strategies; ensuring that
             your customers get a memorable experience with the brand.
        </p>
    </div>
  )
}

export default optionsListItem
