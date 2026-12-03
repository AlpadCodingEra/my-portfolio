import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <p className="hero-greeting">Hi, I am</p>
      <h1 className="hero-name">{personalInfo.name}</h1>
      <h2 className="hero-title">{personalInfo.title}</h2>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-primary">View My Projects</a>
        <a href="#contact" className="btn btn-outline">Contact Me</a>
      </div>
    </section>
  );
}