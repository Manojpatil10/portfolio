import { useState, type JSX } from 'react'
import Carousel from './Carousel'
import type { MainProject, SmallProject, VisitLinkProps } from '../types'
import rajbhumi1 from "../assets/images/illustration/rajbhumi(1).png"
import rajbhumi2 from "../assets/images/illustration/rajbhumi(2).png"
import rajbhumi3 from "../assets/images/illustration/rajbhumi(3).png"
import jss1 from "../assets/images/illustration/jss(1).png"
import jss2 from "../assets/images/illustration/jss(2).png"
import jss3 from "../assets/images/illustration/jss(3).png"
import studentMaster1 from "../assets/images/illustration/studentMaster1.png"
import studentMaster2 from "../assets/images/illustration/studentMaster2.png"
import tasktrackr1 from "../assets/images/illustration/tasktrackr1.png"
import tasktrackr2 from "../assets/images/illustration/tasktrackr2.png"
import tasktrackr3 from "../assets/images/illustration/tasktrackr3.png"
import tasktrackr4 from "../assets/images/illustration/tasktrackr4.png"
import geoexplorer1 from "../assets/images/illustration/geoexplorer1.png"
import geoexplorer2 from "../assets/images/illustration/geoexplorer2.png"
import geoexplorer3 from "../assets/images/illustration/geoexplorer3.png"
import geoexplorer4 from "../assets/images/illustration/geoexplorer4.png"
import exhaust from "../assets/images/illustration/exhaust.png"
import restabook from "../assets/images/illustration/restabook.png"
import rideon from "../assets/images/illustration/rideon.png"
import cozystay from "../assets/images/illustration/cozystay.png"
import jetly from "../assets/images/illustration/jetly.png"
import banker from "../assets/images/illustration/banker.png"
import fittlife from "../assets/images/illustration/fittlife.png"
import mediplus from "../assets/images/illustration/mediplus.png"
import todolist from "../assets/images/illustration/todolist.png"
import weatherapp from "../assets/images/illustration/weatherapp.png"
import studenthive from "../assets/images/illustration/studenthive.png"
import newsglide from "../assets/images/illustration/newsglide.png"
import snakerun from "../assets/images/illustration/snakerun.png"

// ── data ──────────────────────────────────────────────────────────────────────

const mainProjects: MainProject[] = [
  {
    outerClass: 'project-outer project-outer1',
    tag: 'Full-stack / GIS',
    title: 'Rajbhumi - GIS Land Management System',
    desc: 'A GIS-based land management system developed to visualize, manage, and analyze land records using interactive maps. The application integrates a modern React frontend with a robust Spring Boot backend, enabling real-time geospatial data handling, dynamic map rendering, and efficient data-driven decision making.',
    features: [
      'Interactive GIS Map Integration with Real-time Data.',
      'Scalable Backend with REST APIs and Secure Data Handling.',
      'Advanced Data Visualization and Filtering System.',
    ],
    techs: ['React.js', 'Spring Boot', 'PostgreSQL', 'PostGIS', 'MapLibre', 'GeoServer', 'REST APIs'],
    images: [
      rajbhumi1,
      rajbhumi2,
      rajbhumi3,
    ],
    link: 'https://rajbhumi.terraingeospatial.com/login',
    linkLabel: 'view project',
  },
  {
    outerClass: 'project-outer project-outer1',
    tag: 'Full-stack / ERP',
    title: 'JSS Pune - Education ERP System',
    desc: 'A comprehensive ERP system developed for Janata Shikshan Sanstha, Pune to manage academic, administrative, and student-related processes. The platform integrates Angular-based frontend with a scalable Spring Boot backend, enabling efficient handling of attendance, assessments, certificates, and institutional workflows.',
    features: [
      'Complete Student & Staff Management System.',
      'Automated Attendance, Exams, and Certificate Generation.',
      'Role-based Access Control for Multi-user System.',
    ],
    techs: ['Angular', 'Spring Boot', 'PostgreSQL', 'TypeScript', 'REST APIs', 'JWT Auth', 'Role-based System'],
    images: [
      jss1,
      jss2,
      jss3,
    ],
    link: 'https://jsspune.in/',
    linkLabel: 'view project',
  },
  {
    outerClass: 'project-outer project-outer1',
    tag: 'Full-stack',
    title: 'StudentMaster',
    desc: 'A Student Management CRUD Web Application designed for efficient handling of student records, enabling admins to Create, Read, Update, and Delete data via an intuitive and dynamic interface. Built with Express.js, Node.js, and MongoDB following MVC architecture.',
    features: [
      'A Comprehensive CRUD Operations.',
      'Dynamic and Interactive Views.',
      'Scalable Backend System.',
    ],
    techs: ['HTML5', 'CSS3', 'Bootstrap', 'expressjs', 'nodejs', 'mongodb', 'ejs'],
    images: [
      studentMaster1,
      studentMaster2
    ],
    link: 'https://github.com/Manojpatil10/StudentMaster',
    linkLabel: 'view live project',
  },
  {
    outerClass: 'project-outer project-outer2',
    tag: 'front-end',
    title: 'TaskTrackr',
    desc: 'A Task Management System built with React.js and Redux enables role-based access for admins and employees, ensuring efficient task handling. Admins can assign tasks, track progress, and view status updates, while employees can update task completion and provide feedback.',
    features: [
      'Role-Based Access Control.',
      'Real-Time Task Management.',
      'Visual Analytics.',
    ],
    techs: ['HTML5', 'CSS3', 'bootstrap', 'Javascript', 'ReactJs', 'Redux', 'axios'],
    images: [
      tasktrackr1,
      tasktrackr2,
      tasktrackr3,
      tasktrackr4,
    ],
    link: 'https://manojpatil10-tasktrackr.netlify.app/',
    linkLabel: 'view live project',
  },
  {
    outerClass: 'project-outer project-outer3',
    tag: 'front-end',
    title: 'GeoExplorer',
    desc: 'A Country Information App built with React.js and Bootstrap provides users with an intuitive platform to explore countries by region or search for specific ones. It offers detailed information including capital, boundaries, currency, and population using Axios for real-time data fetching.',
    features: [
      'Search and Filter.',
      'Comprehensive Details.',
      'Seamless Navigation.',
    ],
    techs: ['HTML5', 'CSS3', 'bootstrap', 'Javascript', 'ReactJs', 'Axios', 'React Router'],
    images: [
      geoexplorer1,
      geoexplorer2,
      geoexplorer3,
      geoexplorer4,
    ],
    link: 'https://manojpatil10-geoexplorer.netlify.app/',
    linkLabel: 'view live project',
  },
]

const frontendProjects: SmallProject[] = [
  { img: exhaust, title: 'exhaust', desc: 'A Car Garage Website built with HTML5, CSS3 and JavaScript using Owl Carousel for smooth transitions and AOS for engaging animations.', techs: ['HTML5', 'CSS3', 'bootstrap', 'Javascript', 'jQuery', 'owl-carousel', 'AOS'], link: 'https://manojpatil10.github.io/exhaust-car-garage/' },
  { img: restabook, title: 'Restabook', desc: 'A Restaurant Website built using HTML5, CSS3, and JavaScript with Bootstrap for layout and Owl Carousel for smooth image transitions.', techs: ['html5', 'css3', 'bootstrap', 'Javascript', 'jquery', 'owl-carousel'], link: 'https://manojpatil10.github.io/Restabook-cafe/' },
  { img: rideon, title: 'Ride-on', desc: 'A Bike Showroom Website built with HTML5, CSS3, and JavaScript showcasing a wide range of bikes with detailed specifications and pricing.', techs: ['html5', 'css3', 'bootstrap', 'Javascript', 'jquery', 'owl-carousel'], link: 'https://manojpatil10.github.io/RideOn-bike-showroom/' },
  { img: cozystay, title: 'Cozystay', desc: 'A Hotel Website built with HTML5, CSS3, and JavaScript highlighting room options, amenities, and services with a seamless user experience.', techs: ['html5', 'css3', 'bootstrap', 'Javascript', 'jquery', 'owl-carousel'], link: 'https://manojpatil10.github.io/Cozystay-hotel/' },
  { img: jetly, title: 'Jetly', desc: 'An Aviation Website providing flight schedules, destination details, and travel policies with Owl Carousel for smooth image transitions.', techs: ['html5', 'css3', 'bootstrap', 'Javascript', 'jquery', 'owl-carousel'], link: 'https://manojpatil10.github.io/Jetly-aviation/' },
  { img: banker, title: 'Banker', desc: 'A Bank Website providing account management and financial services with Owl Carousel and AOS animations for a seamless experience.', techs: ['html5', 'css3', 'Javascript', 'owl-carousel', 'aos'], link: 'https://manojpatil10.github.io/Banker/' },
  { img: fittlife, title: 'Fittlife', desc: 'A Gym Website showcasing fitness programs and trainer profiles using Bootstrap, Owl Carousel and AOS for a visually appealing experience.', techs: ['html5', 'css3', 'bootstrap', 'Javascript', 'owl-carousel', 'aos'], link: 'https://manojpatil10.github.io/Fittlife-gym/' },
  { img: mediplus, title: 'Mediplus', desc: 'A Hospital Website providing information about medical services using Owl Carousel, AOS animations, and Counter-Up for dynamic statistics.', techs: ['html5', 'css3', 'Javascript', 'owl-carousel', 'aos', 'counterup'], link: 'https://manojpatil10.github.io/Mediplus-hospital/' },
  { img: snakerun, title: 'SnakeRun', desc: 'A classic Snake Game Web Application built using HTML, CSS, and JavaScript, featuring smooth controls, increasing difficulty, food collection mechanics, collision detection, and score tracking for a competitive experience.', techs: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'], link: 'https://manojpatil10.github.io/SnakeRun/' }
]

const reactProjects: SmallProject[] = [
  { img: todolist, title: 'Todo List', desc: 'A To-Do List project in React.js allowing users to add, mark as complete, and delete tasks with dynamic state management.', techs: ['html', 'css', 'Bootstrap', 'Javascript', 'reactjs'], link: 'https://manojpatil10-todolist.netlify.app/' },
  { img: weatherapp, title: 'Weather web app', desc: 'A Weather App allowing users to check current weather and forecast for any location, displaying temperature, humidity, wind speed and conditions.', techs: ['html', 'css', 'Bootstrap', 'Javascript', 'reactjs'], link: 'https://manojpatil10-weatherapp.netlify.app/' },
  { img: studenthive, title: 'StudentHive', desc: 'A student data management system where students input details and marks stored in a table with animated progress view using Show/Hide buttons.', techs: ['html', 'css', 'Bootstrap', 'Javascript', 'reactjs'], link: 'https://manojpatil10-studenthive.netlify.app/' },
  { img: newsglide, title: 'NewsGlide', desc: 'A news web app built using React allowing users to stay updated with latest headlines, articles, and breaking news from multiple sources.', techs: ['html', 'css', 'Bootstrap', 'Javascript', 'reactjs'], link: 'https://manojpatil10-newsglide.netlify.app/' },
]

// ── sub-components ────────────────────────────────────────────────────────────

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

function ProjectCard({ proj }: { proj: SmallProject }): JSX.Element {
  return (
    <div className="projectDiv">
      <div className="projectDiv-img mb-3">
        <img src={proj.img} alt={proj.title} className="w-full" />
      </div>
      <div className="project-details">
        <h2>{proj.title}</h2>
        <p>{proj.desc}</p>
        <div className="project-technologies mb-4">
          <ul className="m-0 p-0 flex flex-wrap">
            {proj.techs.map((t, i) => (
              <li key={i} className="list-none mr-2">
                <span className="project-tech tech">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <VisitLink href={proj.link} label="view live project" />
      </div>
    </div>
  )
}

function MoreProjects(): JSX.Element {
  return (
    <section className="more-projects">
      <div className="container mx-auto px-4">
        <div className="front-end-projects">
          <h2 className="project-section">Front-end Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {frontendProjects.map((p, i) => <ProjectCard key={i} proj={p} />)}
          </div>
        </div>
        <div className="react-projects mt-12">
          <h2 className="project-section">Reactjs Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {reactProjects.map((p, i) => <ProjectCard key={i} proj={p} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── main export ───────────────────────────────────────────────────────────────

export default function Projects(): JSX.Element {
  const [showMore, setShowMore] = useState<boolean>(false)

  return (
    <>
      <section className="projects" id="project">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="section-title">my recent works</h2>
            <p className="section-para">Recent Projects</p>
          </div>

          <div className="projects-div">
            {mainProjects.map((proj, idx) => (
              <div key={idx} className={proj.outerClass}>
                <div className="project mb-4">
                  <div className="flex flex-wrap justify-center items-center -mx-3">
                    <div className="w-full lg:w-5/12 px-3">
                      <div className="project-title">
                        <span className="mb-3">{proj.tag}</span>
                        <h3>{proj.title}</h3>
                      </div>
                      <div className="project-desc">
                        <p className="mb-0">{proj.desc}</p>
                      </div>
                      <div className="project-feature mt-4">
                        {proj.features.map((f, i) => (
                          <span key={i}>
                            <i className="bi bi-check2 me-4"></i>{f}
                          </span>
                        ))}
                      </div>
                      <div className="project-technologies">
                        <ul className="m-0 p-0 flex flex-wrap">
                          {proj.techs.map((t, i) => (
                            <li key={i} className="list-none mr-2">
                              <span className="project-tech">{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="w-full lg:w-7/12 px-3">
                      <Carousel images={proj.images} />
                    </div>
                  </div>
                  <VisitLink href={proj.link} label={proj.linkLabel} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button className="all-projects" onClick={() => setShowMore((v) => !v)}>
              {showMore ? 'Hide projects' : 'Explore all projects'}
              <div className="chevron-div ml-2">
                <div className="chevron"></div>
                <div className="chevron"></div>
                <div className="chevron"></div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {showMore && <MoreProjects />}
    </>
  )
}
