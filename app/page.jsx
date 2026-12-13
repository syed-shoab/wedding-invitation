import { EventProp, ClayFlourishes } from './clay-decor';
import { GuestWishes } from './guest-wishes';
import { Icon, Rosette } from './icons';
import { Countdown, ShareInvitation } from './invitation-actions';
import { InvitationEntrance } from './invitation-entrance';
import { MemoryArt } from './memory-art';
import { assetPath, contact, events, nikah } from './wedding';

function CelebrationCard({ event }) {
  return (
    <li className="event-card clay-paper">
      <EventProp event={event.id} />
      <div className="event-copy">
        <h3>{event.title}</h3>
        <p className="event-time"><Icon name="date" size={16} /> <span><time dateTime={event.date}>{event.day}, {event.date.slice(-2)} Dec</time> <b>·</b> {event.time}</span></p>
        <p className="event-place"><Icon name="pin" size={17} /> <span>{event.venue}, {event.city}</span></p>
        {event.note && <p className="event-note">{event.note}</p>}
      </div>
      <div className="event-actions">
        <a className="button button-berry directions" href={event.map} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${event.venue} (opens in a new tab)`}><Icon name="pin" size={16} /> Directions</a>
        <a className="button button-lilac event-calendar" href={`${assetPath}/calendar/${event.id}.ics`} download={`${event.id}.ics`} aria-label={`Add ${event.title} to calendar`}><Icon name="calendar" size={16} /> Add to calendar</a>
      </div>
    </li>
  );
}

export default function Invitation() {
  return (
    <>
      <InvitationEntrance />
      <a className="skip-link" href="#celebrations">Skip to celebrations</a>
      <main className="storybook" id="top" tabIndex={-1}>
        <section className="hero story-section" aria-labelledby="couple-names">
          <ClayFlourishes />
          <p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <span className="clay-ribbon">A Nikah invitation</span>
          <h1 id="couple-names" className="names" tabIndex={-1}>
            <span>Aqsa Mahreen</span>
            <span className="name-join">&amp;</span>
            <span className="groom-name">Mohammed Faizan Ahmed</span>
          </h1>
          <p className="hero-date"><Icon name="date" size={17} /><time dateTime={nikah.date}>21 December 2026</time><span> · {nikah.time}</span></p>
          <p className="hero-place">{nikah.venue}, {nikah.city}</p>
          <img className="invite-art" src={`${assetPath}/clay-invitation.webp`} alt="Clay wedding diorama with a bride wearing a rose hijab and a groom in a sage sherwani beneath a flower-covered arch" width="840" height="840" fetchPriority="high" />
          <a className="button button-berry hero-action" href="#celebrations">See the celebrations <Icon name="arrowDown" size={17} /></a>
        </section>

        <Countdown />

        <section id="celebrations" className="celebrations story-section" aria-labelledby="celebrations-title" tabIndex={-1}>
          <div className="section-heading">
            <span className="clay-ribbon">20–23 December 2026</span>
            <h2 id="celebrations-title">Our celebrations</h2>
          </div>
          <ul className="events-list">{events.map(event => <CelebrationCard event={event} key={event.id} />)}</ul>
          <a className="button button-light" href={`${assetPath}/wedding.ics`} download="Aqsa-and-Faizan.ics"><Icon name="calendar" size={17} /> Add all events to calendar</a>
        </section>

        <section className="blessings story-section" aria-labelledby="invited-title">
          <div className="clay-paper family-card">
            <Rosette size={35} />
            <h2 id="invited-title">Together with our families</h2>
            <p>With the blessings of the late Mrs. &amp; Mr. Al-Hajj Syed Hasham Sahab, Mrs. &amp; Mr. Syed Kazim cordially invite you to the Nikah of their beloved daughter.</p>
            <figure className="verse">
              <blockquote>
                <p className="verse-arabic" lang="ar" dir="rtl">وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
                <p>“And He placed between you affection and mercy.”</p>
              </blockquote>
              <figcaption>Surah Ar-Rum · 30:21</figcaption>
            </figure>
          </div>
        </section>

        <GuestWishes />

        <section className="memories-section story-section" aria-labelledby="memories-title">
          <div className="section-heading">
            <h2 id="memories-title">Our memories, in clay</h2>
            <p>An imagined wedding album</p>
          </div>
          <MemoryArt />
        </section>

        <footer id="duas" className="duas story-section" aria-labelledby="dua-title" tabIndex={-1}>
          <div className="section-heading">
            <Rosette size={34} />
            <h2 id="dua-title">Keep us in your duas</h2>
          </div>
          <p className="dua-arabic" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
          <p className="dua-translation">May Allah bless you both, shower His blessings upon you, and unite you in goodness.</p>
          <p className="family-signoff">With love,<br /><strong>Syed Kazim &amp; Family</strong></p>
          <div className="footer-actions">
            <a className="button button-light" href={contact.href}><Icon name="phone" size={16} /> {contact.display}</a>
            <ShareInvitation />
          </div>
        </footer>
      </main>
    </>
  );
}
