export default function Header() {
  return (
    <header className="header">
      <nav>
        <ul className="nav-links">
          <li>
            <a href="#hero" title="Home">
              <img src="/home.png" alt="Home" />
            </a>
          </li>
          <li>
            <a href="#about" title="About">
              <img src="/about.png" alt="About" />
            </a>
          </li>
          <li>
            <a href="#projects" title="Projects">
              <img src="/projects.png" alt="Projects" />
            </a>
          </li>
          <li>
            <a href="#contact" title="Contact">
              <img src="/contact.png" alt="Contact" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
