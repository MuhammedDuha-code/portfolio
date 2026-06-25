import { useState } from 'react';
import projectData from '../data/data.json';
import ProjectCard from './ProjectCard';

export default function Projects() {
  // AŞAMA 2: Dinamik filtreleme için state tanımlıyoruz.
  // Varsayılan olarak "Hepsi" seçili.
  const [selectedTag, setSelectedTag] = useState('Hepsi');

  // Benzersiz etiketlerin (tag) listesini otomatik oluşturuyoruz
  // Tüm projelerin etiketlerini tek bir dizide toplayıp Set kullanarak tekilleştiriyoruz
  const allTags = ['Hepsi', ...new Set(projectData.flatMap(p => p.etiketler || []))];

  // Seçilen etikete göre projeleri filtreliyoruz
  const filteredProjects = selectedTag === 'Hepsi' 
    ? projectData 
    : projectData.filter(p => p.etiketler && p.etiketler.includes(selectedTag));

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projelerim</h2>
      <p className="section-subtitle">Staj ve kişisel gelişim sürecimde yaptığım bazı çalışmalar</p>
      
      {/* Filtre Butonları */}
      <div className="filter-buttons">
        {allTags.map((tag, index) => (
          <button
            key={index}
            onClick={() => setSelectedTag(tag)}
            className={`filter-btn ${selectedTag === tag ? 'active' : ''}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Proje Kartları Izgarası */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
