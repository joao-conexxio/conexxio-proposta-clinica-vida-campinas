import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/icons'
import { especialidades, zap } from '@/content/lp'

/**
 * Lista, não grade de cards com foto de banco de imagem.
 *
 * A grade do site atual mostra 11 especialidades ilustradas por stock photo;
 * as outras 6 só existem implícitas na página da equipe. Aqui estão as 17, com
 * uma linha dizendo o que cada uma resolve — que é a informação que a foto de
 * um estetoscópio não dá.
 */
export function Especialidades() {
  return (
    <section className="section" id="especialidades" aria-labelledby="h2-espec">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{especialidades.eyebrow}</p>
          <h2 className="h2" id="h2-espec">{especialidades.h2}</h2>
          <p className="lead">{especialidades.lead}</p>
        </Reveal>

        <Reveal className="espec" as="ul">
          {especialidades.itens.map((e) => (
            <li className="espec__item" key={e.nome}>
              <span className="espec__nome">{e.nome}</span>
              <span className="espec__desc">{e.desc}</span>
            </li>
          ))}
        </Reveal>

        <Reveal style={{ marginTop: 'var(--sp-4)' }}>
          <a className="btn btn--line" href={zap.consulta} target="_blank" rel="noopener">
            <WhatsAppIcon />
            {especialidades.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
