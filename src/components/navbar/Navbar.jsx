import React from 'react'

import { useState } from 'react';

import navbarStyles from './Navbar.module.scss';

import Logo from '../../assets/Logo.png';

import { FaAngleDown } from "react-icons/fa6";
import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";



const Navbar = () => {

    const [ active, setIsActive] = useState(false);


  return (
    <div className={`${navbarStyles.content} ${active ? navbarStyles.noPadding : ''}`}>
        <img src={Logo} alt='Logo' className={navbarStyles.logo}/>
        <ul className={navbarStyles.list}>
            <li className={navbarStyles.item}>
                Home
            </li>
            <div className={navbarStyles.itemM}>
                <p>Services</p>
                <FaAngleDown className={navbarStyles.icon}/>
            </div>
            <li className={navbarStyles.item}>
                Pricing
            </li>
            <div className={navbarStyles.itemM}>
                <p>Company</p>
                <FaAngleDown className={navbarStyles.icon}/>
            </div>
            <button className={navbarStyles.action}>
                 Book a Free Consultation
            </button>
        </ul>
        <IoIosMenu className={navbarStyles.iconResp} onClick={() => setIsActive(!active)}/>
        {
            active ?
             <div className={navbarStyles.listResp}> 
                <IoMdClose className={navbarStyles.close} onClick={() => setIsActive(!active)}/>
                <div className={navbarStyles.listRespItem}> Home </div>
                <div className={navbarStyles.listRespItem}> Services </div>
                <div className={navbarStyles.listRespItem}> Pricing </div>
                <div className={navbarStyles.listRespItem}> Company </div>
                <button className={navbarStyles.actionResp}>
                    Book a Free Consultation
                </button>
             </div>
            :null
        }
    </div>
  )
}

export default Navbar
