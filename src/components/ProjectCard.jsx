export default function ProjectCard({ project }) {
  const { ad, teknoloji, etiketler, aciklama, github, demo, sure } = project;
  
  return (
    <article className="project-card glass">
      <div className="project-header">
        <span className="project-duration">{sure}</span>
        <span className="project-main-tech">{teknoloji}</span>
      </div>
      
      <div className="project-body">
        <h3 className="project-title">{ad}</h3>
        <p className="project-desc">{aciklama}</p>
        
        <div className="project-tags">
          {etiketler && etiketler.map((tag, idx) => (
            <span key={idx} className="tag-badge">#{tag}</span>
          ))}
        </div>
      </div>
      
      <div className="project-footer">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
            GitHub
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            Canlı Önizleme
          </a>
        )}
      </div>
    </article>
  );
}
