"use client";

import React from 'react';

export default function GenesisSponsors() {
  return (
    <section className="w-full">
      <div className="container">
        {/* Title for the Genesis Sponsors section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4 akira-expanded">
            GENESIS SPONSORS
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mb-12"></div>
        </div>

        {/* Sponsors Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 p-4 md:p-6">
          {[1, 2, 3, 4, 5, 6].map((sponsor, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S{sponsor}</span>
                </div>
                <p className="text-white text-sm">Sponsor {sponsor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

