
function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">

          <div className="hero-copy">
            <p className="eyebrow">
              Recruitment &middot; Staffing &middot; Technology
            </p>

            <h1 id="hero-title">
              Connecting Exceptional Talent with Business Opportunities
            </h1>

            <p className="lead">
              Tektom Dynamics helps businesses find the right talent and
              professionals discover meaningful career opportunities
              through recruitment, staffing, and technology-driven solutions.
            </p>

            <div className="btn-row">
              <a className="btn btn-primary" href="/contact">
                Hire Talent
              </a>

              <a className="btn btn-outline-light" href="/careers">
                Explore Careers
              </a>
            </div>

            <ul className="hero-points" aria-label="What we offer">
              <li>Permanent &amp; contract staffing</li>
              <li>Third-party payroll</li>
              <li>IT consulting</li>
            </ul>
          </div>

          <div className="hero-visual">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/images/hero-collage-640.webp 640w, /assets/images/hero-collage.webp 963w"
                sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 600px, 560px"
              />

              <img
                src="/assets/images/hero-collage.jpg"
                alt="Recruitment professionals collaborating at a laptop, holding an interview and reviewing a candidate's resume"
                width="963"
                height="673"
                fetchPriority="high"
              />
            </picture>
          </div>

        </div>
      </section>

      {/* WHO WE ARE SECTION */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container">

          <div className="intro-grid">

            <div className="reveal">
              <p className="eyebrow eyebrow-dark">Who we are</p>

              <h2 id="intro-title">
                A recruitment, staffing and technology services partner
              </h2>

              <picture className="intro-media">
                <source
                  type="image/webp"
                  srcSet="/assets/images/home-team-640.webp 640w, /assets/images/home-team.webp 1200w"
                  sizes="(max-width: 960px) calc(100vw - 48px), 530px"
                />

                <img
                  src="/assets/images/home-team.jpg"
                  alt="Four colleagues collaborating around laptops in a modern office"
                  width="1200"
                  height="675"
                  loading="lazy"
                />
              </picture>
            </div>

            <div className="intro-copy reveal">
              <p>
                Tektom Dynamics works with organisations to build capable,
                well-matched teams, and supports professionals in finding
                roles that fit their skills and ambitions.
              </p>

              <p>
                We combine a clear understanding of each hiring requirement
                with a careful, transparent approach to sourcing and
                screening, backed by IT consulting and technology services
                for businesses that need more than recruitment alone.
              </p>
            </div>

          </div>

          {/* AUDIENCE CARDS */}
          <div className="audience-grid">

            <div className="audience reveal">
              <div className="audience-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16" />
                  <path d="M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 8h3M8 12h3M8 16h3" />
                </svg>
              </div>

              <div>
                <h3>For businesses</h3>

                <p>
                  Structured support to define roles, reach relevant
                  candidates and move through hiring with clarity.
                </p>

                <a className="text-link" href="/contact">
                  Hire talent <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="audience reveal">
              <div className="audience-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                </svg>
              </div>

              <div>
                <h3>For professionals</h3>

                <p>
                  A respectful, communicative recruitment team that
                  connects you with opportunities worth considering.
                </p>

                <a className="text-link" href="/careers">
                  Explore careers <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section section-grey" aria-labelledby="services-title">
        <div className="container">

          <div className="section-head reveal">
            <p className="eyebrow eyebrow-dark">Our services</p>

            <h2 id="services-title">
              Solutions for hiring, staffing and technology
            </h2>

            <p>
              From a single role to a flexible workforce, we offer services
              designed around how your business actually works.
            </p>
          </div>

          <div className="services-grid">

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <circle cx="10" cy="8" r="4" />
                  <path d="M2 20c0-4 3.5-6 8-6" />
                  <circle cx="17" cy="17" r="3.5" />
                  <path d="M19.6 19.6 22 22" />
                </svg>
              </div>

              <h3>Recruitment &amp; Talent Acquisition</h3>

              <p>
                Targeted sourcing and screening to identify candidates who
                match your role, skills and culture requirements.
              </p>
            </article>

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
                </svg>
              </div>

              <h3>Permanent Staffing</h3>

              <p>
                Long-term hires for roles that form the foundation of your
                team, sourced with care and assessed for fit.
              </p>
            </article>

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M6 3h9l4 4v14H6z" />
                  <path d="M14 3v5h5M9 13h7M9 17h5" />
                </svg>
              </div>

              <h3>Contract Staffing</h3>

              <p>
                Skilled professionals for fixed-term projects and changing
                workloads, so you can scale your team up or down.
              </p>
            </article>

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <circle cx="12" cy="12" r="2.5" />
                  <path d="M6 10v.01M18 14v.01" />
                </svg>
              </div>

              <h3>Third-Party Payroll</h3>

              <p>
                Payroll handled on your behalf for contract workforces,
                reducing administrative load for your HR team.
              </p>
            </article>

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5" />
                </svg>
              </div>

              <h3>IT Consulting</h3>

              <p>
                Practical technology guidance to help your business plan,
                choose and implement the right solutions.
              </p>
            </article>

            <article className="service-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="m12 3 9 5-9 5-9-5z" />
                  <path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" />
                </svg>
              </div>

              <h3>Technology &amp; Digital Solutions</h3>

              <p>
                Digital services that support how modern organisations
                operate, tailored to your goals and systems.
              </p>
            </article>

          </div>

          <div className="center reveal">
            <a className="btn btn-primary" href="/services">
              View All Services
            </a>
          </div>

        </div>
      </section>

      {/* RECRUITMENT PROCESS SECTION */}
      <section className="section" aria-labelledby="process-title">
        <div className="container">

          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">
              Our recruitment process
            </p>

            <h2 id="process-title">
              A simple, structured path to the right hire
            </h2>
          </div>

          <ol className="process">

            <li className="reveal">
              <span className="step-num" aria-hidden="true">01</span>

              <div className="step-body">
                <h3>Understand Hiring Requirements</h3>
                <p>
                  We learn about the role, the team and the skills you need.
                </p>
              </div>
            </li>

            <li className="reveal">
              <span className="step-num" aria-hidden="true">02</span>

              <div className="step-body">
                <h3>Source Relevant Candidates</h3>
                <p>
                  We search for professionals whose experience matches
                  your brief.
                </p>
              </div>
            </li>

            <li className="reveal">
              <span className="step-num" aria-hidden="true">03</span>

              <div className="step-body">
                <h3>Screen and Shortlist</h3>
                <p>
                  Candidates are assessed and a focused shortlist is shared
                  with you.
                </p>
              </div>
            </li>

            <li className="reveal">
              <span className="step-num" aria-hidden="true">04</span>

              <div className="step-body">
                <h3>Support the Hiring Process</h3>
                <p>
                  We help coordinate the process through to a confident
                  decision.
                </p>
              </div>
            </li>

          </ol>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="section section-dark" aria-labelledby="why-title">
        <div className="container">

          <div className="section-head reveal">
            <p className="eyebrow">Why choose Tektom Dynamics</p>

            <h2 id="why-title">
              A professional partner built on clarity and care
            </h2>

            <p>
              We are a new company, and we build every engagement on the
              principles below.
            </p>
          </div>

          <ul className="why-grid">

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">01</span>
              <h3>Understanding business requirements</h3>
              <p>
                We start by understanding what you need, before we search
                for who might fit.
              </p>
            </li>

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">02</span>
              <h3>Quality-focused talent sourcing</h3>
              <p>
                We prioritise relevant, well-screened candidates over volume.
              </p>
            </li>

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">03</span>
              <h3>Transparent communication</h3>
              <p>
                Clear updates at each stage, so you always know where
                things stand.
              </p>
            </li>

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">04</span>
              <h3>Flexible staffing solutions</h3>
              <p>
                Permanent, contract or payroll support, matched to
                your situation.
              </p>
            </li>

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">05</span>
              <h3>Professional approach</h3>
              <p>
                Respectful, responsive and accountable to both clients
                and candidates.
              </p>
            </li>

            <li className="why-item reveal">
              <span className="why-num" aria-hidden="true">06</span>
              <h3>Long-term business relationships</h3>
              <p>
                We aim to be a dependable partner as your business grows
                and changes.
              </p>
            </li>

          </ul>
        </div>
      </section>

      {/* BUSINESS CTA SECTION */}
      <section className="cta-client" aria-labelledby="client-cta-title">
        <div className="container cta-inner reveal">

          <div>
            <p className="eyebrow eyebrow-light">For employers</p>

            <h2 id="client-cta-title">
              Looking for the Right Talent?
            </h2>

            <p>
              Let&apos;s discuss your hiring requirements and explore how
              Tektom Dynamics can support your business.
            </p>
          </div>

          <a className="btn btn-white" href="/contact">
            Hire Talent
          </a>

        </div>
      </section>

      {/* CANDIDATE CTA SECTION */}
      <section className="section section-cta-candidate"
        aria-labelledby="candidate-cta-title"
      >
        <div className="container">

          <div className="cta-candidate reveal">

            <div className="cta-candidate-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </div>

            <div className="cta-candidate-copy">
              <p className="eyebrow eyebrow-dark">For job seekers</p>

              <h2 id="candidate-cta-title">
                Looking for Your Next Opportunity?
              </h2>

              <p>
                Explore career opportunities and connect with our
                recruitment team.
              </p>
            </div>

            <a className="btn btn-primary" href="/careers">
              Explore Careers
            </a>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
