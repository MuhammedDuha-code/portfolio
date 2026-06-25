import { useState } from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Geliştirme",
      skills: [
        { name: "HTML5 & CSS", level: 75 },
        { name: "JavaScript", level: 80 },
        { name: "React", level: 60 },
        { name: "Vite", level: 75 }
      ]
    },
    {
      title: "Mobil Geliştirme",
      skills: [
        { name: "Flutter", level: 85 },
        { name: "Dart", level: 80 }
      ]
    },
    {
      title: "Backend & Veritabanı",
      skills: [
        { name: "C#", level: 75 },
        { name: "SQLite", level: 70 },
        { name: "ADO.NET", level: 65 }
      ]
    },
    {
      title: "Araçlar & Metotlar",
      skills: [
        { name: "Git & GitHub", level: 70 },
        { name: "VS Code", level: 90 },
        { name: "Agile / Scrum", level: 60 }
      ]
    }
  ];

  // Kullanıcının yetenek kartına tıkladığında detay göstermesi için bir state ekleyelim (interaktivite)
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Yeteneklerim</h2>
      <p className="section-subtitle">Kullandığım teknolojiler ve yetkinlik seviyelerim</p>
      
      <div className="skills-container">
        {/* Sol Menü: Kategori Seçimi */}
        <div className="skills-tabs">
          {skillCategories.map((category, index) => (
            <button
              key={index}
              className={`skill-tab-btn glass ${activeCategory === index ? 'active' : ''}`}
              onClick={() => setActiveCategory(index)}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Sağ Panel: Seçilen Kategorinin İlerleme Barları */}
        <div className="skills-display glass">
          <h3>{skillCategories[activeCategory].title}</h3>
          <div className="skills-list">
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="progress-bar-bg">
                  {/* style içindeki width değerini dinamik olarak bağlıyoruz */}
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
