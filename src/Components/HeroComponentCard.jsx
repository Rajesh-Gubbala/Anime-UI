import React from "react";
import { heroSectionImg } from "../Constants";

const HeroComponentCard = ({ imgURL, changeBigImgUrl, heroImg }) => {

  const handleClick = () => {
    if (heroImg !== imgURL.id) {
      changeBigImgUrl(imgURL.id);
    }
  };
  return (
  <div
  className={`border-2 rounded-xl ${
    heroImg === imgURL.id ? "border-red-700" : "border-transparent"
  } cursor-pointer max-sm:flex-1`}
  onClick={handleClick}
>
  <div className="w-32 md:w-40 lg:w-48 xl:w-40 h-32 md:h-40 lg:h-48 xl:h-40 ">
    <img
      src={imgURL.imgUrl}
      alt="Hero Component Card"
      className="rounded-xl w-full h-full object-cover"
    />
  </div>
</div>

  );
};

export default HeroComponentCard;
