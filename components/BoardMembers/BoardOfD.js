"use client";
import React, { useState, useEffect, useRef } from "react";
import Card from "./BoardMemberCard";
import boardMembers from "./board.json";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/**
 * Mobile-first responsive carousel:
 * - Mobile: 1 card
 * - Tablet: 2 cards 
 * - Desktop: 3 cards
 */

const BoardOfDirectors = () => {
  const [windowWidth, setWindowWidth] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // Get responsive items per view
  const getItemsPerView = () => {
    if (!isMounted) return 1; // Default to mobile
    if (windowWidth < 768) return 1; // Mobile
    if (windowWidth < 1024) return 2; // Tablet
    return 3; // Desktop
  };

  const itemsPerView = getItemsPerView();

  // Handle window resize
  useEffect(() => {
    setIsMounted(true);
    
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Set initial width
    setWindowWidth(window.innerWidth);
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // split by 'joint' in urldeg
  const normalMembers = boardMembers.filter(
    (member) => !(member.urldeg && member.urldeg.includes("joint"))
  );
  const jointMembers = boardMembers.filter(
    (member) => member.urldeg && member.urldeg.includes("joint")
  );

  const Carousel = ({ members, title, direction = "right" }) => {
    // Always ensure we have at least required items for display
    const displayMembers = [...members];
    while (displayMembers.length < itemsPerView) {
      displayMembers.push({ placeholder: true, id: `placeholder-${displayMembers.length}` });
    }

    const total = displayMembers.length;
    const maxIndex = Math.max(0, total - itemsPerView);

    // All hooks must be called at the top level
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoScrolling, setIsAutoScrolling] = useState(total > itemsPerView);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
    const [hasFirstSwitch, setHasFirstSwitch] = useState(false);
    const containerRef = useRef(null);
    const innerRef = useRef(null);
    const touchStartX = useRef(null);

    // Reset index when itemsPerView changes
    useEffect(() => {
      setCurrentIndex(0);
      setIsAutoScrolling(total > itemsPerView);
      setHasFirstSwitch(false); // Reset first switch flag
    }, [total]);

    // auto-scroll (one-by-one). Reverse direction for 'left'
    useEffect(() => {
      if (!isAutoScrolling || total <= itemsPerView) return;
      
      let timeoutId;
      let intervalId;
      
      const startAutoScroll = () => {
        // First switch after 10 seconds
        timeoutId = setTimeout(() => {
          setCurrentIndex((prev) => {
            setHasFirstSwitch(true);
            return direction === "left" ? prev - 1 : prev + 1;
          });
          
          // Then continue with 4-second intervals
          intervalId = setInterval(() => {
            setCurrentIndex((prev) => {
              return direction === "left" ? prev - 1 : prev + 1;
            });
          }, 4000);
        }, 10000); // 10 seconds for first switch
      };
      
      startAutoScroll();
      
      return () => {
        if (timeoutId) clearTimeout(timeoutId);
        if (intervalId) clearInterval(intervalId);
      };
    }, [isAutoScrolling, total, direction]);

    // keyboard accessibility
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;
      const onKey = (e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      };
      el.addEventListener("keydown", onKey);
      return () => el.removeEventListener("keydown", onKey);
    }, []);

    // Initialize index for infinite mode
    useEffect(() => {
      const clones = itemsPerView;
      const isInfinite = total > itemsPerView;
      if (isInfinite) {
        setIsTransitionEnabled(false);
        // start at first real item
        setCurrentIndex(clones);
        // re-enable transition after paint
        requestAnimationFrame(() => requestAnimationFrame(() => setIsTransitionEnabled(true)));
      } else {
        setCurrentIndex(0);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [total, itemsPerView]);

    // Handle transitionend to jump when at clone boundaries
    useEffect(() => {
      const clones = itemsPerView;
      const isInfinite = total > itemsPerView;
      const el = innerRef.current;
      if (!el || !isInfinite) return;
      const onTransEnd = () => {
        // forward boundary: moved into right clones region
        if (currentIndex >= clones + total) {
          // jump back to the equivalent real index (without transition)
          setIsTransitionEnabled(false);
          setCurrentIndex((idx) => idx - total);
          // re-enable transition after layout
          requestAnimationFrame(() => requestAnimationFrame(() => setIsTransitionEnabled(true)));
        }
        // backward boundary: moved into left clones region
        if (currentIndex < clones) {
          setIsTransitionEnabled(false);
          setCurrentIndex((idx) => idx + total);
          requestAnimationFrame(() => requestAnimationFrame(() => setIsTransitionEnabled(true)));
        }
      };
      el.addEventListener("transitionend", onTransEnd);
      return () => el.removeEventListener("transitionend", onTransEnd);
    }, [currentIndex, total]);

    // next / prev scroll one card
    const next = () => {
      setIsAutoScrolling(false);
      setCurrentIndex((p) => p + 1);
    };
    const prev = () => {
      setIsAutoScrolling(false);
      setCurrentIndex((p) => p - 1);
    };

    // touch handlers for swipe
    const onTouchStart = (e) => {
      touchStartX.current = e.touches?.[0]?.clientX ?? null;
      setIsAutoScrolling(false);
    };
    const onTouchMove = (e) => {
      if (touchStartX.current == null) return;
      const currentX = e.touches?.[0]?.clientX ?? 0;
      const diff = touchStartX.current - currentX;
      if (diff > 50) {
        next();
        touchStartX.current = null;
      } else if (diff < -50) {
        prev();
        touchStartX.current = null;
      }
    };
    const onTouchEnd = () => {
      touchStartX.current = null;
      setIsAutoScrolling(total > itemsPerView);
    };

    // If not enough items for infinite mode, compute visible cards as before
    const getVisibleCards = () => {
      const visible = [];
      for (let i = 0; i < itemsPerView; i++) {
        const index = (currentIndex + i) % total;
        visible.push(displayMembers[index]);
      }
      return visible;
    };

    const visibleCards = getVisibleCards();

    // Early return after all hooks
    if (displayMembers.length === 0) return null;

    // Infinite setup when total > itemsPerView:
    const clones = itemsPerView;
    const isInfinite = total > itemsPerView;
    // Build extended strip: last-clones + all + first-clones
    const leftClones = isInfinite ? displayMembers.slice(-clones) : [];
    const rightClones = isInfinite ? displayMembers.slice(0, clones) : [];
    const extendedMembers = isInfinite ? [...leftClones, ...displayMembers, ...rightClones] : displayMembers;

    return (
      <div className="mb-8 md:mb-12" aria-roledescription="carousel">
        <h3 className="akira-expanded text-xl md:text-2xl lg:text-3xl font-bold text-center text-white mb-6 md:mb-8 px-4">
          {title}
        </h3>

        <div
          ref={containerRef}
          tabIndex={0}
          className="relative flex items-center justify-center px-2 sm:px-4 md:px-6"
          onMouseEnter={() => setIsAutoScrolling(false)}
          onMouseLeave={() => {
            setIsAutoScrolling(total > itemsPerView);
            setHoveredCard(null);
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          aria-label={`${title} carousel`}
          style={{ cursor: 'url("data:image/svg+xml,%3csvg width=\'32\' height=\'32\' xmlns=\'http://www.w3.org/2000/svg\'%3e%3cg fill=\'none\' stroke=\'%23000000\' stroke-width=\'2\'%3e%3ccircle cx=\'16\' cy=\'16\' r=\'10\'/%3e%3cpath d=\'M16 6v20M6 16h20\'/%3e%3c/g%3e%3c/svg%3e") 16 16, pointer' }}
        >
          {/* Left Arrow - Hidden on mobile for cleaner UX */}
          {total > itemsPerView && (
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <FaChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}

          {/* Cards Container */}
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-4xl lg:max-w-6xl overflow-hidden">
            {isInfinite ? (
              <div
                ref={innerRef}
                className={`flex ${isTransitionEnabled ? "transition-transform duration-700 ease-out" : ""}`}
                style={{
                  transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
                }}
              >
                {extendedMembers.map((member, idx) => (
                  <div
                    key={member.id || `${member.name || "ph"}-${idx}`}
                    className="relative group flex-shrink-0 px-1 sm:px-2 md:px-3 flex flex-col items-center"
                    style={{ width: `${100 / itemsPerView}%` }}
                    onMouseEnter={(e) => {
                      if (!member.placeholder && windowWidth >= 768) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!member.placeholder && hoveredCard && windowWidth >= 768) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="h-80 md:h-96 w-full flex justify-center">
                      {member.placeholder ? (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-600/30 rounded-2xl text-gray-300/70 bg-black/20 backdrop-blur-sm">
                          <div className="text-center">
                            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-gray-600/30 flex items-center justify-center">
                              <span className="text-lg md:text-2xl">?</span>
                            </div>
                            <p className="font-semibold text-sm md:text-base">Coming Soon</p>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                          <Card
                            imageSrc={member.imageUrl || "/default-image.jpg"}
                            cardImageUrl={member.cardImageUrl}
                            title={member.name}
                            subtext={member.designation}
                            urldeg={member.urldeg}
                            dataSource="board"
                          />
                        </div>
                      )}
                    </div>
                    {/* Name below the card */}
                    {!member.placeholder && (
                      <div className="-mt-10 text-center relative z-10">
                        <h3 className="text-white akira-expanded text-lg group-hover:scale-105 group-hover:rotate-1 group-hover:translate-y-2 transition-transform duration-300">{member.name}</h3>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className={`grid gap-4 md:gap-6 w-full ${
                itemsPerView === 1 ? 'grid-cols-1' : 
                itemsPerView === 2 ? 'grid-cols-2' : 
                'grid-cols-3'
              }`}>
                {visibleCards.map((member, idx) => (
                  <div
                    key={member.id || `${member.name}-${idx}`}
                    className="relative group"
                    onMouseEnter={(e) => {
                      if (!member.placeholder && windowWidth >= 768) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!member.placeholder && hoveredCard && windowWidth >= 768) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="h-80 md:h-96 w-full flex justify-center">
                      {member.placeholder ? (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-600/30 rounded-2xl text-gray-300/70 bg-black/20 backdrop-blur-sm">
                          <div className="text-center">
                            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-gray-600/30 flex items-center justify-center">
                              <span className="text-lg md:text-2xl">?</span>
                            </div>
                            <p className="font-semibold text-sm md:text-base">Coming Soon</p>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                          <Card
                            imageSrc={member.imageUrl || "/default-image.jpg"}
                            cardImageUrl={member.cardImageUrl}
                            title={member.name}
                            subtext={member.designation}
                            urldeg={member.urldeg}
                            dataSource="board"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Arrow - Hidden on mobile for cleaner UX */}
          {total > itemsPerView && (
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg"
            >
              <FaChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}
        </div>

        {/* Dots Indicator - Always visible for navigation */}
        {total > itemsPerView && (
          <div className="flex justify-center mt-6 md:mt-8 space-x-2">
            {Array.from({ length: maxIndex + 1 }, (_, i) => {
              // compute visible start index in original range for active dot
              let visibleStart = (currentIndex - (isInfinite ? clones : 0)) % total;
              if (visibleStart < 0) visibleStart += total;
              visibleStart = Math.min(visibleStart, maxIndex);
              const isActive = i === visibleStart;
              return (
                <button
                  key={i}
                  onClick={() => {
                    // map dot click to correct currentIndex (account for clones)
                    if (isInfinite) {
                      setIsTransitionEnabled(true);
                      setCurrentIndex(clones + i);
                    } else {
                      setCurrentIndex(i);
                    }
                    setIsAutoScrolling(false);
                  }}
                  className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 transform hover:scale-125 ${
                    isActive ? "bg-gray-600 shadow-lg shadow-gray-600/30 scale-125" : "bg-gray-500 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              );
            })}
          </div>
        )}

        {/* Custom Tooltip - Only on desktop */}
        {hoveredCard && windowWidth >= 768 && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: hoveredCard.position.x + 15,
              top: hoveredCard.position.y - 60,
            }}
          >
            <div className="bg-gradient-to-r from-black via-gray-900 to-black text-white px-6 py-4 rounded-2xl shadow-2xl border border-gray-600/30 backdrop-blur-sm">
              <p className="text-sm text-gray-300 font-medium">
                Click for more details
              </p>
              <div className="absolute -bottom-2 left-6 w-4 h-4 bg-black transform rotate-45 border-r border-b border-gray-600/30"></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-10 poppins-regular">
        <h2 className="akira-expanded text-2xl md:text-4xl lg:text-6xl font-bold text-center text-white mb-12 md:mb-16">
          MEET <span className="text-[#E70C17]">THE CREW</span>
        </h2>
        <div className="animate-pulse space-y-8">
          <div className="h-80 bg-gray-700 rounded-2xl"></div>
          <div className="h-80 bg-gray-700 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-10 poppins-regular">
      <h2 className="akira-expanded text-2xl md:text-4xl lg:text-6xl font-bold text-center text-white mb-12 md:mb-16">
        MEET <span className="text-[#E70C17]">THE CREW</span>
      </h2>

      {/* Normal members: auto-scroll to the right */}
      <Carousel members={normalMembers} title="Senior Board Of Directors" direction="right" />

      {/* Joint members: auto-scroll to the left */}
      <Carousel members={jointMembers} title="Joint Board Of Directors" direction="left" />
    </div>
  );
};

export default BoardOfDirectors;