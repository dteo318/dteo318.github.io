import { ModeToggle } from "./ModeToggle";

export default function NavBar() {
  return (
    <header className="portfolio-shell portfolio-header">
      <a className="skip-link" href="#home">Skip to content</a>
      <nav aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="dt. Daniel Teo, home">dt<span>.</span></a>
        <div>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}
