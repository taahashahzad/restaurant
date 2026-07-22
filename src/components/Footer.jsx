export default function Footer() {
  return (
    <footer style={{ background: 'var(--cream)', borderTop: '1px solid rgba(27,27,22,0.1)' }}>
      <div
        className="container footer-inner"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '2rem 0',
          fontSize: '0.8rem',
          opacity: 0.65,
          flexWrap: 'wrap',
          gap: '0.8rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.1rem',
            opacity: 1,
            color: 'var(--olive)',
          }}
        >
          Verde
        </span>
        <span>&copy; {new Date().getFullYear()} Verde Trattoria. All rights reserved.</span>
        <span>Lahore, Pakistan</span>
      </div>
    </footer>
  )
}
