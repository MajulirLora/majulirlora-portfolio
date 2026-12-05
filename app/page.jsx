export default function Home() {
  const projects = [
    {
      title: 'Developer Portfolio',
      category: 'Web Platform',
      description: 'A polished personal website built to showcase projects, skills, and open-source work.',
      href: 'https://github.com/MajulirLora/majulirlora-portfolio',
      accent: 'lime',
    },
  ];

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Home">ML<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="https://github.com/MajulirLora" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow"><span /> Available for opportunities</div>
        <h1>Building ideas<br/>into <em>digital</em><br/>experiences.</h1>
        <div className="hero-bottom">
          <p>Developer crafting clean interfaces, practical systems, and thoughtful open-source projects.</p>
          <a className="circle-link" href="#work" aria-label="Explore selected work">↓</a>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <p>01 / Selected work</p>
          <h2>Featured projects</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-art ${project.accent}`}>
                <div className="browser"><i /><i /><i /></div>
                <div className="art-copy"><span>0{index + 1}</span><strong>{project.title}</strong></div>
              </div>
              <div className="project-meta">
                <div><p>{project.category}</p><h3>{project.title}</h3></div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}>↗</a>
              </div>
            </article>
          ))}
          <article className="coming-card">
            <span>●</span>
            <div><p>More on GitHub</p><h3>Explore the<br/>latest builds</h3></div>
            <a href="https://github.com/MajulirLora?tab=repositories" target="_blank" rel="noreferrer">View repositories ↗</a>
          </article>
        </div>
      </section>

      <section className="about" id="about">
        <p>02 / About</p>
        <div>
          <h2>Developer &amp;<br/><em>builder.</em></h2>
          <p>I’m MajulirLora — focused on building reliable, accessible digital products and continuously improving through open-source work.</p>
        </div>
      </section>

      <footer>
        <h2>Let’s build<br/>something great.</h2>
        <a href="https://github.com/MajulirLora" target="_blank" rel="noreferrer">github.com/MajulirLora ↗</a>
        <p>© 2026 MajulirLora</p>
      </footer>
    </main>
  );
}
