import React from 'react'

import bookImage from '../../assets/book.png';

import bookStyles from './Book.module.scss'



const Book = () => {
  return (
    <div className={bookStyles.content}>
        <img src={bookImage} alt='book' className={bookStyles.image}/>
        <div className={bookStyles.text}>
            <h3 className={bookStyles.title}>
            Clueless about the next step for your business?
            </h3>
            <p className={bookStyles.description}>
            Book a one-on-one, free business consultation with Manasi 
            and Mehul to get an idea of what we can do for you.
            </p>
            <button className={bookStyles.action}>
            Talk with Manasi & Mehul
            </button>
        </div>
    </div>
  )
}

export default Book
