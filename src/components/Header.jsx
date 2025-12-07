import React, { useState } from "react";
import arrowIcon from "../assets/images/icon-arrow.svg";
import bgDesktop from "../assets/images/pattern-bg-desktop.png";
import bgMobile from "../assets/images/pattern-bg-mobile.png";

const Header = ({ onSearch }) => {
  const [ipAddress, setIpAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ipAddress.trim()) {
      onSearch(ipAddress);
    }
  };

  return (
    <header className="relative w-full h-[300px] sm:h-[280px]">
      <div className="absolute inset-0 -z-10">
        <picture>
          <source media="(min-width: 768px)" srcSet={bgDesktop} />
          <img
            src={bgMobile}
            alt="Background Pattern"
            className="w-full h-full object-cover"
          />
        </picture>
      </div>

      <div className="pt-8 px-6 flex flex-col items-center gap-6 sm:gap-8">
        <h1 className="text-white text-2xl sm:text-3xl font-medium tracking-wide">
          IP Address Tracker
        </h1>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[555px] flex shadow-xl rounded-2xl overflow-hidden">
          <input
            type="text"
            placeholder="Search for any IP address or domain"
            value={ipAddress}
            onChange={(e) => setIpAddress(e.target.value)}
            className="flex-1 px-6 py-4 text-[18px] bg-white text-gray-950 placeholder:text-gray-400 outline-none cursor-pointer"
          />
          <button
            type="submit"
            className="bg-black hover:bg-gray-800 transition-colors w-[58px] flex items-center justify-center cursor-pointer"
            aria-label="Search">
            <img src={arrowIcon} alt="Search" />
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
