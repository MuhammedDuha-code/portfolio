export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar glass">
      <div className="nav-logo">
        Muhammed<span className="logo-accent">.dev</span>
      </div>
      <div className="nav-links">
        <a href="#projects">Projeler</a>
        <a href="#skills">Yetenekler</a>
        <a href="#contact">İletişim</a>
        <button 
          onClick={toggleTheme} 
          className="theme-toggle-btn"
          aria-label="Tema Değiştir"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
