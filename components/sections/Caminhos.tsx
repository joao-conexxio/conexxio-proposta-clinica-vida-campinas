import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/icons'
import { caminhos } from '@/content/lp'

/**
 * A bifurcação que o site atual nunca oferece: consulta ou exame.
 *
 * Vem logo depois da dobra porque é a decisão real de quem chega — antes de
 * ler sobre a história da clínica ou de rolar por 21 retratos, a pessoa quer
 * saber se o que ela precisa se resolve aqui e como se marca.
 */
export function Caminhos() {
  return (
    <section className="section section--paper" id="agendar" aria-labelledby="h2-caminhos">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{caminhos.eyebrow}</p>
          <h2 className="h2" id="h2-caminhos">{caminhos.h2}</h2>
          <p className="lead">{caminhos.lead}</p>
        </Reveal>

        <div className="caminhos">
          {caminhos.cards.map((c, i) => (
            <Reveal key={c.titulo} className="caminho" delay={i * 90}>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
              <ul>
                {c.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn btn--navy" href={c.href} target="_blank" rel="noopener">
                <WhatsAppIcon />
                {c.cta}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
