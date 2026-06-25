export default function Hero() {
  return (
    <header className="hero-section glass">
      <div className="hero-content">
        <div className="badge">Yazılım Geliştiricisi</div>
        <h1 className="hero-title">
          Merhaba, Ben <span className="highlight">Muhammed</span>
        </h1>
        <p className="hero-description">
          Web ve mobil teknolojileri üzerine projeler geliştiriyorum. 
          Sıfırdan modern arayüzler tasarlamayı, kodlamayı ve yeni teknolojileri öğrenmeyi seviyorum. 
          Staj döneminde kendimi geliştirip ekibe değer katmayı hedefliyorum.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">Projeleri İncele</a>
          <a href="#contact" className="btn btn-secondary">İletişim</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob-gradient"></div>
        <div className="profile-card glass">
          <div className="profile-header">
            <span className="profile-dot"></span>
            <span className="profile-status">Yeni Fırsatlara Açık</span>
          </div>
          <div className="profile-body">
            <h3>Muhammed</h3>
            <p className="profile-subtitle">Frontend & Mobil Geliştirici</p>
            <div className="profile-tags">
              <span className="profile-tag">React</span>
              <span className="profile-tag">Flutter</span>
              <span className="profile-tag">C#</span>
              <span className="profile-tag">SQLite</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
