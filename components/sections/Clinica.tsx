import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { clinica } from '@/content/lp'

/** A história, encurtada ao que responde "posso confiar nessa casa". */
export function Clinica() {
  return (
    <section className="section section--paper" id="clinica" aria-labelledby="h2-clinica">
      <div className="wrap clinica">
        <Reveal className="clinica__texto">
          <p className="eyebrow">{clinica.eyebrow}</p>
          <h2 className="h2" id="h2-clinica">{clinica.h2}</h2>
          {clinica.paragrafos.map((p, i) => (
            <p key={i}><RichText text={p} /></p>
          ))}
        </Reveal>

        <Reveal as="ul" className="marcos" delay={120}>
          {clinica.marcos.map((m) => (
            <li className="marco" key={m.ano}>
              <b>{m.ano}</b>
              <span>{m.texto}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
