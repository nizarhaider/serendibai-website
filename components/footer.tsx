import Link from 'next/link'
import Image from 'next/image'

const columns = [
  { title: 'Product', links: [['Platform', '#platform'], ['Use cases', '#use-cases'], ['Pricing', '#pricing']] },
  { title: 'Resources', links: [['How it works', '#how-it-works'], ['Languages', '#how-it-works'], ['Book a demo', '#contact']] },
  { title: 'Company', links: [['Contact', '#contact'], ['For business', '#use-cases'], ['Dashboard', 'https://portal.serendibai.lk/dashboard']] },
]

export default function Footer() {
  return (
    <footer className="bg-[#0d171a] px-5 py-20 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid gap-12 border-b border-white/15 pb-16 md:grid-cols-[1.2fr_1.8fr]">
          <div><div className="flex items-center gap-2"><span className="brand-dots">{Array.from({ length: 9 }, (_, index) => <span key={index} />)}</span><span className="text-xl font-semibold tracking-[-.05em]">SerendibAI</span></div><p className="mt-5 max-w-xs text-sm leading-6 text-white/58">Managed multilingual AI call center agents for Sri Lankan businesses.</p></div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">{columns.map((column) => <div key={column.title}><h3 className="text-xs uppercase tracking-wider text-white/45">{column.title}</h3><ul className="mt-5 space-y-3">{column.links.map(([label, href]) => <li key={label}><Link href={href} className="text-sm text-white/72 hover:text-white">{label}</Link></li>)}</ul></div>)}<div><h3 className="text-xs uppercase tracking-wider text-white/45">Social</h3><ul className="mt-5 space-y-3"><li><a aria-label="Facebook: Serendib AI Solutions" href="https://www.facebook.com/p/Serendib-AI-Solutions-61595535185760/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white/72 hover:text-white"><Image src="/social/facebook.svg" alt="" width={18} height={18} />Serendib AI Solutions</a></li><li><a aria-label="Instagram: @serendibai" href="https://www.instagram.com/serendibai/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white/72 hover:text-white"><Image src="/social/instagram.svg" alt="" width={18} height={18} />@serendibai</a></li></ul></div></div>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-xs text-white/42 sm:flex-row sm:justify-between"><p>© 2026 SerendibAI. All rights reserved.</p><p>English, Sinhala, and Tamil voice agents.</p></div>
      </div>
    </footer>
  )
}
