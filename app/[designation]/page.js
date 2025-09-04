"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaHome,
  FaQuoteLeft,
  FaQuoteRight,
} from "react-icons/fa";
import boardMembersDetails from "@/components/BoardMembers/BoardFacultyDetails.json";
import boardMembers from "@/components/BoardMembers/board.json";
import MemberCarousel from "@/components/MemberCarousel/MemberCarousel";

export default function DesignationPage() {
  const params = useParams();
  const designation = String(params.designation ?? "");
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsLoaded(true);

    // Check if window is available (client-side)
    const checkMobile = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < 768);
      }
    };

    // Initial check
    checkMobile();

    // Add event listener for window resize
    if (typeof window !== "undefined") {
      window.addEventListener("resize", checkMobile);

      // Cleanup
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, []);

  // Filter faculty details based on designation
  const facultyDetails = boardMembersDetails.filter(
    (member) =>
      member.urldeg && member.urldeg.toLowerCase() === designation.toLowerCase()
  );

  // Filter board members based on urldeg (instead of designation)
  const boardDetails = boardMembers.filter(
    (member) =>
      member.urldeg && member.urldeg.toLowerCase() === designation.toLowerCase()
  );

  // Combine all matching members
  const allMembers = [...facultyDetails, ...boardDetails];

  if (allMembers.length === 0) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6 lg:px-12"
        style={{ backgroundColor: "#040305" }}
      >
        <div className="text-center space-y-6">
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white akira-expanded text-glow leading-tight">
            404
          </h1>
          <p className="text-lg md:text-xl text-gray-400 poppins-regular">
            No members found for:{" "}
            <span className="text-red-400">{designation}</span>
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
          >
            <FaHome />
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  // Assuming only one member per designation, take the first
  const member = allMembers[0];

  // Prevent hydration mismatch by not using isMobile until mounted
  const shouldUseMobileStyles = isMounted && isMobile;

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{ backgroundColor: "#040305" }}
    >

      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full opacity-10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}

        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-blue-500/15 to-purple-500/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Main Content Container with reduced padding */}
      <div className="container mx-auto px-2 sm:px-4 lg:px-6 py-10 md:py-20 relative z-10 max-w-full">

        {/* Hero Layout - Background Image with Overlapping Text */}
        <div
          className={`relative min-h-[70vh] sm:min-h-[80vh] mb-8 transition-all duration-1000 delay-300 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          {/* Background Image positioned to the right */}
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute right-0 top-0 w-full h-full bg-cover bg-right bg-no-repeat opacity-90"
              style={{
                backgroundImage: `url(${
                  member.detailImageUrl || member.imageUrl || "/default-image.jpg"
                })`,
                backgroundSize: shouldUseMobileStyles ? "contain" : "auto 100%",
                backgroundPosition: shouldUseMobileStyles
                  ? "center"
                  : "right center",
                width: shouldUseMobileStyles ? "100%" : "65%",
              }}
            />
            {/* Gradient overlay for better text readability - DECREASED TRANSPARENCY */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/40 to-black/85" />
          </div>

          {/* Content Section - Text on the Left with reduced padding */}
          <div className="relative z-10 h-full flex items-center min-h-[70vh] sm:min-h-[80vh]">
            <div className="w-full px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mr-auto space-y-3 sm:space-y-4">
                {/* Member Name - Allow text to wrap and overlap */}
                <h1
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold akira-expanded leading-tight text-white break-words"
                  style={{
                    textShadow:
                      "3px 3px 6px rgba(0,0,0,0.9), 1px 1px 3px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.7)",
                  }}
                >
                  {member.name}
                </h1>

                {/* Designation with reduced styling */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold"
                    style={{
                      textShadow:
                        "2px 2px 4px rgba(0,0,0,0.9), 0 0 8px rgba(0,0,0,0.7)",
                    }}
                  >
                    {member.designation}
                  </span>
                </div>

                {/* Quote/Description - Reduced Size */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="relative">
                    <FaQuoteLeft className="text-lg sm:text-xl text-red-400/80 mb-2" />
                    <p
                      className="text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed italic font-medium pl-5"
                      style={{
                        textShadow:
                          "2px 2px 4px rgba(0,0,0,1), 1px 1px 2px rgba(0,0,0,0.9), 0 0 8px rgba(0,0,0,0.8)",
                      }}
                    >
                      {member.quote
                        ? `${member.quote}`
                        : member.description ||
                          member.bio ||
                          "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                    </p>
                    <FaQuoteRight className="text-lg sm:text-xl text-red-400/80 mt-2 ml-auto block w-fit" />
                  </div>

                  {/* Bio section - Reduced Size */}
                  {member.bio && (
                    <div className="pt-1">
                      <p
                        className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed"
                        style={{
                          textShadow:
                            "1px 1px 3px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7)",
                        }}
                      >
                        {member.bio}
                      </p>
                    </div>
                  )}

                  {/* Social Media Links - Reduced Size */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-3">
                    <div className="flex items-center gap-3 sm:gap-4 md:gap-5 flex-wrap">
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-400 hover:text-pink-300 transition-all duration-300 transform hover:scale-125 drop-shadow-2xl"
                          aria-label="Instagram"
                        >
                          <FaInstagram size={shouldUseMobileStyles ? 20 : 24} />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-all duration-300 transform hover:scale-125 drop-shadow-2xl"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedin size={shouldUseMobileStyles ? 20 : 24} />
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-200 hover:text-white transition-all duration-300 transform hover:scale-125 drop-shadow-2xl"
                          aria-label="GitHub"
                        >
                          <FaGithub size={shouldUseMobileStyles ? 20 : 24} />
                        </a>
                      )}
                      {member.x && (
                        <a
                          href={member.x}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-200 hover:text-blue-300 transition-all duration-300 transform hover:scale-125 drop-shadow-2xl"
                          aria-label="X (Twitter)"
                        >
                          <FaTwitter size={shouldUseMobileStyles ? 20 : 24} />
                        </a>
                      )}
                      {member.mailid && (
                        <a
                          href={`mailto:${member.mailid}`}
                          className="text-red-400 hover:text-red-300 transition-all duration-300 transform hover:scale-125 drop-shadow-2xl"
                          aria-label="Email"
                        >
                          <FaEnvelope size={shouldUseMobileStyles ? 20 : 24} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Additional info sections - Reduced Size */}
                  {member.researchInterests && (
                    <div className="space-y-2 border-t border-red-600/50 pt-3">
                      <h3
                        className="text-sm sm:text-base md:text-lg font-semibold text-white"
                        style={{
                          textShadow:
                            "2px 2px 4px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7)",
                        }}
                      >
                        Research Interests
                      </h3>
                      <p
                        className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed"
                        style={{
                          textShadow:
                            "1px 1px 3px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7)",
                        }}
                      >
                        {member.researchInterests}
                      </p>
                    </div>
                  )}

                  {member.publications && (
                    <div className="space-y-2 border-t border-red-600/50 pt-3">
                      <h3
                        className="text-sm sm:text-base md:text-lg font-semibold text-white"
                        style={{
                          textShadow:
                            "2px 2px 4px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7)",
                        }}
                      >
                        Publications
                      </h3>
                      <ul
                        className="list-disc list-inside space-y-1 text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed"
                        style={{
                          textShadow:
                            "1px 1px 3px rgba(0,0,0,0.9), 0 0 6px rgba(0,0,0,0.7)",
                        }}
                      >
                        {member.publications.map((pub, index) => (
                          <li key={index} className="break-words">
                            {pub}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Member Carousel - Overlapping the background with reduced margin */}
        <div className="relative z-20 -mt-8 sm:-mt-12 md:-mt-16">
          <MemberCarousel currentMemberName={member.name} />
        </div>
      </div>
    </div>
  );
}