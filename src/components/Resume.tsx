import { useState, type JSX } from 'react'
import type { Skill, ResumeTab, VisitLinkProps } from '../types'
import js from "../assets/images/illustration/js.svg"
import ts from "../assets/images/illustration/typescript.svg"
import springboot from "../assets/images/illustration/springboot.svg"
import nodejs from "../assets/images/illustration/nodejs.svg"
import postgres from "../assets/images/illustration/postgresql.svg"
import mongodb from "../assets/images/illustration/mongodb.svg"
import restapi from "../assets/images/illustration/rest-api-blue-logo-22098.svg"
import html from "../assets/images/illustration/html.svg"
import git from "../assets/images/illustration/git.svg"
import css from "../assets/images/illustration/css.svg"
import bootstrap from "../assets/images/illustration/bootstrap.svg"
import react from "../assets/images/illustration/react.svg"
import angular from "../assets/images/illustration/angular.svg"
import reactrouter from "../assets/images/illustration/react-router-svgrepo-com.svg"
import redux from "../assets/images/illustration/redux-logo-svgrepo-com.svg"
import uiux from "../assets/images/illustration/ui-ux.svg"

// ── data ──────────────────────────────────────────────────────────────────────

const backendSkills: Skill[] = [
  { name: 'JavaScript', img: js, cls: 'javascript' },
  { name: 'TypeScript', img: ts, cls: 'typescript' },
  { name: 'Spring Boot', img: springboot, cls: 'spring' },
  { name: 'Node.js', img: nodejs, cls: 'node' },
  { name: 'PostgreSQL', img: postgres, cls: 'postgres' },
  { name: 'MongoDB', img: mongodb, cls: 'mongodb' },
  { name: 'REST APIs', img: restapi, cls: 'REST' },
  { name: 'Git & GitHub', img: git, cls: 'git' },
]

const frontendSkills: Skill[] = [
  { name: 'HTML5', img: html, cls: 'html' },
  { name: 'CSS3', img: css, cls: 'css' },
  { name: 'Bootstrap', img: bootstrap, cls: 'bootstrap' },
  { name: 'React.js', img: react, cls: 'react' },
  { name: 'Angular', img: angular, cls: 'angular' },
  { name: 'Routing (SPA)', img: reactrouter, cls: 'react-router' },
  { name: 'Redux', img: redux, cls: 'redux' },
  { name: 'UI/UX Design', img: uiux, cls: 'uiux' },
]

const resumeTabs: ResumeTab[] = [
  { key: 'education', label: 'education' },
  { key: 'skills', label: 'skills' },
  { key: 'experience', label: 'experience' },
]

// ── sub-components ────────────────────────────────────────────────────────────

function SkillBar({ skill }: { skill: Skill }): JSX.Element {
  return (
    <div className="bar">
      <div className="info flex items-center">
        <img src={skill.img} alt={skill.name} className="skill-img mr-2 mb-0" />
        <span>{skill.name}</span>
      </div>
      <div className={`progress-line ${skill.cls}`}>
        <span></span>
      </div>
    </div>
  )
}

function VisitLink({ href, label }: VisitLinkProps): JSX.Element {
  return (
    <div className="visit-project">
      <a href={href} target="_blank" rel="noreferrer" className="flex items-center">
        {label}
        <div className="project-icon-box ml-2">
          <i className="bi bi-arrow-right icon-first"></i>
          <i className="bi bi-arrow-right icon-second"></i>
        </div>
      </a>
    </div>
  )
}

// ── tab panels ────────────────────────────────────────────────────────────────

function Education(): JSX.Element {
  return (
    <div className="education-div">
      <div className="flex flex-wrap -mx-3">
        {/* Left col — school & HSC */}
        <div className="w-full md:w-1/2 px-3 mb-5 md:mb-0">
          <span className="subtitle">2017 - 2020</span>
          <h4 className="main-title">education</h4>
          <div className="education-list-outer">
            <div className="education-list">
              <div className="education-heading pb-3 mb-3">
                <div className="edu-title mb-3">
                  <h4 className="list-title">Higher secondary college</h4>
                  <span className="list-subtitle">
                    Pankaj sec. &amp; higher sec. college, Chopda (2019 - 2020)
                  </span>
                </div>
                <div className="percentage">
                  <span>71 / 100 %</span>
                </div>
              </div>
              <p className="edu-desc mb-4">
                Completed my 12th grade in the Science stream from Pankaj Secondary and Higher Secondary
                College, Chopda, securing 71%. This academic milestone enhanced my analytical thinking and
                problem-solving abilities, laying a strong foundation for my technical education.
              </p>
              <VisitLink href="/Assets/12th Marksheet.pdf" label="view certificate" />
            </div>

            <div className="education-list">
              <div className="education-heading pb-3 mb-3">
                <div className="edu-title mb-3">
                  <h4 className="list-title">Secondary school</h4>
                  <span className="list-subtitle">Pratap vidya mandir, chopda (2017 - 2018)</span>
                </div>
                <div className="percentage">
                  <span>85 / 100 %</span>
                </div>
              </div>
              <p className="edu-desc mb-4">
                Completed my 10th grade from Pratap Vidya Mandir, Chopda, securing 85%. This achievement
                reflects my strong academic foundation and dedication to learning.
              </p>
              <VisitLink href="/Assets/10th Marksheet.pdf" label="view certificate" />
            </div>
          </div>
        </div>

        {/* Right col — BE */}
        <div className="w-full md:w-1/2 px-3">
          <span className="subtitle">2020 - 2024</span>
          <h4 className="main-title">education</h4>
          <div className="education-list-outer">
            <div className="education-list">
              <div className="education-heading pb-3 mb-3">
                <div className="edu-title mb-3">
                  <h4 className="list-title">B.E. in Computer Science</h4>
                  <span className="list-subtitle">
                    Sandip Institute of Technology and Research Center, Nashik (2020 - 2024)
                  </span>
                </div>
                <div className="percentage">
                  <span>8.10 / 10 CGPA</span>
                </div>
              </div>
              <p className="edu-desc mb-4">
                Graduated with a Bachelor's degree in Computer Science from Sandip Institute of Technology
                &amp; Research Center, Nashik, securing a CGPA of 8.10. This accomplishment underscores my
                commitment to excellence and my strong foundation in computer science, preparing me for a
                successful career in technology.
              </p>
              <VisitLink href="/Assets/BE Certificate Manoj Patil .pdf" label="view certificate" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Skills(): JSX.Element {
  return (
    <div className="programming-skills">
      <div className="programming-skills-inner">
        <div className="flex flex-wrap -mx-3">
          <div className="w-full md:w-1/2 px-3 mb-4">
            <span className="subtitle">Features</span>
            <h4 className="main-title">Backend &amp; Core Skills</h4>
            <div className="skill-bars">
              {backendSkills.map((s, i) => (
                <SkillBar key={i} skill={s} />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 px-3 mb-4">
            <span className="subtitle">Features</span>
            <h4 className="main-title">Frontend &amp; UI Skills</h4>
            <div className="skill-bars">
              {frontendSkills.map((s, i) => (
                <SkillBar key={i} skill={s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Experience(): JSX.Element {
  const internTechs = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs']
  const jobTechs = ['Angular', 'Spring Boot', 'React.js', 'PostgreSQL', 'REST APIs', 'TypeScript']

  return (
    <div className="experience-div">
      <div className="flex flex-wrap -mx-3">
        {/* Internship */}
        <div className="w-full md:w-1/2 px-3">
          <span className="subtitle">2024 - 2024</span>
          <h4 className="main-title">Internship</h4>
          <div className="education-list-outer">
            <div className="education-list">
              <div className="education-heading pb-3 mb-3">
                <div className="edu-title mb-3">
                  <h4 className="list-title">MERN stack Developer</h4>
                  <span className="list-subtitle">TechFusion Institute (May 2024 - Sep 2024)</span>
                </div>
                <div className="flex items-center flex-wrap">
                  {internTechs.map((t, i) => (
                    <div key={i} className="percentage mx-1 mb-2">
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="edu-desc p-0 mb-4 list-disc pl-5">
                <li>Developed scalable full-stack web applications using modern technologies, integrating responsive frontend interfaces with robust backend systems.</li>
                <li>Designed and implemented RESTful APIs for efficient data management, ensuring secure and optimized communication between client and server.</li>
                <li>Built dynamic and responsive user interfaces using modern frontend technologies, focusing on performance, usability, and cross-device compatibility.</li>
                <li>Worked with databases to design efficient schemas and perform CRUD operations, ensuring data consistency and reliability.</li>
                <li>Utilized Git and GitHub for version control, collaborating in a team environment and following structured development workflows.</li>
                <li>Successfully developed and deployed a live project, demonstrating end-to-end development capabilities and real-world problem-solving.</li>
              </ul>
              <VisitLink href="/Assets/MERN certificate (Techfusion).pdf" label="view certificate" />
            </div>
          </div>
        </div>

        {/* Full-time */}
        <div className="w-full md:w-1/2 px-3">
          <span className="subtitle">2024 - Present</span>
          <h4 className="main-title">Experience</h4>
          <div className="education-list-outer">
            <div className="education-list">
              <div className="education-heading pb-3 mb-3">
                <div className="edu-title mb-3">
                  <h4 className="list-title">Software Developer</h4>
                  <span className="list-subtitle">Aadi Media (Sep 2024 - Present)</span>
                </div>
                <div className="flex items-center flex-wrap">
                  {jobTechs.map((t, i) => (
                    <div key={i} className="percentage mx-1 mb-2">
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ul className="edu-desc p-0 mb-4 list-disc pl-5">
                <li>Started as a <strong>Junior Software Developer (Sep 2024 - Feb 2025)</strong>, contributing to frontend and backend development tasks and gaining hands-on experience in real-world project environments.</li>
                <li>Promoted to <strong>Software Developer (Feb 2025 - Present)</strong>, taking ownership of application modules and contributing to end-to-end system development.</li>
                <li>Developed scalable web applications using Angular for frontend and Spring Boot for backend, ensuring high performance and maintainability.</li>
                <li>Designed and implemented RESTful APIs and integrated them with frontend systems for seamless data flow.</li>
                <li>Worked extensively with PostgreSQL for database design, optimization, and efficient data handling.</li>
                <li>Collaborated in a team environment using Git-based workflows, ensuring clean code practices and efficient delivery cycles.</li>
                <li>Contributed to building enterprise-level applications, focusing on performance optimization, scalability, and user experience.</li>
              </ul>
              <VisitLink href="#project" label="view projects" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── main export ───────────────────────────────────────────────────────────────

export default function Resume(): JSX.Element {
  const [activeTab, setActiveTab] = useState<ResumeTab['key']>('education')

  return (
    <section className="new-resume" id="portfolio">
      <div className="container mx-auto px-4">
        <div className="skills-header text-center">
          <h2 className="section-title">my resume</h2>
        </div>

        <div className="mb-5 flex justify-center flex-wrap">
          <ul className="m-0 portfolio-ul flex flex-wrap">
            {resumeTabs.map((tab) => (
              <li key={tab.key} className="list-none">
                <button
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    backgroundColor: activeTab === tab.key ? '#050709' : '#8750f7',
                  }}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="resume-content">
          {activeTab === 'education' && <Education />}
          {activeTab === 'skills' && <Skills />}
          {activeTab === 'experience' && <Experience />}
        </div>
      </div>
    </section>
  )
}
