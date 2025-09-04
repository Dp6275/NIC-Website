"use client";
import React, { useState, useEffect, useRef } from "react";
import Card from "./BoardMemberCard";
import boardMembers from "./board.json";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/**
 * Shows two carousels:
 * - Board Members (normal)
 * - Joint Members (contains "joint" in urldeg)
 *
 * Always displays 3 cards in viewport (itemsPerView = 3) and scrolls one-by-one.
 */

const BoardOfDirectors = () => {
  const itemsPerView = 3;

  // split by 'joint' in urldeg
  const normalMembers = boardMembers.filter(
    (member) => !(member.urldeg && member.urldeg.includes("joint"))
  );
  const jointMembers = boardMembers.filter(
    (member) => member.urldeg && member.urldeg.includes("joint")
  );

  const Carousel = ({ members, title, direction = "right" }) => {
    // Always ensure we have at least 3 items for display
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
    const containerRef = useRef(null);
    const innerRef = useRef(null);
    const touchStartX = useRef(null);

    // If not enough items to infinite-scroll, keep the simple behavior
    useEffect(() => {
      if (total > itemsPerView) {
        // initialize for infinite mode below (handled in render logic)
      } else {
        setCurrentIndex(0);
      }
    }, [total]);

    // auto-scroll (one-by-one). Reverse direction for 'left'
    useEffect(() => {
      if (!isAutoScrolling || total <= itemsPerView) return;
      const interval = setInterval(() => {
        setCurrentIndex((prev) => {
          return direction === "left" ? prev - 1 : prev + 1;
        });
      }, 3000);
      return () => clearInterval(interval);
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
    }, [total]);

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
      <div className="mb-12" aria-roledescription="carousel">
        <h3 className="akira-expanded text-2xl md:text-3xl font-bold text-center text-white mb-8">
          {title}
        </h3>

        <div
          ref={containerRef}
          tabIndex={0}
          className="relative flex items-center justify-center cursor-crosshair"
          onMouseEnter={() => setIsAutoScrolling(false)}
          onMouseLeave={() => {
            setIsAutoScrolling(total > itemsPerView);
            setHoveredCard(null);
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          aria-label={`${title} carousel`}
          style={{ cursor: 'url("data:image/svg+xml,%3csvg width=\'32\' height=\'32\' xmlns=\'http://www.w3.org/2000/svg\'%3e%3cg fill=\'none\' stroke=\'%23ff0000\' stroke-width=\'2\'%3e%3ccircle cx=\'16\' cy=\'16\' r=\'10\'/%3e%3cpath d=\'M16 6v20M6 16h20\'/%3e%3c/g%3e%3c/svg%3e") 16 16, crosshair' }}
        >
          {/* Left Arrow */}
          <button
            onClick={prev}
            disabled={total <= itemsPerView}
            aria-label="Previous"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards Grid / Infinite Strip */}
          <div className="w-full max-w-6xl px-4 overflow-hidden">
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
                    className="relative group flex-shrink-0"
                    style={{ width: `${100 / itemsPerView}%`, padding: "0 0.75rem" }}
                    onMouseEnter={(e) => {
                      if (!member.placeholder) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!member.placeholder && hoveredCard) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="h-96 w-full">
                      {member.placeholder ? (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-red-600/50 rounded-2xl text-red-400/70 bg-black/20 backdrop-blur-sm">
                          <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-red-600/50 flex items-center justify-center">
                              <span className="text-2xl">?</span>
                            </div>
                            <p className="font-semibold">Coming Soon</p>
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
            ) : (
              <div className="grid grid-cols-3 gap-6 w-full max-w-6xl px-4">
                {visibleCards.map((member, idx) => (
                  <div
                    key={member.id || `${member.name}-${idx}`}
                    className="relative group"
                    onMouseEnter={(e) => {
                      if (!member.placeholder) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!member.placeholder && hoveredCard) {
                        setHoveredCard({ member, position: { x: e.clientX, y: e.clientY } });
                      }
                    }}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="h-96 w-full">
                      {member.placeholder ? (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-red-600/50 rounded-2xl text-red-400/70 bg-black/20 backdrop-blur-sm">
                          <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-red-600/50 flex items-center justify-center">
                              <span className="text-2xl">?</span>
                            </div>
                            <p className="font-semibold">Coming Soon</p>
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

          {/* Right Arrow */}
          <button
            onClick={next}
            disabled={total <= itemsPerView}
            aria-label="Next"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

       

        {/* Custom Tooltip */}
        {hoveredCard && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: hoveredCard.position.x + 15,
              top: hoveredCard.position.y - 60,
            }}
          >
            <div className="bg-gradient-to-r from-black via-gray-900 to-black text-white px-6 py-4 rounded-2xl shadow-2xl border border-red-600/50 backdrop-blur-sm">
              <h4 className="font-bold text-lg akira-expanded text-red-400">
                {hoveredCard.member.name}
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                {hoveredCard.member.designation}
              </p>
              <div className="absolute -bottom-2 left-6 w-4 h-4 bg-black transform rotate-45 border-r border-b border-red-600/50"></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-6 py-10 poppins-regular">
      <h2 className="akira-expanded text-3xl md:text-5xl lg:text-6xl font-bold text-center text-white mb-16">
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