'use client'

import { useEffect, useState } from 'react'
import { asset } from '@/lib/asset'
import { footer, site } from '@/content/lp'

export function Footer() {
  // O export é estático, então o ano ficaria congelado no build.
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className="ft">
      <div className="wrap ft__in">
        <div className="ft__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset('/brand/logo-vida.png')} alt="" width={30} height={30} aria-hidden />
          <b>{footer.nome}</b>
        </div>
        <p>{footer.endereco}</p>
        <p>
          {site.telefone1} · {site.telefone2} · {site.email}
        </p>
        <p className="ft__aviso">{footer.aviso}</p>
        <div className="ft__sign">
          <p suppressHydrationWarning>
            © {year} {footer.nome}. {footer.direitos}
          </p>
          {/* Única menção à autoria em toda a página. */}
          <span>{footer.assinatura}</span>
        </div>
      </div>
    </footer>
  )
}
