import { Reveal } from '@/components/ui/Reveal'
import { chegar, site } from '@/content/lp'

/** Endereço, telefones e acessibilidade num lugar só. */
export function Chegar() {
  return (
    <section className="section section--paper" id="chegar" aria-labelledby="h2-chegar">
      <div className="wrap chegar">
        <Reveal>
          <p className="eyebrow">{chegar.eyebrow}</p>
          <h2 className="h2" id="h2-chegar">{chegar.h2}</h2>
          <p className="lead" style={{ marginBottom: 'var(--sp-3)' }}>{chegar.lead}</p>
          <p className="chegar__acess">{chegar.acessibilidade}</p>
        </Reveal>

        <Reveal delay={120}>
          <div className="chegar__blocos">
            {chegar.blocos.map((b) => (
              <div className="bloco" key={b.label}>
                <p className="bloco__l">{b.label}</p>
                {b.linhas.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
          </div>
          <a
            className="btn btn--line"
            href={site.mapsHref}
            target="_blank"
            rel="noopener"
            style={{ marginTop: 'var(--sp-3)' }}
          >
            {chegar.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
