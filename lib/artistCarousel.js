// lib/artistCarousel.js

// Card width as a fraction of the center card, by distance from the center
// (center, next to it, two away). Measured from the design: 366 / 285 / 229px.
export const SCALES = [1, 0.78, 0.625];

// Card height / width. Measured from the design: 482/366, 376/285 and 302/229 all come to ~1.318.
export const ASPECT = 1.318;

// At and above this container width, all five cards fit side by side exactly
// as in the design. Below it, only the center card is sized for the screen
// and its neighbours peek in from the edges.
const FIT_BREAKPOINT = 900;

// Cards further than this from the center share one parked position (and are
// hidden), so a long list doesn't need unbounded geometry.
const MAX_GEOMETRY_DISTANCE = 3;

// How many slots away from the center a card is: 0 = center, -1 = one to the
// left, 2 = two to the right. In a looping carousel the list wraps, so the
// offset is the shortest way round.
export function getOffset(index, active, count, loop = true) {
  const raw = index - active;
  if (!loop) return raw;
  const half = Math.floor(count / 2);
  return ((((raw + half) % count) + count) % count) - half;
}

export function getNextIndex(active, count, direction, loop = true) {
  if (count === 0) return 0;
  if (loop) return (active + direction + count) % count;
  return Math.min(Math.max(active + direction, 0), count - 1);
}

export function getLayout(containerWidth) {
  if (!(containerWidth > 0)) return null;

  const fit = containerWidth >= FIT_BREAKPOINT;
  const gap = fit ? 30 : 16;

  // Fit mode solves for the center width so that
  //   center + 2*(side1 + side2) + 4*gap === containerWidth
  const centerWidth = fit
    ? (containerWidth - 4 * gap) / (1 + 2 * (SCALES[1] + SCALES[2]))
    : Math.min(containerWidth * 0.58, 340);

  return {
    containerWidth,
    gap,
    centerWidth,
    stageHeight: centerWidth * ASPECT,
  };
}

// Where a card sits, given its offset from the center. Cards are positioned
// outward from the center card's edge, each one gap away from the last, with
// the left side a mirror image of the right.
export function getCardGeometry(offset, layout) {
  const { containerWidth, gap, centerWidth, stageHeight } = layout;
  const distance = Math.min(Math.abs(offset), MAX_GEOMETRY_DISTANCE);
  const widthAt = (d) => centerWidth * SCALES[Math.min(d, SCALES.length - 1)];

  const width = widthAt(distance);
  const height = width * ASPECT;

  let left;
  if (distance === 0) {
    left = containerWidth / 2 - width / 2;
  } else {
    // left edge of the card at this distance, on the right-hand side
    let edge = containerWidth / 2 + centerWidth / 2 + gap;
    for (let d = 1; d < distance; d++) edge += widthAt(d) + gap;
    left = offset > 0 ? edge : containerWidth - edge - width;
  }

  return {
    left,
    top: (stageHeight - height) / 2,
    width,
    height,
    scale: SCALES[Math.min(distance, SCALES.length - 1)],
    visible: Math.abs(offset) <= 2,
  };
}

// The pagination dots: the active one with its neighbours either side.
export function getDotWindow(active, count, loop = true) {
  if (count < 2) return [];
  const previous = loop ? (active - 1 + count) % count : active - 1;
  const next = loop ? (active + 1) % count : active + 1;
  return [...new Set([previous, active, next])].filter(
    (index) => index >= 0 && index < count
  );
}
