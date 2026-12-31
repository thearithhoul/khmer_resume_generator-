import ElegantTemplate from './components/templates/ElegantTemplate.vue'
import CorporateTemplate from './components/templates/CorporateTemplate.vue'
import ProfessionalTemplate from './components/templates/ProfessionalTemplate.vue'
import HaloTemplate from './components/templates/HaloTemplate.vue'
import OutlineTemplate from './components/templates/OutlineTemplate.vue'
import AmberTemplate from './components/templates/AmberTemplate.vue'
import EditorialTemplate from './components/templates/EditorialTemplate.vue'
import PhnomTemplate from './components/templates/PhnomTemplate.vue'
import MidnightTemplate from './components/templates/MidnightTemplate.vue'
import RibbonTemplate from './components/templates/RibbonTemplate.vue'
import SageTemplate from './components/templates/SageTemplate.vue'
import SandTemplate from './components/templates/SandTemplate.vue'
import HarborTemplate from './components/templates/HarborTemplate.vue'
import GraphiteTemplate from './components/templates/GraphiteTemplate.vue'
import MistTemplate from './components/templates/MistTemplate.vue'
import SkyTemplate from './components/templates/SkyTemplate.vue'

export const templates = {
  Elegant: ElegantTemplate,
  Halo: HaloTemplate,
  Phnom: PhnomTemplate,
  Corporate: CorporateTemplate,
  Ribbon: RibbonTemplate,
  Outline: OutlineTemplate,
  Sage: SageTemplate,
  Midnight: MidnightTemplate,
  Sand: SandTemplate,
  Editorial: EditorialTemplate,
  Harbor: HarborTemplate,
  Amber: AmberTemplate,
  Graphite: GraphiteTemplate,
  Mist: MistTemplate,
  Sky: SkyTemplate,
  Professional: ProfessionalTemplate,
}

export const templateInfo = {
  Elegant: 'Editorial black-framed sidebar with serif headings.',
  Halo: 'Yellow circle behind the name, with a grey side column.',
  Phnom: 'Clean single column with Khmer and English headings.',
  Corporate: 'Deep navy sidebar, pill headers, and dot ratings.',
  Ribbon: 'Navy sidebar with a round photo and folded blue ribbons.',
  Outline: 'Black and white, with rounded boxes and skill pills.',
  Sage: 'Sage green header with a large round photo and grey side column.',
  Midnight: 'Dark page with gold accents. Best sent as a PDF.',
  Sand: 'Warm beige column with a framed photo and a centered name.',
  Editorial: 'A large opening paragraph, like a magazine page.',
  Harbor: 'Navy column, bold two-line name, and a dotted timeline.',
  Amber: 'Tall condensed name beside an amber photo strip.',
  Graphite: 'Dark column with a large round photo cut into the top.',
  Mist: 'Minimal single column with a pale header and centered photo.',
  Sky: 'Airy two columns with a sky blue accent and thin letters.',
  Professional: 'Diagonal accent header with a vertical timeline.',
}

// The only templates shown in the homepage slideshow. Keep it at four.
export const featuredTemplates = ['Elegant', 'Halo', 'Corporate', 'Midnight']

export const templateCount = Object.keys(templates).length

export const getTemplate = name => templates[name] || ElegantTemplate

// Saved resumes can name a template that was since renamed or removed.
const RENAMED = { Modern: 'Corporate', Creative: 'Professional' }
export const resolveTemplate = name => {
  const current = RENAMED[name] || name
  return templates[current] ? current : 'Elegant'
}
