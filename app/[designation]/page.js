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
  FaArrowLeft,
} from "react-icons/fa";
import boardMembersDetails from "@/components/BoardMembers/BoardFacultyDetails.json";
import boardMembers from "@/components/BoardMembers/board.json";
import MemberCarousel from "@/components/MemberCarousel/MemberCarousel";

export default function DesignationPage() {
  const params = useParams();
  const designation = String(params.designation ?? "");
  const [isLoaded, setIsLoaded] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Responsive breakpoints
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;

  useEffect(() => {
    setIsMounted(true);
    setIsLoaded(true);

    const handleResize = () => {
      if (typeof window !== "undefined") {
        setWindowWidth(window.innerWidth);
      }
    };

    // Set initial width
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Filter faculty details based on designation
  const facultyDetails = boardMembersDetails.filter(
    (member) =>
      member.urldeg && member.urldeg.toLowerCase() === designation.toLowerCase()
  );

  // Filter board members based on urldeg
  const boardDetails = boardMembers.filter(
    (member) =>
      member.urldeg && member.urldeg.toLowerCase() === designation.toLowerCase()
  );

  // Combine all matching members
  const allMembers = [...facultyDetails, ...boardDetails];

  // Loading state for SSR
  if (!isMounted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#040305" }}
      >
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
      </div>
    );
  }

  // 404 State - Enhanced
  if (allMembers.length === 0) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "#040305" }}
      >
        <div className="text-center space-y-6 max-w-md">
          <div className="relative">
            <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 akira-expanded">
              404
            </h1>
            <div className="absolute inset-0 text-6xl md:text-8xl font-bold text-red-500/20 akira-expanded blur-sm">
              404
            </div>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white poppins-regular">
              Member Not Found
            </h2>
            <p className="text-sm md:text-base text-gray-400 poppins-regular">
              No members found for:{" "}
              <span className="text-red-400 font-semibold">{designation}</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaHome size={16} />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaArrowLeft size={16} />
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  const member = allMembers[0];

  return (
    <div
      className="min-h-screen text-white relative bg-black"
      data-designation-page
    >
      {/* Enhanced Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated particles - reduced for mobile performance */}
        {[...Array(isMobile ? 10 : 20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 md:w-2 md:h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}

        {/* Gradient orbs - responsive sizing */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 md:w-64 md:h-64 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-full blur-2xl md:blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 left-1/4 w-24 h-24 md:w-48 md:h-48 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-2xl md:blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Desktop Background Image - Full Screen */}
      {!isMobile && (
        <div className="fixed inset-0 z-0" style={{ height: "100vh", width: "100vw", maxHeight: "100vh" }}>
          <Image
            src={member.detailImageUrl || member.imageUrl || "/default-image.jpg"}
            alt={member.name}
            fill
            className="object-cover object-right"
            quality={100}
            onLoad={() => setImageLoaded(true)}
            priority
            unoptimized={false}
          />
        </div>
      )}

      {/* Main Content Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-0 md:py-0 relative z-10">
        
        {/* Mobile-First Hero Section */}
         <div
           className={`relative mb-0 transition-all duration-1000 delay-300 ${
             isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
           }`}
         >
          {/* Mobile Layout */}
          {isMobile && (
            <div className="space-y-6 pt-32 min-h-screen bg-black">
              {/* Content */}
              <div className="text-center space-y-4">
                <h1 className={`font-bold akira-expanded leading-tight text-white whitespace-nowrap ${
                  member.name && member.name.length > 13 
                    ? 'text-xl sm:text-2xl' 
                    : 'text-2xl sm:text-3xl'
                }`}>
                  {member.name}
                </h1>
                
                <div className={`inline-block px-4 py-2 bg-red-600/20 rounded-full border border-red-500/30 ${member.designation.length > 20 ? 'px-3 py-1.5' : ''}`}>
                  <span className={`text-red-400 font-semibold ${member.designation.length > 20 ? 'text-xs' : 'text-sm'}`}>
                    {member.designation}
                  </span>
                </div>
              </div>

              {/* Profile Image */}
              <div className="relative w-full max-w-sm mx-auto">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={member.cardImageUrl || member.imageUrl || "/default-image.jpg"}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                    onLoad={() => setImageLoaded(true)}
                    priority
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 animate-pulse flex items-center justify-center">
                      <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Content */}
              <div className="text-center space-y-4">

                {/* Quote/Description - Only for BOD members */}
                {!facultyDetails.some(faculty => faculty.urldeg === member.urldeg) && (
                  <div className="max-w-md mx-auto space-y-3">
                    <div className="relative bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
                      <FaQuoteLeft className="text-red-400/80 mb-4" size={16} />
                      <p className="text-white text-sm leading-relaxed italic">
                        {member.quote ||
                          member.description ||
                          member.bio ||
                          "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                      </p>
                      <FaQuoteRight className="text-red-400/80 mt-2 ml-auto block w-fit" size={16} />
                    </div>
                  </div>
                )}

                {/* Social Media Links */}
                <div className="flex justify-center gap-4 pt-2">
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-pink-600/20 text-pink-400 rounded-full hover:bg-pink-600/30 transition-all duration-300 transform hover:scale-110"
                      aria-label="Instagram"
                    >
                      <FaInstagram size={18} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-blue-600/20 text-blue-400 rounded-full hover:bg-blue-600/30 transition-all duration-300 transform hover:scale-110"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin size={18} />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-gray-600/20 text-gray-300 rounded-full hover:bg-gray-600/30 transition-all duration-300 transform hover:scale-110"
                      aria-label="GitHub"
                    >
                      <FaGithub size={18} />
                    </a>
                  )}
                  {member.x && (
                    <a
                      href={member.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-gray-600/20 text-gray-300 rounded-full hover:bg-gray-600/30 transition-all duration-300 transform hover:scale-110"
                      aria-label="X (Twitter)"
                    >
                      <FaTwitter size={18} />
                    </a>
                  )}
                  {member.mailid && (
                    <a
                      href={`mailto:${member.mailid}`}
                      className="w-10 h-10 flex items-center justify-center bg-red-600/20 text-red-400 rounded-full hover:bg-red-600/30 transition-all duration-300 transform hover:scale-110"
                      aria-label="Email"
                    >
                      <FaEnvelope size={18} />
                    </a>
                  )}
                </div>

                {/* About Section for Mobile */}
                <div className="relative bg-black/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 max-w-md mx-auto mt-6">
                  <div className="mb-4">
                    <div className="inline-block px-4 py-2 bg-red-600/20 rounded-full border border-red-500/30">
                      <span className="text-red-400 text-lg font-semibold akira-expanded">
                        About
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2">
                      <p className="text-gray-300 leading-relaxed text-sm">
                        {member.description || member.bio || "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tablet & Desktop Layout */}
          {!isMobile && (
            <div className="relative h-screen mb-0 mt-0">
              {/* Content Overlay */}
              <div className="relative z-10 h-screen flex items-start justify-start p-8 lg:p-12 pt-24 lg:pt-32 overflow-hidden">
                <div className="max-w-4xl w-full space-y-6">
                  <div className="space-y-4">
                    <h1 className={`font-bold akira-expanded leading-tight text-white whitespace-nowrap ${
                      member.name && member.name.length > 13 
                        ? 'text-3xl lg:text-4xl' 
                        : 'text-4xl lg:text-6xl'
                    }`}>
                      {member.name}
                    </h1>

                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className={`inline-block px-6 py-3 bg-red-600/20 rounded-full border border-red-500/30 ${member.designation.length > 20 ? 'px-4 py-2' : ''}`}>
                        <span className={`text-red-400 font-semibold ${member.designation.length > 20 ? 'text-sm' : 'text-lg'}`}>
                          {member.designation}
                        </span>
                      </div>
                      
                      {/* Small Quote - Only for BOD members */}
                      {!facultyDetails.some(faculty => faculty.urldeg === member.urldeg) && (
                        <div className={`${member.designation.length > 20 ? 'max-w-sm lg:max-w-md' : 'max-w-lg lg:max-w-xl'}`}>
                          <div className="relative bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                            <FaQuoteLeft className="text-red-400/60 mb-2" size={12} />
                            <p className="text-white text-sm leading-relaxed italic">
                              {member.quote || "A dedicated member of the NextGen Intelligence Club."}
                            </p>
                            <FaQuoteRight className="text-red-400/60 mt-1 ml-auto block w-fit" size={12} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* About Section */}
                    <div className="relative bg-black/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 max-h-96 overflow-hidden max-w-2xl">
                      <div className="mb-4">
                        <div className="inline-block px-4 py-2 bg-red-600/20 rounded-full border border-red-500/30">
                          <span className="text-red-400 text-lg font-semibold akira-expanded">
                            About
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <div className="max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2">
                          <p className="text-gray-300 leading-relaxed">
                            {member.bio || member.description || "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                          </p>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                      </div>
                    </div>

                    {/* Social Media Links */}
                    <div className="flex gap-4">
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-pink-600/20 text-pink-400 rounded-full hover:bg-pink-600/30 transition-all duration-300 transform hover:scale-105"
                          aria-label="Instagram"
                        >
                          <FaInstagram size={20} />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-400 rounded-full hover:bg-blue-600/30 transition-all duration-300 transform hover:scale-105"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedin size={20} />
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gray-600/20 text-gray-300 rounded-full hover:bg-gray-600/30 transition-all duration-300 transform hover:scale-105"
                          aria-label="GitHub"
                        >
                          <FaGithub size={20} />
                        </a>
                      )}
                      {member.x && (
                        <a
                          href={member.x}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gray-600/20 text-gray-300 rounded-full hover:bg-gray-600/30 transition-all duration-300 transform hover:scale-105"
                          aria-label="X (Twitter)"
                        >
                          <FaTwitter size={20} />
                        </a>
                      )}
                      {member.mailid && (
                        <a
                          href={`mailto:${member.mailid}`}
                          className="flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-400 rounded-full hover:bg-red-600/30 transition-all duration-300 transform hover:scale-105"
                          aria-label="Email"
                        >
                          <FaEnvelope size={20} />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>

        {/* Additional Information Sections - Only for mobile */}
        {((member.researchInterests || member.publications) && isMobile) && (
          <div className="grid gap-2 mb-0 p-2 lg:p-4">
            {member.researchInterests && (
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-lg font-semibold text-white mb-3 akira-expanded">
                  Research Interests
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {member.researchInterests}
                </p>
              </div>
            )}

            {member.publications && (
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-lg font-semibold text-white mb-3 akira-expanded">
                  Publications
                </h3>
                <ul className="space-y-2">
                  {member.publications.map((pub, index) => (
                    <li
                      key={index}
                      className="text-gray-300 text-sm leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-red-400 mt-1">•</span>
                      <span>{pub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Member Carousel - Regular position for mobile */}
        {isMobile && (
          <div className="relative z-20">
            <MemberCarousel currentMemberName={member.name} />
          </div>
        )}
      </div>

      {/* Member Carousel - Collapsible sidebar for desktop only */}
      {!isMobile && (
        <div className="fixed top-0 right-0 h-screen z-50 group">
          {/* Vertical Text Label - Hidden on hover */}
          <div className="absolute top-1/2 right-0 transform -translate-y-1/2 z-60 group-hover:opacity-0 transition-opacity duration-500">
            <div className="bg-red-600/90 backdrop-blur-sm px-3 py-8 rounded-l-lg border border-red-500/30 shadow-lg">
              <div 
                className="text-white font-bold akira-expanded text-sm tracking-wider"
                style={{ 
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed'
                }}
              >
                OTHER MEMBER
              </div>
            </div>
          </div>
          
          {/* Collapsible Sidebar */}
          <div 
            className="fixed top-0 right-0 h-screen w-80 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out overflow-hidden"
            style={{ 
              position: 'fixed',
              top: 0,
              right: 0,
              height: '100vh',
              width: '320px',
              zIndex: 50
            }}
          >
            <MemberCarousel currentMemberName={member.name} />
          </div>
        </div>
      )}
    </div>
  );
}