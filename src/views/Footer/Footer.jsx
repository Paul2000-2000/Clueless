import React from 'react'

import footerStyle from './Footer.module.scss';

import footerlogo from '../../assets/footerLogo.png';

import { FaWhatsapp } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";





const Footer = () => {
  return (
    <div className={footerStyle.content}>
        <div className={footerStyle.contentLeft}>
            <img src={footerlogo} alt='logo' className={footerStyle.image}/>
            <h1 className={footerStyle.title}>
            Aligning your marketing, sales and customer service strategies
            </h1>
            <p className={footerStyle.secondTitle}>Navigate</p>
            <div className={footerStyle.secondItems}>
                <p className={footerStyle.item}>Home</p>
                <p className={footerStyle.item}>Services</p>
                <p className={footerStyle.item}>About</p>
                <p className={footerStyle.item}>Pricing</p>
                <p className={footerStyle.item}>Blogs</p>
                <p className={footerStyle.item}>Book a Free Consultation</p>
                <p className={footerStyle.item}>FAQ</p>
                <p className={footerStyle.item}>Clients</p>
            </div>
            <p className={footerStyle.secondTitle}>Services</p>
            <div className={footerStyle.secondItemsT}>
                <p className={footerStyle.item}>For Startups</p>
                <p className={footerStyle.item}>For Enterprises</p>
                <p className={footerStyle.item}>For Marketers</p>
                <p className={footerStyle.item}>For Custumer Service</p>
                <p className={footerStyle.item}>For Communicators</p>
                <p className={footerStyle.item}>For Investors</p>
            </div>
            <p className={footerStyle.secondTitle}>Sign up to let us be in 
                your inbox (once a month)?
            </p>
            <div style={{display:'flex' , flexDirection:'column', gap:'10-px'}}>
            <label className={footerStyle.label}>
                Email
            </label>
            <p className={footerStyle.response}>
                johndoe@email.com
            </p>
            </div>
            
            <button className={footerStyle.action}>
                Yes, I want to hear from The Clueless Company
            </button>
        </div>
        <div className={footerStyle.contentRight}>
            <h1 className={footerStyle.title}> Contact us</h1>
            <div className={footerStyle.adress}>
                <p className={footerStyle.adressItem}>2/1498 “Ishwar Krupa”, Popat Street, </p>
                <p className={footerStyle.adressItem}>Sagrampura, Surat - 395002 </p>
                <p className={footerStyle.adressItem}>Gujarat, India</p>
            </div>
            <p className={footerStyle.email}>
                we@theclueless.company
            </p>
            <p className={footerStyle.phone}>
                + 01- 12345-67891 | + 02 - 67891-12345 
            </p>
            <div className={footerStyle.socials}>
                <FaWhatsapp className={footerStyle.icon}/>
                <CiLinkedin className={footerStyle.icon}/>
                <FaFacebookF className={footerStyle.icon}/>
                <FaInstagram className={footerStyle.icon}/>
                <FaTwitter className={footerStyle.icon}/>
                <CiYoutube className={footerStyle.icon}/>
            </div>
        </div>
    </div>
  )
}

export default Footer
