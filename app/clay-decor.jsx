const motifs = {
  haldi: <><path d="M13 34c0-6 6-10 15-10h23c9 0 15 4 15 10l-4 13c-2 9-9 14-22 14s-20-5-23-14Z" fill="url(#haldi-clay)"/><ellipse cx="39.5" cy="32" rx="25" ry="9" fill="#ffe17b"/><path d="M21 32c4-7 9-5 13-9 6-6 11-2 16 1s8 1 12 8c-10 7-31 7-41 0Z" fill="#ed9a21"/><circle cx="61" cy="15" r="9" fill="#f7a42a"/><circle cx="57" cy="13" r="4" fill="#ffd76b"/><circle cx="65" cy="12" r="4" fill="#ffd76b"/><circle cx="62" cy="20" r="4" fill="#ffd76b"/><path d="M17 57c-10 0-13-8-12-13 8 0 15 5 12 13Zm45 1c6-9 12-8 15-7-3 6-8 10-15 7Z" fill="#658451"/></>,
  nikah: <><path d="M15 61V37c0-13 15-20 25-30 10 10 25 17 25 30v24H15Z" fill="url(#nikah-clay)"/><path d="M27 61V39c0-8 7-12 13-18 6 6 13 10 13 18v22Z" fill="#fff1d5"/><path d="M37 37c-6-5-11 3-6 7l9 8 9-8c5-4 0-12-6-7l-3 2Z" fill="#b13d58"/><path d="M12 63h56" stroke="#b16f8a" strokeWidth="5" strokeLinecap="round"/><circle cx="15" cy="19" r="3" fill="#ecaf55"/><circle cx="66" cy="23" r="3" fill="#ecaf55"/></>,
  walima: <><path d="M17 47h46c-2 9-10 13-23 13s-21-4-23-13Z" fill="url(#walima-clay)"/><path d="M16 43a24 24 0 0 1 48 0" fill="#d9b7ee"/><path d="M26 41c2-8 7-12 12-14" fill="none" stroke="#f4dffb" strokeWidth="3" strokeLinecap="round"/><path d="M10 45h60" stroke="#9768b3" strokeWidth="6" strokeLinecap="round"/><circle cx="40" cy="20" r="4" fill="#a464ad"/><path d="M15 16v9m-4.5-4.5h9m46-9v9m-4.5-4.5h9" stroke="#df9c43" strokeWidth="2" strokeLinecap="round"/></>,
};

const clayColors = { haldi: ['#e99538', '#b56134'], nikah: ['#edbea8', '#b86e8a'], walima: ['#d6abed', '#9362ad'] };

export function EventProp({ event }) {
  return (
    <svg className="event-prop" viewBox="0 0 80 72" width="80" height="72" aria-hidden="true">
      <defs><linearGradient id={`${event}-clay`} x2="0" y2="1"><stop stopColor={clayColors[event][0]} /><stop offset="1" stopColor={clayColors[event][1]} /></linearGradient></defs>
      {motifs[event]}
    </svg>
  );
}

export function ClayFlourishes() {
  return <div className="clay-flourishes" aria-hidden="true"><span className="puff puff-one" /><span className="puff puff-two" /><span className="floating-heart heart-one">♥</span><span className="floating-heart heart-two">♥</span><span className="floating-heart heart-three">♥</span></div>;
}
