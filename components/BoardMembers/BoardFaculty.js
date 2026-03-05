"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Card from "./BoardMemberCard";
import boardMembersDetails from "./BoardFacultyDetails.json";

const BoardFaculty = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [hoveredMember, setHoveredMember] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const handleCardClick = (member) => {
    const memberDetails = boardMembersDetails.find(
      (detail) => detail.name === member.name
    );
    if (memberDetails) {
      setSelectedMember(memberDetails);
    }
  };

  const handleMouseEnter = (member) => {
    const memberDetails = boardMembersDetails.find(
      (detail) => detail.name === member.name
    );
    setHoveredMember(memberDetails);
  };

  const handleMouseLeave = () => {
    setHoveredMember(null);
  };

  const handleClosePopup = () => {
    setSelectedMember(null);
  };

  // Check if mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-slide effect (only for mobile)
  useEffect(() => {
    if (!isMobile) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        (prevIndex + 1) % boardMembersDetails.length
      );
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [isMobile]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % boardMembersDetails.length
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? boardMembersDetails.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="container mx-auto px-6 py-6 h-full flex flex-col items-center justify-center space-y-10 poppins-regular lg:pt-24">
      <h2 className="akira-expanded text-3xl md:text-5xl lg:text-5xl font-bold text-center text-white -mb-4">
        THE <span className="text-[#E70C17]">MASTERMINDS</span>
      </h2>
      <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto"></div>
      {/* Desktop: 3 cards in a row, Mobile: Carousel */}
      <div className="relative w-full max-w-6xl mx-auto">
        {isMobile ? (
          // Mobile Carousel
          <>
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
            {boardMembersDetails.map((member, index) => (
              <div key={index} className="w-full flex-shrink-0 flex flex-col items-center group">
                <div className="relative">
                  <Card
                    imageSrc={member.imageUrl}
                    cardImageUrl={member.cardImageUrl}
                    title={member.name}
                    subtext={member.designation}
                    urldeg={member.urldeg}
                    onClick={() => handleCardClick(member)}
                    onMouseEnter={() => handleMouseEnter(member)}
                    onMouseLeave={handleMouseLeave}
                    dataSource="faculty"
                  />
                  {hoveredMember && hoveredMember.name === member.name && (
                    <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded shadow-lg w-64 z-20">
                      <p className="text-gray-700 text-center font-medium">Click for more details</p>
                    </div>
                  )}
                </div>
                {/* Name below the card */}
                <div className="mt-4 text-center relative z-10">
                  <h3 className="text-white akira-expanded text-lg group-hover:scale-105 group-hover:rotate-1 transition-transform duration-300">{member.name}</h3>
                </div>
              </div>
            ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {boardMembersDetails.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-[#E70C17]' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          // Desktop: 3 cards in a row
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
            {boardMembersDetails.map((member, index) => (
              <div key={index} className="flex flex-col items-center group">
                <div className="relative">
                  <Card
                    imageSrc={member.imageUrl}
                    cardImageUrl={member.cardImageUrl}
                    title={member.name}
                    subtext={member.designation}
                    urldeg={member.urldeg}
                    onClick={() => handleCardClick(member)}
                    onMouseEnter={() => handleMouseEnter(member)}
                    onMouseLeave={handleMouseLeave}
                    dataSource="faculty"
                  />
                  {hoveredMember && hoveredMember.name === member.name && (
                    <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded shadow-lg w-64 z-20">
                      <p className="text-gray-700 text-center font-medium">Click for more details</p>
                    </div>
                  )}
                </div>
                {/* Name below the card */}
                <div className="-mt-10 text-center relative z-10">
                  <h3 className="text-white akira-expanded text-lg group-hover:scale-105 group-hover:rotate-1 transition-transform duration-300">{member.name}</h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMember && (
        <div
          className="fixed top-[-40px] left-0 right-0 bottom-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={handleClosePopup}
        >
          <div
            className="bg-black max-h-[70vh] max-w-2xl text-white rounded-lg p-4 mt-16 md:max-w-3xl w-full mx-4 sm:mx-6 md:mx-12 md:max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center">
              <Image
                src={selectedMember.imageUrl}
                alt={selectedMember.name}
                loading="eager"
                className="w-24 h-24 rounded-full mb-4"
                width={96}
                height={96}
              />
              <h3 className="text-lg font-bold mb-2">{selectedMember.name}</h3>
              <p className="text-sm mb-4">{selectedMember.designation}</p>
              <p className="text-justify">{selectedMember.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoardFaculty;
