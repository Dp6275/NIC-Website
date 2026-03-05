"use client";

import Image from 'next/image';
import React, { useState } from "react";
import ReactCardFlip from "react-card-flip";
import eventsData from '../GenesisEventsData.json';
import { Button } from "@/components/ui/button";
import { MapPin, Clock4, Users } from 'lucide-react';

export default function GenesisTechnical() {
  const technicalData = eventsData.technical;
  const [isFlipped, setIsFlipped] = useState(Array(technicalData.length).fill(false));

  const handleFlip = (index) => {
    const newFlippedState = [...isFlipped];
    newFlippedState[index] = !newFlippedState[index];
    setIsFlipped(newFlippedState);
  };

  return (
    <section className="w-full">
      <div className="container">
        {/* Title for the Genesis Technical Events section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4 akira-expanded">
            TECHNICAL EVENTS
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mb-12"></div>
        </div>

        {/* First Row: Display 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-2 sm:gap-6 p-1 sm:p-4 md:p-6">
          {technicalData.slice(0, 3).map((event, index) => (
            <div key={index} className="relative h-56 sm:h-[500px]" style={{ height: "500px" }}>
              <ReactCardFlip
                isFlipped={isFlipped[index]}
                flipDirection="horizontal"
                containerStyle={{ height: "100%" }}
              >
                {/* Front of the card */}
                <div className="bg-background rounded-lg text-black overflow-hidden shadow-lg transition-all hover:shadow-xl relative" style={{ height: "100%", width: "100%" }}>
                  <div className="relative w-full h-full" style={{ aspectRatio: "3/4" }}>
                    <Image
                      src={event.image}
                      alt={event.title}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-top grayscale"
                      style={{ objectFit: "cover" }}
                      width={400}
                      height={500}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 pt-6 bg-white">
                      <div>
                        <h3 className="text-md md:text-xl font-bold text-nowrap akira-expanded">{event.title}</h3>
                        <p className="text-muted-foreground text-sm">{event.description}</p>
                      </div>
                      <div className="flex gap-2 justify-end mt-2">
                        <Button
                          variant="outline"
                          className="text-sm px-4 py-5"
                          onClick={() => handleFlip(index)}
                        >
                          {event.detailsText}
                        </Button>
                        <Button
                          disabled
                          className="text-sm px-4 py-5 opacity-40 cursor-not-allowed"
                        >
                          {event.registerText}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back of the card */}
                <div
                  onClick={() => handleFlip(index)}
                  className="bg-black rounded-lg text-white overflow-hidden shadow-lg transition-all hover:shadow-xl relative cursor-pointer p-4"
                  style={{ height: "100%", width: "100%" }}
                >
                  <div className="flex flex-col justify-center items-start h-full space-y-2 sm:space-y-4 p-2 sm:p-4 border-2 border-red-600 rounded-lg w-full box-border">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm sm:text-lg md:text-xl font-bold akira-expanded">{event.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm">{event.backDetails}</p>
                    <p className="flex items-center text-xs sm:text-sm">
                      <Clock4 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <strong>Timings: &nbsp;</strong> {event.timings}
                    </p>
                    <p className="flex items-center text-xs sm:text-sm">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <strong>Faculty:&nbsp;</strong>
                    </p>
                    <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                      {event.facultyCoordinators}
                    </p>
                    <p className="flex items-center text-xs sm:text-sm">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <strong>Students:&nbsp;</strong>
                    </p>
                    <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                      {event.studentCoordinators.map((coordinator, idx) => (
                        <React.Fragment key={idx}>
                          <span>{coordinator.name} - {coordinator.phone}</span>
                          {idx < event.studentCoordinators.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                    
                    {/* Information section */}
                    <p className="flex items-center text-xs sm:text-sm">
                      <strong>Info:&nbsp;</strong>
                    </p>
                    <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                      {event.information}
                    </p>
                  </div>
                </div>
              </ReactCardFlip>
            </div>
          ))}
        </div>

        {/* Second Row: Center 2 cards */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-2 sm:gap-6 p-1 sm:p-4 md:p-6 w-full max-w-4xl">
            {technicalData.slice(3, 5).map((event, index) => (
              <div key={index + 3} className="relative w-full h-56 sm:h-[500px]" style={{ height: "500px" }}>
                <ReactCardFlip
                  isFlipped={isFlipped[index + 3]}
                  flipDirection="horizontal"
                  containerStyle={{ height: "100%" }}
                >
                  {/* Front of the card */}
                  <div className="bg-background rounded-lg text-black overflow-hidden shadow-lg transition-all hover:shadow-xl relative" style={{ height: "100%", width: "100%" }}>
                    <div className="relative w-full h-full" style={{ aspectRatio: "3/4" }}>
                      <Image
                        src={event.image}
                        alt={event.title}
                        loading="eager"
                        className="absolute inset-0 w-full h-full object-top grayscale"
                        style={{ objectFit: "cover" }}
                        width={400}
                        height={500}
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-4 pt-6 bg-white">
                        <div>
                          <h3 className="text-md md:text-xl font-bold text-nowrap akira-expanded">{event.title}</h3>
                          <p className="text-muted-foreground text-sm">{event.description}</p>
                        </div>
                        <div className="flex gap-2 justify-end mt-2">
                          <Button
                            variant="outline"
                            className="text-sm px-4 py-5"
                            onClick={() => handleFlip(index + 3)}
                          >
                            {event.detailsText}
                          </Button>
                          <Button
                            disabled
                            className="text-sm px-4 py-5 opacity-40 cursor-not-allowed"
                          >
                            {event.registerText}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Back of the card */}
                  <div
                    onClick={() => handleFlip(index + 3)}
                    className="bg-black rounded-lg text-white overflow-hidden shadow-lg transition-all hover:shadow-xl relative cursor-pointer p-4"
                    style={{ height: "100%", width: "100%" }}
                  >
                    <div className="flex flex-col justify-center items-start h-full space-y-2 sm:space-y-4 p-2 sm:p-4 border-2 border-red-600 rounded-lg w-full box-border">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm sm:text-lg md:text-xl font-bold akira-expanded">{event.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm">{event.backDetails}</p>
                      <p className="flex items-center text-xs sm:text-sm">
                        <Clock4 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <strong>Timings: &nbsp;</strong> {event.timings}
                      </p>
                      <p className="flex items-center text-xs sm:text-sm">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <strong>Faculty:&nbsp;</strong>
                      </p>
                      <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                        {event.facultyCoordinators}
                      </p>
                      <p className="flex items-center text-xs sm:text-sm">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <strong>Students:&nbsp;</strong>
                      </p>
                      <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                        {event.studentCoordinators.map((coordinator, idx) => (
                          <React.Fragment key={idx}>
                            <span>{coordinator.name} - {coordinator.phone}</span>
                            {idx < event.studentCoordinators.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </p>
                      
                      {/* Information section */}
                      <p className="flex items-center text-xs sm:text-sm">
                        <strong>Info:&nbsp;</strong>
                      </p>
                      <p className='text-xs sm:text-sm pl-4 sm:pl-6'>
                        {event.information}
                      </p>
                    </div>
                  </div>
                </ReactCardFlip>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
