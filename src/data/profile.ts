export const profile = {
  name: 'Mohammed Yufziru Hani', brand: 'YUFZEE', descriptor: 'DIGITAL STUDIO', title: 'Creative Developer',
  headline: 'I TURN CURIOSITY INTO CREATION.',
  intro: "I'm a creative developer who explores the intersection of technology, design and independent experimentation.",
  roles: ['CREATIVE DEVELOPER', 'INDEPENDENT DIGITAL CREATOR', 'STUDENT OF TECHNOLOGY'],
  bio: [
    "My name is Mohammed Yufziru Hani. I'm a student and independent creative developer from Sri Lanka.",
    'I enjoy learning through experimentation and building practical digital projects: websites, applications, automation and computer troubleshooting.',
    'I like understanding how things work, trying solutions and improving a project step by step. My skills are growing through independent learning and practice.',
  ],
  portrait: '', // optional: 'images/portrait.webp' placed in /public/images
}
export const social = {
  email: 'yufzeeruhani@gmail.com',
  github: 'https://github.com/illom6106-ctrl', githubLabel: 'illom6106-ctrl',
  instagram: 'https://instagram.com/yufzee_mi', instagramLabel: '@yufzee_mi',
}
export const asset = (p: string) => import.meta.env.BASE_URL + p
