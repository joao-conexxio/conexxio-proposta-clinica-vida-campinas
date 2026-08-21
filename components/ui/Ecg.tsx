/**
 * O traçado de eletrocardiograma — o elemento de assinatura da página.
 *
 * Não é ornamento genérico: seis dos oito exames da clínica são cardiológicos
 * e a casa foi fundada por um cardiologista. O desenho é o instrumento da
 * própria empresa, e por isso ele só aparece onde a cardiologia aparece.
 *
 * O caminho é gerado, não escrito à mão, porque a largura muda conforme o
 * número de batimentos. Uma batida = P (bump), QRS (o pico), T (bump).
 */

const BEAT = 200
const BASE = 44

function beat(x: number): string {
  return [
    `L ${x + 34} ${BASE}`,
    `Q ${x + 44} 31, ${x + 54} ${BASE}`, // onda P
    `L ${x + 66} ${BASE}`,
    `L ${x + 72} 51`, // Q
    `L ${x + 80} 9`, // R
    `L ${x + 88} 58`, // S
    `L ${x + 94} ${BASE}`,
    `L ${x + 108} ${BASE}`,
    `Q ${x + 124} 25, ${x + 140} ${BASE}`, // onda T
    `L ${x + BEAT} ${BASE}`,
  ].join(' ')
}

function trace(beats: number): string {
  let d = `M 0 ${BASE}`
  for (let i = 0; i < beats; i++) d += ' ' + beat(i * BEAT)
  return d
}

type EcgProps = {
  /** Quantos batimentos desenhar. */
  beats?: number
  /** Liga o desenho progressivo do traço no load. */
  draw?: boolean
  className?: string
  /** "slice" mantém a altura e corta a largura — a tira de papel do exame. */
  slice?: boolean
}

export function Ecg({ beats = 8, draw = false, className, slice = false }: EcgProps) {
  const w = beats * BEAT
  return (
    <svg
      className={`ecg${draw ? ' ecg--draw' : ''}${className ? ' ' + className : ''}`}
      viewBox={`0 0 ${w} 88`}
      preserveAspectRatio={slice ? 'xMinYMid slice' : 'xMidYMid meet'}
      role="presentation"
      aria-hidden
      focusable="false"
    >
      {/* pathLength normaliza o comprimento em 1000, então o stroke-dasharray
          do CSS não precisa saber quantos batimentos foram desenhados. */}
      <path d={trace(beats)} pathLength={1000} />
    </svg>
  )
}

/** Divisor entre seções: uma linha com um único batimento no meio. */
export function EcgRule() {
  return (
    <div className="rule" aria-hidden>
      <svg viewBox="0 0 200 88" preserveAspectRatio="xMidYMid meet">
        <path d={`M 0 ${BASE} ${beat(0)}`} />
      </svg>
    </div>
  )
}
