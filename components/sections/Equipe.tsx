import { Reveal } from '@/components/ui/Reveal'
import { equipe } from '@/content/lp'

/**
 * Vinte e um nomes, sem retrato.
 *
 * O site atual abre 21 fotos em preto e branco antes de o visitante descobrir
 * o que dá para marcar ali, e as fotos não respondem nada. O que decide é o
 * registro profissional: ele está aqui, em monoespaçada, conferível.
 */
export function Equipe() {
  return (
    <section className="section" id="equipe" aria-labelledby="h2-equipe">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{equipe.eyebrow}</p>
          <h2 className="h2" id="h2-equipe">{equipe.h2}</h2>
          <p className="lead">{equipe.lead}</p>
        </Reveal>

        <Reveal className="equipe">
          {equipe.itens.map((m) => (
            <article className="medico" key={m.nome}>
              <h3 className="medico__nome">{m.nome}</h3>
              <p className="medico__esp">{m.esp}</p>
              {m.reg && <p className="medico__reg">{m.reg}</p>}
              {'tag' in m && m.tag && <span className="medico__tag">{m.tag}</span>}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
