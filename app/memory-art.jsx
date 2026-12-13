'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { assetPath } from './wedding';

export function MemoryArt() {
  const art = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const montage = art.current;
      const animation = gsap.timeline({ paused: true, repeat: -1, yoyo: true })
        .to(montage, { y: -9, rotation: 1.7, duration: 2.6, ease: 'sine.inOut' });
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) animation.play();
        else animation.pause();
      });
      observer.observe(montage);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);

  return <img ref={art} className="memories-art" src={`${assetPath}/clay-memories.webp`} alt="Three clay portraits of a Muslim couple, with a bride in a pink hijab and a groom in a sage sherwani and cream topi" width="900" height="600" loading="lazy" decoding="async" />;
}
