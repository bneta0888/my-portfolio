function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Python"]

  const projects = [
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built with React. Deployed on Vercel.",
      link: "#"
    }
  ]

  return  (
    <div style={{ fontFamily: "Arial", maxWidth: "800px", margin: "0 auto", padding: "2rem", lineHeight: "1.6" }}>
      
      {/* Hero */}
      <section style={{ marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Hi, I'm Binita 👋</h1>
        <p style={{ fontSize: "1.2rem", color: "#555" }}>
          IT Student in 6th Semester | Aspiring Full Stack Developer
        </p>
        <p>
          I build web apps using React and Python. Currently learning by doing —
          one project at a time.
        </p>
      </section>

      {/* Skills */}
      <section style={{ marginBottom: "3rem" }}>
        <h2>🛠 Skills</h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {skills.map(skill => (
            <span key={skill} style={{
              background: "#e0f0ff",
              padding: "0.4rem 1rem",
              borderRadius: "20px",
              fontWeight: "bold",
              color: "#0066cc"
            }}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section style={{ marginBottom: "3rem" }}>
        <h2>💼 Projects</h2>
        {projects.map(p => (
          <div key={p.title} style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1rem"
          }}>
            <h3 style={{ margin: "0 0 0.5rem" }}>{p.title}</h3>
            <p style={{ margin: "0 0 0.5rem", color: "#555" }}>{p.desc}</p>
            <a href={p.link} style={{ color: "#0066cc" }}>View Project →</a>
          </div>
        ))}
      </section>

      {/* Contact */}
      <section>
        <h2>📬 Contact</h2>
        <p>Open to internships and collaborations!</p>
        <p>📧 <a href="mailto:your@email.com" style={{ color: "#0066cc" }}>binitashrestha0888@email.com</a></p>
        <p>🐙 <a href="https://github.com/yourusername" style={{ color: "#0066cc" }}>github.com/bneta0888</a></p>
      </section>

      

    </div>
  )
}

export default App