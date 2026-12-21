import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Background from './components/Background'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
    </>
  )
}
