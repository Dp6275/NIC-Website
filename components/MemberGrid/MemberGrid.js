"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const MemberGrid = () => {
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

        // Combine and filter out members without required data
        const combinedMembers = [...boardMembers, ...facultyMembers]
          .filter(
            (member) =>
              member.name &&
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
  }, []);

  if (allMembers.length === 0) {
    return null; // Don't render if no members
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="akira-expanded text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          MEET <span className="text-[#E70C17]">THE TEAM</span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto"></div>
      </div>

      {/* Grid Layout */}
      <div className={`grid gap-6 ${
        isMobile 
          ? 'grid-cols-1' 
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      }`}>
        {allMembers.map((member, index) => (
          <div
            key={`${member.name}-${index}`}
            className="group flex flex-col items-center"
          >
            <Link href={`/${member.urldeg}`} className="block w-full">
              <div className="relative h-80 w-full rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:rotate-1">
                {/* Member Image */}
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  className="object-cover transition-all duration-300 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Gradient Overlay - only show on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Hover Content - only show on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-bold mb-1 truncate">
                    {member.name}
                  </h3>
                  <p className="text-sm opacity-90 truncate">
                    {member.designation}
                  </p>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
              </div>
            </Link>

            {/* Name below the card - mobile only */}
            <div className={`text-center relative z-10 ${
              isMobile ? 'mt-4' : '-mt-10'
            }`}>
              <h3 className="text-white akira-expanded text-lg group-hover:scale-105 group-hover:rotate-1 transition-transform duration-300">
                {member.name}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Member Count */}
      <div className="text-center mt-8">
        <p className="text-gray-400 text-sm">
          {allMembers.length} team members
        </p>
      </div>
    </div>
  );
};

export default MemberGrid;