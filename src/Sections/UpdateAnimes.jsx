import React from 'react'
import ButtonComponent from '../Components/ButtonComponent'

const UpdateAnimes = () => {
  return (
   <section className='w-full flex justify-between items-center pt-24 md:padding-t padding-x max-lg:flex-col padding-b'>
    <h2 className=' text-white leading-normal lg:max-w-[40%] font-Palanquin text-5xl font-semibold xl:text-6xl'> Sign up For Updates && <span className='text-red-800'>Animes </span> 

    </h2>
    <div className='mt-10 xl:mt-0  flex  justify-start  gap-8 rounded-full w-full max-w-[600px]  bg-white '>
        <input type="text" placeholder='subscribe@anime.com' className=' rounded-full  outline-none text-black  w-full h-[70px] ml-8'/>
        <div className=' my-1 mx-2 flex justify-center items-center text-center font-Montserrat   bg-red-800 rounded-full w-[150px] h-[60px] text-lg cursor-pointer hover:bg-black ' >
            <button className='cursor-pointer text-white  '> 
                Sign up
            </button>
        </div>
        
    </div>
   </section>
  )
}

export default UpdateAnimes