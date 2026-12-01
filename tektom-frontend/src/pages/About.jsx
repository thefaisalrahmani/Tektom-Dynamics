
function About() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><a href="/">Home</a></li>
                <li aria-current="page">About Us</li>
              </ol>
            </nav>

            <p className="eyebrow">About Tektom Dynamics</p>

            <h1 id="page-title">
              A people-focused partner for hiring, careers and technology
            </h1>

            <p className="lead">
              Tektom Dynamics is an emerging recruitment, staffing and
              technology services company. We help employers build capable
              teams and help professionals find roles that suit their skills
              and goals.
            </p>

            <div className="btn-row">
              <a className="btn btn-primary" href="/contact">
                Hire Talent
              </a>
              <a className="btn btn-outline-light" href="/careers">
                Explore Careers
              </a>
            </div>
          </div>

          <div className="page-hero-visual">
            <picture>
              <source
                type="image/webp"
                srcSet="
                  /assets/images/about-hero-640.webp 640w,
                  /assets/images/about-hero.webp 1200w
                "
                sizes="(max-width: 600px) calc(100vw - 58px), (max-width: 960px) 560px, 540px"
              />
              <img
                src="/assets/images/about-hero.jpg"
                alt="A recruiter smiling and talking with a candidate across a desk during an interview"
                width="1200"
                height="675"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* 1. ABOUT TEKTOM DYNAMICS */}
      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className="intro-grid">
            <div className="reveal">
              <p className="eyebrow eyebrow-dark">Who we are</p>

              <h2 id="about-title">
                An emerging company built on clear principles
              </h2>

              <picture className="intro-media">
                <source
                  type="image/webp"
                  srcSet="
                    /assets/images/about-company-640.webp 640w,
                    /assets/images/about-company.webp 1200w
                  "
                  sizes="(max-width: 960px) calc(100vw - 48px), 530px"
                />
                <img
                  src="/assets/images/about-company.jpg"
                  alt="A team of five professionals in business attire gathered around a desk in a modern office"
                  width="1200"
                  height="675"
                  loading="lazy"
                />
              </picture>
            </div>

            <div className="intro-copy reveal">
              <p>
                Tektom Dynamics Pvt. Ltd. is an Indian recruitment, staffing
                and technology services company. We work with businesses that
                need the right people, and with professionals who are looking
                for the right next step in their careers.
              </p>

              <p>
                Our services cover the hiring journey from understanding a
                role to supporting the final decision. Alongside recruitment
                and staffing, we offer third-party payroll for contract
                workforces and IT consulting for organisations planning their
                technology, so businesses can work with one partner for both.
              </p>

              <p>
                We are at the start of our journey. Rather than relying on
                claims, we aim to earn trust through how we work:
                understanding requirements properly, communicating openly and
                following through on what we agree.
              </p>
            </div>
          </div>

          <div className="purpose-grid">
            <div className="purpose-card reveal">
              <div className="audience-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </div>

              <div>
                <h3>Our mission</h3>
                <p>
                  To connect businesses with capable professionals through a
                  recruitment process built on clarity, care and
                  accountability.
                </p>
              </div>
            </div>

            <div className="purpose-card reveal">
              <div className="audience-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>

              <div>
                <h3>Our vision</h3>
                <p>
                  To grow into a trusted, long-term talent and technology
                  partner for the organisations and professionals we work
                  with.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE SERVE */}
      <section
        className="section section-grey"
        aria-labelledby="serve-title"
      >
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">Who we serve</p>

            <h2 id="serve-title">
              Two audiences, one standard of service
            </h2>

            <p>
              Employers and job seekers are equally important to us. Every
              placement depends on getting it right for both.
            </p>
          </div>

          <div className="serve-grid">
            <article className="serve-card reveal" aria-labelledby="serve-employers">
              <picture>
                <source
                  type="image/webp"
                  srcSet="
                    /assets/images/about-employers-640.webp 640w,
                    /assets/images/about-employers.webp 1200w
                  "
                  sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 50vw, 574px"
                />
                <img
                  src="/assets/images/about-employers.jpg"
                  alt="Business leaders discussing workforce plans around a meeting table with laptops"
                  width="1200"
                  height="675"
                  loading="lazy"
                />
              </picture>

              <div className="serve-body">
                <p className="serve-label">For employers</p>

                <h3 id="serve-employers">
                  Businesses building their teams
                </h3>

                <p>
                  For organisations that need to fill a single role, build a
                  new team or manage a contract workforce without overloading
                  their HR team.
                </p>

                <ul className="check-list">
                  <li>A clear brief agreed before the search begins</li>
                  <li>Shortlists of screened, relevant candidates, not high volume</li>
                  <li>Permanent, contract and third-party payroll options</li>
                  <li>Regular progress updates until the role is filled</li>
                </ul>

                <a className="btn btn-primary" href="/contact">
                  Hire Talent
                </a>
              </div>
            </article>

            <article className="serve-card reveal" aria-labelledby="serve-jobseekers">
              <picture>
                <source
                  type="image/webp"
                  srcSet="
                    /assets/images/about-jobseekers-600.webp 600w,
                    /assets/images/about-jobseekers.webp 960w
                  "
                  sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 50vw, 574px"
                />
                <img
                  src="/assets/images/about-jobseekers.jpg"
                  alt="A recruiter discussing a candidate's resume with him across a desk"
                  width="960"
                  height="540"
                  loading="lazy"
                />
              </picture>

              <div className="serve-body">
                <p className="serve-label">For job seekers</p>

                <h3 id="serve-jobseekers">
                  Professionals planning their next step
                </h3>

                <p>
                  For professionals looking for a role that matches their
                  skills, experience and ambitions, with a recruitment team
                  that keeps them informed.
                </p>

                <ul className="check-list">
                  <li>Opportunities matched to your experience and goals</li>
                  <li>Clear details on each role and its next steps</li>
                  <li>Timely updates and honest feedback</li>
                  <li>Your personal information handled with discretion</li>
                </ul>

                <a className="btn btn-primary" href="/careers">
                  Explore Careers
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO */}
      <section className="section" aria-labelledby="do-title">
        <div className="container do-grid">
          <div className="do-intro reveal">
            <p className="eyebrow eyebrow-dark">What we do</p>

            <h2 id="do-title">
              Recruitment, staffing and technology services
            </h2>

            <p>
              Each service can be used on its own or combined, depending on
              whether you need a single hire, a flexible workforce or
              technology support.
            </p>

            <a className="btn btn-primary" href="/services">
              View All Services
            </a>

            <picture className="do-media">
              <source
                type="image/webp"
                srcSet="
                  /assets/images/about-technology-600.webp 600w,
                  /assets/images/about-technology.webp 960w
                "
                sizes="(max-width: 960px) calc(100vw - 48px), 420px"
              />
              <img
                src="/assets/images/about-technology.jpg"
                alt="Five professionals working together around a laptop in a modern office"
                width="960"
                height="540"
                loading="lazy"
              />
            </picture>
          </div>

          <ul className="do-list">
            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <circle cx="10" cy="8" r="4" />
                  <path d="M2 20c0-4 3.5-6 8-6" />
                  <circle cx="17" cy="17" r="3.5" />
                  <path d="M19.6 19.6 22 22" />
                </svg>
              </div>
              <div>
                <h3>Recruitment &amp; Talent Acquisition</h3>
                <p>
                  End-to-end hiring for specific roles: agreeing the brief,
                  sourcing and screening candidates, and coordinating
                  interviews through to an offer.
                </p>
              </div>
            </li>

            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
                </svg>
              </div>
              <div>
                <h3>Permanent Staffing</h3>
                <p>
                  Full-time hires for roles central to your business, with
                  candidates assessed for skills, experience and team fit
                  before they are shortlisted.
                </p>
              </div>
            </li>

            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M6 3h9l4 4v14H6z" />
                  <path d="M14 3v5h5M9 13h7M9 17h5" />
                </svg>
              </div>
              <div>
                <h3>Contract Staffing</h3>
                <p>
                  Skilled professionals for a defined period, such as a
                  project, a busy season or cover for an open position,
                  without adding permanent headcount.
                </p>
              </div>
            </li>

            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <circle cx="12" cy="12" r="2.5" />
                  <path d="M6 10v.01M18 14v.01" />
                </svg>
              </div>
              <div>
                <h3>Third-Party Payroll</h3>
                <p>
                  Contract staff placed on our payroll, with monthly salary
                  processing and related payroll administration handled by
                  us rather than your HR team.
                </p>
              </div>
            </li>

            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5" />
                </svg>
              </div>
              <div>
                <h3>IT Consulting</h3>
                <p>
                  Advice on technology decisions, from reviewing how your
                  current systems are used to planning improvements and
                  choosing suitable tools.
                </p>
              </div>
            </li>

            <li className="reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="m12 3 9 5-9 5-9-5z" />
                  <path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" />
                </svg>
              </div>
              <div>
                <h3>Technology &amp; Digital Solutions</h3>
                <p>
                  Digital services scoped around your requirements. We agree
                  the problem, the deliverables and the timeline with you
                  before any work begins.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. OUR APPROACH */}
      <section
        className="section section-dark"
        aria-labelledby="approach-title"
      >
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Our approach</p>

            <h2 id="approach-title">
              How we work with employers and candidates
            </h2>

            <p>
              Four commitments guide every engagement, whichever side of the
              hiring process you are on.
            </p>
          </div>

          <ol className="approach-grid">
            <li className="approach-item reveal">
              <span className="why-num" aria-hidden="true">01</span>
              <h3>Listen before we act</h3>
              <p>
                We take time to understand a role, a team or a career goal
                before recommending anything.
              </p>
            </li>

            <li className="approach-item reveal">
              <span className="why-num" aria-hidden="true">02</span>
              <h3>Focus on fit</h3>
              <p>
                We look for the right match of skills, expectations and
                working style, not just a quick placement.
              </p>
            </li>

            <li className="approach-item reveal">
              <span className="why-num" aria-hidden="true">03</span>
              <h3>Keep everyone informed</h3>
              <p>
                Employers and candidates receive clear, timely updates so no
                one is left waiting without information.
              </p>
            </li>

            <li className="approach-item reveal">
              <span className="why-num" aria-hidden="true">04</span>
              <h3>Follow through</h3>
              <p>
                We stay involved through to the hiring decision and remain
                available once someone has started.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 5. CORE VALUES */}
      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">Our core values</p>
            <h2 id="values-title">The values behind our work</h2>
          </div>

          <ul className="values-grid">
            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M12 3 4 6v6c0 4.4 3.4 8.2 8 9 4.6-.8 8-4.6 8-9V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3>Integrity</h3>
              <p>
                We are honest about what we can deliver and do what we say we
                will do.
              </p>
            </li>

            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Transparency</h3>
              <p>
                Clear communication about roles, progress and next steps at
                every stage.
              </p>
            </li>

            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <circle cx="9" cy="8" r="3.5" />
                  <circle cx="17" cy="9" r="2.5" />
                  <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15.5 14.2c3 .1 5.5 2 5.5 5" />
                </svg>
              </div>
              <h3>Respect</h3>
              <p>
                Every client and candidate is treated with courtesy, fairness
                and discretion.
              </p>
            </li>

            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 3 3 5-6" />
                </svg>
              </div>
              <h3>Accountability</h3>
              <p>
                We take ownership of our work and respond promptly when
                something needs attention.
              </p>
            </li>

            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                </svg>
              </div>
              <h3>Quality</h3>
              <p>
                We prioritise well-matched, carefully screened candidates over
                volume.
              </p>
            </li>

            <li className="value-card reveal">
              <div className="icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                </svg>
              </div>
              <h3>Long-term thinking</h3>
              <p>
                We aim to build lasting relationships, not one-off
                transactions.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* 6. DUAL CTA */}
      <section
        className="section section-grey section-dual-cta"
        aria-label="Get started"
      >
        <div className="container dual-cta">
          <div className="dual-cta-card dual-cta-employer reveal">
            <div className="dual-cta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
              </svg>
            </div>

            <p className="eyebrow eyebrow-light">For employers</p>

            <h2>Looking for the Right Talent?</h2>

            <p>
              Share your hiring requirements, whether it is one role or a
              growing team, and we will suggest a practical way forward.
            </p>

            <a className="btn btn-white" href="/contact">
              Hire Talent
            </a>
          </div>

          <div className="dual-cta-card dual-cta-jobseeker reveal">
            <div className="dual-cta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </div>

            <p className="eyebrow">For job seekers</p>

            <h2>Looking for Your Next Opportunity?</h2>

            <p>
              Explore career opportunities and share your profile with our
              recruitment team.
            </p>

            <a className="btn btn-primary" href="/careers">
              Explore Careers
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
