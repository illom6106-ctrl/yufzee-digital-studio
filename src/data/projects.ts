// Add new projects here. Add SALON SV only after its live URL is verified.
export type Project = { id: string; n: string; title: string; category: string; tags: string[]; desc: string; role: string; status: string; url: string; repo?: string; notes?: string; hue: [string, string] }
const S = 'Independent concept project', R = 'Designer & developer (self-directed)'
export const FILTERS = ['All', 'Business', 'Retail', 'Technology', 'Creative Concepts']
export const projects: Project[] = [
  { id: 'hbc', n: '01', title: 'Happy Book Center', category: 'Bookshop website concept', tags: ['Retail', 'Creative Concepts'], desc: 'A concept website for a bookshop.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/happy-book-center/', hue: ['#885CFF', '#EC66CA'] },
  { id: 'rse', n: '02', title: 'RS Enterprises', category: 'Business website concept', tags: ['Business'], desc: 'A concept website for a business.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/rs-enterprise/', hue: ['#386BFF', '#48DDF2'] },
  { id: 'gh', n: '03', title: 'Ganesha Hardware', category: 'Hardware business website concept', tags: ['Business', 'Retail'], desc: 'A concept website for a hardware business.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/ganesha-hardware/', hue: ['#386BFF', '#885CFF'] },
  { id: 'ce', n: '04', title: 'City Electrical', category: 'Electrical business website concept', tags: ['Business'], desc: 'A concept website for an electrical business.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/city-electrical/', hue: ['#48DDF2', '#386BFF'] },
  { id: 'tb', n: '05', title: 'TAMIL BROS CLOTHING', category: 'Fashion retail website concept', tags: ['Retail', 'Creative Concepts'], desc: 'A concept website for a clothing brand.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/tamil-bros-clothing/', hue: ['#EC66CA', '#885CFF'] },
  { id: 'abh', n: '06', title: 'ASHOKA BAKE HOUSE & REST', category: 'Bakery website concept', tags: ['Retail', 'Creative Concepts'], desc: 'A colourful concept website for a bakery.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/ashoka-bake-house-rest/', hue: ['#EC66CA', '#48DDF2'] },
  { id: 'mdm', n: '07', title: 'M DIRECT MOBILE', category: 'Smartphone retail website concept', tags: ['Retail', 'Technology'], desc: 'A mobile-first concept website for a smartphone retailer.', role: R, status: S, url: 'https://illom6106-ctrl.github.io/m-direct-mobile/', hue: ['#885CFF', '#48DDF2'] },
  { id: 'jarvis', n: '08', title: 'JARVIS', category: 'Python-based personal automation project', tags: ['Technology'], desc: 'A personal desktop assistant project built with Python.', role: 'Developer (personal project)', status: 'Personal development project', url: '', repo: '', hue: ['#48DDF2', '#885CFF'] },
]
export const jarvis = {
  name: 'JARVIS', label: 'PYTHON-BASED PERSONAL AUTOMATION PROJECT',
  overview: 'A personal desktop assistant project developed using Python, with an emphasis on practical automation, computer interaction, project organization, testing, troubleshooting and permission handling. It is a personal development project, still being explored and improved; not every planned feature is complete.',
  areas: ['Organizing digital files', 'Testing features', 'Troubleshooting', 'Task automation', 'Permission handling', 'Documentation'],
  process: ['Plan a small feature', 'Build it in Python', 'Test it', 'Troubleshoot what breaks', 'Document and organize'],
  outcomes: ['Breaking problems into manageable steps', 'Testing and debugging habits', 'Thinking carefully about permissions', 'Keeping a project organized', 'Independent technical research'],
  repo: '', // add the real repository URL when ready
  screenshots: [] as string[], // e.g. ['images/jarvis-1.webp']
}
