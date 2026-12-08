export default function NotFound() {
  return (
    <div style={{
      background: 'radial-gradient(circle at top right, #3E6990 0%, #000000 60%)',
      color: '#F5F5F5',
      minHeight: '100vh',
      fontFamily: 'Red Hat Display, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem 1.5rem'
    }}>
      <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: '#F5F5F5', marginBottom: '3rem' }}>
        <img src="/PauseAI-icon.svg" alt="" style={{ width: '32px', height: '32px' }} />
        <span style={{ fontSize: '1.5rem', fontWeight: '600', whiteSpace: 'nowrap' }}>PauseCon Global</span>
      </a>
      <h1 style={{ fontSize: '2.25rem', fontWeight: '600', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
        Page not found
      </h1>
      <p style={{ color: '#D1D5DB', fontSize: '1.05rem', lineHeight: '1.65', maxWidth: '480px', marginBottom: '2rem' }}>
        There's nothing at this address. It may have moved when a past edition was archived.
      </p>
      <a
        href="/"
        style={{
          display: 'inline-block',
          color: 'rgb(255 152 30)',
          padding: '0.875rem 2rem',
          borderRadius: '0.5rem',
          border: '2px solid rgb(255 152 30)',
          fontWeight: '600',
          textDecoration: 'none'
        }}
      >
        ← Back to PauseCon
      </a>
    </div>
  );
}
