import cpbankLogo from '../assets/cpbank-logo.png';

const EXPERIENCE_MILESTONES = [
  {
    role: 'Web and Software Development Officer (Full-Stack & Backend)',
    company: 'Cambodia Post Bank Plc',
    period: 'June 2025 – December 2026',
    accent: 'blue',
    items: [
      {
        title: 'Account Online — Backend Development & Frontend Support',
        bullets: [
          'Developed Spring Boot REST APIs integrating CAMDX for digital identity validation and face matching, T24 Core Banking for account provisioning, and AM screening workflows.',
          'Integrated OTP SMS delivery through an existing SOAP API and Telegram notifications; implemented JWT authentication, refresh tokens, and role/permission-based access control.',
          'Contributed to frontend UI development using Next.js, React, Tailwind CSS, and TypeScript.',
        ],
      },
      {
        title: 'Prince Loan Portfolio — Full-Stack Development',
        bullets: [
          'Built an internal loan portfolio management platform using Spring Boot and Next.js with TypeScript, covering term loans, CASA accounts, credit cards, collateral, and collections.',
          'Integrated PostgreSQL as the primary database and Oracle DWH as a read-only data source.',
          'Implemented JWT and Active Directory authentication.',
          'Developed frontend features using Redux Toolkit, Radix UI, React Hook Form, Zod validation, and paginated data tables with debounced search.',
        ],
      },
      {
        title: 'Data Warehouse BI Modernization — Full-Stack Development',
        bullets: [
          'Modernized a legacy application into separate Next.js frontend and Spring Boot backend services, supporting dynamic connections.',
          'Developed dynamic reporting APIs supporting multiple database connections, parameterized queries, report execution, pagination, and data retrieval from different data sources.',
          'Implemented backend validation and secure report execution to reduce SQL injection risks and improve data access control.',
        ],
      },
      {
        title: 'Existing System Maintenance & Feature Enhancement',
        bullets: [
          'Maintained and enhanced existing C#/.NET applications by investigating and resolving bugs, troubleshooting API issues, and improving existing functionality.',
          'Developed and implemented new features based on business requirements, modifying existing business logic, API endpoints, and database interactions.',
        ],
      },
      {
        title: 'System Deployment & Infrastructure Support',
        bullets: [
          'Deployed and maintained systems across UAT and production environments using Docker and PM2.',
          'Configured application environments, deployment settings, service ports, and Nginx reverse proxy for frontend and backend services.',
          'Performed manual application deployments, building Docker images, transferring deployment packages, configuring containers, and restarting services.',
          'Troubleshot deployment issues involving application startup failures, port conflicts, network connectivity, permissions, and server configurations.',
        ],
      },
    ],
  },
  {
    role: 'Web and Software Development Trainee',
    company: 'Cambodia Post Bank Plc',
    period: 'May 2025 – June 2025',
    accent: 'purple',
    items: [
      {
        title: 'Customer Complaint Portal',
        bullets: [
          'Designed and built a full-stack complaint management application for customer submissions and internal tracking using Spring Boot, Next.js, and PostgreSQL.',
        ],
      },
      {
        title: 'FX Rate Management & Scheduler',
        bullets: [
          'Built a foreign exchange rate synchronization feature with scheduled updates, database persistence, and FX banner downloads.',
        ],
      },
      {
        title: 'Legacy & In-House System Support (C#/.NET)',
        bullets: [
          'Investigated and resolved bugs in existing internal and legacy C#/.NET applications, troubleshooting business logic, API issues, and database queries to support daily operations.',
        ],
      },
    ],
  },
];

function ExperienceSect() {
  let globalIndex = 0;

  return (
    <section id="EXPERIENCE" className="container max-w-5xl mx-auto px-4 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-6 sm:mb-10">
        Work Experience
      </h2>

      {/* Centered Timeline Tree on md+, Left-aligned Timeline on mobile */}
      <div className="relative pl-6 md:pl-0">
        {/* Vertical Spine: left on mobile, centered on md+ */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400/60 to-white/15 rounded-full"
        />

        <div className="flex flex-col gap-8 sm:gap-10">
          {EXPERIENCE_MILESTONES.map((milestone) => {
            const isBlue = milestone.accent === 'blue';
            const badgeClass = isBlue
              ? 'text-blue-200 bg-blue-500/15 border-blue-400/30'
              : 'text-purple-200 bg-purple-500/15 border-purple-400/30';
            const nodeClass = isBlue
              ? 'bg-blue-400 ring-blue-400/25'
              : 'bg-purple-400 ring-purple-400/25';
            const branchClass = isBlue ? 'bg-blue-400/50' : 'bg-purple-400/50';

            return (
              <div key={milestone.role} className="flex flex-col gap-5 sm:gap-6">
                {/* Role Milestone Header Banner centered on spine (md+) */}
                <div className="relative md:flex md:justify-center">
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute -left-[22px] top-5 w-3.5 h-3.5 rounded-full ring-4 border-2 border-white shadow ${nodeClass}`}
                  />
                  <div className="relative z-10 w-full md:max-w-xl rounded-xl border border-white/20 bg-[#0b1120]/85 backdrop-blur-md p-3.5 sm:p-4 shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-white/15 overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={cpbankLogo}
                            alt={`${milestone.company} logo`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                            {milestone.role}
                          </h3>
                          <p className="text-xs text-gray-300 mt-0.5">{milestone.company}</p>
                        </div>
                      </div>
                      <span
                        className={`w-fit text-[11px] sm:text-xs font-medium border px-2.5 py-1 rounded-full shrink-0 ${badgeClass}`}
                      >
                        {milestone.period}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Alternating Left / Right Project Nodes */}
                <div className="flex flex-col gap-5 md:gap-6">
                  {milestone.items.map((item) => {
                    const isLeft = globalIndex % 2 === 0;
                    globalIndex += 1;

                    return (
                      <div
                        key={item.title}
                        className="relative md:grid md:grid-cols-2 md:gap-8 items-start"
                      >
                        {/* Center spine dot on md+, left spine dot on mobile */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[21px] md:left-1/2 md:-translate-x-1/2 top-5 w-3 h-3 rounded-full ring-4 border-2 border-white shadow z-10 ${nodeClass}`}
                        />

                        {/* Horizontal branch connector */}
                        <span
                          aria-hidden="true"
                          className={`hidden md:block absolute top-[25px] w-4 h-0.5 ${branchClass} ${
                            isLeft ? 'right-1/2 mr-1.5' : 'left-1/2 ml-1.5'
                          }`}
                        />

                        {/* Card placed on Left or Right column on md+ */}
                        <div
                          className={
                            isLeft
                              ? 'md:col-start-1 md:pr-2'
                              : 'md:col-start-2 md:pl-2'
                          }
                        >
                          <article className="rounded-xl border border-white/15 bg-black/25 backdrop-blur-sm p-3.5 sm:p-4 hover:border-white/25 transition-colors">
                            <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 leading-snug">
                              {item.title}
                            </h4>
                            <ul className="pl-4 list-disc space-y-1 text-xs text-gray-200 leading-relaxed">
                              {item.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          </article>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSect;
