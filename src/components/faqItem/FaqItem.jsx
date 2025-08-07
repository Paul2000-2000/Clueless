import React from 'react'

import { useState } from 'react';

import { IoIosArrowDown } from "react-icons/io";
import { BsArrowUp } from "react-icons/bs";


import faqItemStyles from './FaqItem.module.scss';


const FaqItem = () => {


    const [active , setIsActive] = useState(false);


  return (
    <div className={faqItemStyles.item}>

            {
                active ? 
                <div className={faqItemStyles.active}>
                    <div className={faqItemStyles.questionDiv}>
                    <p className={faqItemStyles.question}>
                         What kind of experience do you carry at The Clueless Company?
                    </p>
                        <BsArrowUp className={faqItemStyles.icon} onClick={() => setIsActive(!active)}/>
                    </div>
                    <p className={faqItemStyles.response}>
                    The Clueless Company provides marketing and sales consulting for startups 
                    along with setting up the entire customer engagement journey, right from the start.
                    </p>
                </div>

                :

                
                <div className={faqItemStyles.inactive}>
                    <p className={faqItemStyles.question}>
                         What kind of experience do you carry at The Clueless Company?
                    </p>
                    <IoIosArrowDown className={faqItemStyles.icon} onClick={() => setIsActive(!active)}/>
                </div>
            }

                
    </div>
  )
}

export default FaqItem
