import { createElement } from 'react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { Mail } from 'lucide-react'

import { email } from '../profile'

const profiles = [
  ['GitHub', SiGithub, 'https://github.com/ruthikx'],
  ['LinkedIn', FaLinkedin, 'https://linkedin.com/in/ruthikmu'],
  ['LeetCode', SiLeetcode, 'https://leetcode.com/u/ruthikx/'],
  ['Email Ruthik', Mail, 'mailto:' + email],
]

export default function Socials() {
  return (
    <div className="socials">
      {profiles.map(([label, Icon, url]) => (
        <a aria-label={label} title={label} key={label} href={url}>
          {createElement(Icon, { 'aria-hidden': true })}
        </a>
      ))}
    </div>
  )
}
