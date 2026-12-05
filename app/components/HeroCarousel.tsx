"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/Muis-1.webp", alt: "Potret Muis Andhika, foto 1" },
  { src: "/images/Muis-2.webp", alt: "Potret Muis Andhika, foto 2" },
  { src: "/images/Muis-3.webp", alt: "Potret Muis Andhika, foto 3" },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="hero-photo">
      <div
        className="hero-carousel"
        role="region"
        aria-label="Foto Muis Andhika"
        aria-roledescription="carousel"
      >
        <div
          className="hero-carousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              className="hero-carousel-slide"
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} dari ${slides.length}`}
              aria-hidden={activeIndex !== index}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 100vw, 45vw"
                preload={index === 0}
              />
            </div>
          ))}
        </div>
        <div className="hero-carousel-controls">
          <button
            className="carousel-toggle"
            type="button"
            aria-label={isPaused ? "Lanjutkan slideshow" : "Jeda slideshow"}
            onClick={() => setIsPaused((paused) => !paused)}
          >
            {isPaused ? "▶" : "Ⅱ"}
          </button>
          {slides.map((slide, index) => (
            <button
              className={`carousel-dot${activeIndex === index ? " active" : ""}`}
              key={slide.src}
              type="button"
              aria-label={`Tampilkan foto ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
