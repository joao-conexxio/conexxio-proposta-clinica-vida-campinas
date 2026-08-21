import { Ecg } from '@/components/ui/Ecg'
import { WhatsAppIcon } from '@/components/ui/icons'
import { hero, site, zap } from '@/content/lp'

/**
 * A abertura responde as três perguntas que o carrossel do site atual deixa
 * sem resposta: o que a clínica faz, onde ela fica e como se marca.
 *
 * O cartão à direita é a diferença central desta proposta. Hoje o WhatsApp da
 * clínica existe uma vez, como texto solto no rodapé, sem link — quem quer
 * marcar precisa copiar o número na mão. Aqui ele é a primeira coisa clicável
 * da página, com a mensagem já escrita.
 */
export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="wrap hero__grid">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>
            A consulta e o exame <em>no mesmo endereço.</em>
          </h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__cta">
            <a className="btn btn--pulse btn--lg" href={zap.geral} target="_blank" rel="noopener">
              <WhatsAppIcon />
              {hero.ctaPrimario}
            </a>
            <a className="btn btn--line btn--lg" href="#especialidades">
              {hero.ctaSecundario}
            </a>
          </div>
          <p className="hero__tel">
            {hero.nota}
            <a href={site.telefone1Href}>{site.telefone1}</a>
          </p>
        </div>

        <aside className="card-agenda">
          <p className="card-agenda__label">Agendamento</p>
          <h2>Marque em uma mensagem</h2>
          <p>
            Diga a especialidade ou o exame do pedido. A recepção responde com os
            horários disponíveis.
          </p>
          <a className="btn btn--pulse" href={zap.geral} target="_blank" rel="noopener">
            <WhatsAppIcon />
            {site.whatsapp}
          </a>
          <ul className="card-agenda__rows">
            <li>
              Telefone <b><a href={site.telefone1Href}>{site.telefone1}</a></b>
            </li>
            <li>
              Telefone <b><a href={site.telefone2Href}>{site.telefone2}</a></b>
            </li>
            <li>
              Endereço <b>{site.bairro}</b>
            </li>
          </ul>
        </aside>
      </div>

      {/* O traçado fecha a dobra. Seis dos oito exames da casa são do coração:
          é o instrumento da clínica, não um enfeite. */}
      <div className="hero__trace">
        <Ecg beats={9} draw slice />
      </div>
    </section>
  )
}
