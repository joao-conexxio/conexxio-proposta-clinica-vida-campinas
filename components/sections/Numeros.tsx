import { Counter } from '@/components/ui/Counter'
import { numeros } from '@/content/lp'

/**
 * Os quatro números são todos declarados pela própria clínica no site atual
 * (ver content/brief.md). Nenhum foi estimado.
 */
export function Numeros() {
  return (
    <section className="numeros" aria-label="A clínica em números">
      <div className="wrap numeros__grid">
        {numeros.items.map((n) => (
          <div key={n.label}>
            <Counter
              className="num__v"
              count={n.valor}
              group={'group' in n ? n.group : undefined}
            >
              {n.texto}
            </Counter>
            <p className="num__l">{n.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
