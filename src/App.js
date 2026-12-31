import { useCallback, useState } from 'react';
import './App.scss';
import { TypeAnimation } from 'react-type-animation';

import { Footer, Hero, IntroLoader } from './components'
import { LocationDotSolid } from './Icons';

const PROJECTS = [
  {
    title: 'Ramputh Media',
    description: 'Real Estate Photography & Videography Services',
    href: 'https://ramputh-media.vercel.app/',
  },
  {
    title: 'Aisya & James - Wedding 2024',
    description: 'Wedding microsite and digital event experience',
    href: 'https://wedding2024.vercel.app/',
  },
  {
    title: 'Doculyze',
    description: 'AI-powered contract risk analysis platform',
    href: 'https://doculyze.vercel.app/',
  },
  {
    title: 'Lao Christian Fellowship',
    description: 'Created and donated a website for a local church',
    href: 'https://www.laochristianfellowship.com/',
  },
  {
    title: 'Brian Burke',
    description: 'Keynote speaker site for the Hockey Hall of Fame NHL executive',
    href: 'https://thebrianburke.com/',
  },
];

const App = () => {
  const [showIntro, setShowIntro] = useState(true)
  const hideIntro = useCallback(() => setShowIntro(false), [])

  return (
    <div className="App">
      {showIntro && <IntroLoader onComplete={hideIntro} />}
      <div className="pageAtmosphere" aria-hidden="true"></div>
      <Hero />

      <section className="aboutSection">
        <div className="aboutCopy">
          <p className="sectionEyebrow">About</p>
          <h2>About Me</h2>
          <p className="about-me-text">I've been doing Front-End Web development for 12 years now.</p>

          <TypeAnimation
            sequence={[
            `What I work with:`,
            1200,
            `Languages & Frameworks: React, TypeScript, JavaScript`,
            1500,
            `Languages & Frameworks: HTML/JSX, CSS/SCSS, GraphQL`,
            1500,
            `Languages & Frameworks: Next.js, Vue.js, AngularJS, Node.js, PHP`,
            1600,
            `Tools: NPM/Yarn/PNPM, Storybook, Jest, Playwright`,
            1500,
            `Tools: Jenkins, Spinnaker, GitHub, Bitbucket, Jira, Amplitude, Datadog, Figma`,
            1600,
            `Tools: Cursor AI IDE`,
            1300,
            `Additional: Micro Frontends (MFE), Server-Driven UI (SDUI)`,
            1600,
            `Additional: A/B Testing, CI/CD, AODA compliance, MySQL`,
            1600,
            `Additional: Backend for Frontend (BFF)`,
            1500,
            ]}
            speed={50}
            style={{ fontSize: '16px' }}
            wrapper="span"
            repeat={Infinity}
            className="type-animation"
          />

          <p className="about-me-text">Some of my hobbies include playing piano, drawing, and photography.</p>
          <p className="location">Currently based in Toronto, ON <LocationDotSolid fill="#8ec8e8" height="20px" width="20px" /></p>
        </div>
        {/* <ChipTrace /> */}
      </section>

      <section className="projectsSection">
        <div className="projectsIntro">
          <p className="sectionEyebrow">Work</p>
          <h2>Notable personal<br />projects</h2>
        </div>

        <div className="projectsGrid">
          {PROJECTS.map((project) => (
            <a
              key={project.title}
              className="projectCard"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project-title">{project.title}</span>
              <span className="project-desc">{project.description}</span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
