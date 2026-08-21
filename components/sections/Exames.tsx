import { Ecg } from '@/components/ui/Ecg'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/icons'
import { exames, zap } from '@/content/lp'

/**
 * Os oito exames, que no site atual só existem escondidos num submenu.
 *
 * Só o grupo de cardiologia carrega o traçado. A distinção é informação: o
 * eletrocardiograma é o instrumento daqueles seis exames e não dos dois de
 * ultrassom, e desenhar o mesmo gráfico nos dois grupos seria decoração.
 */
export function Exames() {
  return (
    <section className="section section--navy" id="exames" aria-labelledby="h2-exames">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{exames.eyebrow}</p>
          <h2 className="h2" id="h2-exames">{exames.h2}</h2>
          <p className="lead">{exames.lead}</p>
        </Reveal>

        {exames.grupos.map((g) => (
          <div className="exames__grupo" key={g.nome}>
            <Reveal className="exames__cap">
              <h3>{g.nome}</h3>
            </Reveal>
            <Reveal className="exames__grid">
              {g.itens.map((e) => (
                <article className="exame" key={e.nome}>
                  <h4>{e.nome}</h4>
                  <p>{e.desc}</p>
                  {g.nome === 'Cardiologia' && (
                    <Ecg beats={2} className="exame__beat" slice />
                  )}
                </article>
              ))}
            </Reveal>
          </div>
        ))}

        <Reveal className="exames__foot">
          <p>{exames.nota}</p>
          <a className="btn btn--pulse" href={zap.exame} target="_blank" rel="noopener">
            <WhatsAppIcon />
            {exames.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
