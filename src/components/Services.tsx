import type { JSX } from "react"
import countershape1 from "../assets/images/illustration/couner-5-shape-1.png"
import countershape2 from "../assets/images/illustration/couner-5-shape-2.png"

interface Service {
  num: string
  title: string
  desc: string
}

const services: Service[] = [
  {
    num: '01',
    title: 'Software Development',
    desc: 'Designing and developing scalable, secure, and high-performance software solutions tailored to business needs. I focus on clean architecture, maintainability, and real-world problem solving.',
  },
  {
    num: '02',
    title: 'Frontend Development',
    desc: 'Building modern, responsive, and interactive user interfaces using React and latest frontend technologies. I create smooth user experiences with reusable and performance-optimized components.',
  },
  {
    num: '03',
    title: 'Full Stack Development',
    desc: 'Delivering complete end-to-end application development, from intuitive frontend design to powerful backend systems and database integration. I ensure seamless performance, scalability, and reliability.',
  },
]

export default function Services(): JSX.Element {
  return (
    <section className="services" id="services">
      <div className="shape-div">
        <img src={countershape1} alt="shape-1" className="shape-1" />
        <img src={countershape2} alt="shape-2" className="shape-2" />
      </div>
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          <div className="w-full text-center mb-4">
            <h2 className="section-title">what i know</h2>
            <p className="section-para">
              Technologies and tools I specialize in, shaping innovative and efficient solutions.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap">
          <div className="w-full">
            <div className="services-widget">
              {services.map((svc, i) => (
                <div key={i} className="service-item">
                  <div className="service-title flex justify-between mb-2">
                    <div className="md:w-5/12 flex items-center">
                      <span className="number">{svc.num}</span>
                      <h3 className="ml-3 mb-0 service-h3">{svc.title}</h3>
                    </div>
                    <div className="service-content hidden md:block md:w-5/12">
                      <p className="mb-0">{svc.desc}</p>
                    </div>
                    <div className="md:w-2/12 flex justify-end items-center">
                      <i className="bi bi-arrow-up-right arrow-icon mr-3"></i>
                    </div>
                  </div>
                  <div className="service-content md:hidden">
                    <p className="mb-0">{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
