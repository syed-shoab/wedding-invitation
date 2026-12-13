'use client';

import { useEffect, useRef, useState } from 'react';
import { googleCalendarUrl } from './calendar-event';
import { Icon, Rosette } from './icons';
import { assetPath, couple, nikah, nikahDayStart } from './wedding';

const countdownTarget = Date.parse(nikahDayStart);
const countdownUnits = ['Days', 'Hours', 'Minutes', 'Seconds'];

export function Countdown() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => {
      const seconds = Math.max(0, Math.ceil((countdownTarget - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) window.clearInterval(timer);
    };
    const timer = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(timer);
  }, []);

  const values = remaining === null ? null : [
    Math.floor(remaining / 86400),
    Math.floor((remaining % 86400) / 3600),
    Math.floor((remaining % 3600) / 60),
    remaining % 60,
  ];

  return (
    <section className="countdown-band story-section" aria-labelledby="countdown-title">
      <div className="section-heading">
        <span className="clay-ribbon">Save the date</span>
        <h2 id="countdown-title">{remaining === 0 ? 'Our Nikah day' : 'The Nikah countdown'}</h2>
        {remaining !== 0 && <p>Monday, 21 December 2026</p>}
      </div>
      <div className="countdown-inner">
        {remaining === 0 ? (
          <time className="countdown-date" dateTime={nikah.date}>21 December 2026</time>
        ) : (
          <dl className="countdown-units" role="timer" aria-live="off">
            {countdownUnits.map((unit, index) => (
              <div key={unit}>
                <dt>{unit}</dt>
                <dd>{values ? String(values[index]).padStart(2, '0') : '–'}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <img className="clock-art" src={`${assetPath}/clay-countdown.webp`} alt="" width="640" height="640" loading="lazy" decoding="async" />
      <a className="button button-berry" href={googleCalendarUrl(nikah)} target="_blank" rel="noopener noreferrer" aria-label="Save the Nikah date in Google Calendar (opens in a new tab)"><Icon name="calendar" size={18} /> Save the Nikah date</a>
    </section>
  );
}

export function ShareInvitation() {
  const dialog = useRef(null);
  const linkInput = useRef(null);
  const [link, setLink] = useState('');
  const [feedback, setFeedback] = useState('');

  async function shareInvitation() {
    const url = new URL(window.location.href);
    url.hash = '';
    const shareData = { title: `${couple} | Nikah Invitation`, url: url.href };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }

    setLink(url.href);
    setFeedback('');
    dialog.current.showModal();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setFeedback('Link copied.');
    } catch {
      linkInput.current.select();
      setFeedback('Select Copy from your device menu.');
    }
  }

  return (
    <>
      <button type="button" className="button button-outline share-button" onClick={shareInvitation}>
        <Icon name="share" size={17} /> <span>Share<span className="share-long"> invitation</span></span>
      </button>
      <dialog className="share-dialog" ref={dialog} aria-labelledby="share-title">
        <form method="dialog"><button type="submit" className="dialog-close" aria-label="Close share dialog"><Icon name="close" /></button></form>
        <Rosette className="section-ornament" size={36} />
        <h2 id="share-title">Share the invitation</h2>
        <label className="screen-reader-only" htmlFor="share-link">Invitation link</label>
        <input ref={linkInput} id="share-link" value={link} readOnly onFocus={event => event.currentTarget.select()} />
        <div className="share-actions">
          <button className="button button-plum" type="button" onClick={copyLink}><Icon name={feedback === 'Link copied.' ? 'check' : 'link'} size={17} /> Copy link</button>
          <a className="button calendar-link" href={`https://wa.me/?text=${encodeURIComponent(`You’re invited to the Nikah of ${couple}. ${link}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp <Icon name="arrowUpRight" size={17} /></a>
        </div>
        <p className="share-feedback" role="status">{feedback}</p>
      </dialog>
    </>
  );
}
