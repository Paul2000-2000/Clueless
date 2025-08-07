import React from 'react'

import blog1Image from '../../assets/blog1.png';
import blog2Image from '../../assets/blog2.png';
import blog3Image from '../../assets/blog3.png';

import { MdArrowForwardIos } from "react-icons/md";

import blogStyles from './Blog.module.scss';

const Blog = () => {
  return (
    <div className={blogStyles.content}>
      <h1 className={blogStyles.title}>
            Latest gossip from the humants at TCC
      </h1>
      <div className={blogStyles.list}>
            <div className={blogStyles.item}>
                    <img src={blog1Image} alt='blogimage' className={blogStyles.image}/>
                    <p className={blogStyles.date}>January 12, 2023</p>
                    <h4 className={blogStyles.itemTitle}>
                        79+ CX Stats to Drive Your Customer Experience Strategy 
                        in 2023
                    </h4>
                    <p className={blogStyles.description}>
                        For brands considering it as a strategy this year, check 
                        these customer experience statistics out.
                    </p>
            </div>
            <div className={blogStyles.item}>
                    <img src={blog2Image} alt='blogimage' className={blogStyles.image}/>
                    <p className={blogStyles.date}>January 5, 2023</p>
                    <h4 className={blogStyles.itemTitle}>
                    141+ Fascinating Sales Statistics You Can’t 
                    Ignore [Updated for 2023]
                    </h4>
                    <p className={blogStyles.description}>
                    This blog will take you through some fantastic sales statistics 
                    that will help you take string action.
                    </p>
            </div>
            <div className={blogStyles.item}>
                    <img src={blog3Image} alt='blogimage' className={blogStyles.image}/>
                    <p className={blogStyles.date}>January 3, 2023</p>
                    <h4 className={blogStyles.itemTitle}>
                        How Can Startup Founders Practice Ruthless Prioritization? 
                        [11 Steps Inside]
                    </h4>
                    <p className={blogStyles.description}>
                    The solution to a startup founder’s problem of being short on time, 
                    is ruthless prioritization. How to do it?
                    </p>
            </div>
      </div>
      <div className={blogStyles.action}>
            <p className={blogStyles.actionText}> Read all blogs </p>
            <MdArrowForwardIos className={blogStyles.icon}/>
        </div>
    </div>
  )
}

export default Blog
