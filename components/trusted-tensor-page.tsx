'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cpu, Fingerprint, Layers3, LockKeyhole, Menu, Network, ShieldCheck, X } from 'lucide-react'

const inquirySubject = 'Inquiry regarding TrustedTensor.com'
const inquiryBody = 'Hello Abdelali,\n\nI am interested in acquiring TrustedTensor.com. Please share your pricing details and the Escrow transfer process.\n\nBest regards,'
const inquiryLink = `mailto:contact@trustedtensor.com?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`

const reasons = [
  { icon: Fingerprint, title: 'Memorable', text: 'A distinctive, confident name built to stay with the people who matter.' },
  { icon: Network, title: 'Relevant', text: 'A natural connection between trust, tensors, artificial intelligence, and machine learning.' },
  { icon: Layers3, title: 'Versatile', text: 'A strong fit for AI platforms, SaaS products, infrastructure, and enterprise technology.' },
  { icon: Check, title: 'Premium .COM', text: 'A globally recognized extension for a brand ready to reach beyond borders.' },
]

const useCases = [
  { icon: ShieldCheck, title: 'Trusted AI Platforms', text: 'A credible home for AI people can rely on.' },
  { icon: Cpu, title: 'Machine Learning Infrastructure', text: 'A clear identity for the systems powering intelligent products.' },
  { icon: LockKeyhole, title: 'AI Security & Compliance', text: 'A name that puts confidence at the center of responsible AI.' },
  { icon: Network, title: 'Enterprise AI Solutions', text: 'A polished brand for bringing intelligence into business.' },
  { icon: Layers3, title: 'Data Intelligence Platforms', text: 'A memorable destination for transforming data into insight.' },
  { icon: ArrowUpRight, title: 'AI Developer Tools', text: 'A distinctive banner for the builders shaping what comes next.' },
]

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
}

function TensorArtwork() {
  return (
    <div className="tensor-art" aria-label="Abstract connected tensor network illustration" role="img">
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
      <div className="art-orbit art-orbit-three" />
      <div className="art-core"><BrandMark /><span>TRUSTED<br />INTELLIGENCE</span></div>
      <i className="art-node node-one" /><i className="art-node node-two" /><i className="art-node node-three" /><i className="art-node node-four" />
      <span className="art-label label-one">SECURE BY DESIGN</span>
      <span className="art-label label-two">HUMAN-CENTERED AI</span>
    </div>
  )
}

export function TrustedTensorPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> A rare name for a more trusted AI future <a href={inquiryLink}>Inquire now <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="TrustedTensor.com home" onClick={closeMenu}><BrandMark /><span>Trusted<span className="wordmark-light">Tensor</span><small>.com</small></span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#why" onClick={closeMenu}>Why this name</a><a href="#possibilities" onClick={closeMenu}>Possibilities</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href={inquiryLink} onClick={closeMenu}>Make an offer <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> PREMIUM DOMAIN FOR SALE</div>
          <h1>Trust starts<br />with <span>intelligence.</span></h1>
          <p className="hero-description">A powerful digital identity for companies building the next generation of trusted artificial intelligence.</p>
          <p className="domain-display">TrustedTensor<span>.com</span></p>
          <div className="hero-actions"><a className="button button-primary" href={inquiryLink}>Acquire this domain <ArrowUpRight size={17} /></a><a className="button button-secondary" href={inquiryLink}>Make an offer <ArrowRight size={16} /></a></div>
          <div className="hero-note"><ShieldCheck size={16} /> A premium name. A future built on trust.</div>
        </div>
        <div className="hero-visual"><TensorArtwork /><div className="visual-caption"><span>BUILT FOR WHAT&apos;S NEXT</span><span>AI · TRUST · POSSIBILITY</span></div></div>
        <a className="scroll-cue" href="#why"><span>DISCOVER THE NAME</span><ArrowDown size={14} /></a>
      </section>

      <section className="why-section section-wrap" id="why">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE NAME</div><h2>Meaningful by design.<br /><span>Made for what&apos;s next.</span></h2></div><p>In an industry moving at the speed of intelligence, the right name can make your vision feel tangible from the very first impression.</p></div>
        <div className="reason-grid">{reasons.map(({ icon: Icon, title, text }, index) => <article className="reason-item" key={title}><div className="reason-top"><Icon size={20} strokeWidth={1.6} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="possibilities-section" id="possibilities"><div className="section-wrap"><div className="section-heading possibilities-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> ROOM TO BUILD</div><h2>One name.<br /><span>Many possibilities.</span></h2></div><p>From foundational infrastructure to tools in the hands of developers, TrustedTensor.com can grow with your ambition.</p></div><div className="use-case-grid">{useCases.map(({ icon: Icon, title, text }) => <article className="use-case" key={title}><div className="use-case-icon"><Icon size={19} strokeWidth={1.6} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="use-case-arrow" size={16} /></article>)}</div></div></section>

      <section className="value-section section-wrap"><div className="value-mark"><BrandMark /></div><div className="value-copy"><div className="eyebrow"><span className="eyebrow-line" /> A STRONGER FIRST IMPRESSION</div><h2>Your next great AI brand <span>starts here.</span></h2><p>A strong domain can help establish credibility, make a business easier to recognize, and give a big idea a memorable place to call home. TrustedTensor.com brings a forward-looking technology signal together with a foundational human value: trust.</p><a className="text-link" href={inquiryLink}>Discuss a domain purchase <ArrowRight size={16} /></a></div></section>

      <section className="buyer-section section-wrap" aria-labelledby="buyer-heading">
        <div className="eyebrow"><span className="eyebrow-line" /> FOR THE NEXT AI BRAND</div>
        <div className="buyer-intro"><h2 id="buyer-heading">A name for ambitious teams shaping intelligent technology.</h2><p>TrustedTensor.com is a premium .com domain offered for acquisition. Its name brings together machine-learning language and the principle of trust—an adaptable starting point for a company or product brand. Founders comparing premium .com domains for technology companies, naming an AI startup, or evaluating an AI infrastructure company domain name can consider this candidate alongside their audience, product, and trademark strategy.</p></div>
        <div className="buyer-grid">
          <article><h3>AI and machine learning</h3><p>Consider it for artificial intelligence, deep learning, data science, or machine-learning products and platforms.</p></article>
          <article><h3>Infrastructure and enterprise software</h3><p>A brand direction for AI infrastructure, developer tools, enterprise software, and technology consulting.</p></article>
          <article><h3>Security and responsible AI</h3><p>The trust-led name may suit work in cybersecurity, AI governance, compliance, or responsible AI.</p></article>
        </div>
        <p className="buyer-audience">For founders preparing a launch, teams evolving an existing brand, and investors evaluating digital assets. No company, product, customer, or buyer affiliation is implied.</p>
      </section>

      <section className="faq-section section-wrap" aria-labelledby="faq-heading">
        <div className="eyebrow"><span className="eyebrow-line" /> DOMAIN ACQUISITION FAQ</div>
        <h2 id="faq-heading">Straight answers for interested buyers.</h2>
        <div className="faq-list">
          <details><summary>What is TrustedTensor.com?</summary><p>TrustedTensor.com is a premium .com domain offered for acquisition, suitable for businesses exploring artificial intelligence, machine learning, and trusted technology branding.</p></details>
          <details><summary>Is TrustedTensor.com available for acquisition?</summary><p>The domain is offered for sale, subject to availability and confirmation by the owner.</p></details>
          <details><summary>Who should consider acquiring TrustedTensor.com?</summary><p>AI startups, machine-learning companies, enterprise technology providers, and businesses developing trusted AI, data science, or infrastructure solutions may find the name relevant.</p></details>
          <details><summary>Is TrustedTensor.com suitable for an AI startup?</summary><p>Its combination of “Trusted” and “Tensor” makes it a potential brand name for an AI startup. Buyers should assess trademark, legal, and naming fit for their intended use.</p></details>
          <details><summary>How can I acquire TrustedTensor.com?</summary><p>To discuss a domain purchase, email <a href={inquiryLink}>contact@trustedtensor.com</a>. The owner can confirm availability and next steps.</p></details>
          <details><summary>How can I contact the domain owner?</summary><p>Email <a href={inquiryLink}>contact@trustedtensor.com</a> with the subject “Inquiry regarding TrustedTensor.com.”</p></details>
        </div>
        <a className="button button-primary faq-cta" href={inquiryLink}>Make an acquisition inquiry <ArrowUpRight size={16} /></a>
      </section>

      <section className="acquisition-section" id="contact"><div className="acquisition-inner"><div className="eyebrow"><span className="eyebrow-line" /> THE NEXT CHAPTER IS YOURS</div><h2>Own <span>TrustedTensor.com</span></h2><p>Ready to establish your next technology brand?</p><div className="hero-actions acquisition-actions"><a className="button button-primary" href={inquiryLink}>Make an offer <ArrowUpRight size={17} /></a><a className="button button-secondary" href={inquiryLink}>Contact domain owner <ArrowRight size={16} /></a></div><p className="acquisition-trust"><ShieldCheck size={14} strokeWidth={1.8} aria-hidden="true" /><span>Secure domain transfer available via Escrow.com (buyer protection &amp; safe handover).</span></p><div className="acquisition-email"><span>DOMAIN OWNER CONTACT</span><a href={inquiryLink}>contact@trustedtensor.com</a></div></div></section>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#home"><BrandMark /><span>Trusted<span className="wordmark-light">Tensor</span><small>.com</small></span></a><p>Premium Domain For Sale</p><a className="footer-email" href={inquiryLink}>contact@trustedtensor.com <ArrowUpRight size={13} /></a><span className="copyright">© {new Date().getFullYear()} TrustedTensor.com</span></footer>
    </main>
  )
}
