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
  FaPhone,
  FaMapMarkerAlt,
  FaHome,
  FaChevronRight,
  FaStar,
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

  useEffect(() => {
    setIsLoaded(true);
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

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{ backgroundColor: "#040305" }}
    >
      {/* Include MemberCarousel component */}
      <MemberCarousel currentMemberName={member.name} />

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

      {/* Main Content Container with consistent spacing */}
      <div className="container mx-auto px-6 lg:px-12 py-10 md:py-20 relative z-10 max-w-7xl">
        {/* Breadcrumbs */}
        <nav
          className={`mt-20 mb-12 transition-all duration-1000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <ol className="flex items-center space-x-2 text-sm text-gray-400">
            <li>
              <Link
                href="/"
                className="flex items-center hover:text-white transition-colors group"
              >
                <FaHome className="mr-1 group-hover:scale-110 transition-transform duration-300" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </li>
            <li>
              <FaChevronRight className="text-gray-500 animate-pulse" />
            </li>
            <li className="text-white font-semibold truncate max-w-64 sm:max-w-none">
              {member.name}
            </li>
          </ol>
        </nav>

        {/* Batman/FilmBox Inspired Hero Layout */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center mb-16 md:mb-24 transition-all duration-1000 delay-300 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          {/* Left Content Section */}
          <div className="space-y-8 lg:pr-8 min-w-0 overflow-hidden">
            {/* Member Name - Large Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold akira-expanded leading-tight bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent animate-pulse-slow break-words hyphens-auto max-w-full overflow-hidden">
              {member.name}
            </h1>

            {/* Designation with enhanced styling */}
            <div className="flex items-center gap-3">
              <span className="text-white text-xl md:text-2xl font-bold">
                {member.designation}
              </span>
            </div>

            {/* Quote/Description with enhanced styling */}
            <div className="space-y-8">
              <div className="relative pl-8 pr-8">
                <FaQuoteLeft className="absolute top-0 left-0 text-2xl text-red-500/30" />
                <p className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed pl-6 pr-6 italic">
                  {member.quote
                    ? `${member.quote}`
                    : member.description ||
                      member.bio ||
                      "A dedicated member of the NextGen Intelligence Club, contributing to innovation and excellence in technology."}
                </p>
                <FaQuoteRight className="absolute bottom-0 right-0 text-2xl text-red-500/30" />
              </div>

              {/* Bio section */}
              {member.bio && (
                <div className="pt-2">
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              )}

              {/* Social Media Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <div className="flex items-center gap-8">
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-500 hover:text-pink-400 transition-all duration-300 transform hover:scale-110"
                    >
                      <FaInstagram size={28} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
                    >
                      <FaLinkedin size={28} />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-110"
                    >
                      <FaGithub size={28} />
                    </a>
                  )}
                  {member.x && (
                    <a
                      href={member.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
                    >
                      <FaTwitter size={28} />
                    </a>
                  )}
                  {member.mailid && (
                    <a
                      href={`mailto:${member.mailid}`}
                      className="text-red-500 hover:text-red-400 transition-all duration-300 transform hover:scale-110"
                    >
                      <FaEnvelope size={28} />
                    </a>
                  )}
                </div>
              </div>

              {/* Additional info if available */}
              {member.researchInterests && (
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white">
                    Research Interests
                  </h3>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    {member.researchInterests}
                  </p>
                </div>
              )}

              {member.publications && (
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white">
                    Publications
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300 text-base md:text-lg leading-relaxed">
                    {member.publications.map((pub, index) => (
                      <li key={index}>{pub}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative flex-shrink-0">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-xl blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-red-500/10 to-transparent rounded-xl blur-3xl"></div>

            <Image
              src={member.imageUrl || "/default-image.jpg"}
              alt={member.name}
              width={300}
              height={400}
              className="relative rounded-xl border-4 md:border-8 border-red-600 shadow-2xl w-72 h-72 md:w-80 md:h-96 lg:w-96 lg:h-[450px] object-cover"
            />
          </div>
        </div>

        {/* Details Sections */}
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
          {member.description && (
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-red-600">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-red-400 akira-expanded">
                About
              </h2>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                {member.description}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
