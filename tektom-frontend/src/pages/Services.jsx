
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'recruitment',
    number: '01',
    title: 'Recruitment & Talent Acquisition',
    description:
      'We help businesses identify and hire the right professionals through structured recruitment, candidate sourcing, screening and shortlisting.',
    includes: [
      'Permanent and executive hiring',
      'Candidate sourcing and screening',
      'Resume evaluation and shortlisting',
      'Interview coordination',
      'Recruitment support',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <circle cx="10" cy="8" r="4" />
        <path d="M2 20c0-4 3.5-6 8-6" />
        <circle cx="17" cy="17" r="3.5" />
        <path d="M19.6 19.6 22 22" />
      </svg>
    ),
  },
  {
    id: 'permanent-staffing',
    number: '02',
    title: 'Permanent Staffing',
    description:
      'We support organisations in building long-term teams by identifying professionals who match their business requirements and company culture.',
    includes: [
      'Full-time employee hiring',
      'Role-based candidate screening',
      'Skill and experience evaluation',
      'Support throughout the hiring process',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
      </svg>
    ),
  },
  {
    id: 'contract-staffing',
    number: '03',
    title: 'Contract Staffing',
    description:
      'We help businesses access skilled professionals for specific projects, temporary requirements and changing workforce needs.',
    includes: [
      'Project-based staffing',
      'Short-term and contract hiring',
      'Skilled IT and non-IT professionals',
      'Flexible workforce support',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 13h7M9 17h5" />
      </svg>
    ),
  },
  {
    id: 'third-party-payroll',
    number: '04',
    title: 'Third-Party Payroll',
    description:
      'We provide third-party payroll and workforce administration support to help organisations manage their contractual workforce efficiently.',
    includes: [
      'Payroll processing support',
      'Employee documentation',
      'Attendance and payroll coordination',
      'Contract workforce administration',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 10v.01M18 14v.01" />
      </svg>
    ),
  },
  {
    id: 'it-consulting',
    number: '05',
    title: 'IT Consulting',
    description:
      'We help businesses make informed technology decisions and identify suitable solutions based on their operational and technical requirements.',
    includes: [
      'Technology consulting',
      'IT resource planning',
      'Data engineering consulting',
      'Database and cloud technology guidance',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5" />
      </svg>
    ),
  },
  {
    id: 'technology-solutions',
    number: '06',
    title: 'Technology & Digital Solutions',
    description:
      'We support businesses with practical technology services that improve systems, simplify processes and support digital growth.',
    includes: [
      'Software development support',
      'Data engineering solutions',
      'Database development and management',
      'Cloud and data solutions',
      'Technology implementation support',
    ],
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <path d="m12 3 9 5-9 5-9-5z" />
        <path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" />
      </svg>
    ),
  },
];

const reasons = [
  {
    number: '01',
    title: 'Understanding business requirements',
    description:
      'Every engagement starts with a clear picture of your roles, timelines and priorities, so our work reflects what you actually need.',
  },
  {
    number: '02',
    title: 'Focus on quality and suitable talent',
    description:
      'We put forward candidates who are relevant and properly screened, rather than a high volume of profiles.',
  },
  {
    number: '03',
    title: 'Transparent communication',
    description:
      'Regular, honest updates on progress, so you always know where things stand and what happens next.',
  },
  {
    number: '04',
    title: 'Flexible staffing solutions',
    description:
      'Permanent, contract and third-party payroll options, so you can choose the model that suits each requirement.',
  },
  {
    number: '05',
    title: 'Practical technology guidance',
    description:
      'Technology advice grounded in your operations and requirements, focused on what will genuinely help your business.',
  },
  {
    number: '06',
    title: 'Long-term business relationships',
    description:
      'We aim to remain a dependable partner as your workforce and technology needs change over time.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    description: 'We understand your business and requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We identify the right approach and resources.',
  },
  {
    number: '03',
    title: 'Deliver',
    description:
      'We work towards providing suitable talent or technology solutions.',
  },
  {
    number: '04',
    title: 'Support',
    description:
      'We stay connected and provide support as requirements evolve.',
  },
];

function Services() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Services</li>
              </ol>
            </nav>

            <p className="eyebrow">What we offer</p>

            <h1 id="page-title">
              Practical Workforce and Technology Solutions for Growing
              Businesses
            </h1>

            <p className="lead">
              From finding the right talent to managing workforce requirements
              and supporting technology initiatives, Tektom Dynamics helps
              businesses move forward with practical and reliable solutions.
            </p>

            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                Contact Us
              </Link>

              <a className="btn btn-outline-light" href="#services">
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="page-hero-visual">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/images/services-hero-640.webp 640w, /assets/images/services-hero.webp 1200w"
                sizes="(max-width: 600px) calc(100vw - 58px), (max-width: 960px) 560px, 540px"
              />

              <img
                src="/assets/images/services-hero.jpg"
                alt="Business professionals discussing workforce plans around a meeting table with laptops"
                width="1200"
                height="675"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* CORE SERVICES */}
      <section
        id="services"
        className="section section-grey"
        aria-labelledby="services-title"
      >
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">Our core services</p>

            <h2 id="services-title">
              Recruitment, staffing, payroll and technology services
            </h2>

            <p>
              Choose a single service or combine several, depending on your
              workforce and technology requirements.
            </p>
          </div>

          {/* SERVICE QUICK LINKS */}
          <nav className="svc-jump reveal" aria-label="Jump to a service">
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* SERVICE CARDS */}
          <div className="svc-grid">
            {services.map((service) => (
              <article
                id={service.id}
                className="svc-card reveal"
                key={service.id}
                aria-labelledby={`svc-${service.number}`}
              >
                <div className="svc-top">
                  <div className="icon" aria-hidden="true">
                    {service.icon}
                  </div>

                  <span className="svc-num" aria-hidden="true">
                    {service.number}
                  </span>
                </div>

                <h3 id={`svc-${service.number}`}>{service.title}</h3>

                <p>{service.description}</p>

                <p className="svc-label">What this includes</p>

                <ul className="check-list">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <Link
                  className="text-link svc-enquire"
                  to={`/contact?service=${service.id}`}
                  aria-label={`Discuss this service: ${service.title}`}
                >
                  Discuss this service <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TEKTOM DYNAMICS */}
      <section className="section section-dark" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Why choose Tektom Dynamics</p>

            <h2 id="why-title">
              What you can expect when you work with us
            </h2>

            <p>
              As an emerging company, we focus on getting the fundamentals
              right in every engagement.
            </p>
          </div>

          <ul className="why-grid">
            {reasons.map((reason) => (
              <li className="why-item reveal" key={reason.number}>
                <span className="why-num" aria-hidden="true">
                  {reason.number}
                </span>

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WORKING PROCESS */}
      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">Our working process</p>

            <h2 id="process-title">
              A clear, four-step way of working
            </h2>

            <p>
              The same structured approach applies whether you need talent,
              payroll support or technology guidance.
            </p>
          </div>

          <ol className="process">
            {processSteps.map((step) => (
              <li className="reveal" key={step.number}>
                <span className="step-num" aria-hidden="true">
                  {step.number}
                </span>

                <div className="step-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-client" aria-labelledby="services-cta-title">
        <div className="container cta-inner reveal">
          <div>
            <p className="eyebrow eyebrow-light">Let's talk</p>

            <h2 id="services-cta-title">
              Looking for the Right Workforce or Technology Partner?
            </h2>

            <p>
              Tell us about your business requirements. Let's discuss how
              Tektom Dynamics can support your next step.
            </p>
          </div>

          <Link className="btn btn-white" to="/contact">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
