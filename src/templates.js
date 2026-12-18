import ElegantTemplate from './components/templates/ElegantTemplate.vue'
import CorporateTemplate from './components/templates/CorporateTemplate.vue'
import ProfessionalTemplate from './components/templates/ProfessionalTemplate.vue'
import ExecutiveTemplate from './components/templates/ExecutiveTemplate.vue'

export const templates = {
  Elegant: ElegantTemplate,
  Corporate: CorporateTemplate,
  Professional: ProfessionalTemplate,
  Executive: ExecutiveTemplate,
}

export const templateInfo = {
  Elegant: 'Editorial black-framed sidebar with serif headings.',
  Corporate: 'Deep navy sidebar, pill headers, and dot ratings.',
  Professional: 'Diagonal accent header with a vertical timeline.',
  Executive: 'Charcoal banner, monogram badge, and skill bars.',
}

export const getTemplate = name => templates[name] || ElegantTemplate
