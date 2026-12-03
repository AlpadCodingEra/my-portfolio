import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  return (
    <footer id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <p>Feel free to reach out for collaborations, internships, or project inquiries.</p>
      <div className="contact-links">
        <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-outline">
          GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
          LinkedIn
        </a>
        <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
          Email Me
        </a>
      </div>
      <p className="copyright">© 2026 {personalInfo.name}. Built with React.</p>
    </footer>
  );
}