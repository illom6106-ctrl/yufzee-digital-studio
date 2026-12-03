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
          <p>This page concerns the YUFZEE Telegram bot. The bot's source code and hosting configuration were not present in the website project available when this policy was prepared. Details that depend on that implementation are clearly marked as unverified and must be confirmed before relying on them.</p>
          <section><h2>Information the bot may process</h2><p>When you message a Telegram bot, Telegram processes your message and account information under its own terms and privacy policy. The bot operator may receive the message text, Telegram user and chat identifiers, username or display name, and message time. The exact fields received by this bot have not been verified.</p></section>
          <section><h2>How messages are used</h2><p>Messages are expected to be used to receive your request and generate a reply. The bot's actual message handling, logs, and any conversation context or memory could not be inspected, so whether chat history is saved and for how long is currently unverified.</p></section>
          <section><h2>Third-party services</h2><p>Telegram Bot API is inherent to delivering messages through Telegram. Whether this bot sends message content to Google Gemini API, or uses any other provider, could not be confirmed from the available source code. If Gemini is enabled, the relevant message content may be sent to Google to generate a response and is subject to Google's applicable terms and privacy information.</p></section>
          <section><h2>Storage, retention and deletion</h2><p>It has not been verified whether the bot stores messages or identifiers in local files, databases, logs, backups, or a third-party service, or when stored information is removed. The operator's ability to locate or delete any records, and any request process or timeline, have not been confirmed. You may contact the address below to ask about a data or deletion request, but whether that mailbox is monitored for these requests is also unconfirmed. Telegram and any providers used by the bot may have their own data handling and retention practices.</p></section>
          <section><h2>Security and your choices</h2><p>The bot's technical and organizational security measures could not be verified. Please avoid sending passwords, financial details, or other sensitive information. You can stop interacting with the bot at any time by no longer messaging it or by blocking it in Telegram. This does not by itself confirm that previously stored records have been erased.</p></section>
          <section><h2>Questions or requests</h2><p>The website lists this email for general contact. Whether it is monitored for bot privacy requests has not been confirmed. You may email <a className="break-all text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan" href={`mailto:${social.email}`}>{social.email}</a>. Include enough detail to identify the relevant chat, but do not send passwords or sensitive documents.</p></section>
          <p className="rounded-2xl border border-cyan/20 bg-navy/70 p-5 text-sm leading-6 text-silver sm:p-6">Before publishing or using this page as a final bot policy, the bot owner should verify its deployed code, storage and log settings, retention period, Gemini use, and deletion process, then update this page to match.</p>
        </div>
      </div>
    </main>
  )
}
