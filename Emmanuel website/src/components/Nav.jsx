import { useState } from 'react'
import { profile } from '../data'
import { MenuIcon } from './Icons'

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: profile.resume, external: true },
]

function NavLink({ link, onClick, className }) {
  return (
    <a
      href={link.href}
      onClick={onClick}
      className={className}
      {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {link.label}
    </a>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={close} className="text-lg font-semibold tracking-tight text-white">
          Emmanuel<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink link={link} className="text-zinc-400 transition-colors hover:text-white" />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-md p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink
                link={link}
                onClick={close}
                className="block py-2.5 text-sm text-zinc-300 transition-colors hover:text-white"
              />
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
