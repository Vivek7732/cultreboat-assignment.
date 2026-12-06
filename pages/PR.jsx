import "./PR.css";

function PR() {
  return (
    <main className="pr-page">

      {/* HERO */}
      <section className="pr-hero">
        <div className="pr-hero-top">
          <p>PUBLIC RELATIONS · CULTURE · CONNECTION</p>
          <p>03 — PR</p>
        </div>

        <h1>
          WE MAKE
          <br />
          <span>YOU SEEN.</span>
        </h1>

        <div className="pr-hero-bottom">
          <p>
            We connect brands with the right people,
            stories, and cultural moments.
          </p>

          <a href="#services" className="pr-link">
            DISCOVER OUR SERVICES ↘
          </a>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="pr-image-section">
        <img
          src="/editorial-fashion.jpg"
          alt="Fashion editorial campaign"
        />
        <div className="pr-image-caption">
          <span>CREATING CULTURAL CONNECTIONS</span>
          <span>CULTRE BOAT — PR</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="pr-intro">
        <p className="pr-label">01 — OUR APPROACH</p>

        <h2>
          THE RIGHT
          <br />
          <span>STORY. THE RIGHT</span>
          <br />
          PEOPLE.
        </h2>

        <p className="pr-intro-text">
          We believe powerful PR is about more than
          visibility. It is about creating meaningful
          connections between brands, media, talent,
          and culture.
        </p>
      </section>

      {/* SERVICES */}
      <section className="pr-services" id="services">
        <div className="pr-services-heading">
          <p className="pr-label">02 — WHAT WE DO</p>
          <h2>OUR SERVICES</h2>
        </div>

        <div className="pr-service-list">
          <div className="pr-service-item">
            <span>01</span>
            <h3>Media Relations</h3>
            <p>
              Building relationships with media
              and creating meaningful press coverage.
            </p>
            <span className="pr-arrow">↗</span>
          </div>

          <div className="pr-service-item">
            <span>02</span>
            <h3>Celebrity & Talent</h3>
            <p>
              Connecting brands with the right
              talent and cultural personalities.
            </p>
            <span className="pr-arrow">↗</span>
          </div>

          <div className="pr-service-item">
            <span>03</span>
            <h3>Creative Consultancy</h3>
            <p>
              Helping brands shape their stories,
              image, and creative direction.
            </p>
            <span className="pr-arrow">↗</span>
          </div>

          <div className="pr-service-item">
            <span>04</span>
            <h3>Influencer Relations</h3>
            <p>
              Creating authentic partnerships
              between brands and creators.
            </p>
            <span className="pr-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="pr-results">
        <div>
          <strong>120+</strong>
          <span>Media placements</span>
        </div>
        <div>
          <strong>35M+</strong>
          <span>People reached</span>
        </div>
        <div>
          <strong>18</strong>
          <span>Cultural partners</span>
        </div>
        <div>
          <strong>12</strong>
          <span>Brand launches</span>
        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="pr-editorial">
        <div className="pr-editorial-image">
          <img
            src="/fashion-portrait.jpg"
            alt="Fashion portrait editorial"
          />
        </div>

        <div className="pr-editorial-content">
          <p className="pr-label">03 — CULTURE & COMMUNITY</p>

          <h2>
            MAKING
            <br />
            <span>CONNECTIONS</span>
            <br />
            THAT MATTER.
          </h2>

          <p>
            From press moments to creative collaborations,
            we bring people and ideas together to create
            stories worth sharing.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="pr-contact" id="contact">
        <p className="pr-label">LET'S CREATE SOMETHING</p>

        <h2>
          MAKE SOME
          <br />
          <span>NOISE.</span>
        </h2>

        <a href="mailto:hello@cultreboat.com">
          GET IN TOUCH ↗
        </a>
      </section>

    </main>
  );
}

export default PR;
