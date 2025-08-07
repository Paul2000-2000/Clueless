import React from 'react'

import FaqItem from '../../components/faqItem/faqItem';

import { MdArrowForwardIos } from "react-icons/md";

import faqStyles from './Faq.module.scss';

const Faq = () => {
  return (
    <div className={faqStyles.content}>
        <h1 className={faqStyles.title}>
            Frequently Asked Questions
        </h1>
        <p className={faqStyles.message}>
            We figure you might have some questions about what we do and how.
             Check out our FAQ to get all the answers.
        </p>
        <div className={faqStyles.list}>
            <FaqItem/>
            <FaqItem/>
            <FaqItem/>
            <FaqItem/>
            <FaqItem/>
            <FaqItem/>
        </div>
        <div className={faqStyles.action}>
            <p className={faqStyles.actionText}> Read more FAQs </p>
            <MdArrowForwardIos className={faqStyles.icon}/>
        </div>
    </div>
  )
}

export default Faq
