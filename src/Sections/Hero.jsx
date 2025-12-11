import React, { useState } from "react";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.png";
import hero4 from "../assets/hero4.jpg";
import HeroComponentCard from "../Components/HeroComponentCard";
import { heroSectionImg, statistics } from "../Constants";
import ButtonComponent from "../Components/ButtonComponent";
const Hero = () => {
  const [heroImg, setHeroImg] = useState(hero2);

  return (
    <section className=" min-h-[800px] w-full flex flex-col xl:flex-row justify-center  max-container">
      <div className="mt-32 flex flex-col">
        <p className="text-white font-Montserrat text-[20px]">
          Our Animes Collection
        </p>
        <h2 className="text-white font-Roboto mt-10 sm:12 text-7xl font-bold leading-normal">
          The World <br /> <span className="text-red-800">Beyond</span> the
          Walls
        </h2>
        <h3 className="text-white mt-6 font-Palanquin text-lg leading-normal w-[650px]">
          Attack on Titan is a grim, epic narrative centered on Eren Yeager and
          the remnants of humanity confined within towering walls, desperately
          fighting against the monstrous, flesh-eating Titans that rule the
          outside world.
        </h3>
        <ButtonComponent/>
        <div className="mt-6 flex gap-16">
          {
            statistics.map((rating)=>(
              <div key={rating} className="">
                <h2 className="text-white font-Palanquin font-semibold text-5xl">{rating.value}</h2>
                <p className="mt-2 text-white text-lg font-Montserrat">{rating.label}</p>
              </div>
            ))
          }
        </div>
      </div>

      <div className="relative w-[3/4] h-[600px] mt-24">
        {/* BIG IMAGE */}
        <img
          src={heroImg}
          className="w-full h-full object-cover rounded-2xl"
          alt="Main"
        />

        {/* 3 SMALL IMAGES INSIDE THE BIG IMAGE */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-6 justify-center">
           {
            heroSectionImg.map((image,index)=>(
              <div key={index}>
                <HeroComponentCard
                index={index}
                imgURL={image}
                changeBigImgUrl={(anime)=>setHeroImg(anime)}
                heroImg={heroImg}
                />
              </div>
            ))
           }
        </div>
      </div>
    </section>
  );
};

export default Hero;
