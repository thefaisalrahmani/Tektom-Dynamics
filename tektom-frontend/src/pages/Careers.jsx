import { useEffect, useRef, useState } from 'react';
import API from '../Services/api';

const benefits = [
  {
    title: 'Opportunities aligned with your skills and experience',
    description:
      'We consider your skills, experience and career goals before suggesting a role, so the opportunities we discuss make sense for you.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" />
      </svg>
    ),
  },
  {
    title: 'Clear communication throughout the process',
    description:
      'We explain each stage of the recruitment process and keep you informed about what happens next.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <path d="M4 5h16v11H10l-6 4z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </svg>
    ),
  },
  {
    title: 'Relevant career opportunities',
    description:
      'We share roles that match your profile and preferences, rather than opportunities that are not relevant to you.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
      </svg>
    ),
  },
  {
    title: 'A respectful and transparent candidate experience',
    description:
      'We respect your time and your information, and we are honest with you about role details and progress.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26">
        <path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </svg>
    ),
  },
];

const processSteps = [
  {
    title: 'Submit Your Resume',
    description:
      'Share your details and upload your latest resume using the form on this page.',
  },
  {
    title: 'Profile Review',
    description:
      'Our team reviews your skills, experience and preferences against suitable requirements.',
  },
  {
    title: 'Interview Coordination',
    description:
      'When a suitable role is available, we coordinate interviews between you and the employer.',
  },
  {
    title: 'Opportunity & Updates',
    description:
      'We keep you updated on progress and next steps as your application moves forward.',
  },
];

function Careers() {
  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState('');

  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedDetailsJob, setSelectedDetailsJob] = useState(null);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    experience: '',
    preferred_role: '',
    skills: '',
    consent: false,
  });

  const [resume, setResume] = useState(null);
  const resumeInputRef = useRef(null);

  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('notice');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch open jobs from the backend
  useEffect(() => {
    let isMounted = true;

    async function fetchJobs() {
      try {
        setJobsLoading(true);
        setJobsError('');

        const response = await API.get('/api/jobs');

        if (isMounted) {
          setJobs(response.data.jobs || []);
        }
      } catch (error) {
        console.error('Failed to fetch jobs:', error);

        if (isMounted) {
          setJobsError(
            error.response?.data?.message ||
              'Unable to load job openings. Please try again later.'
          );
        }
      } finally {
        if (isMounted) {
          setJobsLoading(false);
        }
      }
    }

    fetchJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Close the job details modal with Escape and prevent background scrolling.
  useEffect(() => {
    if (!selectedDetailsJob) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedDetailsJob(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDetailsJob]);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleApplyForJob(job) {
    setSelectedJob(job);

    setFormData((previous) => ({
      ...previous,
      preferred_role: job.title,
    }));

    setStatus('');
    setStatusType('notice');

    document.getElementById('apply')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function handleGeneralApplication() {
    setSelectedJob(null);

    setFormData((previous) => ({
      ...previous,
      preferred_role: '',
    }));

    setStatus('');

    document.getElementById('apply')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function formatDate(dateValue) {
    if (!dateValue) return '';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return '';

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('');

    // Check login token
    const userToken = localStorage.getItem('userToken');

    if (!userToken) {
      setStatusType('error');
      setStatus(
        'Please log in to your account before submitting an application.'
      );
      return;
    }

    const selectedResume =
      resumeInputRef.current?.files?.[0] || resume;

    if (!selectedResume) {
      setStatusType('error');
      setStatus('Please upload your resume.');
      return;
    }

    const allowedTypes = ['pdf', 'doc', 'docx'];
    const extension = selectedResume.name
      .split('.')
      .pop()
      .toLowerCase();

    if (!allowedTypes.includes(extension)) {
      setStatusType('error');
      setStatus('Please upload a PDF, DOC or DOCX file.');
      return;
    }

    if (selectedResume.size > 5 * 1024 * 1024) {
      setStatusType('error');
      setStatus('Your resume must be smaller than 5 MB.');
      return;
    }

    if (!formData.consent) {
      setStatusType('error');
      setStatus(
        'Please provide consent before submitting your application.'
      );
      return;
    }

    const applicationData = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      applicationData.append(key, String(value));
    });

    applicationData.append('resume', selectedResume);

    if (selectedJob) {
      applicationData.append('application_type', 'job');
      applicationData.append('jobId', selectedJob._id);
    } else {
      applicationData.append('application_type', 'general');
    }

    try {
      setIsSubmitting(true);

      const response = await API.post(
        '/api/candidates',
        applicationData,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      setStatusType('success');
      setStatus(
        response.data.message ||
          'Your application has been submitted successfully!'
      );

      setFormData({
        full_name: '',
        email: '',
        phone: '',
        location: '',
        experience: '',
        preferred_role: '',
        skills: '',
        consent: false,
      });

      setResume(null);
      setSelectedJob(null);

      if (resumeInputRef.current) {
        resumeInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Candidate application error:', error);

      setStatusType('error');
      setStatus(
        error.response?.data?.message ||
          'Unable to submit your application. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li aria-current="page">Careers</li>
              </ol>
            </nav>

            <p className="eyebrow">Careers</p>

            <h1 id="page-title">
              Find Your Next Career Opportunity
            </h1>

            <p className="lead">
              Explore opportunities that match your skills, experience and
              career goals. At Tektom Dynamics, we help professionals connect
              with opportunities that support their growth.
            </p>

            <div className="btn-row">
              <a className="btn btn-primary" href="#opportunities">
                Explore Open Positions
              </a>

              <a className="btn btn-primary" href="#apply">
                Submit Your Resume
              </a>
            </div>
          </div>

          <div className="page-hero-visual">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/images/careers-hero-600.webp 600w, /assets/images/careers-hero.webp 960w"
                sizes="(max-width: 600px) calc(100vw - 58px), (max-width: 960px) 560px, 540px"
              />

              <img
                src="/assets/images/careers-hero.jpg"
                alt="A recruiter reviewing a candidate's resume during a friendly interview"
                width="960"
                height="540"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* WHY CONNECT */}
      <section className="section" aria-labelledby="connect-title">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">For job seekers</p>

            <h2 id="connect-title">
              Why Connect With Tektom Dynamics?
            </h2>

            <p>
              As an emerging recruitment and staffing company, we aim to make
              every candidate's job search clearer and more personal.
            </p>
          </div>

          <ul className="values-grid connect-grid">
            {benefits.map((benefit) => (
              <li className="value-card reveal" key={benefit.title}>
                <div className="icon" aria-hidden="true">
                  {benefit.icon}
                </div>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CURRENT OPENINGS */}
      <section
        id="opportunities"
        className="section section-grey"
        aria-labelledby="openings-title"
      >
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">
              Explore opportunities
            </p>

            <h2 id="openings-title">Current Openings</h2>

            <p>
              Explore our latest job opportunities and apply for a position
              that matches your skills and experience.
            </p>
          </div>

          {/* Loading */}
          {jobsLoading && (
            <div
              className="openings-empty"
              role="status"
              style={{ textAlign: 'center', padding: '35px 20px' }}
            >
              <p>Loading available positions...</p>
            </div>
          )}

          {/* Error */}
          {!jobsLoading && jobsError && (
            <div
              className="openings-empty"
              role="alert"
              style={{ textAlign: 'center', padding: '35px 20px' }}
            >
              <h3>Unable to load job openings</h3>
              <p>{jobsError}</p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          )}

          {/* No jobs available */}
          {!jobsLoading && !jobsError && jobs.length === 0 && (
            <div
              className="openings-empty"
              style={{ textAlign: 'center', padding: '35px 20px' }}
            >
              <div className="openings-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30">
                  <circle cx="10" cy="8" r="4" />
                  <path d="M2 20c0-4 3.5-6 8-6" />
                  <circle cx="17" cy="17" r="3.5" />
                  <path d="M19.6 19.6 22 22" />
                </svg>
              </div>

              <h3>No openings are listed at the moment</h3>

              <p>
                We are always interested in connecting with talented
                professionals. Share your profile and we will reach out when
                a suitable opportunity becomes available.
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleGeneralApplication}
              >
                Share Your Profile
              </button>
            </div>
          )}

          {/* Compact, independently scrollable job list */}
          {!jobsLoading && !jobsError && jobs.length > 0 && (
            <div
              className="job-openings-list"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                marginTop: '30px',
                maxHeight: '650px',
                overflowY: 'auto',
                overflowX: 'hidden',
                padding: '5px 12px 5px 5px',
                overscrollBehavior: 'contain',
                scrollbarWidth: 'thin',
              }}
            >
              {jobs.map((job) => (
                <article
                  className="career-job-card"
                  key={job._id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '18px',
                    padding: '20px 24px',
                    background: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 3px 12px rgba(0,0,0,0.05)',
                  }}
                >
                  <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <h3 style={{ margin: 0, fontSize: '19px' }}>
                        {job.title}
                      </h3>

                      <span
                        style={{
                          background: '#e8f5ed',
                          color: '#187341',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          fontWeight: 600,
                        }}
                      >
                        {job.status || 'Open'}
                      </span>
                    </div>

                    <p
                      style={{
                        margin: '0 0 12px',
                        fontSize: '13px',
                        color: '#777',
                      }}
                    >
                      Job ID: {job.jobId}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px 18px',
                        fontSize: '13px',
                        color: '#555',
                      }}
                    >
                      {job.location && (
                        <span><strong>Location:</strong> {job.location}</span>
                      )}
                      {job.employment_type && (
                        <span><strong>Type:</strong> {job.employment_type}</span>
                      )}
                      {job.experience && (
                        <span><strong>Experience:</strong> {job.experience}</span>
                      )}
                      {job.openings != null && (
                        <span><strong>Openings:</strong> {job.openings}</span>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      flexWrap: 'wrap',
                      flexShrink: 0,
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSelectedDetailsJob(job)}
                    >
                      View Details
                    </button>

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleApplyForJob(job)}
                    >
                      Apply Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* JOB DETAILS MODAL */}
      {selectedDetailsJob && (
        <div
          onClick={() => setSelectedDetailsJob(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-modal-title"
            onClick={(event) => event.stopPropagation()}
            style={{
              background: '#fff',
              width: '100%',
              maxWidth: '750px',
              maxHeight: '85vh',
              overflowY: 'auto',
              borderRadius: '14px',
              padding: '30px',
              position: 'relative',
              boxShadow: '0 15px 50px rgba(0,0,0,0.25)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '15px',
                borderBottom: '1px solid #eee',
                paddingBottom: '18px',
                marginBottom: '22px',
              }}
            >
              <div>
                <span
                  style={{
                    color: '#187341',
                    background: '#e8f5ed',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  {selectedDetailsJob.status || 'Open'}
                </span>

                <h2 id="job-modal-title" style={{ margin: '12px 0 5px' }}>
                  {selectedDetailsJob.title}
                </h2>

                <p style={{ margin: 0, color: '#777', fontSize: '13px' }}>
                  Job ID: {selectedDetailsJob.jobId}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDetailsJob(null)}
                aria-label="Close job details"
                style={{
                  border: 'none',
                  background: '#f1f1f1',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  cursor: 'pointer',
                  fontSize: '22px',
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h3>Job Overview</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '8px 14px',
                  marginTop: '12px',
                }}
              >
                <p><strong>Location:</strong> {selectedDetailsJob.location || 'Not specified'}</p>
                <p><strong>Employment Type:</strong> {selectedDetailsJob.employment_type || 'Not specified'}</p>
                <p><strong>Experience:</strong> {selectedDetailsJob.experience || 'Not specified'}</p>
                <p><strong>Openings:</strong> {selectedDetailsJob.openings ?? 'Not specified'}</p>
              </div>
            </div>

            {selectedDetailsJob.description && (
              <div style={{ marginBottom: '22px' }}>
                <h3>Job Description</h3>
                <p>{selectedDetailsJob.description}</p>
              </div>
            )}

            {selectedDetailsJob.required_skills?.length > 0 && (
              <div style={{ marginBottom: '22px' }}>
                <h3>Required Skills</h3>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginTop: '10px',
                  }}
                >
                  {selectedDetailsJob.required_skills.map((skill, index) => (
                    <span
                      key={`${selectedDetailsJob._id}-skill-${index}`}
                      style={{
                        background: '#f0f2f5',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        fontSize: '13px',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedDetailsJob.responsibilities?.length > 0 && (
              <div style={{ marginBottom: '22px' }}>
                <h3>Responsibilities</h3>
                <ul style={{ paddingLeft: '22px' }}>
                  {selectedDetailsJob.responsibilities.map((item, index) => (
                    <li key={`${selectedDetailsJob._id}-responsibility-${index}`} style={{ marginBottom: '7px' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedDetailsJob.requirements?.length > 0 && (
              <div style={{ marginBottom: '22px' }}>
                <h3>Requirements</h3>
                <ul style={{ paddingLeft: '22px' }}>
                  {selectedDetailsJob.requirements.map((item, index) => (
                    <li key={`${selectedDetailsJob._id}-requirement-${index}`} style={{ marginBottom: '7px' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedDetailsJob.application_deadline && (
              <p>
                <strong>Application Deadline:</strong>{' '}
                {formatDate(selectedDetailsJob.application_deadline)}
              </p>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
                gap: '10px',
                borderTop: '1px solid #eee',
                paddingTop: '20px',
                marginTop: '25px',
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedDetailsJob(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const job = selectedDetailsJob;
                  setSelectedDetailsJob(null);
                  handleApplyForJob(job);
                }}
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RECRUITMENT PROCESS */}
      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head-center reveal">
            <p className="eyebrow eyebrow-dark">How it works</p>

            <h2 id="process-title">Our Recruitment Process</h2>

            <p>
              Four simple steps, so you know what to expect after you share
              your profile.
            </p>
          </div>

          <ol className="process">
            {processSteps.map((step, index) => (
              <li className="reveal" key={step.title}>
                <span className="step-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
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

      {/* RESUME FORM */}
      <section
        id="apply"
        className="section section-grey"
        aria-labelledby="apply-title"
      >
        <div className="container apply-grid">
          <div className="apply-intro reveal">
            <p className="eyebrow eyebrow-dark">Submit your resume</p>

            <h2 id="apply-title">
              {selectedJob
                ? `Apply for ${selectedJob.title}`
                : 'Share your profile with us'}
            </h2>

            <p>
              Fill in your details and upload your resume. We will review your
              profile and get in touch when a suitable opportunity matches
              your skills and preferences.
            </p>

            {selectedJob && (
              <p>
                <strong>Applying for:</strong> {selectedJob.title}
                <br />
                <strong>Job ID:</strong> {selectedJob.jobId}
              </p>
            )}

            <ul className="check-list">
              <li>Use your latest resume</li>
              <li>PDF, DOC or DOCX file, up to 5 MB</li>
              <li>Mention your preferred role and location</li>
            </ul>

            {selectedJob && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleGeneralApplication}
              >
                Apply as General Candidate Instead
              </button>
            )}
          </div>

          <form
            id="resume-form"
            className="form-card reveal"
            onSubmit={handleSubmit}
            aria-labelledby="apply-title"
          >
            <p className="form-note">
              Fields marked <span className="req">*</span> are required.
            </p>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="full_name">
                  Full Name <span className="req">*</span>
                </label>

                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="email">
                  Email Address <span className="req">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="phone">
                  Mobile Number <span className="req">*</span>
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength="20"
                  placeholder="10-digit mobile number"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="location">
                  Current Location <span className="req">*</span>
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City, State"
                  maxLength="100"
                  required
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="experience">
                  Total Experience <span className="req">*</span>
                </label>

                <select
                  id="experience"
                  name="experience"
                  required
                  value={formData.experience}
                  onChange={handleChange}
                >
                  <option value="">Select your experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="Less than 1 year">
                    Less than 1 year
                  </option>
                  <option value="1–3 years">1–3 years</option>
                  <option value="3–5 years">3–5 years</option>
                  <option value="5–10 years">5–10 years</option>
                  <option value="More than 10 years">
                    More than 10 years
                  </option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="preferred_role">
                  Preferred Job Role
                </label>

                <input
                  id="preferred_role"
                  name="preferred_role"
                  type="text"
                  placeholder="e.g. Data Engineer"
                  value={formData.preferred_role}
                  onChange={handleChange}
                  readOnly={Boolean(selectedJob)}
                />
              </div>

              <div className="field field-full">
                <label htmlFor="skills">
                  Skills / Area of Expertise <span className="req">*</span>
                </label>

                <textarea
                  id="skills"
                  name="skills"
                  rows="4"
                  required
                  placeholder="e.g. Java, SQL, cloud, recruitment, accounts"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="field field-full">
                <label htmlFor="resume">
                  Resume Upload <span className="req">*</span>
                </label>

                <input
                  id="resume"
                  name="resume"
                  ref={resumeInputRef}
                  type="file"
                  required
                  accept=".pdf,.doc,.docx"
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0] || null;
                    setResume(file);
                    setStatus('');
                  }}
                />

                <p className="field-hint">
                  PDF, DOC or DOCX, up to 5 MB.
                </p>
              </div>

              <div className="field field-full field-check">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={handleChange}
                />

                <label htmlFor="consent">
                  I agree that Tektom Dynamics may collect, store and use the
                  information and resume I submit to contact me about job
                  opportunities, and may share my profile with prospective
                  employers for suitable roles. I can ask for my details to be
                  updated or deleted at any time.{' '}
                  <span className="req">*</span>
                </label>
              </div>
            </div>

            <button
              className="btn btn-primary form-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Resume'}
            </button>

            {status && (
              <div
                className={`form-status ${
                  statusType === 'success'
                    ? 'is-notice'
                    : statusType === 'error'
                      ? 'is-error'
                      : 'is-notice'
                }`}
                role="status"
                aria-live="polite"
              >
                <p>{status}</p>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* EMPLOYER CTA */}
      <section className="cta-client" aria-labelledby="employers-cta-title">
        <div className="container cta-inner reveal">
          <div>
            <p className="eyebrow eyebrow-light">For employers</p>

            <h2 id="employers-cta-title">
              Looking for the Right Talent?
            </h2>

            <p>
              Tell us about your hiring requirements and let our team help you
              find suitable professionals.
            </p>
          </div>

          <a className="btn btn-white" href="/contact">
            Hire Talent
          </a>
        </div>
      </section>
    </>
  );
}

export default Careers;
