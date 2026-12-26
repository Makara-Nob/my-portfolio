import cpbankLogo from '../assets/cpbank-logo.png';

const OFFICER_ITEMS = [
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
      'Built an internal loan portfolio management platform using Spring Boot and Next.js 14 with TypeScript, covering term loans, CASA accounts, credit cards, collateral, and collections.',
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
];

function ExperienceSect() {
  return (
    <section id="EXPERIENCE" className="container max-w-3xl mx-auto px-4 text-left">
      <h2 className="text-2xl font-bold text-center text-textPrimary mb-6">
        Work Experience
      </h2>

      <div className="flex flex-col gap-5">
        <article className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm p-5 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg border border-white/15 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={cpbankLogo}
                  alt="Cambodia Post Bank Plc logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Web and Software Development Officer (Full-Stack &amp; Backend)
                </h3>
                <p className="text-xs text-gray-300 mt-0.5">Cambodia Post Bank Plc</p>
              </div>
            </div>
            <span className="w-fit text-xs font-medium text-gray-200 bg-white/10 px-2.5 py-1 rounded">
              June 2025 – December 2026
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {OFFICER_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-black/20 p-3.5"
              >
                <h4 className="text-sm font-semibold text-white mb-2">
                  {item.title}
                </h4>
                <ul className="pl-4 list-disc space-y-1 text-xs text-gray-200 leading-relaxed">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm p-5 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg border border-white/15 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={cpbankLogo}
                  alt="Cambodia Post Bank Plc logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Web and Software Development Trainee
                </h3>
                <p className="text-xs text-gray-300 mt-0.5">Cambodia Post Bank Plc</p>
              </div>
            </div>
            <span className="w-fit text-xs font-medium text-gray-200 bg-white/10 px-2.5 py-1 rounded">
              May 2025 – June 2025
            </span>
          </div>

          <ul className="pl-4 list-disc space-y-1.5 text-xs text-gray-200 leading-relaxed">
            <li>
              <strong className="text-white">Customer Complaint Portal:</strong>{' '}
              Designed and built a full-stack complaint management application for customer submissions and internal tracking using Spring Boot, Next.js, and PostgreSQL.
            </li>
            <li>
              <strong className="text-white">FX Rate Management &amp; Scheduler:</strong>{' '}
              Built a foreign exchange rate synchronization feature with scheduled updates, database persistence, and FX banner downloads.
            </li>
            <li>
              <strong className="text-white">Legacy &amp; In-House System Support (C#/.NET):</strong>{' '}
              Investigated and resolved bugs in existing internal and legacy C#/.NET applications, troubleshooting business logic, API issues, and database queries to support daily operations.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default ExperienceSect;
