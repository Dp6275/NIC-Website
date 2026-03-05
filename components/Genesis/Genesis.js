import React from 'react';
import Workshops from './Workshops/Workshops';
import Sponsors from './Sponsors/Sponsors';
import Technical from './Technical-Events/Technical';
import NonTechnical from './Nontech/Nontech';
import Gaming from './Gaming/Gaming';


function Genesis() {
  return (
    <div className="genesis-page text-white relative px-2 md:px-8 lg:px-28">
      {/* 2024-25 Title */}
      <div className="text-center mt-8 mb-16">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold akira-expanded mb-4">
          2024-25
        </h1>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto"></div>
      </div>
      
      <Workshops />
      <Sponsors />
      <Technical />
      <NonTechnical />
      <Gaming />
      
    </div>
  );
}

export default Genesis;
