import React from 'react'

const PopularAnimeCard = ({imgUrl,name,price}) => {
  return (
    <div className='text-white mt-8'>
        
        <img src={imgUrl} alt=""  className='w-[270px] h-[240px] rounded-xl  cursor-pointer hover:scale-110'/>
        
           <div className='mt-10'>
             <h3 className='text-lg font-Montserrat'>{"(5.0) "}⭐⭐⭐⭐⭐</h3>
            <h2 className='text-2xl mt-1 font-Palanquin font-bold'>{name}</h2>
            <h2 className='text-3xl mt-2 font-Palanquin font-semibold'>${price}</h2>
           </div>
        
        </div>
  )
}

export default PopularAnimeCard

//w-[260px] h-[240px]