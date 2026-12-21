import { createElement } from 'react'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import {
  SiExpo,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiPostgresql,
} from 'react-icons/si'
import Socials from './Socials'

const tools = [
  ['React', SiReact],
  ['Next.js', SiNextdotjs],
  ['TypeScript', SiTypescript],
  ['Node.js', SiNodedotjs],
  ['Python', SiPython],
  ['MongoDB', SiMongodb],
  ['PostgreSQL', SiPostgresql],
  ['Expo', SiExpo],
]

export default function Hero() {
  return (
    <section id="home" aria-labelledby="name">
      <div className="wrap hero">
        <div>
          <p className="availability mono">Open to opportunities</p>
          <h1 id="name">
            Ruthik M U<span>.</span>
          </h1>
          <p className="role">
            Full Stack{' '}
            <span>
              Developer
              <svg viewBox="0 0 240 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M1 13 Q85 -6 235 6 L239 9 Q103 5 5 17Z M42 15 Q130 3 222 12 Q120 9 42 17Z" />
              </svg>
            </span>
          </p>
          <p className="intro">
            I build mobile apps, web platforms, and AI tools. At <strong>Blaccsckull</strong>, I
            work on a React Native app used by 50K+ people.
          </p>
          <div className="actions">
            <a className="pill primary" href="#projects">
              View projects <ArrowDownRight />
            </a>
            <a className="pill outline" href="/resume.pdf" download="Ruthik-M-U-Resume.pdf">
              Resume <Download />
            </a>
          </div>
          <div className="meta">
            <Socials />
            <span>
              <MapPin size={17} /> Bengaluru, India
            </span>
          </div>
        </div>
        <img
          className="art"
          src="/orbit.webp"
          width="1254"
          height="1254"
          fetchPriority="high"
          alt="A floating vintage computer with an orange pixel smile, orbiting a vermilion sun"
        />
      </div>
      <div className="tech">
        <ul className="wrap" aria-label="Core technologies">
          {tools.map(([label, Icon]) => (
            <li key={label}>
              {createElement(Icon, { 'aria-hidden': true })}
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
