import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Check, ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react'
import ServiceAreaMap from './ServiceAreaMap'

const services = [
  ['Elderly rehabilitation', 'Individual rehabilitation support for older adults, helping to improve mobility, strength and confidence and maintain independence at home.'],
  ['Post-surgical rehabilitation', 'Personalised rehabilitation following hip and knee replacement surgery, to restore movement, rebuild strength and support a safe return to everyday activities.'],
  ['Fracture rehabilitation', 'Rehabilitation after a fracture, supporting recovery of movement, strength and function at a pace agreed with you.'],
  ['Reduced mobility after hospital admission', 'Support to rebuild mobility, strength and confidence after a hospital admission, tailored to your abilities and goals.'],
  ['Falls rehabilitation & assessment', 'Rehabilitation following a fall, along with falls assessment to understand factors affecting your balance, mobility and safety at home.'],
  ['Balance & strength training', 'Individual balance and strength training programmes to support steadier movement, mobility and everyday independence.'],
  ['Neurological conditions', 'Physiotherapy support for neurological conditions such as stroke and Parkinson’s, tailored to your individual needs and goals.'],
]

const steps = [
  ['Listen and understand', 'Your medical history, current symptoms, concerns and expectations are discussed in confidence.'],
  ['Assess your movement', 'Movement, mobility, strength, joint function, balance and physical performance are assessed as appropriate.'],
  ['Agree meaningful goals', 'Together, you set realistic short- and long-term goals based on your needs and everyday life.'],
  ['Begin your plan', 'You receive an individual treatment plan, with treatment, practical advice or exercises where appropriate.'],
]

const faqs = [
  ['Do I need to travel to a clinic?', 'No. Pratheesh provides physiotherapy in your own home across Hertfordshire, Buckinghamshire, Luton, Dunstable and surrounding areas, subject to availability. Please contact with your postcode to confirm.'],
  ['What happens at the first appointment?', 'The first visit includes a comprehensive consultation and clinical assessment, followed by agreed goals and a personalised treatment plan. Treatment or exercises may begin where appropriate.'],
  ['How many appointments will I need?', 'This depends on your condition, goals and progress. Pratheesh will discuss a suitable plan after your individual assessment and review it as treatment continues.'],
  ['What should I prepare?', 'If available, please have relevant medical or hospital information, operation instructions, a medication list and any mobility aids ready. Wear comfortable clothing that allows you to move.'],
  ['Which services does Pratheesh provide?', 'Pratheesh provides elderly rehabilitation, post-surgical rehabilitation following hip and knee replacement, fracture rehabilitation, support for reduced mobility following hospital admission, falls rehabilitation and assessment, balance and strength training, and physiotherapy for neurological conditions such as stroke and Parkinson’s. If your condition is not listed, please contact to discuss your needs.'],
]

const heroImage = '/images/johnson-home-physiotherapy.png'

function Monogram() {
  return <svg viewBox="0 0 52 52" aria-hidden="true"><path className="monogram-j" d="M9 44V10h10a8 8 0 0 1 0 16H9"/><path className="monogram-g" d="M29 44V10h9a8 8 0 0 1 4 15l5 19"/></svg>
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Pratheesh Ravi Physiotherapy, back to top"><span className="brand-icon" aria-hidden="true"><Monogram /></span><span className="brand-name">Pratheesh Ravi <small>Physiotherapist · Clinical Director</small></span></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loaderStage, setLoaderStage] = useState<'loading' | 'leaving' | 'done'>('loading')
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    let cancelled = false
    let imageReady = false
    let minimumElapsed = false
    let leaving = false
    const finish = () => {
      if (cancelled || leaving || !imageReady || !minimumElapsed) return
      leaving = true
      setLoaderStage('leaving')
    }
    const minimumTimer = window.setTimeout(() => { minimumElapsed = true; finish() }, 650)
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !leaving) { leaving = true; setLoaderStage('leaving') }
    }, 2200)
    const image = new Image()
    image.onload = image.onerror = () => { imageReady = true; finish() }
    image.src = heroImage
    if (image.complete) { imageReady = true; finish() }
    return () => {
      cancelled = true
      image.onload = image.onerror = null
      window.clearTimeout(minimumTimer)
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    if (loaderStage !== 'leaving') return
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480
    const timer = window.setTimeout(() => setLoaderStage('done'), duration)
    return () => window.clearTimeout(timer)
  }, [loaderStage])

  return <div id="top" className="site-shell">
    {loaderStage !== 'done' && <div className={`page-loader${loaderStage === 'leaving' ? ' is-leaving' : ''}`} role="status" aria-label="Loading Pratheesh Ravi Physiotherapy"><div className="loader-content"><span className="loader-mark"><Monogram /></span><span className="loader-name">Pratheesh Ravi</span><span className="loader-subtitle">Physiotherapy at home</span><span className="loader-track" aria-hidden="true"><span /></span></div></div>}
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner">
      <Brand />
      <nav id="main-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation"><a href="#services" onClick={closeMenu}>Services</a><a href="#how-it-works" onClick={closeMenu}>First visit</a><a href="#areas" onClick={closeMenu}>Areas</a><a href="#about" onClick={closeMenu}>About</a><a href="#contact" onClick={closeMenu}>Contact</a></nav>
      <a className="header-action" href="tel:+447727081625">Call 07727 081625 <ArrowUpRight size={16} aria-hidden="true" /></a>
      <button className="menu-toggle" type="button" aria-controls="main-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
    </div></header>

    <main id="main">
      <section className="hero container" aria-labelledby="hero-title"><div className="hero-copy"><p className="hero-credential">Physiotherapist · Clinical Director · BSc, BPT, MCSP</p><h1 id="hero-title">Expert physiotherapy, in the comfort of <span>your home.</span></h1><p>Personalised physiotherapy and rehabilitation across Hertfordshire, Buckinghamshire and surrounding areas, helping you improve mobility, regain function and maintain independence.</p><div className="hero-actions"><a className="button button-primary" href="tel:+447727081625">Call to discuss a visit <Phone size={18} aria-hidden="true" /></a><a className="quiet-link" href="#services">Explore services <ArrowDown size={17} aria-hidden="true" /></a></div></div><div className="hero-image-wrap"><img src={heroImage} alt="An experienced physiotherapist guiding an older adult through a sit-to-stand exercise at home" width="1536" height="912" fetchPriority="high" /><span className="image-note">Home-based assessment & rehabilitation</span></div></section>

      <section className="value-section" aria-labelledby="value-title"><div className="container value-layout"><div className="value-heading"><h2 id="value-title">Care you can trust.</h2><p>Patient-centred, evidence-informed care shaped around your abilities and goals.</p></div><div className="value-points"><div><Award size={21} aria-hidden="true" /><span><strong>BSc · BPT · MCSP</strong>Qualified physiotherapist and Clinical Director.</span></div><div><ShieldCheck size={21} aria-hidden="true" /><span><strong>Registered & insured</strong>Registered with the HCPC and insured through the CSP.</span></div><div><Check size={21} aria-hidden="true" /><span><strong>Personal to you</strong>A practical plan for meaningful everyday progress.</span></div></div></div></section>

      <section className="services-section section-pad" id="services" aria-labelledby="services-title"><div className="container"><div className="section-intro"><div><h2 id="services-title">Physiotherapy for better movement and independence</h2><p>Professional home-based support for adults and older people, tailored after an individual assessment.</p></div></div><div className="service-groups"><div className="service-group service-group-full"><div className="group-head"><h3>Services</h3><p>Choose a service to learn more about how Pratheesh may be able to help.</p></div><div className="group-items">{services.map(([title, detail]) => <details className="service-detail" key={title}><summary><span>{title}</span><ChevronDown size={20} aria-hidden="true" /></summary><div className="detail-body"><p>{detail}</p></div></details>)}</div></div></div><p className="scope-note"><strong>Please note:</strong> if your condition is not listed above, please contact Pratheesh to discuss your needs and check availability in your area.</p></div></section>

      <section className="process-section section-pad" id="how-it-works" aria-labelledby="process-title"><div className="container process-layout"><div className="process-lead"><h2 id="process-title">Your first appointment, clearly explained.</h2><p>Care begins with a comprehensive assessment. Pratheesh takes time to understand what is affecting your comfort, movement and independence before agreeing the way forward with you.</p><a className="quiet-link" href="#contact">Arrange a conversation <ArrowRight size={17} aria-hidden="true" /></a></div><ol className="steps">{steps.map(([title, text], i) => <li key={title}><span className="step-number">{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></div></section>

      <ServiceAreaMap />

      <section className="about-section section-pad" id="about" aria-labelledby="about-title"><div className="container about-layout"><div><h2 id="about-title">Meet Pratheesh Ravi.</h2><p className="about-lead">A physiotherapist and Clinical Director bringing personalised rehabilitation to your home.</p></div><div className="about-detail"><p>Pratheesh Ravi (BSc, BPT, MCSP) provides home physiotherapy across Hertfordshire, Buckinghamshire, Luton and surrounding areas. His services include elderly rehabilitation, post-surgical rehabilitation following hip and knee replacement, fracture rehabilitation, support for reduced mobility following hospital admission, falls rehabilitation and assessment, balance and strength training, and physiotherapy for neurological conditions such as stroke and Parkinson’s. Please contact for availability in your area.</p><div className="credential-grid"><span><strong>BSc · BPT · MCSP</strong>Physiotherapy qualifications</span><span><strong>HCPC registered</strong>Health and Care Professions Council</span><span><strong>Insured with CSP</strong>Chartered Society of Physiotherapy</span><span><strong>Patient-centred care</strong>Dignity, consent and confidentiality</span></div></div></div></section>

      <section className="faq-section section-pad" id="faqs" aria-labelledby="faq-title"><div className="container faq-layout"><div><h2 id="faq-title">Common questions</h2><p>Helpful information before arranging a home visit.</p></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary><span>{question}</span><ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}<div className="faq-pending"><strong>Appointment details</strong><p>To discuss session length, fees, payment methods, referral requirements, appointment hours and the cancellation policy, please contact Pratheesh for the latest information. Leave a message, email or WhatsApp — enquiries are usually responded to within 12 hours, and availability should be confirmed for your area.</p></div></div></div></section>

      <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title"><div className="container contact-layout"><div><h2 id="contact-title">Take the first step towards better mobility.</h2><p>Get in touch to discuss your physiotherapy needs and check home-visit availability. Leave a message, email or WhatsApp — enquiries are usually responded to within 12 hours. Please contact for availability in your area.</p><div className="contact-actions"><a className="button button-light" href="tel:+447727081625">Call Pratheesh <Phone size={17} aria-hidden="true" /></a><a className="button button-outline-light" href="https://wa.me/447727081625" target="_blank" rel="noreferrer">Message on WhatsApp <MessageCircle size={17} aria-hidden="true" /></a></div></div><div className="contact-panel" id="contact-details"><h3>Contact & booking</h3><a className="contact-line" href="tel:+447727081625"><Phone size={19} aria-hidden="true" /><span><strong>Telephone</strong>07727 081625</span><em>Call</em></a><a className="contact-line" href="https://wa.me/447727081625" target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" /><span><strong>WhatsApp</strong>07727 081625</span><em>Message</em></a><a className="contact-line" href="mailto:pratheeshravi@gmail.com"><Mail size={19} aria-hidden="true" /><span><strong>Email</strong>pratheeshravi@gmail.com</span><em>Email</em></a><div className="contact-line"><MapPin size={19} aria-hidden="true" /><span><strong>Home visits</strong>Hertfordshire, Buckinghamshire, Luton & surrounding areas</span></div><p className="contact-footnote">This physiotherapy service is not an emergency service. In a medical emergency, call 999. Please avoid sending sensitive medical information by WhatsApp or email before speaking with Pratheesh.</p></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-top"><Brand /><p>Professional home physiotherapy with everyday life in mind.</p><a href="#top">Back to top <ArrowUpRight size={16} aria-hidden="true" /></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Pratheesh Ravi Physiotherapy Services</span><span>HCPC registered · Insured with CSP · Hertfordshire & surrounding areas</span></div></footer>
  </div>
}

export default App
