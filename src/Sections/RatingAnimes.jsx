import React from 'react'
import rating1 from '../assets/images/rating1.jpg'
import r2 from '../assets/images/r2.png'

const RatingAnimes = () => {
  return (
   <section  className='w-full padding-x lg:flex justify-center items-center'>
    <div className='xl:max-w-3xl w-full'>
        <h2 className='text-white text-6xl leading-normal font-Palanquin font-semibold'>Devote Your <span className='text-red-800'>Hearts:</span><br /> Humanity's Last</h2>
         <h3 className='text-white font-Montserrat text-xl font-bold leading-normal mt-6'>The only true wisdom is in knowing you know nothing.</h3>
         <p className='text-white mt-4 font-Palanquin text-lg '>This quote challenges the fundamental human tendency toward certainty. True wisdom isn't the accumulation of facts or the mastery of a specific skill, but rather the profound realization of the infinite scope of the unknown. Socrates suggests that the moment we believe we possess all the answers, our capacity for genuine learning and self-improvement ceases. By maintaining a posture of humble ignorance, we remain open to new perspectives, recognize the complexity of the world, and sustain the curiosity necessary for growth and philosophical inquiry.</p>
    </div>
   <div className="mt-6 flex items-center justify-center">
  <img 
    src={r2} 
    alt="anime" 
    className="w-[1300px] sm:h-[600px] md:h-[700px] lg:h-[600px] object-cover rounded-xl "
  />
</div>
   </section>
  )
}

export default RatingAnimes