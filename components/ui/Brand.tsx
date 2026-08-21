import { asset } from '@/lib/asset'
import { site } from '@/content/lp'

/**
 * A marca da clínica. O logotipo é o único asset do site atual reaproveitado
 * aqui — é ele que identifica o negócio numa proposta que, no resto, é toda
 * original.
 */
export function Brand({ label }: { label: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- `output: export`
          não otimiza imagens; um <img> direto evita wrapper e JS à toa. */}
      <img
        className="brand__mark"
        src={asset('/brand/logo-vida.png')}
        alt=""
        width={36}
        height={36}
        aria-hidden
      />
      <span className="brand__name">
        <b>Clínica Vida</b>
        <span>{site.bairro} · {site.cidade}</span>
      </span>
      <span className="sr-only">{label}</span>
    </>
  )
}
