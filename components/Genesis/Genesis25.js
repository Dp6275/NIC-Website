import React from 'react';
import Image from 'next/image';
import GenesisTechnical from './GenesisTechnical/GenesisTechnical';
import GenesisNonTechnical from './GenesisNontech/GenesisNontech';
import GenesisGaming from './GenesisGaming/GenesisGaming';

function Genesis25() {
  return (
    <div className="genesis-page text-white relative px-2 md:px-8 lg:px-28">
      {/* Genesis 25 Logo */}
      <div className="text-center mt-8 mb-16">
        <div className="flex justify-center mb-4">
          <Image
            src="/genesis25/gen25logo.png"
            alt="Genesis 25"
            width={800}
            height={320}
            className="object-contain w-64 sm:w-80 md:w-96 lg:w-[800px] h-auto"
          />
        </div>
      </div>
      
      <GenesisTechnical />
      <GenesisNonTechnical />
      <GenesisGaming />
      
    </div>
  );
}

export default Genesis25;
