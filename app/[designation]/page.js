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
      className="min-h-screen text-white relative overflow-hidden"
      style={{ backgroundColor: "#040305" }}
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

      {/* Main Content Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 relative z-10">
        
        {/* Mobile-First Hero Section */}
         <div
           className={`relative mb-0 transition-all duration-1000 delay-300 ${
             isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
           }`}
         >
          {/* Mobile Layout */}
          {isMobile && (
            <div className="space-y-6 mt-20">
              {/* Content */}
              <div className="text-center space-y-4">
                <h1 className={`font-bold akira-expanded leading-tight text-white whitespace-nowrap ${
                  member.name && member.name.length > 13 
                    ? 'text-xl sm:text-2xl' 
                    : 'text-2xl sm:text-3xl'
                }`}>
                  {member.name}
                </h1>
                
                <div className="inline-block px-4 py-2 bg-red-600/20 rounded-full border border-red-500/30">
                  <span className="text-red-400 text-sm font-semibold">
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

                {/* Quote/Description */}
                <div className="max-w-md mx-auto space-y-3">
                  <div className="relative bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
                    <FaQuoteLeft className="text-red-400/80 mb-4" size={16} />
                    {facultyDetails.some(faculty => faculty.urldeg === member.urldeg) ? (
                      <div className="text-white text-sm leading-relaxed italic">
                        <div className="relative">
                          <div className="max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2">
                            {member.description || member.bio || "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-white text-sm leading-relaxed italic">
                        {member.quote ||
                          member.description ||
                          member.bio ||
                          "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                      </p>
                    )}
                    <FaQuoteRight className="text-red-400/80 mt-2 ml-auto block w-fit" size={16} />
                  </div>
                </div>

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
              </div>
            </div>
          )}

          {/* Tablet & Desktop Layout */}
          {!isMobile && (
            <div className="relative min-h-[80vh] mb-8 mt-12">
              {/* Background Image */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <Image
                  src={member.detailImageUrl || member.imageUrl || "/default-image.jpg"}
                  alt={member.name}
                  width={1920}
                  height={1080}
                  className="w-full h-full object-cover object-right"
                  quality={100}
                  onLoad={() => setImageLoaded(true)}
                  priority
                  unoptimized={false}
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 h-full flex items-center min-h-[80vh] p-8 lg:p-12">
                <div className="max-w-2xl space-y-6">
                  <h1 className={`font-bold akira-expanded leading-tight text-white whitespace-nowrap ${
                    member.name && member.name.length > 13 
                      ? 'text-3xl lg:text-4xl' 
                      : 'text-4xl lg:text-6xl'
                  }`}>
                    {member.name}
                  </h1>

                  <div className="inline-block px-6 py-3 bg-red-600/20 rounded-full border border-red-500/30">
                    <span className="text-red-400 text-lg font-semibold">
                      {member.designation}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="relative bg-black/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                      <FaQuoteLeft className="text-red-400/80 mb-4" size={20} />
                      {facultyDetails.some(faculty => faculty.urldeg === member.urldeg) ? (
                        <div className="text-white text-lg leading-relaxed italic font-medium">
                          <div className="relative">
                            <div className="max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2">
                              {member.description || member.bio || "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-white text-lg leading-relaxed italic font-medium">
                          {member.quote ||
                            member.description ||
                            member.bio ||
                            "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                        </p>
                      )}
                      <FaQuoteRight className="text-red-400/80 mt-3 ml-auto block w-fit" size={20} />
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

        {/* Additional Information Sections */}
        {(member.bio || member.researchInterests || member.publications) && (
          <div className="grid gap-2 mb-6 p-2 lg:p-4">
            {member.bio && (
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 md:mr-32 lg:mr-40 xl:mr-48 border border-gray-700/50">
                <div className="mb-4">
                  <div className="inline-block px-4 py-2 bg-red-600/20 rounded-full border border-red-500/30">
                    <span className="text-red-400 text-lg font-semibold akira-expanded">
                      About
                    </span>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">{member.bio}</p>
              </div>
            )}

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


        {/* Member Carousel */}
        <div className="relative z-20">
          <MemberCarousel currentMemberName={member.name} />
        </div>
      </div>
    </div>
  );
}