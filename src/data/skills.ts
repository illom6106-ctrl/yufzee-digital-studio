// Levels are a conservative reading of the profile — review and adjust.
export type Level = 'Practical experience' | 'Basic knowledge' | 'Currently learning' | 'Personal experimentation'
export const LEVELS: Level[] = ['Practical experience', 'Basic knowledge', 'Currently learning', 'Personal experimentation']
const P = 'Practical experience', B = 'Basic knowledge', L = 'Currently learning', X = 'Personal experimentation'
export const groups: { title: string; short: string; skills: [string, Level][] }[] = [
  { title: 'Development & programming', short: 'Develop', skills: [['Basic Python', B], ['Python project development', X], ['Personal website and application projects', X], ['Practical task automation', X], ['Testing and troubleshooting', P], ['Project-based technical learning', L]] },
  { title: 'Computer & operating systems', short: 'Systems', skills: [['Linux usage', P], ['Everyday computer troubleshooting', P], ['File management', P], ['Software installation and configuration', P], ['Practical hardware and device troubleshooting', P]] },
  { title: 'Automation & problem solving', short: 'Automation', skills: [['JARVIS personal assistant project', X], ['Computer interaction', X], ['Structured task automation', X], ['Permission-handling concepts', B], ['Testing and debugging', P], ['Independent technical research', P]] },
  { title: 'Office & digital administration', short: 'Office', skills: [['Microsoft Office', P], ['Spreadsheets', P], ['Digital record maintenance', P], ['Data entry and accuracy checks', P], ['Document organization', P], ['Online research', P]] },
  { title: 'Creative digital work', short: 'Creative', skills: [['Website layouts', X], ['Responsive website concepts', X], ['UI experimentation', X], ['Visual presentation', X], ['Digital project organization', P]] },
]
