'use client'

import { useEffect, useRef, useState } from 'react'
import { Brand } from '@/components/ui/Brand'
import { MenuIcon, WhatsAppIcon } from '@/components/ui/icons'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { nav, zap } from '@/content/lp'

/**
 * O botão de agendar fica no topo, visível o tempo todo.
 *
 * É a correção mais direta do site atual, onde o número do WhatsApp aparece
 * uma única vez, sem link, no rodapé. Aqui a ação está a um toque de qualquer
 * ponto da página, e em telas estreitas ela desce para dentro do menu.
 */
export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useScrollProgress(headerRef, progressRef)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="progress" ref={progressRef} aria-hidden />

      <header className="hdr" ref={headerRef}>
        <div className="wrap hdr__in">
          <a className="brand" href="#topo">
            <Brand label="Clínica Vida Campinas, ir para o início" />
          </a>

          <nav
            className={`nav${open ? ' is-open' : ''}`}
            id="nav"
            aria-label="Navegação principal"
            onClick={() => setOpen(false)}
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            {/* Repetida aqui porque em telas estreitas o botão do topo some. */}
            <a className="btn btn--pulse" href={zap.geral} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Agendar pelo WhatsApp
            </a>
          </nav>

          <a className="btn btn--pulse btn--sm hdr__cta" href={zap.geral} target="_blank" rel="noopener">
            <WhatsAppIcon />
            Agendar
          </a>

          <button
            className="hdr__toggle"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>
    </>
  )
}
