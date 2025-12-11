import React from "react";
import logo from "../assets/images/logo.png";
import footerLogo from "../assets/images/footer.png";
import { footerData } from "../Constants";
import copyright from '../assets/images/copyright.png'
const Footer = () => {
  return (
    <footer className="-mt-8   ">
      <div className=" md:flex flex-row">
        <div className="gap-10 mr-10">
          <div className="flex">
            <img
              src={logo}
              alt="Logo"
              width={180}
              height={80}
              className=" -ml-14 "
            />
            <h3 className=" text-white text-2xl font-Palanquin font-bold -ml-12 mt-8">
              Animes
            </h3>
          </div>
          <p className="text-gray-400 max-w-lg font-Montserrat text-lg">
            At your nearest Anime Universe Store, step into worlds filled with
            heroes, legends, and unstoppable strength.
          </p>
          <img src={footerLogo} width={250} alt="Footer Logo" className="-ml-5 lg:mt-5" />
        </div>
        <div className="w-full mt-8">
          <div className="border-2 border-black h-full">
            <ul className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {footerData.map((item) => (
                <li key={item.title}>
                  <h2 className="text-white text-[26px] font-Palanquin">
                    {item.title}
                  </h2>

                  <ul className="mt-4 space-y-1">
                    {item.links.map((link, index) => (
                      <li key={index}>
                        <a
                          href="#home"
                          className="text-gray-400 hover:text-gray-600 text-lg font-Montserrat"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    <div className="mt-20 flex  justify-between max-sm:flex-col max-sm:items-center">
      <div className="flex flex-1 justify-start items-center text-center font-Montserrat gap-2">
        <img src={copyright} width={20}  alt="CopyRight Logo" />
         <p className="  text-gray-400 text-[16px] font-Montserrat ">Copyright. All rights reserved.</p>
      </div>
      <p className="text-gray-400 text-[16px] font-Montserrat">Terms & Conditions</p>
    </div>
     
    </footer>
  );
};

export default Footer;
