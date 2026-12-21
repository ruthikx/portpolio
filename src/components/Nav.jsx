import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const sections = ['Home', 'Projects', 'Experience', 'About', 'Contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('Home')
  const trigger = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  useEffect(() => {
    const anchors = sections.map((name) => document.getElementById(name.toLowerCase()))
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const active = anchors.findLastIndex((node) => node.getBoundingClientRect().top <= 130)
      setCurrent(atBottom ? 'Contact' : sections[Math.max(active, 0)])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header
      ref={header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          trigger.current.focus()
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
          setOpen(false)
      }}
    >
      <div className="wrap nav">
        <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Ruthik, home">
          <img src="/mark.svg" width="32" height="32" alt="" />
          ruthik.
        </a>
        <button
          type="button"
          ref={trigger}
          className="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="sections" aria-label="Main" className={open ? 'expanded' : ''}>
          {sections.slice(0, -1).map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              onClick={() => setOpen(false)}
              aria-current={name === current ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <a className="pill dark" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight />
        </a>
      </div>
    </header>
  )
}
