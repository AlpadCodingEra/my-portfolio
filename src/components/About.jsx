import { personalInfo } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <div className="about-card">
        <p className="about-text">{personalInfo.summary}</p>
        <a
          href={personalInfo.resumeLink}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          View / Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}