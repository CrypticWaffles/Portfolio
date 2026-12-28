export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Miles Griffith</h1>
        <p className="hero-tagline">Full-Stack Software Developer</p>
        <p className="hero-sub">
          I like pulling apart complex problems and building systems that actually work. I
          finished my B.A.S. coursework in Software Development in December 2026 and am available now
          for full-time software engineering roles in the Seattle area or remote.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Get in Touch</a>
          <a href="/docs/Miles_Griffith_Resume.pdf" download className="btn btn-outline">Resume</a>
        </div>
      </div>
      <div className="hero-scroll-hint" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
