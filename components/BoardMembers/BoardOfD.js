"use client";
import React, { useState, useEffect } from "react";
import Card from "./BoardMemberCard";
import boardMembers from "./board.json";

const BoardOfDirectors = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Handle window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // split by 'joint' in urldeg
  const normalMembers = boardMembers.filter(
    (member) => !(member.urldeg && member.urldeg.includes("joint"))
  );
  const jointMembers = boardMembers.filter(
    (member) => member.urldeg && member.urldeg.includes("joint")
  );

  // Grid component for displaying members
  const MemberGrid = ({ members, title }) => {
    if (members.length === 0) return null;

    return (
      <div className="mb-12">
        <h3 className="akira-expanded text-2xl md:text-3xl lg:text-4xl font-bold text-center text-white mb-4">
          {title}
        </h3>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mb-8"></div>
        
        <div className={`grid gap-6 ${
          isMobile 
            ? 'grid-cols-1' 
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {members.map((member, index) => (
            <div
              key={`${member.name}-${index}`}
              className="group flex flex-col items-center"
            >
              <div className="h-80 md:h-96 w-full flex justify-center">
                <div className="h-full transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <Card
                    imageSrc={member.imageUrl || "/default-image.jpg"}
                    cardImageUrl={member.cardImageUrl}
                    title={member.name}
                    subtext={member.designation}
                    urldeg={member.urldeg}
                    dataSource="board"
                  />
                </div>
              </div>
              {/* Name below the card */}
              <div className={`text-center relative z-10 ${
                isMobile ? 'mt-4' : '-mt-10'
              }`}>
                <h3 className="text-white akira-expanded text-lg group-hover:scale-105 group-hover:rotate-1 group-hover:translate-y-2 transition-transform duration-300">
                  {member.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-10 poppins-regular">
      <h2 className="akira-expanded text-2xl md:text-4xl lg:text-6xl font-bold text-center text-white mb-4">
        MEET <span className="text-[#E70C17]">THE CREW</span>
      </h2>
      <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mb-12 md:mb-16"></div>

      {/* Senior Board of Directors */}
      <MemberGrid members={normalMembers} title="Senior Board Of Directors" />

      {/* Joint Board of Directors */}
      <MemberGrid members={jointMembers} title="Joint Board Of Directors" />
    </div>
  );
};

export default BoardOfDirectors;