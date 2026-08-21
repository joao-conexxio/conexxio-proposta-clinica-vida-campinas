import { Footer } from '@/components/chrome/Footer'
import { Header } from '@/components/chrome/Header'
import { Caminhos } from '@/components/sections/Caminhos'
import { Chegar } from '@/components/sections/Chegar'
import { Clinica } from '@/components/sections/Clinica'
import { Consultorio } from '@/components/sections/Consultorio'
import { CtaFinal } from '@/components/sections/CtaFinal'
import { Equipe } from '@/components/sections/Equipe'
import { Especialidades } from '@/components/sections/Especialidades'
import { Exames } from '@/components/sections/Exames'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Numeros } from '@/components/sections/Numeros'
import { EcgRule } from '@/components/ui/Ecg'

/**
 * A ordem segue a decisão do paciente, não a apresentação da clínica.
 *
 *   o que é e onde fica → o volume que dá confiança → o que eu marco →
 *   a especialidade → o exame → quem é a casa → quem atende → como chegar →
 *   dúvidas → o pedido.
 *
 * Isso inverte duas escolhas do site atual. Os 21 retratos da equipe saíram da
 * dobra alta, onde ocupavam a atenção antes de o visitante saber o que dá para
 * marcar; e os oito exames, que hoje só existem num submenu, subiram para o
 * meio da página, porque são um terço do que a clínica vende.
 */
export default function Page() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Numeros />
        <Caminhos />
        <Especialidades />
        <Exames />
        <Clinica />
        <Equipe />
        <EcgRule />
        <Chegar />
        <Consultorio />
        <Faq />
        <CtaFinal />
      </main>

      <Footer />
    </>
  )
}
