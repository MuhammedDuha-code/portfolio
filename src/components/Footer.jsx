export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer-section glass">
      <div className="footer-content">
        <p>&copy; {currentYear} Muhammed. Tüm hakları saklıdır.</p>
        <div className="social-links">
          <a href="https://github.com/MuhammedDuha-code" target="_blank" rel="noopener noreferrer" title="GitHub">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">LinkedIn</a>
          <a href="mailto:kilic@example.com" title="E-Posta">E-Posta</a>
        </div>
        <p className="built-with">
          React ve Vite ile geliştirilmiştir.
        </p>
      </div>
    </footer>
  );
}
