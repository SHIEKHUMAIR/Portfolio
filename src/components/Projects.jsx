export default function Projects() {
  const projects = [
    { title: "E-Commerce Platform", desc: "A full-featured online store with payment integration." },
    { title: "Task Management App", desc: "A productivity tool to organize daily workflows." },
    { title: "Social Media Dashboard", desc: "An analytics dashboard for tracking social metrics." },
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((proj, i) => (
          <div key={i} className="project-card">
            <div className="project-img"></div>
            <div className="project-info">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <a href="#" className="project-link">View Project →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
