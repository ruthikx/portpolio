import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import Socials from './Socials'
import { email } from '../profile'

const service = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID
const template = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY

function ContactForm() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function send(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('')
    setSending(true)
    try {
      await emailjs.send(
        service,
        template,
        {
          from_name: data.get('name'),
          from_email: data.get('email'),
          to_name: 'Ruthik M U',
          to_email: email,
          message: data.get('message'),
        },
        { publicKey },
      )
      form.reset()
      setStatus('Thanks for reaching out. Your message was sent.')
    } catch {
      setStatus('Couldn’t send your message. Please email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={send}>
      <label>
        Name
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input required name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Message
        <textarea required name="message" rows="3" />
      </label>
      <button className="pill primary" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'} <ArrowUpRight />
      </button>
      <p role="status">{status}</p>
    </form>
  )
}

export default function Contact() {
  const [copy, setCopy] = useState('')
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('Email copied')
    } catch {
      setCopy('Select the email address to copy it manually.')
    }
  }
  return (
    <section id="contact">
      <div className="wrap">
        <div className="grid">
          <div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>Have a role or project in mind? Get in touch.</p>
            <div className="email">
              <a href={'mailto:' + email}>
                {email} <ArrowUpRight />
              </a>
              <button aria-label="Copy email address" onClick={copyAddress}>
                {copy === 'Email copied' ? <Check /> : <Copy />}
              </button>
            </div>
            <p role="status">{copy}</p>
          </div>
          {service && template && publicKey && <ContactForm />}
        </div>
        <footer>
          <span>© {new Date().getFullYear()} Ruthik M U</span>
          <Socials />
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </footer>
      </div>
    </section>
  )
}
