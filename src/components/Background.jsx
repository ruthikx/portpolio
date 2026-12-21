const skills = [
  ['Web', 'React, Next.js, TypeScript, Tailwind CSS, Zustand'],
  ['Mobile', 'React Native, Expo, NativeWind, Firebase'],
  ['Backend', 'Node.js, Express, FastAPI, PostgreSQL, MongoDB, Redis'],
  ['AI', 'Python, LangChain, ChromaDB, Groq, Gemini, Mistral'],
  ['Delivery', 'Docker, GitHub Actions, EAS Build, Jest, Supertest'],
]

export default function Background() {
  return (
    <>
      <section id="experience" className="wrap block">
        <h2>
          Experience<span>.</span>
        </h2>
        <div className="job">
          <p className="mono">Oct 2026 — Present</p>
          <div>
            <h3>Full Stack Developer</h3>
            <strong>Blaccsckull Platforms Pvt. Ltd. · Remote, India</strong>
            <p>
              I’ve shipped 20+ screens and 10+ features for a React Native app serving 50K+ users. I
              built the consultation module from the first Figma screens through to the Express APIs
              and testing.
            </p>
            <p>
              I also automated competition pricing, registration, and result notifications for
              events with 8K+ participants.
            </p>
          </div>
        </div>
        <div className="job">
          <p className="mono">Apr — Sep 2026</p>
          <div>
            <h3>Software Development Intern</h3>
            <strong>Dyashin Technosoft Pvt. Ltd. · Bengaluru</strong>
            <p>
              I worked on CodeMentorAI, connecting a Next.js editor to a streaming code review API.
              I built the flow that lets developers accept individual fixes and export the updated
              code.
            </p>
          </div>
        </div>
      </section>
      <section id="about" className="wrap block grid">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I’m Ruthik, a developer based in Bengaluru. I like working on both sides of an app,
            especially the parts users notice when something goes wrong.
          </p>
          <p>
            In ReportPothole, for example, I made sure a photo taken on a patchy connection stays on
            the phone and uploads once the signal returns.
          </p>
          <h3>Education</h3>
          <p>
            MCA · Tumkur University (2024–2026)
            <br />
            B.Sc. Computer Science · SDM College Ujire (2021–2024)
          </p>
        </div>
        <div>
          <h3>My toolkit</h3>
          <dl>
            {skills.map(([category, list]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
          <p>Certified in AI and the MERN stack by Anudip Foundation.</p>
        </div>
      </section>
    </>
  )
}
