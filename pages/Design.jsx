import "./Design.css";

function Design() {
  return (
    <main className="design-page">

      <section className="design-hero">
        <div className="hero-top">
          <p>INDEPENDENT CREATIVE STUDIO</p>
          <p>BASED IN INDIA · WORKING EVERYWHERE</p>
        </div>

        <h1>
          WE CREATE
          <br />
          <span>WHAT MATTERS.</span>
        </h1>

        <div className="hero-bottom">
          <p>
            We build thoughtful brands, visual identities,
            and creative experiences that connect with culture.
          </p>

          <a href="#work" className="explore-btn">
            EXPLORE OUR WORK ↘
          </a>
        </div>
      </section>

      {/* MAIN IMAGE */}
      <section className="design-image-section">
        <div className="main-image">
          <img
            src="/editorial-fashion.jpg"
            alt="Fashion creative editorial"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="design-about">
        <p className="section-label">01 — WHAT WE DO</p>

        <h2>
          DESIGNING
          <br />
          <span>WITH PURPOSE.</span>
        </h2>

        <p className="about-text">
          We help brands find their voice through strategy,
          design, and creative thinking. From the first idea
          to the final detail, we create work that feels
          meaningful and memorable.
        </p>
      </section>

      {/* CAPABILITIES */}
      <section className="design-capabilities" id="services">
        <div className="capabilities-heading">
          <p className="section-label">02 — HOW WE WORK</p>
          <h2>FROM IDEA<br /><span>TO IMPACT.</span></h2>
        </div>

        <div className="capability-grid">
          <article>
            <span>01</span>
            <h3>Brand Strategy</h3>
            <p>Positioning, audience insight, brand purpose, naming, and a clear creative direction.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Visual Identity</h3>
            <p>Distinct identities built through typography, color, imagery, systems, and brand guidelines.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Campaigns</h3>
            <p>Concept-led campaigns that turn ideas into memorable content across every channel.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Digital Experiences</h3>
            <p>Websites and social experiences that make every interaction feel clear and considered.</p>
          </article>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="design-work" id="work">
        <div className="work-heading">
          <p className="section-label">02 — SELECTED WORK</p>
          <h2>OUR CREATIVE WORLD</h2>
        </div>

        <div className="work-grid">

          <div className="work-card">
            <div className="work-image">
              <img
                src="/brand-identity.jpg"
                alt="Creative visual identity artwork"
              />
            </div>

            <h3>Brand Identity</h3>
            <p>Strategy · Visual Identity</p>
          </div>

          <div className="work-card">
            <div className="work-image">
              <img
                src="/creative-direction.jpg"
                alt="Fashion creative direction"
              />
            </div>

            <h3>Creative Direction</h3>
            <p>Art Direction · Campaigns</p>
          </div>

          <div className="work-card">
            <div className="work-image">
              <img
                src="/editorial-fashion.jpg"
                alt="Editorial campaign"
              />
            </div>

            <h3>Editorial Campaign</h3>
            <p>Concept · Photography · Content</p>
          </div>

          <div className="work-card">
            <div className="work-image">
              <img
                src="/fashion-portrait.jpg"
                alt="Digital brand experience"
              />
            </div>

            <h3>Digital Brand Experience</h3>
            <p>Digital Strategy · Web Design</p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Design;
