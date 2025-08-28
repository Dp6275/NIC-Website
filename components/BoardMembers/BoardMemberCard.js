"use client";

import React from "react";
import Image from "next/image";

const Card = ({ imageSrc, title, subtext, onClick, urldeg }) => {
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

      {/* Fog Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white/10 via-white/5 to-transparent backdrop-blur-[4px] opacity-60"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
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
        <p className="text-gray-200 text-sm leading-relaxed mb-4">{subtext}</p>

        {/* Stats and Follow Button */}
        {/* <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-300">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>312</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>48</span>
            </div>
          </div>

          <button
            onClick={handleFollowClick}
            className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 flex items-center gap-1"
          >
            Follow
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Card;
