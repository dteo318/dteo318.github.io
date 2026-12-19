import { ArrowDown, ArrowDownToLine, ArrowUpRight } from "lucide-react";
import DashOS from "@/components/DashOS";
import Miso from "@/components/Miso";
import { BurgerGame, CopyEmail, Postcards } from "@/components/PortfolioExtras";

const experience = [
  ["Amazon", "Software Development Engineer Intern", "Built a TypeScript and Java library so frontend and backend services could enforce the same data contracts. In a previous internship, I built a leaderboard service for Alexa Games."],
  ["BruinRent.io", "Lead Front-end Engineer", "Led the frontend as BruinRent grew at UCLA. I added query and image caching to bring down hosting costs before UCLA acquired the platform."],
  ["UCLA", "B.S. in Computer Science", "Graduated in March 2025."],
];

const projects = [
  ["ShelterConnect", "A map to find local shelters and ways to help.", "shelterconnect"],
  ["Banking Platform", "A personal finance dashboard built with Plaid.", "banking"],
  ["Tweeter", "An Android Twitter client.", "TwitterClient"],
  ["Parstagram", "An Android photo-sharing app.", "Parstagram"],
];

export default function RootPage() {
  return (
    <main id="home" className="portfolio-shell">
      <section className="portfolio-hero" aria-labelledby="intro-title">
        <div>
          <p className="eyebrow"><span className="location-dot" /> Seattle, WA</p>
          <h1 id="intro-title">Daniel Teo<span>.</span></h1>
          <p className="hero-role">Full-Stack Product Engineer</p>
          <p className="hero-copy">I build self-serve tools at DoorDash that help restaurants discover, try, and set up DashOS products. I work across the stack and partner closely with product, design, and analytics.</p>
          <div className="hero-links">
            <a className="work-link" href="#work">Explore the work <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="resume-link" href="/resume.pdf" download>Résumé <ArrowDownToLine size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Miso />
      </section>
      <DashOS />
      <section id="experience" className="portfolio-section">
        <h2>Earlier work</h2>
        {experience.map(([company, role, description]) => (
          <details className="portfolio-row" key={company}>
            <summary><strong>{company}</strong><span>{role}</span></summary>
            <p>{description}</p>
          </details>
        ))}
      </section>
      <Postcards />
      <section id="projects" className="portfolio-section">
        <h2>Playground</h2>
        <BurgerGame />
        {projects.map(([name, description, repo]) => (
          <a className="portfolio-row project-row" key={repo} href={`https://github.com/dteo318/${repo}`}>
            <strong>{name}</strong><span>{description}</span><ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </section>
      <footer id="contact" className="portfolio-section portfolio-footer">
        <h2>Get in touch</h2>
        <div>
          <CopyEmail />
          <a href="mailto:danieltatloongteo@outlook.com">Email <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://github.com/dteo318">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/danieltatloongteo/">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="/resume.pdf" download>Résumé <ArrowDownToLine size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
