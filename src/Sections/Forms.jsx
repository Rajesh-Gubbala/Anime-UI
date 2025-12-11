import React from 'react'
import { popularAnimes } from '../Constants'

const Forms = () => {
  return (
    <section className='padding-x  padding-b '>
        <h1 className='text-white text-5xl font-Palanquin font-semibold'>Animes <span className='text-red-800'>Stories</span></h1>
        <div className='  w-full  h-[900px] md:h-[380px] gap-20 justify-center items-center mt-16'>
            <ul className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8 justify-evenly mt-8  '>
                {
                    popularAnimes.map((animes)=>(
                       <div className='  text-white rounded-2xl shadow-cyan-300 shadow-xl bg-slate-950 hover:scale-110  cursor-pointer '>
                        <h2 className='ml-5 mt-4 bg-red-800 rounded-full w-[40px] h-[40px] flex justify-center items-center'>{animes.emoji}</h2>
                        <h3 className='ml-5 mt-4 font-Palanquin font-bold text-2xl'>{animes.title}</h3>
                        <p className=' ml-5 mr-4 mt-3 mb-4 leading-7 text-lg font-Montserrat text-gray-300'>{animes.description}</p>
                       </div>
                    ))
                }
            </ul>
        </div>
    </section>
  )
}

export default Forms