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

export default function PauseConLondon2026() {
  const [isMobile, setIsMobile] = useState(false);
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
