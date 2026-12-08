import { useState, useEffect, useRef } from 'react';

const colors = {
  primary: 'rgb(255 152 30)',
  accent: '#3E6990',
  background: '#000000',
  navBackground: 'rgba(0, 0, 0, 0.8)',
  text: '#F5F5F5',
  subtext: '#D1D5DB',
  cardBackground: 'rgba(24, 24, 27, 0.8)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  white: '#FFFFFF',
  darkSection: '#0A0A0A',
  cardDark: '#18181B',
};

const PROGRAMME_PDF_URL = '/pdfs/PauseCon%20London%202026%20Programme.pdf';
const PROGRAMME_THUMB_URL = '/pdfs/PauseCon%20London%202026%20Programme.jpg';

const whatHappened = [
  {
    title: 'Strategy workshops',
    description: 'Exercises and discussions to learn from PauseAI and from peers, focused on communicating catastrophic risk, building and sustaining local groups and chapters, and coalition strategy and campaign planning.',
  },
  {
    title: 'High-level talks',
    description: 'Experts in the AI safety field spoke about technology and policy, giving participants the chance to learn from those at the forefront of AI safety.',
  },
  {
    title: 'Community and networking',
    description: 'Volunteers, organisers and concerned citizens at the heart of the PauseAI movement connected with one another.',
  },
];

type Speaker = { name: string; title: string; image?: string; role?: string };

const parliamentSpeakers: Speaker[] = [
  { name: 'Dame Chi Onwurah MP', title: 'Chair of the Commons Science, Innovation and Technology Committee', image: '/ChiOnwurah.jpg', role: 'Host' },
  { name: 'Iqbal Mohamed MP', title: 'Led the December 2025 Westminster Hall debate on AI safety', image: '/IqbalMohamed.jpg', role: 'Host' },
  { name: 'Stuart Russell', title: 'Professor of Computer Science, UC Berkeley', image: '/StuartRussell.jpeg', role: 'Keynote' },
  { name: 'Brando Benifei MEP', title: 'Co-rapporteur and lead architect of the EU AI Act', image: '/BrandoBenifei.jpg', role: 'Closing keynote' },
  { name: 'Lord Tim Clement-Jones', title: 'Co-chair of the All-Party Parliamentary Group on AI', image: '/TimClementJones.jpg' },
  { name: 'Lord Lionel Tarassenko', title: 'Crossbench peer and President of Reuben College, Oxford', image: '/LionelTarassenko.jpg' },
];

const weekendSpeakers: Speaker[] = [
  { name: 'Andrea Miotti', title: 'ControlAI', image: '/AndreaMiotti.jpg' },
  { name: 'Charbel-Raphaël Segerie', title: 'CeSIA (French Center for AI Safety)', image: '/CharbelRaphaelSegerie.jpg' },
  { name: 'John Sherman', title: 'AI Risk Network', image: '/JohnSherman.jpeg' },
  { name: 'Jeremy Perret', title: 'Suboptimal AI', image: '/JeremyPerret.jpg' },
  { name: 'Didier Coeurnelle', title: 'PauseAI Belgium', image: '/DidierCoeurnelle.jpg' },
  { name: 'Toby Buckle', title: 'Political Philosophy Podcast', image: '/TobyBuckle.jpg' },
  { name: 'Anna Stewart', title: 'CTVC', image: '/AnnaStewart.jpg' },
];

const hosts: Speaker[] = [
  { name: 'Joseph Miller', title: 'PauseAI UK', image: '/JosephMiller.jpg' },
  { name: 'Matilda da Rui', title: 'PauseAI', image: '/MatildaDaRui.jpeg' },
  { name: 'Irina Tavera', title: 'PauseAI', image: '/IrinaTavera.jpg' },
  { name: 'Maxime Fournes', title: 'PauseAI', image: '/MaximeFournes.jpg' },
];

const galleryPhotos = [
  { src: '/london-2026-photos/parliament-committee-room.jpg', alt: 'A full committee room in the Houses of Parliament, with attendees at long wooden desks turning to face the camera, under chandeliers and portraits.' },
  { src: '/london-2026-photos/speaker-in-parliament.jpg', alt: 'Brando Benifei MEP speaks into a microphone at the front of a wood-panelled committee room in Parliament.' },
  { src: '/london-2026-photos/speakers-at-committee-desk.jpg', alt: 'Speakers and organisers at the committee room desk in Parliament. Seated, left to right: Lord Tim Clement-Jones, Stuart Russell, Brando Benifei MEP, Dame Chi Onwurah MP and Lord Lionel Tarassenko. Standing behind them are others including Reuben Pritchard, Clare Norburn, Joseph Miller and Iqbal Mohamed MP.' },
  { src: '/london-2026-photos/main-hall.jpg', alt: 'A full, sunlit hall of PauseCon attendees, many in orange shirts, listening to a talk from round tables.' },
];

const initials = (name: string) =>
  name.replace(/^(Dame|Lord)\s+/, '').split(/\s+/).filter((w) => /^[A-Z]/.test(w) && w !== 'MP' && w !== 'MEP').slice(0, 2).map((w) => w[0]).join('');

function SpeakerCard({ person, isMobile }: { person: Speaker; isMobile: boolean }) {
  const size = isMobile ? '80px' : '100px';
  return (
    <div style={{
      backgroundColor: colors.cardBackground,
      padding: '1.25rem 1rem',
      borderRadius: '0.75rem',
      border: `1px solid ${colors.cardBorder}`,
      textAlign: 'center'
    }}>
      {person.image ? (
        <img
          src={person.image}
          alt={person.name}
          loading="lazy"
          style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', display: 'block', margin: '0 auto 0.75rem' }}
        />
      ) : (
        <div aria-hidden="true" style={{
          width: size,
          height: size,
          borderRadius: '50%',
          margin: '0 auto 0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255, 152, 30, 0.12)',
          border: '1px solid rgba(255, 152, 30, 0.35)',
          color: colors.primary,
          fontSize: isMobile ? '1.5rem' : '1.8rem',
          fontWeight: '600'
        }}>
          {initials(person.name)}
        </div>
      )}
      <h3 style={{ fontSize: isMobile ? '0.9rem' : '0.95rem', fontWeight: '600', marginBottom: '0.25rem', lineHeight: '1.3' }}>
        {person.name}
      </h3>
      <p style={{ fontSize: '0.75rem', color: colors.subtext, lineHeight: '1.4', marginBottom: person.role ? '0.5rem' : 0 }}>
        {person.title}
      </p>
      {person.role && (
        <span style={{
          display: 'inline-block',
          fontSize: '0.65rem',
          fontWeight: '600',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: colors.primary,
          opacity: 0.85
        }}>
          {person.role}
        </span>
      )}
    </div>
  );
}

export default function PauseConLondon2026() {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [navHeight, setNavHeight] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (navRef.current) setNavHeight(navRef.current.offsetHeight);
    const handleResize = () => {
      if (navRef.current) setNavHeight(navRef.current.offsetHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const card = {
    backgroundColor: colors.cardBackground,
    padding: isMobile ? '1.5rem' : '2rem',
    borderRadius: '0.75rem',
    border: `1px solid ${colors.cardBorder}`,
  };

  const sectionHeading = {
    fontSize: isMobile ? '1.75rem' : '2.25rem',
    fontWeight: '600',
    marginBottom: '2rem',
    textAlign: 'center' as const,
    letterSpacing: '-0.02em',
  };

  const paragraph = { marginBottom: '1.25rem', lineHeight: '1.75', fontSize: '1rem', color: colors.subtext };

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedPhoto(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <div style={{
      background: 'radial-gradient(circle at top right, #3E6990 0%, #000000 60%)',
      backgroundAttachment: 'fixed',
      color: colors.text,
      minHeight: '100vh',
      fontFamily: 'Red Hat Display, sans-serif'
    }}>
      {/* Navigation */}
      <nav ref={navRef} style={{
        position: 'fixed',
        width: '100%',
        top: 0,
        left: 0,
        backgroundColor: colors.navBackground,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '1rem 1.5rem',
        zIndex: 1000,
        borderBottom: `1px solid ${colors.cardBorder}`
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a href="https://pauseai.info" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center' }}>
              <img src="/PauseAI-icon.svg" alt="PauseAI" style={{ width: '32px', height: '32px' }} />
            </a>
            <a href="/" style={{ textDecoration: 'none', color: colors.text }}>
              <span style={{ fontSize: '1.5rem', fontWeight: '600' }}>PauseCon</span>
            </a>
          </div>
          <a
            href="/"
            style={{
              color: colors.subtext,
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              letterSpacing: '0.01em'
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = colors.white; }}
            onMouseOut={(e) => { e.currentTarget.style.color = colors.subtext; }}
          >
            ← Back to PauseCon
          </a>
        </div>
      </nav>

      <div style={{ height: navHeight }} />

      {/* Hero */}
      <section style={{
        paddingTop: isMobile ? '5rem' : '7rem',
        paddingBottom: isMobile ? '3rem' : '4rem',
        textAlign: 'center',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem'
      }}>
        <div style={{
          display: 'inline-block',
          padding: '0.35rem 0.9rem',
          marginBottom: '1.5rem',
          borderRadius: '999px',
          border: `1px solid ${colors.cardBorder}`,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          fontSize: '0.75rem',
          fontWeight: '600',
          letterSpacing: '0.1em',
          color: colors.subtext,
          textTransform: 'uppercase'
        }}>
          Past Event
        </div>
        <h1 style={{
          fontSize: isMobile ? '3rem' : '5rem',
          fontWeight: '600',
          marginBottom: '0.5rem',
          letterSpacing: '-0.03em',
          lineHeight: '1.1'
        }}>
          PauseCon
        </h1>
        <h2 style={{
          fontSize: isMobile ? '1.5rem' : '2rem',
          fontWeight: '400',
          marginBottom: '2rem',
          color: colors.subtext,
          letterSpacing: '0.05em'
        }}>
          London 2026
        </h2>
        <p style={{
          fontSize: isMobile ? '1.05rem' : '1.2rem',
          fontWeight: '500',
          marginBottom: '0.5rem',
          color: colors.text,
          letterSpacing: '0.02em'
        }}>
          5–7 September 2026
        </p>
        <p style={{
          fontSize: isMobile ? '1.05rem' : '1.2rem',
          maxWidth: '640px',
          margin: '1.5rem auto 0',
          color: colors.subtext,
          lineHeight: '1.65',
          letterSpacing: '0.01em'
        }}>
          PauseAI's flagship training event: three days of workshops, talks and concrete outreach activities for those building the global movement to pause the development of superintelligence.
        </p>
      </section>

      {/* Banner photo */}
      <section style={{ padding: isMobile ? '0 1rem' : '0 2rem' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          borderRadius: '0.75rem',
          overflow: 'hidden',
          border: `1px solid ${colors.cardBorder}`
        }}>
          <img
            src="/london-2026-photos/group-cheering.jpg"
            alt="About 80 PauseCon attendees in orange PauseAI shirts cheer with their arms raised, beneath two PauseCon '26 London banners."
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </div>
      </section>

      {/* About */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <h2 style={sectionHeading}>About the event</h2>
          <div style={card}>
            <p style={paragraph}>
              PauseCon London 2026 was the third edition of PauseCon: a three-day gathering for volunteers who want to take meaningful action on one of the most urgent issues of our time – ensuring that AI development does not outpace humanity's ability to keep it safe.
            </p>
            <p style={{ ...paragraph, marginBottom: 0 }}>
              The conference opened with a packed weekend of workshops, talks and concrete outreach activities. Participants received training in community building, effective communication and digital organising, along with a canvassing session to put those skills into practice. On Monday 7 September, participants attended a panel discussion featuring prominent UK politicians with legislative expertise on AI.
            </p>
          </div>
        </div>
      </section>

      {/* What happened */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={sectionHeading}>What we did</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '1.5rem'
          }}>
            {whatHappened.map((item) => (
              <div key={item.title} style={card}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '0.75rem', color: colors.primary, letterSpacing: '-0.01em' }}>
                  {item.title}
                </h3>
                <p style={{ marginBottom: 0, fontSize: '0.95rem', color: colors.subtext, lineHeight: '1.7' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parliament speakers */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ ...sectionHeading, marginBottom: '0.5rem' }}>Confronting AI Risk</h2>
          <p style={{ textAlign: 'center', color: colors.subtext, fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
            Monday 7 September, Committee Room 14, Houses of Parliament.
            <br />
            A conference on the national security and existential risks of frontier AI development.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: isMobile ? '1rem' : '1.25rem'
          }}>
            {parliamentSpeakers.map((person) => (
              <SpeakerCard key={person.name} person={person} isMobile={isMobile} />
            ))}
          </div>
        </div>
      </section>

      {/* Weekend speakers */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ ...sectionHeading, marginBottom: '0.5rem' }}>Weekend speakers</h2>
          <p style={{ textAlign: 'center', color: colors.subtext, fontSize: '0.95rem', marginBottom: '2.5rem' }}>
            Talks and workshops on Saturday 5 and Sunday 6 September.
          </p>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: isMobile ? '1rem' : '1.25rem'
          }}>
            {weekendSpeakers.map((person) => (
              <div key={person.name} style={{ width: isMobile ? 'calc(50% - 0.5rem)' : 'calc((100% - 3.75rem) / 4)' }}>
                <SpeakerCard person={person} isMobile={isMobile} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hosts */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={sectionHeading}>Hosts</h2>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: isMobile ? '1rem' : '1.25rem'
          }}>
            {hosts.map((person) => (
              <div key={person.name} style={{ width: isMobile ? 'calc(50% - 0.5rem)' : 'calc((100% - 3.75rem) / 4)' }}>
                <SpeakerCard person={person} isMobile={isMobile} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          gap: isMobile ? '1.75rem' : '3rem',
          backgroundColor: colors.cardBackground,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: '0.75rem',
          padding: isMobile ? '1.75rem 1.5rem' : '2.5rem 3rem'
        }}>
          <a
            href={PROGRAMME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the PauseCon London 2026 programme (PDF)"
            style={{
              display: 'block',
              flexShrink: 0,
              width: isMobile ? '180px' : '220px',
              borderRadius: '0.5rem',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            <img
              src={PROGRAMME_THUMB_URL}
              alt="First page of the PauseCon London 2026 programme"
              loading="lazy"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </a>
          <div style={{ flex: 1, textAlign: isMobile ? 'center' : 'left' }}>
            <h2 style={{
              fontSize: isMobile ? '1.75rem' : '2.25rem',
              fontWeight: '600',
              marginBottom: '0.75rem',
              letterSpacing: '-0.02em'
            }}>
              Programme
            </h2>
            <p style={{ fontSize: '1rem', marginBottom: '1.5rem', color: colors.subtext, lineHeight: '1.7' }}>
              The full three-day schedule for PauseCon London 2026, 5–7 September.
            </p>
            <a
              href={PROGRAMME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '0.875rem 2rem',
                backgroundColor: colors.primary,
                color: colors.background,
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                letterSpacing: '0.02em'
              }}
            >
              Download Programme (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={sectionHeading}>Photos</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '1rem'
          }}>
            {galleryPhotos.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedPhoto(photo.src)}
                style={{
                  cursor: 'zoom-in',
                  padding: 0,
                  background: 'none',
                  borderRadius: '0.5rem',
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  border: `1px solid ${colors.cardBorder}`
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.92)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            cursor: 'zoom-out'
          }}
        >
          <img
            src={selectedPhoto}
            alt={galleryPhotos.find((p) => p.src === selectedPhoto)?.alt ?? ''}
            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '0.5rem' }}
          />
        </div>
      )}

      {/* Supported by */}
      <section style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          textAlign: 'center',
          ...card,
        }}>
          <p style={{
            fontSize: '0.75rem',
            fontWeight: '600',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: colors.primary,
            marginBottom: '0.75rem'
          }}>
            Supported by
          </p>
          <p style={{ fontSize: '0.95rem', color: colors.subtext, lineHeight: '1.65', marginBottom: 0 }}>
            PauseCon London 2026 was made possible in great part by the generous support of <strong style={{ color: colors.text }}>Bill Wildi</strong>.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: isMobile ? '3rem 1.5rem' : '4rem 2rem',
        borderTop: `1px solid ${colors.cardBorder}`,
        textAlign: 'center',
        color: colors.subtext,
        fontSize: '0.9rem'
      }}>
        <p style={{ marginBottom: '1rem' }}>Organised by</p>
        <div style={{ marginBottom: '1rem' }}>
          <a href="https://pauseai.info" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}>
            <img src="/PauseAI-logo-white.svg" alt="PauseAI" style={{ height: '48px', width: 'auto' }} />
          </a>
        </div>
        <p style={{ marginBottom: '1.5rem' }}>
          <a href="https://pauseai.info" target="_blank" rel="noopener noreferrer" style={{ color: colors.primary, textDecoration: 'none' }}>
            pauseai.info
          </a>
        </p>
        <p style={{ marginBottom: 0 }}>© {currentYear} PauseAI</p>
      </footer>
    </div>
  );
}
