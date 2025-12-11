import React from 'react'
import { design } from '../Constants'
import AnimeComponent from '../Components/AnimeComponent'


const DesignSection = () => {

  let a='Hi Iam Rajesh';
  return (
   <section className='w-full h-[800px] md:h-[750px]  lg:flex  max-xl:flex-col-reverse flex justify-center   gap-8 '>
         
           <div className='   h-full sm:w-[34rem]  mt-10 md:w-full lg:w-[50rem] 2xl:w-3/6  '>
            <div>
              <img src={design[0].imgUrl} alt="Main"
              className='object-cover rounded-2xl mb-4'
              />
            </div>
            <div className='flex gap-4  '>
               <div className=''>
              <img src={design[1].imgUrl} alt="Main"
              className='object-cover rounded-3xl '
              />
            </div>
             <div  >
              <img src={design[2].imgUrl} alt="Main"
              className='object-cover rounded-3xl'
              />
            </div>
            </div>
           </div>
           <div className=' w-full flex-1    -mt-64 md:-mt-72 border-2 max-xl:mt-96   md:mt-2 lg:mt-10 rounded-2xl   '>
            <h2 className='text-white text-5xl font-Palanquin font-semibold mt-5 leading-14'>Crimson <span className='text-red-800'>Blade</span> Rising </h2>
            <p className='text-white text-lg font-Montserrat mt-4'>Set sail into a world where courage becomes your compass and every horizon hides a new secret. Waves of the Uncharted captures the spirit of adventure, the thrill of exploration, and the joy of discovering bonds stronger than fate itself.</p>
            <p  className='text-white text-lg font-Montserrat mt-10'>Each chapter invites you to chase dreams bigger than the sea, navigate challenges with heart, and believe that freedom is the greatest treasure you can ever hold.</p>
           </div>
   </section>

  )
}

export default DesignSection