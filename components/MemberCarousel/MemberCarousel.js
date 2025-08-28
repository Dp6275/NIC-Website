"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const MemberCarousel = ({ currentMemberName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const carouselRef = useRef(null);
  const [allMembers, setAllMembers] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Import both JSON files and combine them
    const loadMembers = async () => {
      try {
        const boardMembersModule = await import(
          "@/components/BoardMembers/board.json"
        );
        const facultyMembersModule = await import(
          "@/components/BoardMembers/BoardFacultyDetails.json"
        );

        const boardMembers = boardMembersModule.default || [];
        const facultyMembers = facultyMembersModule.default || [];

        // Combine and filter out current member and members without required data
        const combinedMembers = [...boardMembers, ...facultyMembers]
          .filter(
            (member) =>
              member.name &&
              member.name !== currentMemberName &&
              member.imageUrl &&
              member.urldeg
          )
          .map((member) => ({
            name: member.name,
            designation: member.designation,
            imageUrl: member.imageUrl,
            urldeg: member.urldeg,
          }));

        setAllMembers(combinedMembers);
      } catch (error) {
        console.error("Error loading member data:", error);
      }
    };

    loadMembers();
  }, [currentMemberName]);

  // Auto-scroll functionality for both desktop and mobile
  useEffect(() => {
    if (allMembers.length <= 3) return;

    const handleNext = () => {
      if (!isTransitioning && allMembers.length > 0) {
        setIsTransitioning(true);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % allMembers.length);
      }
    };

    // Different intervals for mobile and desktop
    const scrollInterval = isMobile ? 2500 : 3000; // Slightly faster on mobile

    const interval = setInterval(() => {
      if (!isTransitioning) {
        handleNext();
      }
    }, scrollInterval);

    return () => clearInterval(interval);
  }, [currentIndex, isTransitioning, allMembers.length, isMobile]);

  const handleNext = () => {
    if (!isTransitioning && allMembers.length > 0) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % allMembers.length);
    }
  };

  const handlePrev = () => {
    if (!isTransitioning && allMembers.length > 0) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? allMembers.length - 1 : prevIndex - 1
      );
    }
  };

  const handleTransitionEnd = () => {
    setIsTransitioning(false);
  };

  // Function to truncate text with ellipsis
  const truncateText = (text, maxLength) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (allMembers.length === 0) {
    return null; // Don't render if no members
  }

  // Get visible members (current + 2 next)
  const getVisibleMembers = () => {
    const visible = [];
    for (let i = 0; i < Math.min(3, allMembers.length); i++) {
      const index = (currentIndex + i) % allMembers.length;
      visible.push({ ...allMembers[index], displayIndex: i });
    }
    return visible;
  };

  const visibleMembers = getVisibleMembers();

  return (
    <>
      {/* Desktop Version - Vertical Carousel */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-4 border border-red-600/30 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-4">
            <h3 className="text-white text-sm font-bold akira-expanded">
              OTHER MEMBERS
            </h3>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-red-500 to-transparent mt-2"></div>
          </div>

          {/* Navigation Up Button */}
          {allMembers.length > 3 && (
            <button
              onClick={handlePrev}
              className="w-full mb-2 p-2 text-white/60 hover:text-white transition-colors duration-300 hover:bg-red-600/20 rounded-lg group"
              disabled={isTransitioning}
            >
              <ChevronUp className="w-4 h-4 mx-auto group-hover:scale-110 transition-transform duration-300" />
            </button>
          )}

          {/* Carousel Container */}
          <div className="relative overflow-hidden h-96">
            <div
              ref={carouselRef}
              className="transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateY(-${currentIndex * 128}px)`, // 128px = h-32
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {allMembers.map((member, index) => (
                <div
                  key={`${member.name}-${index}`}
                  className="h-32 mb-3 transition-all duration-300"
                >
                  <Link href={`/${member.urldeg}`} className="block group">
                    <div className="relative h-28 w-20 mx-auto rounded-xl overflow-hidden border-2 border-transparent group-hover:border-red-400 transition-all duration-300 group-hover:scale-105">
                      {/* Member Image */}
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        fill
                        className="object-cover transition-all duration-300 group-hover:scale-110"
                        sizes="80px"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Hover Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-2 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-xs font-semibold truncate">
                          {member.name}
                        </p>
                        <p className="text-xs opacity-80 truncate">
                          {member.designation}
                        </p>
                      </div>

                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-xl bg-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                    </div>

                    {/* Name below image (always visible) - Full name with truncation */}
                    <div className="text-center mt-1">
                      <p
                        className="text-white text-xs font-medium px-1 group-hover:text-red-400 transition-colors duration-300"
                        title={member.name} // Tooltip shows full name
                      >
                        {truncateText(member.name, 12)}{" "}
                        {/* Truncate to 12 characters */}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Down Button */}
          {allMembers.length > 3 && (
            <button
              onClick={handleNext}
              className="w-full mt-2 p-2 text-white/60 hover:text-white transition-colors duration-300 hover:bg-red-600/20 rounded-lg group"
              disabled={isTransitioning}
            >
              <ChevronDown className="w-4 h-4 mx-auto group-hover:scale-110 transition-transform duration-300" />
            </button>
          )}

          {/* Counter */}
          <div className="text-center mt-3 pt-3 border-t border-red-600/20">
            <p className="text-white/60 text-xs">
              {allMembers.length}+ members
            </p>

            {/* Dots indicator */}
            {allMembers.length > 3 && (
              <div className="flex justify-center space-x-1 mt-2">
                {Array.from({ length: Math.ceil(allMembers.length / 3) }).map(
                  (_, index) => {
                    const isActive = Math.floor(currentIndex / 3) === index;
                    return (
                      <div
                        key={index}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? "bg-red-500 scale-125" : "bg-white/30"
                        }`}
                      />
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Version - Horizontal Carousel at Bottom with Auto-scroll */}
      <div className="fixed bottom-4 left-0 right-0 z-40 lg:hidden px-4">
        <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-4 border border-red-600/30 shadow-2xl mx-auto max-w-sm">
          {/* Header */}
          <div className="text-center mb-3">
            <h3 className="text-white text-xs font-bold akira-expanded">
              OTHER MEMBERS
            </h3>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-red-500 to-transparent mt-1"></div>
          </div>

          {/* Mobile Carousel Container */}
          <div className="flex items-center space-x-3">
            {/* Navigation Left Button */}
            {allMembers.length > 3 && (
              <button
                onClick={handlePrev}
                className="p-2 text-white/60 hover:text-white transition-colors duration-300 hover:bg-red-600/20 rounded-lg group flex-shrink-0"
                disabled={isTransitioning}
              >
                <ChevronLeft className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              </button>
            )}

            {/* Horizontal Member List with Auto-scroll */}
            <div className="flex-1 overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * 80}px)`, // 80px per member
                }}
                onTransitionEnd={handleTransitionEnd}
              >
                {allMembers.map((member, index) => (
                  <div
                    key={`mobile-${member.name}-${index}`}
                    className="flex-shrink-0 w-16 mx-2"
                  >
                    <Link href={`/${member.urldeg}`} className="block group">
                      <div className="relative h-16 w-16 rounded-xl overflow-hidden border-2 border-transparent group-hover:border-red-400 transition-all duration-300">
                        {/* Member Image */}
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          fill
                          className="object-cover transition-all duration-300 group-hover:scale-110"
                          sizes="64px"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Glow Effect */}
                        <div className="absolute inset-0 rounded-xl bg-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                      </div>

                      {/* Name below image - Full name with truncation for mobile */}
                      <div className="text-center mt-1">
                        <p
                          className="text-white text-xs font-medium group-hover:text-red-400 transition-colors duration-300"
                          title={member.name} // Tooltip shows full name
                        >
                          {truncateText(member.name, 8)}{" "}
                          {/* Truncate to 8 characters for mobile */}
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Right Button */}
            {allMembers.length > 3 && (
              <button
                onClick={handleNext}
                className="p-2 text-white/60 hover:text-white transition-colors duration-300 hover:bg-red-600/20 rounded-lg group flex-shrink-0"
                disabled={isTransitioning}
              >
                <ChevronRight className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              </button>
            )}
          </div>

          {/* Mobile Counter and Dots */}
          <div className="text-center mt-3 pt-2 border-t border-red-600/20">
            <p className="text-white/60 text-xs mb-1">
              {allMembers.length}+ members
            </p>

            {/* Dots indicator for mobile */}
            {allMembers.length > 3 && (
              <div className="flex justify-center space-x-1">
                {Array.from({ length: Math.ceil(allMembers.length / 3) }).map(
                  (_, index) => {
                    const isActive = Math.floor(currentIndex / 3) === index;
                    return (
                      <div
                        key={index}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? "bg-red-500 scale-125" : "bg-white/30"
                        }`}
                      />
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default MemberCarousel;
