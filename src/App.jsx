import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // AŞAMA 2: Tema (Karanlık/Aydınlık) durumunu saklıyoruz.
  // AŞAMA 3: İlk değeri localStorage'dan okuyoruz (lazy initialization).
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // AŞAMA 2 & 3: Tema değişimini tetikleyen fonksiyon.
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // AŞAMA 3: Tema state'i her değiştiğinde bu yan etki (side effect) tetiklenir.
  // HTML tag'ine 'data-theme' attribute ekleriz ve seçimi localStorage'da saklarız.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Ekrana kaydırma ile giren bileşenleri tespit etmek için Intersection Observer kullanıyoruz
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      },
      { threshold: 0.1 } // Elemanın %10'u ekrana girdiğinde tetiklensin
    );

    // Gözlemlemek istediğimiz sınıfları seçiyoruz
    const animatedElements = document.querySelectorAll('.section, .hero-section');
    animatedElements.forEach((el) => observer.observe(el));

    // Cleanup fonksiyonu: Bileşen kaldırıldığında dinleyicileri temizleyerek hafıza sızıntılarını önler
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-container">
      {/* Arka planda yavaşça hareket eden yumuşak ışık küreleri (Pure CSS) */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>
      {/* 
        Navbar bileşenine veri (theme) ve bu veriyi değiştirme yetkisi (toggleTheme) 
        olan fonksiyonu prop olarak geçiyoruz. Buna "State Lifting Up" denir.
      */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}