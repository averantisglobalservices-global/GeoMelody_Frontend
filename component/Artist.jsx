"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  getLayout,
  getCardGeometry,
  getOffset,
  getNextIndex,
  getDotWindow,
} from "../lib/artistCarousel";


const ACCENT = "#e9e946"; // genre text, arrow, active dot
const COUNTRY = "#9b27af";
const CARD_FADE = "rgba(18,5,42,0.96)"; // dark purple the bottom of each photo fades into

const SAMPLE_ARTISTS = [
  { id: 1, name: "Velvet Sky", genre: "Pop", country: "United States", imageUrl: "/artist1.jpg" },
  { id: 2, name: "Eli Stone", genre: "Indie", country: "Canada", imageUrl: "/artist2.jpg" },
  { id: 3, name: "Mei Tan", genre: "R&B", country: "Singapore", imageUrl: "/artist3.jpg" },
  { id: 4, name: "Luna Ray", genre: "Folk", country: "Ireland", imageUrl: "/artist4.jpg" },
  { id: 5, name: "Marco Vale", genre: "Rock", country: "Italy", imageUrl: "/artist5.jpg" },
];
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);


function ArtistCard({ artist, index, count, offset, geometry, centerWidth, wrapped, onSelect, onArtistClick }) {
  const isCenter = offset === 0;

  const nameSize = clamp(centerWidth * 0.093, 18, 36);
  const metaSize = clamp(centerWidth * 0.052, 12, 20);
  const arrowSize = clamp(centerWidth * 0.1, 28, 40);
  const padX = centerWidth * 0.075;
  const padBottom = centerWidth * 0.095;

  const Action = artist.href ? "a" : "button";
  const actionProps = artist.href ? { href: artist.href } : { type: "button" };

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}`}
      aria-hidden={!geometry.visible}
      onClick={() => onSelect(index, isCenter)}
      className={`absolute overflow-hidden transition-[left,top,width,height,opacity,border-radius] duration-500 ease-out motion-reduce:transition-none ${
        geometry.visible ? "" : "pointer-events-none"
      } ${geometry.visible && !isCenter ? "cursor-pointer" : ""}`}
      style={{
        left: geometry.left,
        top: geometry.top,
        width: geometry.width,
        height: geometry.height,
        opacity: geometry.visible ? 1 : 0,
        borderRadius: 44 * geometry.scale,
        zIndex: 10 - Math.min(Math.abs(offset), 9),
        // A card that wrapped round the end of the list jumps straight to
        // its new slot instead of sliding across the whole carousel.
        ...(wrapped ? { transition: "none" } : null),
      }}
    >
      {artist.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={artist.imageUrl}
          alt=""
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover select-none"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center text-white/25 font-bold select-none"
          style={{
            background: "linear-gradient(160deg, #6b4a7a 0%, #2a1a3d 100%)",
            fontSize: geometry.width * 0.4,
          }}
        >
          {artist.name?.[0]}
        </div>
      )}

      {/* Fade into the dark purple at the bottom, on every card */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, rgba(18,5,42,0) 52%, ${CARD_FADE} 100%)`,
        }}
      />

      {/* White frame — an overlay rather than a border, so it fades in and
          out without changing the card's size */}
      <div
        className="absolute inset-0 pointer-events-none border-4 border-white transition-opacity duration-500 motion-reduce:transition-none"
        style={{ borderRadius: 44 * geometry.scale, opacity: isCenter ? 1 : 0 }}
      />

      {/* Details — only the center card shows them */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 transition-opacity duration-500 motion-reduce:transition-none"
        style={{
          opacity: isCenter ? 1 : 0,
          pointerEvents: isCenter ? "auto" : "none",
          padding: `0 ${padX}px ${padBottom}px`,
        }}
      >
        <div className="min-w-0">
          <h3
            className="font-semibold text-white leading-tight truncate"
            style={{ fontSize: nameSize }}
          >
            {artist.name}
          </h3>
          {(artist.genre || artist.country) && (
            <p className="leading-snug truncate" style={{ fontSize: metaSize }}>
              {artist.genre && <span style={{ color: ACCENT }}>{artist.genre}</span>}
              {artist.genre && artist.country && <span className="text-white/50"> | </span>}
              {artist.country && <span style={{ color: COUNTRY }}>{artist.country}</span>}
            </p>
          )}
        </div>

        <Action
          {...actionProps}
          onClick={() => onArtistClick?.(artist)}
          aria-label={`View ${artist.name}`}
          tabIndex={isCenter ? 0 : -1}
          className="flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-colors hover:text-[#1a0838]"
          style={{
            width: arrowSize,
            height: arrowSize,
            color: ACCENT,
            borderColor: ACCENT,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = ACCENT)}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <ArrowUpRight size={arrowSize * 0.55} />
        </Action>
      </div>
    </div>
  );
}




export default function Artist({
  artists = SAMPLE_ARTISTS,
  title = "Artists",
  description = "Geomelody aims to provide artists with opportunities to present their talent, develop their professional identity and connect with a wider music community.",
  loop = true,
  initialIndex = 0,
  onArtistClick,
}){
const [active, setActive] = useState(initialIndex);
  const [width, setWidth] = useState(0);
  const stageRef = useRef(null);
  const drag = useRef({ startX: 0, active: false, moved: false });
  const previousOffsets = useRef(null);

  const count = artists.length;
  const current = clamp(active, 0, Math.max(count - 1, 0));

  // Measure the stage so card sizes follow the container, not the window.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) =>
      setWidth(entries[0].contentRect.width)
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const layout = getLayout(width);
  const offsets = artists.map((_, i) => getOffset(i, current, count, loop));

  // Work out which cards wrapped round the end of the list in this move.
  // Everything that moved normally shifted by the same number of slots, and
  // the card that is now in the center tells us how many that was. Any card
  // that didn't land where that shift predicts wrapped.
  const previous = previousOffsets.current;
  const wrapped = offsets.map(() => false);
  if (previous && previous.length === offsets.length) {
    const shift = -previous[offsets.indexOf(0)];
    offsets.forEach((offset, i) => {
      wrapped[i] = offset !== previous[i] + shift;
    });
  }
  useEffect(() => {
    previousOffsets.current = offsets;
  });

  function go(direction) {
    setActive(getNextIndex(current, count, direction, loop));
  }

  function handleSelect(index, isCenter) {
    // A swipe also ends in a click; don't treat it as picking a card.
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    if (!isCenter) setActive(index);
  }

  function handlePointerDown(e) {
    drag.current = { startX: e.clientX, active: true, moved: false };
  }

  function handlePointerMove(e) {
    if (drag.current.active && Math.abs(e.clientX - drag.current.startX) > 8) {
      drag.current.moved = true;
    }
  }

  function handlePointerEnd(e) {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.active = false;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  // The browser took over the gesture (e.g. a vertical scroll): its
  // coordinates aren't a swipe, so just stop tracking.
  function handlePointerCancel() {
    drag.current.active = false;
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  const dots = getDotWindow(current, count, loop);






    return (
           <section
      className="relative overflow-hidden px-4 sm:px-6 py-12 text-white"
     
    >
    
    
   
    

      <div className="relative mx-auto">
        <h2
          className="text-[62px] font-anton leading-none gradient-text text-center"
          
        >
          {title}
        </h2>
        <p className="mt-5 text-center text-[24px] text-white/90 mx-auto">
          {description}
        </p>

        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onPointerCancel={handlePointerCancel}
          className="relative mt-12 overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-3xl"
          style={{ height: layout ? layout.stageHeight : 320, touchAction: "pan-y" }}
        >
          {layout &&
            artists.map((artist, index) => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                index={index}
                count={count}
                offset={offsets[index]}
                geometry={getCardGeometry(offsets[index], layout)}
                centerWidth={layout.centerWidth}
                wrapped={wrapped[index]}
                onSelect={handleSelect}
                onArtistClick={onArtistClick}
              />
            ))}

          {count === 0 && (
            <p className="absolute inset-0 flex items-center justify-center text-white/50 text-sm">
              No artists yet.
            </p>
          )}
        </div>

        {dots.length > 0 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            {dots.map((index) => {
              const isActive = index === current;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Go to ${artists[index].name}`}
                  aria-current={isActive ? "true" : undefined}
                  className="h-2 rounded-full transition-all duration-300 motion-reduce:transition-none"
                  style={{
                    width: isActive ? 50 : 8,
                    background: ACCENT,
                    opacity: isActive ? 1 : 0.4,
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
    )
}