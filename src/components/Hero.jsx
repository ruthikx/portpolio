import { createElement, useEffect, useRef, useState } from 'react'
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

const name = 'Ruthik M U'
const sequence = name + '.'

// Top-left corners and widths of the key faces in orbit.webp's 1254px coordinate space.
const keys = {
  r: [354, 974, 34],
  u: [487, 1001, 36],
  t: [398, 983, 34],
  h: [438, 1031, 34],
  i: [533, 1010, 35],
  k: [529, 1050, 36],
  ' ': [226, 1028, 312],
  m: [548, 1098, 66],
  '.': [626, 1114, 54],
}

function KeyPress({ character }) {
  const [x, y, width] = keys[character.toLowerCase()]
  return (
    <svg className="keypress" viewBox="0 0 1254 1254" aria-hidden="true">
      <g transform={`translate(${x} ${y}) rotate(12)`}>
        <g className="keycap">
          <rect
            width={width}
            height="27"
            rx="4"
            transform="skewX(-25)"
            fill="var(--orange)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <path
            transform={`translate(${width / 2} 0)`}
            d="M-24 -13l-13 -16 M0 -17v-23 M24 -13l13 -16"
            stroke="var(--orange)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  )
}

function useTyping(image) {
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : 0,
  )

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    const computer = image.current
    let timer
    let index = 0
    function type() {
      index += 1
      setCount(index)
      timer = setTimeout(
        index === sequence.length ? finish : type,
        sequence[index - 1] === ' ' ? 190 : 135,
      )
    }
    function start() {
      // Give the preloaded illustration a moment to arrive without blocking the name.
      computer.removeEventListener('load', start)
      clearTimeout(timer)
      timer = setTimeout(type, 200)
    }
    function stop() {
      clearTimeout(timer)
      computer.removeEventListener('load', start)
      motion.removeEventListener('change', finish)
    }
    function finish() {
      stop()
      setCount(null)
    }
    if (computer.complete) start()
    else {
      computer.addEventListener('load', start)
      timer = setTimeout(start, 500)
    }
    motion.addEventListener('change', finish)
    return stop
  }, [image])

  return count
}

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
  const image = useRef(null)
  const step = useTyping(image)
  const count = step ?? sequence.length
  const typing = count < sequence.length
  const character = step ? sequence[step - 1] : null

  return (
    <section id="home" aria-labelledby="name">
      <div className="wrap hero">
        <div>
          <p className="availability mono">Open to opportunities</p>
          <h1 id="name" aria-label={name}>
            <span className={typing ? 'typing' : undefined}>{name.slice(0, count)}</span>
            <span className="untyped">{name.slice(count)}</span>
            <span className={typing ? 'untyped' : 'period'}>.</span>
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
        <div className="art">
          <img
            ref={image}
            src="/orbit.webp"
            width="1254"
            height="1254"
            fetchPriority="high"
            alt="A floating vintage computer with an orange pixel smile, orbiting a vermilion sun"
          />
          {character && <KeyPress key={count} character={character} />}
        </div>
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
