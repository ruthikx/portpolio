import { createElement } from 'react'
import {
  Check,
  CodeXml,
  MapPin,
  Sparkles,
  Search,
  BookOpen,
  PenLine,
  ListChecks,
  ArrowUpRight,
} from 'lucide-react'
import './preview.css'

// Decorative product sketches with sample data, kept separate from the project descriptions.
function Review() {
  return (
    <div className="window editor">
      <div className="bar">
        <CodeXml /> CodeMentorAI <span>Review complete</span>
      </div>
      <div className="code">
        <small>src / cart.ts</small>
        <pre>
          <b>const</b> total = items.reduce(
          <br />
          <s> (sum, item) =&gt; sum + item.price</s>
          <br />
          <em> (sum, item) =&gt; sum + item.price, 0</em>
          <br />)
        </pre>
      </div>
      <div className="fix">
        <Sparkles /> Handle empty carts <span>✓ Accept fix</span>
      </div>
    </div>
  )
}

function Finance() {
  return (
    <div className="phone">
      <div className="bar">
        Nemo <Sparkles />
      </div>
      <small>Available balance</small>
      <strong>₹42,680</strong>
      <svg viewBox="0 0 200 72">
        <path
          fill="none"
          stroke="#9df5b4"
          strokeWidth="3"
          d="M0 67l18 -17 14 4 16 -11 20 5 26 -24 18 8 19 -14 17 12 22 -15 15 2 15 -12"
        />
      </svg>
      <div className="saving">
        Savings goal <span>75%</span>
      </div>
      <div className="progress" />
      <div className="expense">
        <ArrowUpRight /> Food &amp; dining <b>−₹450</b>
      </div>
    </div>
  )
}

function Map() {
  return (
    <>
      <svg className="roads" viewBox="0 0 500 290" fill="none">
        <path stroke="#abd4e3" strokeWidth="34" d="M368 -20Q274 112 392 175T430 330" />
        <path
          stroke="#fff9eb"
          strokeWidth="10"
          d="M-12 83L510 200M42 -20L252 330M129 -20L272 210 229 330M-12 266L510 104M305 -20L258 331M-10 181L194 122 388 30 520 22M35 325L97 -20M-10 18L510 113M359 321L428 -15M181 -10L492 314M-10 111L522 275"
        />
        <path
          stroke="#fcb541"
          strokeWidth="12"
          d="M-10 282L168 180 193 119 387 89 465 -10M229 -10L284 154 452 320"
        />
      </svg>
      <MapPin className="pin" fill="#ff5a23" />
      <div className="ticket">
        <Check /> Report submitted <span>#1042</span>
      </div>
    </>
  )
}

function Research() {
  return (
    <div className="window research">
      <div className="bar">
        <Sparkles /> Research assistant
      </div>
      {[
        [Search, 'Search the web'],
        [BookOpen, 'Read sources'],
        [PenLine, 'Write report'],
        [ListChecks, 'Review draft'],
      ].map(([Icon, stage]) => (
        <div className="step" key={stage}>
          {createElement(Icon)}
          {stage}
          <Check />
        </div>
      ))}
    </div>
  )
}

const sketches = {
  CodeMentorAI: Review,
  NemoFinanceTracker: Finance,
  ReportPothole: Map,
  'Multi-Agent-Research-Assistant': Research,
}

export default function Preview({ repo }) {
  const Sketch = sketches[repo]
  return (
    <div className={'preview ' + repo} aria-hidden="true">
      <Sketch />
    </div>
  )
}
