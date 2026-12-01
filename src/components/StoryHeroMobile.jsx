import { useState, useRef, useEffect } from "react";
import DownloadButtons from "./DownloadButtons";

const STORIES = [
  "/videos/insta1.mp4",
  "/videos/insta2.mp4",
  "/videos/insta3.mp4",
  "/videos/insta4.mp4",
  "/videos/insta5.mp4",
];

const StoryHeroMobile = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % STORIES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? STORIES.length - 1 : prev - 1));
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration > 0) {
      setProgress((currentTime / duration) * 100);
    }
  };

  useEffect(() => {
    setProgress(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]);

  const handleTap = (e) => {
    // Ignore clicks on buttons or links
    if (e.target.closest("a, button")) return;

    const clickX = e.clientX;
    const width = window.innerWidth;
    if (clickX < width * 0.45) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  return (
    <section
      onClick={handleTap}
      className="relative h-dvh w-full overflow-hidden bg-black select-none md:hidden cursor-pointer"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        key={STORIES[currentIndex]}
        src={STORIES[currentIndex]}
        autoPlay
        muted
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Cinematic Dark Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/90" />

      {/* Top Instagram Story Progress Bars (sits cleanly beneath floating navbar) */}
      <div className="pointer-events-none absolute inset-x-0 top-[5.25rem] z-30 px-3">
        <div className="flex items-center gap-1.5">
          {STORIES.map((_, i) => (
            <div
              key={i}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/35 backdrop-blur-sm"
            >
              <div
                className="h-full bg-white transition-[width] duration-100 ease-linear"
                style={{
                  width:
                    i < currentIndex
                      ? "100%"
                      : i === currentIndex
                      ? `${progress}%`
                      : "0%",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Center Content & CTAs */}
      <div className="pointer-events-none relative z-30 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Glow Pill */}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-200 backdrop-blur-md">
          <span className="text-amber-400">⚡</span> Nightlife & Hangouts
        </span>

        {/* Headline */}
        <h1 className="mt-4 max-w-xs text-3xl font-black uppercase leading-[1.05] tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          Join & create hangouts in your city for{" "}
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            free
          </span>
        </h1>

        {/* Subtitle / Social Proof */}
        <p className="mt-3 text-xs font-medium text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          ⭐️ 4.8 Rating • 8,000+ partygoers across India
        </p>

        {/* Download Buttons */}
        <div className="pointer-events-auto mt-8">
          <DownloadButtons />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex flex-col items-center justify-center text-white/60">
        <span className="text-[10px] uppercase tracking-widest">
          Scroll for more
        </span>
        <span className="animate-bounce text-sm">↓</span>
      </div>
    </section>
  );
};

export default StoryHeroMobile;
