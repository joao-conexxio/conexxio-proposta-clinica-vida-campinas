import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/icons'
import { ctaFinal, site, zap } from '@/content/lp'

export function CtaFinal() {
  return (
    <section className="section section--navy" id="contato" aria-labelledby="h2-final">
      <div className="wrap wrap--narrow final">
        <Reveal>
          <p className="eyebrow">{ctaFinal.eyebrow}</p>
          <h2 id="h2-final">{ctaFinal.h2}</h2>
          <p className="lead">{ctaFinal.lead}</p>
          <div className="final__cta">
            <a className="btn btn--pulse btn--lg" href={zap.geral} target="_blank" rel="noopener">
              <WhatsAppIcon />
              {ctaFinal.cta}
            </a>
            <a className="btn btn--line btn--lg" href={site.mapsHref} target="_blank" rel="noopener">
              Ver no mapa
            </a>
          </div>
          <p className="final__tel">
            <a href={site.telefone1Href}>{site.telefone1}</a>
            {'  ·  '}
            <a href={site.telefone2Href}>{site.telefone2}</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
