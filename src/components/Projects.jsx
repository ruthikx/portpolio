import { ArrowUpRight, Plus } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { archive, featured } from '../projects'
import Preview from './Preview'

const base = 'https://github.com/ruthikx/'

export default function Projects() {
  return (
    <section id="projects" className="wrap block">
      <span id="work" />
      <h2>
        Selected projects<span>.</span>
      </h2>
      <div className="grid">
        {featured.map(({ name, repo, demo, description, stack }) => (
          <article key={repo}>
            <a href={demo || base + repo} aria-label={name + (demo ? ' live demo' : ' on GitHub')}>
              <Preview repo={repo} />
            </a>
            <h3>{name}</h3>
            <p>{description}</p>
            <ul className="tags">
              {stack.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="links">
              <a href={base + repo}>
                <SiGithub aria-hidden="true" /> Source code
              </a>
              {demo && (
                <a href={demo}>
                  Live demo <ArrowUpRight />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <details className="archive">
        <summary>
          More projects ({archive.length}) <Plus />
        </summary>
        {archive.map(([name, description, repo]) => (
          <a href={base + repo} key={repo}>
            <strong>{name}</strong>
            <span>{description}</span>
            <ArrowUpRight />
          </a>
        ))}
      </details>
    </section>
  )
}
