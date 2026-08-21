import { especialidades, exames, faq, site } from './lp'

/**
 * JSON-LD derivado de content/lp.ts — nunca uma cópia manual do que a página
 * mostra. Editar uma pergunta na seção visível edita o schema junto.
 *
 * Só entra aqui o que a clínica publica de fato. Horário de funcionamento e
 * convênios não estão no site atual, então `openingHours` e qualquer campo de
 * plano de saúde ficam de fora: schema que afirma o que ninguém confirmou é
 * pior do que schema ausente.
 */
export function buildJsonLd() {
  const orgId = `${site.url}#clinica`

  const address = {
    '@type': 'PostalAddress',
    streetAddress: site.endereco,
    addressLocality: site.cidade,
    addressRegion: site.uf,
    addressCountry: 'BR',
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': orgId,
        name: site.nome,
        url: site.url,
        description: site.description,
        foundingDate: String(site.fundacao),
        founder: [
          { '@type': 'Person', name: 'Maria Lydia Reverberi', jobTitle: 'Pediatra' },
          { '@type': 'Person', name: 'Carlos Armando Reverberi', jobTitle: 'Cardiologista' },
        ],
        telephone: site.telefoneSchema,
        email: site.email,
        address,
        areaServed: [
          { '@type': 'City', name: 'Campinas' },
          { '@type': 'AdministrativeArea', name: 'São Paulo' },
        ],
        medicalSpecialty: especialidades.itens.map((e) => e.nome),
        availableService: exames.grupos.flatMap((g) =>
          g.itens.map((e) => ({
            '@type': 'MedicalTest',
            name: e.nome,
            description: e.desc,
          })),
        ),
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        about: { '@id': orgId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}#faq`,
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.schemaAnswer },
        })),
      },
    ],
  }
}
