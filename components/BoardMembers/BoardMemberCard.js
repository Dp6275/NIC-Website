"use client";

import React from "react";
import Image from "next/image";

const Card = ({ imageSrc, cardImageUrl, title, subtext, onClick, urldeg, dataSource }) => {
  const handleFollowClick = (e) => {
    e.stopPropagation(); // Prevent the card onClick from firing
    if (urldeg) {
      // Redirect to a profile page using the urldeg
      window.open(`/${urldeg}`);
    }
  };

  return (
    <div
      className="relative w-72 sm:w-80 h-96 overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-105 shadow-lg"
      onClick={handleFollowClick}
    >
      <Image
        src={cardImageUrl || imageSrc}
        alt={title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      
    </div>
  );
};

export default Card;
