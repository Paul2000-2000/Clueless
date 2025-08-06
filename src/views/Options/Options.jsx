import React from 'react'

import OptionsListItem from '../../components/optionsListItem/optionsListItem';

import { MdArrowForwardIos } from "react-icons/md";

import optionsStyles from './Options.module.scss';



const Options = () => {
  return (
    <div className={optionsStyles.content}>
        <h1 className={optionsStyles.title}>
            Where can we help you?
        </h1>
        <p className={optionsStyles.message}>
        From marketing, sales, customer engagement and the corresponding 
        operations, we provide end-to-end growth consulting for startups and 
        established businesses.
        </p>
        <div className={optionsStyles.list}>
            <OptionsListItem/>
            <OptionsListItem/>
            <OptionsListItem/>
            <OptionsListItem/>
            <OptionsListItem/>
            <OptionsListItem/>
        </div>
        <div className={optionsStyles.action}>
            <p className={optionsStyles.actionText}> More Services </p>
            <MdArrowForwardIos className={optionsStyles.icon}/>
        </div>
    </div>
  )
}

export default Options
