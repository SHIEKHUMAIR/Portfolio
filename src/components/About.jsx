export default function About() {
  const skills = [
    "JavaScript", "React", "Node.js", "CSS", "Tailwind", "Git", "Figma", "Next.js"
  ];

  return (
    <section id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I am a passionate frontend developer with a keen eye for design and a drive 
            to create intuitive user interfaces. I love taking complex problems and 
            turning them into simple, beautiful, and functional designs.
          </p>
          <p>
            When I am not coding, you can find me exploring new technologies, 
            reading about tech trends, or working on personal side projects.
          </p>
        </div>
        <div className="skills-container">
          {skills.map((skill, i) => (
            <span key={i} className="skill-tag">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
