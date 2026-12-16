import { BackToTop } from "./back-to-top";
import { OutlineButton } from "./outline-button";
import { Pill } from "./selected-work-card";

export function SiteFooter({ topId = "top" }: { topId?: string }) {
  return (
    <footer id="about-contact" className="footer-section">
      <div className="content-container">
        <div className="footer-content">
          <h2>About &amp;<br />contact</h2>
          <section className="footer-card about-card" aria-labelledby="about-heading">
            <div>
              <h3 id="about-heading">A little about me</h3>
              <p>I enjoy getting involved early - understanding complex requirements, asking the right questions and working collaboratively to shape practical solutions. I care about both the bigger picture and the details that make a digital experience work.</p>
            </div>
            <div className="about-meta">
              <p>Based in Melbourne, Australia</p>
              <p>Currently at <a href="https://www.squiz.net/" target="_blank" rel="noreferrer">Squiz</a></p>
              <div className="skills-row">
                <span>I bring</span>
                <div className="tag-list">
                  <Pill>Product thinking</Pill>
                  <Pill>System thinking</Pill>
                  <Pill>Collaboration</Pill>
                  <Pill>UI craft</Pill>
                </div>
              </div>
            </div>
          </section>
          <section className="footer-card connect-card" aria-labelledby="connect-heading">
            <div>
              <h3 id="connect-heading">Let’s get to know each other</h3>
              <p>I’d love to hear from you!</p>
            </div>
            <div className="social-links">
              <OutlineButton href="https://www.linkedin.com/in/jinjoopearlmoon/" icon="/images/linkedin-icon.svg" targetBlank>LinkedIn</OutlineButton>
              <OutlineButton href="mailto:jinjoo.pearl.moon@gmail.com" icon="/images/email-icon.svg">Email</OutlineButton>
            </div>
          </section>
        </div>
      </div>
      <div className="content-container">
        <div className="footer-bottom">
          <div className="footer-bottom-copy">
            <p>Thanks for stopping by!</p>
            <span>© 2026</span>
          </div>
          <BackToTop variant="home" targetId={topId} />
        </div>
      </div>
    </footer>
  );
}
