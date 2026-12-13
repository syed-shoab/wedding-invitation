'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import { bride, groom, guestbookEndpoint as endpoint } from './wedding';

const draftKey = 'aqsa-faizan-wish-draft';

export function GuestWishes() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const nameInput = useRef(null);
  const messageInput = useRef(null);

  useEffect(() => {
    try {
      const draft = JSON.parse(window.localStorage.getItem(draftKey));
      if (typeof draft?.name === 'string') setName(draft.name.slice(0, 80));
      if (typeof draft?.message === 'string') setMessage(draft.message.slice(0, 500));
    } catch {}
  }, []);

  async function submitWish(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const wish = { name: name.trim(), message: message.trim() };
    if (!wish.name || !wish.message) {
      setStatus('Please enter your name and a wish.');
      (wish.name ? messageInput : nameInput).current.focus();
      return;
    }

    let draftSaved = false;
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(wish));
      draftSaved = true;
    } catch {}

    if (!endpoint) {
      setStatus(draftSaved ? 'Draft saved on this device.' : 'This browser could not save your draft. You can copy your wish for now.');
      return;
    }

    inFlight.current = true;
    setSending(true);
    setStatus('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams(wish),
      });
      if (!response.ok) throw new Error('Wish delivery failed');
      setName('');
      setMessage('');
      setStatus('Your wish was sent. Thank you!');
      try { window.localStorage.removeItem(draftKey); } catch {}
    } catch {
      setStatus(draftSaved ? 'Your wish couldn’t be sent. Your draft is saved here so you can try again.' : 'Your wish couldn’t be sent. Please try again.');
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <section id="wishes" className="wishes-section story-section" aria-labelledby="wishes-title" tabIndex={-1}>
      <div className="section-heading">
        <span className="clay-letter" aria-hidden="true"><Icon name="mail" size={32} /><b>♥</b></span>
        <h2 id="wishes-title">Love, in your words</h2>
        <p>Leave a wish or a dua for {groom.firstName} and {bride.firstName}.</p>
      </div>
      {!endpoint && <noscript><style>{'#wishes .wishes-form { display: none; }'}</style><p>Enable JavaScript to save a draft.</p></noscript>}
      <form className="wishes-form clay-paper" action={endpoint || undefined} method="post" onSubmit={submitWish}>
        <label htmlFor="wish-name">Your name</label>
        <input id="wish-name" ref={nameInput} name="name" autoComplete="name" placeholder="Who’s sending love?" value={name} onChange={event => setName(event.target.value)} maxLength={80} required />
        <label htmlFor="wish-message">Your wish</label>
        <textarea id="wish-message" ref={messageInput} name="message" placeholder="May Allah fill your home with love and laughter…" value={message} onChange={event => setMessage(event.target.value)} maxLength={500} rows={5} aria-describedby="wish-count" required />
        <p id="wish-count" className="wish-count">{message.length}/500</p>
        <button className="button button-berry" type="submit" disabled={sending}><Icon name={endpoint ? 'heart' : 'mail'} size={17} />{sending ? 'Sending…' : endpoint ? 'Send your wish' : 'Save draft'}</button>
        {!endpoint && <p className="wishes-note">The guestbook is being set up. You can save a draft here in the meantime.</p>}
        <p className="wish-status" role="status">{status}</p>
      </form>
    </section>
  );
}
