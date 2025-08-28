"use client";

import React from "react";
import Image from "next/image";

const Card = ({ imageSrc, title, subtext, onClick, urldeg, dataSource }) => {
  const handleFollowClick = (e) => {
    e.stopPropagation(); // Prevent the card onClick from firing
    if (urldeg) {
      // Redirect to a profile page using the urldeg
      window.open(`/${urldeg}`, "_blank");
    }
  };

  // Determine tick color based on data source
  const getTickColor = () => {
    if (dataSource === "faculty") {
      return "bg-yellow-500"; // Golden/Yellow for faculty data
    }
    return "bg-blue-500"; // Blue for board member data
  };

  return (
    <div
      className="relative w-64 h-80 rounded-3xl overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-105 shadow-lg"
      onClick={handleFollowClick}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      {/* Fog Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 via-white/5 to-transparent backdrop-blur-[4px] opacity-60"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <div
            className={`w-5 h-5 ${getTickColor()} rounded-full flex items-center justify-center`}
          >
            <svg
              className="w-3 h-3 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        <p className="text-gray-200 text-xs leading-relaxed mb-3">{subtext}</p>
      </div>
    </div>
  );
};

export default Card;
