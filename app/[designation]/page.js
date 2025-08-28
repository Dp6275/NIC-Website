"use client";
import React from "react";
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
} from "react-icons/fa";
import boardMembersDetails from "@/components/BoardMembers/BoardFacultyDetails.json";
import boardMembers from "@/components/BoardMembers/board.json";
import MemberCarousel from "@/components/MemberCarousel/MemberCarousel";

export default function DesignationPage() {
  const params = useParams();
  const designation = String(params.designation ?? "");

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
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "#040305" }}
      >
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white akira-expanded text-glow text-center leading-tight">
          No members found for designation: {designation}
        </h1>
      </div>
    );
  }

  // Assuming only one member per designation, take the first
  const member = allMembers[0];

  return (
    <div
      className="min-h-screen text-white"
      style={{ backgroundColor: "#040305" }}
    >
      {/* Include MemberCarousel component */}
      <MemberCarousel currentMemberName={member.name} />

      <div className="container mx-auto px-4 md:px-8 py-10 md:py-20 relative z-10">
        {/* Breadcrumbs */}
        <nav className="mt-20 align-middle justify-center mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-400">
            <li>
              <Link
                href="/"
                className="flex items-center hover:text-white transition-colors"
              >
                <FaHome className="mr-1" />
                Home
              </Link>
            </li>
            <li>
              <FaChevronRight className="text-gray-500" />
            </li>

            <li className="text-white font-semibold">{member.name}</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <div className="relative mb-6 md:mb-8">
            <Image
              src={member.imageUrl || "/default-image.jpg"}
              alt={member.name}
              width={200}
              height={250}
              className="rounded-full border-6 md:border-8 border-red-600 shadow-2xl w-48 h-48 md:w-60 md:h-72 lg:w-72 lg:h-80 object-cover"
            />
            <div className="absolute inset-0 rounded-full bg-red-600 opacity-10"></div>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold akira-expanded mb-4 text-glow leading-tight">
            {member.name}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-red-400 font-semibold mb-2">
            {member.designation}
          </p>
          {member.heading && (
            <p className="text-base md:text-lg text-gray-300 italic">
              {member.heading}
            </p>
          )}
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

          {member.bio && (
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-red-600">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-red-400 akira-expanded">
                Bio
              </h2>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                {member.bio}
              </p>
            </section>
          )}

          {member.quote && (
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-red-600 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-red-400 akira-expanded">
                Quote
              </h2>
              <blockquote className="text-lg md:text-xl italic text-gray-200">
                &apos;{member.quote}&apos;
              </blockquote>
            </section>
          )}

          {/* Contact Info */}
          {(member.regno ||
            member.year ||
            member.classsec ||
            member.phone ||
            member.srmemail) && (
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-red-600">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-red-400 akira-expanded">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {member.regno && (
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-red-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      Reg No: {member.regno}
                    </span>
                  </div>
                )}
                {member.year && member.classsec && (
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-red-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      Year: {member.year} | Class: {member.classsec}
                    </span>
                  </div>
                )}
                {member.phone && (
                  <div className="flex items-center">
                    <FaPhone className="text-red-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {member.phone}
                    </span>
                  </div>
                )}
                {member.srmemail && (
                  <div className="flex items-center">
                    <FaEnvelope className="text-red-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {member.srmemail}
                    </span>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Social Links */}
          {(member.instagram ||
            member.github ||
            member.linkedin ||
            member.x ||
            member.mailid) && (
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-red-600 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-red-400 akira-expanded">
                Connect
              </h2>
              <div className="flex justify-center space-x-4 md:space-x-6 flex-wrap">
                {member.instagram && (
                  <Link
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaInstagram className="text-3xl md:text-4xl text-pink-500 hover:text-pink-400 transition-colors" />
                  </Link>
                )}
                {member.github && (
                  <Link
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub className="text-3xl md:text-4xl text-gray-300 hover:text-white transition-colors" />
                  </Link>
                )}
                {member.linkedin && (
                  <Link
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin className="text-3xl md:text-4xl text-blue-500 hover:text-blue-400 transition-colors" />
                  </Link>
                )}
                {member.x && (
                  <Link
                    href={member.x}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTwitter className="text-3xl md:text-4xl text-blue-400 hover:text-blue-300 transition-colors" />
                  </Link>
                )}
                {member.mailid && (
                  <Link href={`mailto:${member.mailid}`}>
                    <FaEnvelope className="text-3xl md:text-4xl text-red-500 hover:text-red-400 transition-colors" />
                  </Link>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
