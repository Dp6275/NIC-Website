import Genesis25 from '@/components/Genesis/Genesis25';
import React from 'react';

function GenesisPage() {
  return (
    <div
      className='pt-24 min-h-screen' // Ensures the container takes up at least the full height of the screen
      style={{
        backgroundImage: "url('/bg.png')", // Replace with the correct path
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Keeps the background fixed while content scrolls
      }}
    >
      <Genesis25 />
    </div>
  );
}

export default GenesisPage;
