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

  return (
    <div
      className="relative w-80 h-96 rounded-3xl overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-105 shadow-lg"
      onClick={handleFollowClick}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      {/* Smooth Fog Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/20  to-transparent backdrop-blur-sm opacity-75 transition-opacity transition-backdrop-blur duration-700 ease-out group-hover:opacity-75  group-hover:backdrop-blur-md"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
        </div>
        <p className="text-gray-200 text-xs leading-relaxed mb-3">{subtext}</p>
      </div>
    </div>
  );
};

export default Card;
