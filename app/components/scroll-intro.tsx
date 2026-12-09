'use client';

import { useEffect, useRef, useState } from 'react';
import PortfolioTwoPage from '../portfolio-2/portfolio-two-page';

export default function ScrollIntro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [finished, setFinished] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showIntro) return;
    const video = videoRef.current;
    if (!video) return;
    if (window.localStorage.getItem('portfolio-intro-seen') === 'true' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFinished(true);
      return;
    }
    setShowIntro(true);
    document.body.classList.add('intro-lock');
    video.pause();
    const intro = introRef.current;
    if (!intro) return;
    const update = () => {
      const max = intro.scrollHeight - intro.clientHeight;
      const progress = max > 0 ? intro.scrollTop / max : 0;
      if (video.duration) video.currentTime = Math.max(0, progress * video.duration);
      intro.style.setProperty('--intro-progress', String(progress));
      if (progress >= 0.985) {
        window.localStorage.setItem('portfolio-intro-seen', 'true');
        document.body.classList.remove('intro-lock');
        setFinished(true);
      }
    };
    intro.addEventListener('scroll', update, { passive: true });
    video.addEventListener('loadedmetadata', update);
    return () => {
      intro.removeEventListener('scroll', update);
      video.removeEventListener('loadedmetadata', update);
      document.body.classList.remove('intro-lock');
    };
  }, [showIntro]);

  return (
    <>
      {showIntro && !finished && <div ref={introRef} className="scroll-intro" aria-label="Scroll to view the portfolio introduction">
        <div className="scroll-intro__track">
          <div className="scroll-intro__stage">
            <video ref={videoRef} className="scroll-intro__video" src="/video/portfolio-intro.mp4" muted playsInline preload="auto" />
            <div className="scroll-intro__glow" />
            <span className="scroll-intro__hint">SCROLL TO ENTER ↓</span>
          </div>
        </div>
      </div>}
      <PortfolioTwoPage />
    </>
  );
}
