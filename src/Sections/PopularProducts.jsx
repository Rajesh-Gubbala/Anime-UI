import React from "react";
import PopularAnimeCard from "../Components/PopularAnimeCard";
import { animesImg } from "../Constants";


const PopularProducts = () => {
  return (
    <section id="about" className="text-white padding-x ">
      <div>
        <h2 className="text-5xl font-Roboto font-semibold leading-normal">
          {" "}
          Most <span className="text-red-800">Popular</span> Animes
        </h2>
        <p className="font-Montserrat text-[16px] leading-7">
          <strong>Naruto</strong> is one of the most loved anime series in the
          world. It follows the journey of Naruto Uzumaki, a young ninja who
          dreams of becoming the Hokage. The story is filled with action,
          emotional moments, powerful friendships, and inspiring lessons about
          never giving up.
        </p>

        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 flex gap-6 justify-center items-center">
         {
          animesImg.map((anime)=>(
            <PopularAnimeCard  key={anime.name} {...anime}/>
          ))
         }
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
