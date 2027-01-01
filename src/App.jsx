import { Nav, Logo, Terminal, Marquee, Pipeline, Projects, Globe, Skills, Contact, CopyEmail, Extras, Summary, Bento } from "./components";

const glow = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function App() {
  return (
    <>
      <Extras />
      <Nav />
      <main id="top">
  <section id="hero" onPointerMove={glow}><div className="wrap hero">
    <div>
      <p className="badge">Open to new opportunities</p>
      <Logo />
      <h1>Tejas Vinod <span>Sontakke</span></h1>
      <p className="role">Aspiring Cloud & DevOps Engineer, learning by building hands-on with AWS and CI/CD</p>
      <p>I build fast, accessible web apps, from the database to the pixel.</p>
      <p className="actions"><a className="btn" href="#projects">View projects</a><a className="btn ghost" href="#contact">Get in touch</a><Summary /></p>
    </div>
    <Terminal />
    </div></section>

  <Marquee />

  <section id="about" className="wrap split">
    <h2>About me</h2>
    <div>
      <p>I’m a Computer Science engineering student who enjoys building modern, user-friendly web applications. I work with React, JavaScript, Python and Flask to create clean, responsive and practical solutions. I’m always eager to learn new technologies and contribute to real-world projects.</p>
      <Bento />
    </div>
  </section>

  <section id="cloud" className="wrap">
    <h2>Heading to the cloud</h2>
    <p className="lead">Cloud computing is where I want to grow. My latest project deploys a static website to AWS S3 with GitHub Actions and IAM, and these areas interest me.</p>
    <Pipeline />
    <div className="clouds">
      <article><h3>Hosting and deployment</h3><p>Taking an app from my laptop to a public address.</p></article>
      <article><h3>Serverless</h3><p>Running backend code without managing servers.</p></article>
      <article><h3>Storage and databases</h3><p>Keeping data safe, available and ready to scale.</p></article>
      <article><h3>CI/CD</h3><p>Testing and releasing changes automatically.</p></article>
    </div>
  </section>

  <section id="projects" className="wrap">
    <h2>Projects</h2>
    <Projects />
  </section>

  <section id="skills" className="wrap split">
    <div><h2>What I work with</h2>
      <p className="hint">Drag the sphere to spin it.</p>
      <Globe /></div>
    <Skills />
  </section>

  <section id="contact" className="wrap split">
    <div>
      <h2>Let’s work together</h2>
      <p>Have a role or project in mind? Write to me at <a href="mailto:sontakketejas5@gmail.com">sontakketejas5@gmail.com</a>.</p>
      <p className="actions">
        <CopyEmail />
        <a href="https://github.com/TejasS-5" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/tejas-sontakke-775306423" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://x.com/TejasS1100" target="_blank" rel="noopener">X</a>
      </p>
    </div>
    <Contact />
  </section>
</main>
      <footer className="wrap">© {new Date().getFullYear()} Tejas Vinod Sontakke</footer>
    </>
  );
}
