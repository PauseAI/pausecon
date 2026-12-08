import { useState, useEffect, useRef } from 'react';
import Footer from '../components/footer';

const colors = {
  primary: 'rgb(255 152 30)', // Warm orange accent
  accent: '#3E6990', // Blue gradient color
  background: '#000000', // Pure black
  navBackground: 'rgba(0, 0, 0, 0.8)', // Semi-transparent for blur
  text: '#F5F5F5', // Softer white text
  subtext: '#D1D5DB', // Higher contrast gray for body text
  cardBackground: 'rgba(24, 24, 27, 0.8)', // Subtle transparency
  cardBorder: 'rgba(255, 255, 255, 0.08)', // Very subtle border
  white: '#FFFFFF', // Pure white
  darkSection: '#0A0A0A', // Slightly softer dark
  cardDark: '#18181B', // Zinc-900 equivalent
};

const galleryPhotos = [
  { src: '/brussels-2026-photos/workshop-room.jpg', alt: 'A packed PauseCon Brussels workshop room, with attendees at tables turned towards a presentation.' },
  { src: '/brussels-2026-photos/speaker.jpg', alt: 'Two facilitators at the front of a room, one speaking into a microphone beside a projected slide.' },
  { src: '/brussels-2026-photos/conversation.jpg', alt: 'PauseCon Brussels attendees in discussion around a table.' },
];

export default function PauseConBrussels2026() {
  const [isMobile, setIsMobile] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  
  const team = [
    { name: 'Moritz Pohl', title: 'Volunteer', org: 'PauseAI', image: '/MoritzPohl.jpg' },
    { name: 'Joseph Miller', title: 'Director', org: 'PauseAI UK', image: '/JosephMiller.jpg' },
    { name: 'Didier Coeurnelle', title: 'Co-organiser', org: 'PauseCon', image: '/DidierCoeurnelle.jpg' },
    { name: 'Irina Tavera', title: 'Organising Director', org: 'PauseAI Global', image: '/IrinaTavera.jpg' },
    { name: 'Matilda da Rui', title: 'Deputy Director', org: 'PauseAI UK', image: '/MatildaDaRui.jpeg' },
  ];

  const speakers = [
    { name: 'Ondřej Kolář', title: 'Member of European Parliament', org: 'European Parliament', image: '/OndrejKolar.jpg', party: 'EPP', bio: 'AFET, DROI.', role: 'Co-host' },
    { name: 'Stuart Russell', title: 'Professor of Computer Science', org: 'UC Berkeley', image: '/StuartRussell.jpeg', party: '', bio: 'Author of the standard AI textbook used in over 1,500 universities worldwide.', role: '' },
    { name: 'Brando Benifei', title: 'Member of European Parliament', org: 'European Parliament', image: '/BrandoBenifei.jpg', party: 'S&D', bio: 'Lead architect of the EU AI Act.', role: '' },
    { name: 'Saskia Bricmont', title: 'Member of European Parliament', org: 'European Parliament', image: '/SaskiaBricmont.jpg', party: 'Greens/EFA', bio: 'PEGA Committee.', role: '' },
    { name: 'Victor Negrescu', title: 'Vice-President', org: 'European Parliament', image: '/VictorNegrescu.jpg', party: 'S&D', bio: 'BURO, BUDG, SANT, JURI.', role: '' },
    { name: 'Risto Uuk', title: 'Head of European Policy and Research', org: 'Future of Life Institute', image: '/RistoUuk.jpg', party: '', bio: '', role: '' },
    { name: 'Rudi Kennes', title: 'Member of European Parliament', org: 'European Parliament', image: '/RudiKennes.jpg', party: 'The Left', bio: 'ITRE, INTA.', role: '' },
    { name: 'Loránt Vincze', title: 'Member of European Parliament', org: 'European Parliament', image: '/LorantVincze.jpg', party: 'EPP', bio: 'AFCO.', role: '' },
    { name: 'Tomislav Sokol', title: 'Member of European Parliament', org: 'European Parliament', image: '/TomislavSokol.jpg', party: 'EPP', bio: 'SANT, IMCO.', role: '' },
    { name: 'André Rodrigues', title: 'Member of European Parliament', org: 'European Parliament', image: '/AndreRodrigues.jpg', party: 'S&D', bio: 'AGRI, PECH.', role: '' },
  ];

  const facilitators = [
    { name: 'John Sherman', image: '/JohnSherman.jpeg', talk: 'Big Tent Public Engagement', bio: 'Peabody Award–winning journalist, filmmaker, and entrepreneur. CEO of Storyfarm, President of the AI Risk Network, and host of the For Humanity podcast.' },
    { name: 'Liron Shapira', image: '/LironShapira.jpg', talk: 'AI Activism Funnel', bio: 'Rationalist, entrepreneur, and host of Doom Debates – a show encouraging top experts to answer why we\'re all about to die or not.' },
    { name: 'David Wood', image: '/DavidWood.jpg', talk: 'Overcoming the AI Motivation Paradox', bio: 'Chair of London Futurists and author of 12 books about the future. Co-founded Symbian, whose OS powered the first 500 million smartphones.' },
    { name: 'Robert Whitfield', image: '/RobertWhitfield.jpg', talk: 'GAIGANow and AI Global Governance', bio: 'Campaigner for AI Global Governance for the past 7 years and convener of GAIGANow, the Global AI Governance Alliance.' },
    { name: 'Maxime Fournes', image: '/MaximeFournes.jpg', talk: 'Why Pause?', bio: 'Former Deep Learning & ML expert with 10+ years of experience. Now leading PauseAI, dedicated to promoting responsible AI development and raising awareness about catastrophic risks.' },
    { name: 'Axiom', image: '/Axiom.jpg', talk: 'Coercion over Cooperation: Forcing Governments to Answer on AI Risk Using the ECHR', bio: 'Former stand-up comedian from Scotland who spent the last 6 months working on a legal procedure to force the UK government to take a public stance on AI existential risk.' },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Dynamically set nav height for spacer
  useEffect(() => {
    if (navRef.current) {
      setNavHeight(navRef.current.offsetHeight);
    }
    const handleResize = () => {
      if (navRef.current) {
        setNavHeight(navRef.current.offsetHeight);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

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
              <img src="/PauseAI-icon.svg" alt="PauseAI" style={{ width: '32px', height: '32px', flexShrink: 0 }} />
            </a>
            <a href="/" style={{ textDecoration: 'none', color: colors.text }}>
              <span style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: '600', whiteSpace: 'nowrap' }}>PauseCon Global</span>
            </a>
          </div>
          
          <a
            href="/"
            style={{
              color: colors.subtext,
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = colors.white; }}
            onMouseOut={(e) => { e.currentTarget.style.color = colors.subtext; }}
          >
            {isMobile ? '← Back' : '← Back to PauseCon'}
          </a>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div style={{ height: navHeight }} />

      {/* Hero Section */}
      <section id="home" style={{
        paddingTop: isMobile ? '6rem' : '9rem',
        paddingBottom: isMobile ? '4rem' : '5rem',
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
          fontSize: isMobile ? '3.5rem' : '5.5rem',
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
          marginBottom: '2.5rem',
          color: colors.subtext,
          letterSpacing: '0.05em'
        }}>
          Brussels 2026
        </h2>

        <p style={{
          fontSize: isMobile ? '1.1rem' : '1.25rem',
          fontWeight: '500',
          marginBottom: '3rem',
          color: colors.text,
          letterSpacing: '0.02em'
        }}>
          21–23 February 2026
        </p>

        <a
          href="/PauseConProgramme.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = colors.primary;
            e.currentTarget.style.color = colors.background;
            e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 152, 30, 0.3)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = colors.primary;
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
          style={{
            display: 'inline-block',
            backgroundColor: 'transparent',
            color: colors.primary,
            padding: isMobile ? '0.875rem 2rem' : '1rem 3rem',
            fontSize: isMobile ? '1rem' : '1.1rem',
            borderRadius: '0.5rem',
            border: '2px solid ' + colors.primary,
            fontWeight: '600',
            textDecoration: 'none',
            transition: 'all 0.2s ease',
            letterSpacing: '0.02em'
          }}
        >
          View Programme
        </a>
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
            src="/brussels-2026-photos/european-parliament-panel.jpg"
            alt="The PauseCon Brussels panel at the front of a European Parliament meeting room, beneath an EU flag, with attendees seated at desks."
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.5rem',
            fontWeight: '600',
            marginBottom: '1rem',
            textAlign: 'center',
            lineHeight: '1.3',
            letterSpacing: '-0.02em'
          }}>
            From Risk to Responsibility: A Strategic Summit for a Global AI Pause
          </h2>
          <h3 style={{
            fontSize: isMobile ? '1.1rem' : '1.25rem',
            fontWeight: '500',
            marginBottom: '3rem',
            textAlign: 'center',
            color: colors.primary,
            letterSpacing: '0.01em'
          }}>
            A 3-day summit to build strategy and drive political action at the heart of the EU
          </h3>

          <div style={{
            backgroundColor: colors.cardBackground,
            padding: isMobile ? '1.5rem' : '2rem',
            borderRadius: '0.75rem',
            marginBottom: '2.5rem',
            border: `1px solid ${colors.cardBorder}`
          }}>
            <p style={{ marginBottom: '1.25rem', lineHeight: '1.75', fontSize: '1rem', color: colors.subtext }}>
              The uncontrolled race for superintelligence continues, posing a significant risk of human extinction. But the political window to act is opening. In February 2026, we brought our demand for a global, verifiable moratorium to the place where European law is made: Brussels.
            </p>
            <p style={{ marginBottom: '1.25rem', lineHeight: '1.75', fontSize: '1rem', color: colors.subtext }}>
              PauseCon Brussels, our second PauseCon, was <strong style={{ color: colors.text }}>not a typical conference</strong>. It was a <strong style={{ color: colors.text }}>high-impact, 3-day strategic summit</strong> designed to position the European Union as a global initiator for an AI Pause.
            </p>
            <p style={{ lineHeight: '1.75', fontSize: '1rem', color: colors.subtext, marginBottom: 0 }}>
              It combined training with <strong style={{ color: colors.text }}>real-world impact</strong>: a public conference inside the European Parliament, participatory strategy workshops, and a demonstration on Place du Luxembourg.
            </p>
          </div>

          <h3 style={{
            fontSize: isMobile ? '1.5rem' : '1.75rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            textAlign: 'center',
            letterSpacing: '-0.01em'
          }}>
            What We Did
          </h3>

          <div style={{
            display: 'grid',
            gap: '1rem'
          }}>
            {[
              { title: 'Inside the European Parliament', desc: 'The summit\'s centrepiece was a public conference held inside the European Parliament: a platform to present our policy proposals and engage directly with EU policymakers, their staff and the Brussels political community.' },
              { title: 'Strategic Workshops', desc: 'A participatory event: attendees were briefed and co-created the strategy, working on the AI Moratorium Charter, policy documents for MEPs and plans for public action.' },
              { title: 'Public Action', desc: 'A coordinated demonstration at the Place du Luxembourg, directly in front of the Parliament.' },
              { title: 'Community & Networking', desc: 'Experts, activists and organisers from the core of the PauseAI movement connected and forged alliances for the long-term international campaign.' }
            ].map((item) => (
              <div key={item.title} style={{
                backgroundColor: colors.cardBackground,
                padding: isMobile ? '1.25rem' : '1.5rem',
                borderRadius: '0.5rem',
                border: `1px solid ${colors.cardBorder}`
              }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem', color: colors.text }}>
                  {item.title}
                </h4>
                <p style={{ lineHeight: '1.65', fontSize: '0.95rem', color: colors.subtext, marginBottom: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Section - Brussels 2026 */}
      <section id="speakers" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            textAlign: 'center',
            color: colors.text,
            letterSpacing: '-0.02em'
          }}>
            Speakers
          </h2>
          <p style={{ fontSize: '1rem', textAlign: 'center', marginBottom: '3rem', color: colors.subtext }}>
            Leading voices on AI safety and policy.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '1.5rem',
          }}>
            {speakers.map((speaker, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: colors.cardBackground,
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  border: `1px solid ${colors.cardBorder}`,
                  width: '100%'
                }}
              >
                <div style={{
                  width: '100%',
                  aspectRatio: '4 / 5',
                  overflow: 'hidden'
                }}>
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top'
                    }}
                  />
                </div>
                <div style={{ padding: '1rem', textAlign: 'center' }}>
                  {speaker.role && (
                    <div style={{
                      background: `linear-gradient(to right, ${colors.primary}, transparent)`,
                      margin: '-1rem -1rem 0.75rem -1rem',
                      padding: '0.35rem 0.75rem',
                    }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: colors.background,
                      }}>
                      {speaker.role}</span>
                    </div>
                  )}
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '0.25rem', color: colors.text }}>
                    {speaker.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: colors.subtext, marginBottom: '0.125rem' }}>
                    {speaker.title}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: colors.primary, fontWeight: '500', marginBottom: speaker.party ? '0.5rem' : (speaker.bio ? '0.5rem' : 0) }}>
                    {speaker.org}
                  </p>
                  {speaker.party && (
                    <span style={{
                      display: 'inline-block',
                      fontSize: '0.7rem',
                      fontWeight: '600',
                      color: colors.text,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: `1px solid rgba(255, 255, 255, 0.15)`,
                      borderRadius: '999px',
                      padding: '0.15rem 0.6rem',
                      marginBottom: speaker.bio ? '0.5rem' : 0,
                      letterSpacing: '0.03em'
                    }}>
                      {speaker.party}
                    </span>
                  )}
                  {speaker.bio && (
                    <p style={{ fontSize: '0.75rem', color: colors.subtext, lineHeight: '1.5', fontStyle: 'italic', marginBottom: 0 }}>
                      {speaker.bio}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Facilitators */}
      <section id="facilitators" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            textAlign: 'center',
            color: colors.text,
            letterSpacing: '-0.02em'
          }}>
            Session Facilitators
          </h2>
          <p style={{ fontSize: '1rem', textAlign: 'center', marginBottom: '3rem', color: colors.subtext }}>
            They led discussions and workshops at PauseCon Brussels.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}>
            {facilitators.map((facilitator, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: colors.cardBackground,
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  border: `1px solid ${colors.cardBorder}`,
                  width: '100%',
                  display: isMobile ? 'flex' : 'block'
                }}
              >
                <div style={isMobile ? {
                  position: 'relative',
                  width: '110px',
                  minHeight: '140px',
                  flexShrink: 0,
                  alignSelf: 'stretch',
                  overflow: 'hidden'
                } : {
                  width: '100%',
                  aspectRatio: '4 / 5',
                  overflow: 'hidden'
                }}>
                  <img
                    src={facilitator.image}
                    alt={facilitator.name}
                    loading="lazy"
                    style={{
                      position: isMobile ? 'absolute' : 'static',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top'
                    }}
                  />
                </div>
                <div style={{ padding: '1rem', textAlign: isMobile ? 'left' : 'center', flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '0.25rem', color: colors.text }}>
                    {facilitator.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: colors.primary, fontWeight: '500', marginBottom: '0.5rem' }}>
                    {facilitator.talk}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: colors.subtext, lineHeight: '1.5', marginBottom: 0 }}>
                    {facilitator.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme Section */}
      <section id="programme" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            fontWeight: '600',
            marginBottom: '0.75rem',
            color: colors.text,
            letterSpacing: '-0.02em'
          }}>
            Programme
          </h2>
          <p style={{ fontSize: '1rem', marginBottom: '2rem', color: colors.subtext }}>
            The full schedule for PauseCon Brussels 2026.
          </p>
          <a
            href="/PauseConProgramme.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              backgroundColor: colors.primary,
              color: colors.background,
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1rem'
            }}
          >
            Download Programme (PDF)
          </a>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            fontWeight: '600',
            marginBottom: '2.5rem',
            textAlign: 'center',
            color: colors.text,
            letterSpacing: '-0.02em'
          }}>
            Photos
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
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
                  aspectRatio: '3 / 2',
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

      {/* Protest Section */}
      <section id="protest" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            fontWeight: '600',
            marginBottom: '2rem',
            textAlign: 'center',
            color: colors.text,
            letterSpacing: '-0.02em'
          }}>
            Protest at the European Parliament
          </h2>
          <div style={{
            borderRadius: '0.75rem',
            overflow: 'hidden',
            marginBottom: '2rem',
            border: `1px solid ${colors.cardBorder}`
          }}>
            <img
              src="/brussels-2026-photos/protest.jpg"
              alt="PauseAI protesters with placards, black balloons and a large PauseAI banner in front of the European Parliament in Brussels."
              loading="lazy"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </div>
          <p style={{ fontSize: '1rem', lineHeight: '1.75', color: colors.subtext, marginBottom: '1.5rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto 1.5rem' }}>
            On the final day of the conference, we demonstrated outside the European Parliament, calling on the EU to initiate negotiations for a global treaty to pause AI development.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: colors.text, marginBottom: '0.15rem' }}>Monday 23 February 2026</p>
              <p style={{ fontSize: '0.95rem', color: colors.primary, fontWeight: '500' }}>3:30 PM – 4:30 PM</p>
            </div>
            <p style={{ fontSize: '0.95rem', color: colors.subtext }}>Place du Luxembourg, Brussels</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
        <h2 style={{
          fontSize: isMobile ? '1.75rem' : '2.25rem',
          fontWeight: '600',
          marginBottom: '2.5rem',
          textAlign: 'center',
          color: colors.text,
          letterSpacing: '-0.02em'
        }}>
          Team
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {team.map((member, index) => (
            <div
              key={index}
              style={{
                backgroundColor: colors.cardBackground,
                padding: '1.5rem',
                borderRadius: '0.5rem',
                border: `1px solid ${colors.cardBorder}`,
                textAlign: 'center'
              }}
            >
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                overflow: 'hidden'
              }}>
                <img
                  src={member.image}
                  alt={member.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem', color: colors.text }}>{member.name}</h3>
              <p style={{ fontSize: '0.85rem', color: colors.subtext, marginBottom: '0.125rem' }}>{member.title}</p>
              <p style={{ fontSize: '0.85rem', color: colors.primary }}>{member.org}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer isMobile={isMobile} backLink />

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '2rem',
            animation: 'fadeIn 0.3s ease-in-out'
          }}
        >
          <style>
            {`
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              @keyframes zoomIn {
                from { transform: scale(0.8); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
              }
            `}
          </style>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              position: 'relative',
              animation: 'zoomIn 0.3s ease-in-out'
            }}
          >
            <img
              src={selectedPhoto}
              alt={galleryPhotos.find((p) => p.src === selectedPhoto)?.alt ?? ''}
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                width: 'auto',
                height: 'auto',
                display: 'block',
                borderRadius: '0.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
              }}
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              style={{
                position: 'absolute',
                top: '-1rem',
                right: '-1rem',
                backgroundColor: colors.white,
                color: colors.background,
                border: 'none',
                borderRadius: '50%',
                width: '2.5rem',
                height: '2.5rem',
                fontSize: '1.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
                transition: 'transform 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
