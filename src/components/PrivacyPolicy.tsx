import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { social } from '../data/profile'
import { wrap } from './ui'

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy — YUFZEE Digital Studio'
    const description = 'Privacy information for the YUFZEE Telegram bot, including data use, retention and contact details.'
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.append(tag) }
    tag.content = description
    return () => { document.title = 'YUFZEE — Mohammed Yufziru Hani | Creative Developer'; tag!.content = 'Explore the personal portfolio of Mohammed Yufziru Hani — Creative Developer, independent digital creator and technology enthusiast.' }
  }, [])

  return (
    <main className="min-h-screen overflow-hidden pb-20 pt-24 sm:pt-28">
      <div className={`${wrap} max-w-4xl`}>
        <a href={import.meta.env.BASE_URL} className="inline-flex min-h-12 items-center gap-2 text-sm text-silver transition-colors hover:text-cyan"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Back to YUFZEE Digital Studio</a>
        <header className="mt-10 border-b border-white/10 pb-8 sm:mt-14 sm:pb-10">
          <p className="font-mono text-sm text-cyan">YUFZEE DIGITAL STUDIO</p>
          <h1 className="mt-3 font-display text-[clamp(2.3rem,9vw,4.5rem)] font-extrabold leading-tight text-pearl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-silver">Last updated: 3 December 2026</p>
        </header>
        <div className="policy-copy mt-8 space-y-8 text-base leading-7 sm:mt-10 sm:space-y-10 sm:text-lg sm:leading-8">
          <p>This policy describes how information is handled when you use the YUFZEE Telegram bot.</p>
          <section><h2>Messages and information</h2><p>Telegram processes the messages and account or chat details needed to deliver your conversation. This may include message text, Telegram user and chat identifiers, username or display name, and message time. The bot uses your messages to understand your request and provide a response.</p></section>
          <section><h2>Conversation context and AI services</h2><p>The bot may use messages from your conversation as context when preparing a reply. When AI services such as Google Gemini are used, relevant message content and conversation context may be processed by those services to generate a response. Telegram, Google, and other service providers handle information under their own privacy practices.</p></section>
          <section><h2>Storage and retention</h2><p>Information may be processed or stored by the bot and the services used to operate it. Retention depends on the bot's configuration and the settings of those services.</p></section>
          <section><h2>Your choices</h2><p>You decide what information to send. You can stop using the bot at any time by no longer messaging it or by blocking it in Telegram. Please do not send passwords, financial details, or other sensitive information.</p></section>
          <section><h2>Contact</h2><p>For privacy questions, email <a className="break-all text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan" href={`mailto:${social.email}`}>yufzeeruhani@gmail.com</a>.</p></section>
        </div>
      </div>
    </main>
  )
}
