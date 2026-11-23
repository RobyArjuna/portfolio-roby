import React from 'react';

const PRACTICES = ['Agile / Scrum', 'Clean Architecture', 'MVVM', 'Offline-First', 'REST & GraphQL'];

const STACK = [
  {
    area: 'Mobile',
    items: 'Flutter & Dart (Riverpod, SQLite offline-first, Workmanager, FCM), React Native (Expo), Kotlin & Jetpack Compose',
  },
  { area: 'Web', items: 'Laravel, Node.js (Express), React & Next.js, REST & GraphQL APIs' },
  { area: 'Data', items: 'PostgreSQL, MySQL & SQL Server with stored procedures; SQL reports and BI-ready dashboards' },
];

const CAPABILITIES = [
  { name: 'Flutter', area: 'Mobile — specialist' },
  { name: 'Laravel', area: 'Backend' },
  { name: 'React', area: 'Frontend' },
  { name: 'SQL', area: 'Data & Reporting' },
];

const About = () => {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-28 border-b border-line grid md:grid-cols-12 gap-10 reveal">
      <div className="md:col-span-4">
        <p className="eyebrow">(02) About</p>
        <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
          Learning <em className="italic text-accent">by doing.</em>
        </h2>
      </div>

      <div className="md:col-span-8 space-y-12">
        <p className="font-display text-2xl sm:text-3xl leading-snug">
          Hello! I am Roby Arjuna Wijaya, a Software Engineer focused on mobile and full-stack web
          development, based in Surabaya, Indonesia, and open to relocation.
        </p>

        <div className="grid sm:grid-cols-2 gap-8 text-muted leading-relaxed">
          <p>
            I have shipped and maintained production apps on the Play Store and App Store, working
            remotely and on-site with backend, QA, and product teams in{' '}
            <span className="text-ink font-medium">Agile / Scrum</span> sprints.
          </p>
          <p>
            I structure code with <span className="text-ink font-medium">Clean Architecture</span>,{' '}
            <span className="text-ink font-medium">MVVM</span>, and feature-first modules to keep it
            maintainable, testable, and easy for teammates to pick up.
          </p>
          <dl className="sm:col-span-2 space-y-3">
            {STACK.map((s) => (
              <div key={s.area} className="grid grid-cols-[5rem_1fr] gap-4">
                <dt className="eyebrow pt-1">{s.area}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-line">
          {CAPABILITIES.map((c) => (
            <div key={c.name} className="pt-5 pr-4">
              <dt className="font-display text-2xl">{c.name}</dt>
              <dd className="eyebrow mt-1">{c.area}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-2" aria-label="Practices">
          {PRACTICES.map((p) => (
            <li key={p} className="px-3 py-1.5 rounded-full border border-line font-mono text-xs uppercase tracking-wider">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
