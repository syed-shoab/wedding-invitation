'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Icon, Rosette, Sparkle } from './icons';
import { bride, groom } from './wedding';

const petalCount = 38;

function Envelope() {
  return (
    <div className="envelope" data-envelope aria-hidden="true">
      <div className="envelope-back" />
      <div className="envelope-letter" data-letter>
        <Rosette size={26} />
        <span>{groom.firstName} <i>&amp;</i> {bride.firstName}</span>
        <small>21 December 2026</small>
      </div>
      <svg className="envelope-front" viewBox="0 0 480 296" preserveAspectRatio="none">
        <defs>
          <linearGradient id="envelope-paper" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#fff5e5" /><stop offset="1" stopColor="#d7bdae" />
          </linearGradient>
        </defs>
        <path d="M0 9 240 151 480 9V295H0Z" fill="url(#envelope-paper)" />
        <path d="M1 295 224 139m255 156L256 139" fill="none" stroke="#ac8977" strokeOpacity=".75" />
        <path d="M12 283h456M12 274h456" fill="none" stroke="#aa8571" strokeOpacity=".4" />
        <path d="m14 267 61-36m390 36-61-36M13 256l47-28m406 28-47-28" fill="none" stroke="#aa8571" strokeOpacity=".55" />
      </svg>
      <div className="envelope-flap" data-flap>
        <svg viewBox="0 0 480 170" preserveAspectRatio="none">
          <defs>
            <linearGradient id="flap-paper" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#f1ddcb" /><stop offset="1" stopColor="#fff4e0" />
            </linearGradient>
          </defs>
          <path d="M1 1H479L248 159Q240 165 232 159Z" fill="url(#flap-paper)" stroke="#bc9a82" />
          <path d="M30 15H450L246 148Q240 152 234 148Z" fill="none" stroke="#ba9880" strokeOpacity=".5" />
        </svg>
      </div>
      <div className="envelope-seal" data-seal><Rosette size={37} /></div>
    </div>
  );
}

function Petals({ layer }) {
  return (
    <div className="petal-layer" ref={layer} aria-hidden="true">
      {Array.from({ length: petalCount }, (_, index) => (
        <svg key={index} className="invitation-petal" viewBox="0 0 20 26" width="20" height="26" data-petal>
          <path d="M10 25C5 19 1 16 1 9 1 4 5 0 10 2c3-3 8 0 9 5 1 8-5 14-9 18Z" fill="currentColor" />
          <path d="M10 22c2-6 4-12 2-17" stroke="#fff1d9" strokeWidth=".65" opacity=".55" fill="none" />
        </svg>
      ))}
    </div>
  );
}

export function InvitationEntrance() {
  const dialog = useRef(null);
  const petalLayer = useRef(null);
  const opening = useRef(null);
  const petals = useRef(null);

  useEffect(() => {
    const entrance = dialog.current;
    entrance.close();
    entrance.showModal();
    entrance.querySelector('h2').focus({ preventScroll: true });

    return () => {
      opening.current?.revert();
      petals.current?.revert();
      entrance.close();
    };
  }, []);

  function dismiss() {
    dialog.current.close();
    const linkedSection = document.getElementById(window.location.hash.slice(1));
    const destination = linkedSection || document.getElementById('couple-names');
    destination?.focus({ preventScroll: true });
    linkedSection?.scrollIntoView({ behavior: 'instant' });
  }

  function scatterPetals() {
    const layer = petalLayer.current;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = width < 650 ? 23 : petalCount;
    const random = gsap.utils.random;

    petals.current = gsap.context(() => {
      const drift = gsap.timeline({ onComplete: () => gsap.set(layer, { autoAlpha: 0 }) });
      drift.set(layer, { autoAlpha: 1 }, 0);

      Array.from(layer.children).slice(0, count).forEach((petal, index) => {
        const start = random(-15, width - 5);
        const sway = random(18, Math.min(width * .22, 190)) * (index % 2 === 0 ? 1 : -1);
        const duration = random(3.8, 6.4);
        const delay = index < 15 ? random(0, .85) : random(.6, 2);
        const initialY = index < 11 ? random(-30, height * .5) : random(-125, -30);
        drift.set(petal, { x: start, y: initialY, scale: random(.46, .92), autoAlpha: 0, rotation: random(-55, 55) }, delay);
        drift.to(petal, { autoAlpha: random(.45, .91), duration: .37 }, delay);
        drift.to(petal, { y: height + 44, rotation: random(-260, 280), duration, ease: 'none' }, delay);
        drift.to(petal, {
          duration,
          keyframes: { '35%': { x: start + sway }, '66%': { x: start - sway * .27 }, '100%': { x: start + sway * .62 }, easeEach: 'sine.inOut' },
        }, delay);
        drift.to(petal, { autoAlpha: 0, duration: .72 }, delay + duration - .72);
      });
    }, layer);
  }

  function openInvitation() {
    if (opening.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dismiss();
      return;
    }

    const entrance = dialog.current;
    const envelope = entrance.querySelector('[data-envelope]');
    const letter = entrance.querySelector('[data-letter]');
    const clearance = letter.offsetTop + letter.offsetHeight + 10;
    const lift = Math.min(clearance, letter.getBoundingClientRect().top - 18);
    const restingLift = Math.min(lift, envelope.offsetHeight * .64);

    opening.current = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: () => { dismiss(); scatterPetals(); } })
        .to('[data-seal]', { scale: 1.18, rotation: -14, opacity: 0, duration: .24 })
        .to('[data-flap]', { rotationX: -173, duration: .48 }, .15)
        .set('[data-flap]', { zIndex: 1 }, .39)
        .to('.intro-heading, .intro-cta', { opacity: 0, duration: .25 }, .31)
        .to(letter, { y: -lift, duration: .58, ease: 'power2.out' }, .5)
        .set(letter, { zIndex: 6 })
        .to(letter, { y: -restingLift, duration: .27, ease: 'power2.inOut' })
        .to(entrance, { autoAlpha: 0, duration: .34 }, '+=.5');
    }, entrance);
  }

  function cancelOpening(event) {
    event.preventDefault();
    opening.current?.revert();
    dismiss();
  }

  return (
    <>
      <noscript><style>{'.invitation-intro { display: none !important; } body { overflow: visible !important; }'}</style></noscript>
      <dialog className="invitation-intro" ref={dialog} aria-labelledby="intro-title" open onCancel={cancelOpening}>
        <div className="intro-inner">
          <div className="intro-heading">
            <p className="intro-arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <h2 id="intro-title" tabIndex={-1}>{groom.firstName} <i>&amp;</i> {bride.firstName}</h2>
            <p className="intro-date"><Sparkle size={8} /> 21 December 2026 <Sparkle size={8} /></p>
          </div>
          <button type="button" className="intro-open" onClick={openInvitation}>
            <Envelope />
            <span className="button button-berry intro-cta">Open invitation <Icon name="mail" size={19} /></span>
          </button>
        </div>
      </dialog>
      <Petals layer={petalLayer} />
    </>
  );
}
