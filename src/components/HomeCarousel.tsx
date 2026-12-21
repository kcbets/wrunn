"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type RefObject } from "react";

type Photo = {
  src: string;
  alt: string;
  position: string;
};

const ROW_ONE: Photo[] = [
  { src: "/photos/home/card-1.jpg", alt: "Daps campus sampling table", position: "center 28%" },
  { src: "/photos/home/card-7-bubblr.jpg", alt: "Students holding sparkling water cans on campus", position: "center 16%" },
  { src: "/photos/home/card-2.jpg", alt: "Pocari Sweat ice slurry pouch by the water", position: "center 46%" },
  { src: "/photos/home/card-9-elf.jpg", alt: "Students holding sample packets at a campus table", position: "center 22%" },
  { src: "/photos/home/card-3.jpg", alt: "Guest holding a Pocari Sweat pouch", position: "38% 36%" },
];

const ROW_TWO: Photo[] = [
  { src: "/photos/home/card-4.jpg", alt: "Game week sampling with a Pocari Sweat towel", position: "center 28%" },
  { src: "/photos/home/card-8-bubblr.jpg", alt: "Student holding a Bubblr can at a campus event", position: "center 18%" },
  { src: "/photos/home/card-5.jpg", alt: "Guest drinking Pocari Sweat in sunlight", position: "72% 32%" },
  { src: "/photos/home/card-10-elf.jpg", alt: "Students holding sample packets on campus", position: "center 20%" },
  { src: "/photos/home/card-6.jpg", alt: "Sunset over the ocean with surfers", position: "center 68%" },
];

const COPIES = 3;
const IDLE_SPEED = 17;
const LERP = 0.07;
const HOVER_SPEED = 0.18;
const ROW_ONE_SHIFT = 0.36;
const ROW_TWO_SHIFT = 0.86;

type RowMotion = {
  track: HTMLDivElement;
  direction: 1 | -1;
  shift: number;
  offset: number;
  target: number;
  cycle: number;
  card: number;
  hover: number;
  hoverTarget: number;
  impulse: number;
  dragVelocity: number;
  dragging: boolean;
  pointerId: number | null;
  lastX: number;
  lastTime: number;
  startX: number;
  startY: number;
  axis: "none" | "x" | "y";
};

function frameLerp(base: number, dt: number) {
  return 1 - Math.pow(1 - base, dt * 60);
}

function wrapOffset(value: number, cycle: number) {
  if (cycle <= 0) return value;
  let next = value;
  const min = -2 * cycle;
  const max = -cycle;
  while (next <= min) next += cycle;
  while (next > max) next -= cycle;
  return next;
}

function applyTransform(track: HTMLDivElement, offset: number) {
  track.style.transform = `translate3d(${offset}px, 0, 0)`;
}

function measureRow(track: HTMLDivElement) {
  const cards = track.querySelectorAll<HTMLElement>("[data-card]");
  const first = cards[0];
  const nextCycle = cards[ROW_ONE.length];
  if (!first || !nextCycle) return null;
  return {
    card: first.getBoundingClientRect().width,
    cycle: nextCycle.offsetLeft - first.offsetLeft,
  };
}

function seedRow(row: RowMotion) {
  const measured = measureRow(row.track);
  if (!measured || measured.cycle <= 0) return;
  row.card = measured.card;
  row.cycle = measured.cycle;
  const start = -(measured.cycle + measured.card * row.shift);
  row.offset = start;
  row.target = start;
  applyTransform(row.track, start);
}

export function HomeCarousel() {
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const trackOne = rowOneRef.current;
    const trackTwo = rowTwoRef.current;
    if (!trackOne || !trackTwo) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rows: RowMotion[] = [
      {
        track: trackOne,
        direction: -1,
        shift: ROW_ONE_SHIFT,
        offset: 0,
        target: 0,
        cycle: 0,
        card: 0,
        hover: 0,
        hoverTarget: 0,
        impulse: 0,
        dragVelocity: 0,
        dragging: false,
        pointerId: null,
        lastX: 0,
        lastTime: 0,
        startX: 0,
        startY: 0,
        axis: "none",
      },
      {
        track: trackTwo,
        direction: 1,
        shift: ROW_TWO_SHIFT,
        offset: 0,
        target: 0,
        cycle: 0,
        card: 0,
        hover: 0,
        hoverTarget: 0,
        impulse: 0,
        dragVelocity: 0,
        dragging: false,
        pointerId: null,
        lastX: 0,
        lastTime: 0,
        startX: 0,
        startY: 0,
        axis: "none",
      },
    ];

    let frame = 0;
    let lastFrame = performance.now();
    let lastScrollY = window.scrollY;
    let running = false;

    const placeStatic = () => {
      for (const row of rows) seedRow(row);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;
      const damp = frameLerp(LERP, dt);
      const hoverEase = 1 - Math.exp(-dt / 0.14);

      for (const row of rows) {
        if (row.cycle <= 0) continue;
        row.hover += (row.hoverTarget - row.hover) * hoverEase;
        const speedScale = 1 - row.hover * (1 - HOVER_SPEED);
        row.impulse *= Math.exp(-dt / 0.48);
        if (!row.dragging) row.dragVelocity *= Math.exp(-dt / 0.32);

        if (!row.dragging) {
          const drift = row.direction * IDLE_SPEED * speedScale;
          row.target += (drift + row.impulse + row.dragVelocity) * dt;
        }

        const wrappedTarget = wrapOffset(row.target, row.cycle);
        const shift = wrappedTarget - row.target;
        row.target = wrappedTarget;
        row.offset += shift;
        row.offset += (row.target - row.offset) * damp;
        const wrappedOffset = wrapOffset(row.offset, row.cycle);
        row.target += wrappedOffset - row.offset;
        row.offset = wrappedOffset;
        applyTransform(row.track, row.offset);
      }

      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || motionQuery.matches) return;
      running = true;
      lastFrame = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      if (motionQuery.matches || delta === 0) return;
      rows[0].impulse = Math.max(-96, Math.min(96, rows[0].impulse - delta * 2.4));
      rows[1].impulse = Math.max(-96, Math.min(96, rows[1].impulse + delta * 2.4));
    };

    const onResize = () => {
      for (const row of rows) {
        const measured = measureRow(row.track);
        if (!measured || measured.cycle <= 0) continue;
        const cardsPast = row.card > 0 ? (-row.offset - row.cycle) / row.card : row.shift;
        row.card = measured.card;
        row.cycle = measured.cycle;
        const next = wrapOffset(-(measured.cycle + cardsPast * measured.card), measured.cycle);
        row.offset = next;
        row.target = next;
        applyTransform(row.track, next);
      }
    };

    const rowFromEvent = (event: PointerEvent) =>
      rows.find((row) => row.track.parentElement?.contains(event.target as Node));

    const onPointerDown = (event: PointerEvent) => {
      if (motionQuery.matches || event.button !== 0) return;
      const row = rowFromEvent(event);
      if (!row) return;
      row.pointerId = event.pointerId;
      row.startX = event.clientX;
      row.startY = event.clientY;
      row.lastX = event.clientX;
      row.lastTime = performance.now();
      row.axis = "none";
      row.dragVelocity = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      const row = rows.find((item) => item.pointerId === event.pointerId);
      if (!row) return;
      const dx = event.clientX - row.startX;
      const dy = event.clientY - row.startY;
      if (row.axis === "none") {
        if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
        row.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (row.axis === "y") {
          row.pointerId = null;
          return;
        }
        row.dragging = true;
        row.track.parentElement?.setPointerCapture(event.pointerId);
      }
      if (row.axis !== "x") return;
      event.preventDefault();
      const now = performance.now();
      const step = event.clientX - row.lastX;
      const elapsed = Math.max(0.008, (now - row.lastTime) / 1000);
      row.offset = wrapOffset(row.offset + step, row.cycle);
      row.target = row.offset;
      row.dragVelocity = step / elapsed;
      row.lastX = event.clientX;
      row.lastTime = now;
      applyTransform(row.track, row.offset);
    };

    const endDrag = (event: PointerEvent) => {
      const row = rows.find((item) => item.pointerId === event.pointerId);
      if (!row) return;
      if (row.dragging) {
        row.dragVelocity = Math.max(-1400, Math.min(1400, row.dragVelocity));
        row.target = row.offset;
      }
      row.dragging = false;
      row.pointerId = null;
      row.axis = "none";
    };

    const onHover = (event: PointerEvent, entering: boolean) => {
      if (event.pointerType !== "mouse") return;
      const row = rowFromEvent(event);
      if (!row) return;
      row.hoverTarget = entering ? 1 : 0;
    };

    const onPointerEnter = (event: PointerEvent) => onHover(event, true);
    const onPointerLeave = (event: PointerEvent) => onHover(event, false);

    const syncMotion = () => {
      placeStatic();
      if (motionQuery.matches) stop();
      else start();
    };

    syncMotion();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", syncMotion);

    for (const row of rows) {
      const viewport = row.track.parentElement;
      if (!viewport) continue;
      viewport.addEventListener("pointerdown", onPointerDown);
      viewport.addEventListener("pointerenter", onPointerEnter);
      viewport.addEventListener("pointerleave", onPointerLeave);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    return () => {
      stop();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", syncMotion);
      for (const row of rows) {
        const viewport = row.track.parentElement;
        if (!viewport) continue;
        viewport.removeEventListener("pointerdown", onPointerDown);
        viewport.removeEventListener("pointerenter", onPointerEnter);
        viewport.removeEventListener("pointerleave", onPointerLeave);
      }
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, []);

  return (
    <section id="work" className="home-gallery relative bg-white pb-16 sm:pb-[94px]" aria-label="Work photos">
      <GalleryRow photos={ROW_ONE} trackRef={rowOneRef} trackClass="home-gallery-track-one" />
      <div className="mt-[13px]">
        <GalleryRow photos={ROW_TWO} trackRef={rowTwoRef} trackClass="home-gallery-track-two" />
      </div>
    </section>
  );
}

function GalleryRow({
  photos,
  trackRef,
  trackClass,
}: {
  photos: Photo[];
  trackRef: RefObject<HTMLDivElement | null>;
  trackClass: string;
}) {
  const copies = Array.from({ length: COPIES }, (_, copy) => copy);

  return (
    <div className="home-gallery-viewport">
      <div ref={trackRef} className={`home-gallery-track ${trackClass}`}>
        {copies.map((copy) =>
          photos.map((photo, index) => (
            <figure
              key={`${photo.src}-${copy}`}
              data-card
              className="home-gallery-card"
              aria-hidden={copy > 0 ? true : undefined}
            >
              <div className="home-gallery-frame">
                <Image
                  src={photo.src}
                  alt={copy === 0 ? photo.alt : ""}
                  fill
                  unoptimized
                  priority={copy === 0 && index < 3}
                  draggable={false}
                  sizes="(max-width: 639px) 92vw, 32vw"
                  className="home-gallery-image object-cover"
                  style={{ objectPosition: photo.position }}
                />
              </div>
            </figure>
          )),
        )}
      </div>
    </div>
  );
}
