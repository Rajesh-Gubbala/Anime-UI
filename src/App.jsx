import React from 'react'
import { Hero, Footer,PopularProducts, RatingAnimes, Forms, DesignSection, ActionAnimes, UpdateAnimes } from "./Sections";
import Navbar from './Components/Navbar'

const App = () => {
  return (
   <main className='relative bg-gray-950'>
       <Navbar/>
      <section className='padding-x '>
        <Hero/>
      </section>
      <section className='padding-t'>
        <PopularProducts/>
      </section>
        <section className='padding-t'>
        <RatingAnimes/>
      </section>
       <section className='padding-t md:mb-[26rem]  '>
        <Forms/>
      </section>
      <section className='padding-x sm:-mt-[5rem] md:mt-[28rem] lg:-mt-[22rem] '>
        <DesignSection/>
      </section>
      <section className=' pt-[24rem] md:-mt-20 lg:-mt-30 xl:-mt-60  padding-x'>
        <ActionAnimes/>
      </section>
      <section >
        <UpdateAnimes/>
      </section>
       <section className=' padding-x padding-t  bg-black '>
        <Footer/>
      </section> 
     
    </main>
  )
}

export default App