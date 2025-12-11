import React from "react";
import { animesImg, ScrollSectionAnimesImg } from "../Constants";

const ActionAnimes = () => {

  return (
    <section className="w-full overflow-hidden auto-scroll-wrapper ">
      <h2 className="font-Montserrat text-4xl lg:text-5xl font-semibold leading-normal text-white">Adventure <span className="text-red-800">Animes</span></h2>
      <div className="flex gap-3 w-full auto-scroll-track mt-4 lg:mt-6">
        {ScrollSectionAnimesImg.map((AnimeImg) => (
          <div
          
          key={AnimeImg.id}
          className="flex-none basis-[33.3%] lg:basis-[25%] 2xl:basis-[20%] flex flex-col justify-center items-center max-w-[380px]
          
          ">
            <div  className="w-full aspect-5/6 md:aspect-4/3  overflow-hidden">
              <img
                src={AnimeImg.imgUrl}
                alt={AnimeImg.name}
                className="w-full h-full object-cover rounded-2xl cursor-pointer"
              />
            </div>
            <h3 className="text-white mt-2 text-sm md:text-lg xl:text-xl text-center font-Palanquin font-semibold">{AnimeImg.name}</h3>
          </div>
        ))}
      </div>
    </section>

  );
};

export default ActionAnimes;
