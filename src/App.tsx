import Intro from './components/Intro'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import { Mindset, Skills } from './components/Skills'
import Jarvis from './components/Jarvis'
import Portfolio from './components/Portfolio'
import { Beyond, Experience, Journey, Principles } from './components/Story'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import { Cursor } from './components/ui'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const isPrivacyPolicy = path.endsWith('/privacy-policy')
  if (isPrivacyPolicy) return <><Cursor /><PrivacyPolicy /></>
  return (
    <>
      <Intro /><Cursor /><Header />
      <main><Hero /><About /><Mindset /><Skills /><Jarvis /><Portfolio /><Experience /><Journey /><Principles /><Beyond /><Contact /></main>
      <Footer />
    </>
  )
}
