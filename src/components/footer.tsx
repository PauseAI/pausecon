// Shared page footer. Inner pages pass `backLink` to get a link to the homepage.
export default function Footer({ isMobile, backLink = false }: { isMobile: boolean; backLink?: boolean }) {
  const primary = 'rgb(255 152 30)';
  return (
    <footer style={{
      padding: isMobile ? '3rem 1.5rem' : '4rem 2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      textAlign: 'center',
      color: '#D1D5DB',
      fontSize: '0.9rem'
    }}>
      {backLink && (
        <p style={{ marginBottom: '2rem' }}>
          <a href="/" style={{ color: primary, textDecoration: 'none' }}>← Back to PauseCon</a>
        </p>
      )}
      <p style={{ marginBottom: '1rem' }}>Organised by</p>
      <div style={{ marginBottom: '1rem' }}>
        <a href="https://pauseai.info" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }}>
          <img src="/PauseAI-logo-white.svg" alt="PauseAI" style={{ height: '48px', width: 'auto' }} />
        </a>
      </div>
      <p style={{ marginBottom: '1.5rem' }}>
        <a href="https://pauseai.info" target="_blank" rel="noopener noreferrer" style={{ color: primary, textDecoration: 'none' }}>
          pauseai.info
        </a>
      </p>
      <p style={{ marginBottom: 0 }}>© {new Date().getFullYear()} PauseAI</p>
    </footer>
  );
}
