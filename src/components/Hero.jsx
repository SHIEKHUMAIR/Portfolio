import profileImg from '../assets/Developer2.png';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I am <br />
            <span>Muhammad Umair</span> <br />
            A Web Developer
          </h1>
          <p className="hero-desc">
            I build beautiful, responsive, and performance-optimized web applications 
            that provide seamless user experiences.
          </p>
          <a href="#projects" className="btn">View My Work</a>
        </div>
        <div className="hero-image-container">
          <img src={profileImg} alt="Profile" className="hero-profile-img" />
        </div>
      </div>
    </section>
  );
}
