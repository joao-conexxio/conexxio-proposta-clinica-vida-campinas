import { Reveal } from '@/components/ui/Reveal'
import { consultorio, zap } from '@/content/lp'

/**
 * A segunda linha de receita da clínica. Fica no fim de propósito: interessa a
 * médicos, não a pacientes, e a página inteira até aqui é para o paciente.
 */
export function Consultorio() {
  return (
    <section className="section" aria-labelledby="h2-consultorio">
      <div className="wrap">
        <Reveal className="consultorio">
          <div>
            <p className="eyebrow">{consultorio.eyebrow}</p>
            <h2 id="h2-consultorio">{consultorio.h2}</h2>
            <p style={{ marginTop: '.6rem' }}>{consultorio.texto}</p>
          </div>
          <a className="btn btn--line" href={zap.consultorio} target="_blank" rel="noopener">
            {consultorio.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
