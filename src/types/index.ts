// Nav
export interface NavLink {
  label: string;
  href: string;
}

// Projects
export interface MainProject {
  outerClass: string;
  tag: string;
  title: string;
  desc: string;
  features: string[];
  techs: string[];
  images: string[];
  link: string;
  linkLabel: string;
}

export interface SmallProject {
  img: string;
  title: string;
  desc: string;
  techs: string[];
  link: string;
}

// Resume / Skills
export interface Skill {
  name: string;
  img: string;
  cls: string;
}

export interface ResumeTab {
  key: 'education' | 'skills' | 'experience';
  label: string;
}

// Contact form
export interface ContactForm {
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormErrors {
  firstname?: string;
  lastname?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// Carousel
export interface CarouselProps {
  images: string[];
}

// Shared link
export interface VisitLinkProps {
  href: string;
  label: string;
}
