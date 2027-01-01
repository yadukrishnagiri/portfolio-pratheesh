import { useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import ServiceAreaMap from './ServiceAreaMap'

const services = [
  [
    'Muscle and joint problems',
    'We assess how pain or stiffness affects everyday movements such as reaching, standing or walking. Together we choose exercises that fit your routine.',
  ],
  [
    'Rehabilitation for older adults',
    'Individual rehabilitation support for older adults, helping to improve mobility, strength and confidence and maintain independence at home.',
  ],
  [
    'Post-surgical rehabilitation',
    'Personalised rehabilitation following hip and knee replacement surgery, to restore movement, rebuild strength and support a safe return to everyday activities.',
  ],
  [
    'Fracture rehabilitation',
    'Rehabilitation after a fracture, supporting recovery of movement, strength and function at a pace agreed with you.',
  ],
  [
    'Reduced mobility after hospital admission',
    'Support to rebuild mobility, strength and confidence after a hospital admission, tailored to your abilities and goals.',
  ],
  [
    'Falls rehabilitation & assessment',
    'Rehabilitation following a fall, along with falls assessment to understand factors affecting your balance, mobility and safety at home.',
  ],
  [
    'Balance & strength training',
    'Individual balance and strength training programmes to support steadier movement, mobility and everyday independence.',
  ],
]

const steps = [
  [
    'Listen and understand',
    'Your medical history, current symptoms, concerns and expectations are discussed in confidence.',
  ],
  [
    'Assess your movement',
    'Movement, mobility, strength, joint function, balance and physical performance are assessed as appropriate.',
  ],
  [
    'Agree meaningful goals',
    'Together, you set realistic short- and long-term goals based on your needs and everyday life.',
  ],
  [
    'Begin your plan',
    'You receive an individual treatment plan, with treatment, practical advice or exercises where appropriate.',
  ],
]

const faqs = [
  [
    'Do I need to travel to a clinic?',
    'No. We visit you at home. Please share your postcode so we can confirm availability.',
  ],
  [
    'What happens at the first appointment?',
    'The first visit includes a comprehensive consultation and clinical assessment, followed by agreed goals and a personalised treatment plan. Treatment or exercises may begin where appropriate.',
  ],
  [
    'How many appointments will I need?',
    'This depends on your condition, goals and progress. Johnson will discuss a suitable plan after your individual assessment and review it as treatment continues.',
  ],
  [
    'What should I prepare?',
    'If available, please have relevant medical or hospital information, operation instructions, a medication list and any mobility aids ready. Wear comfortable clothing that allows you to move.',
  ],
  [
    'Are all physiotherapy services available?',
    'Johnson currently provides musculoskeletal, older adult and frailty, post-operative and community physiotherapy. Paediatric and neurological physiotherapy are not currently offered.',
  ],
]

const heroImage = '/images/home-mobility.jpg'

function Monogram() {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <path className="monogram-j" d="M26 6v40" />
      <path className="monogram-g" d="M6 26h40" />
    </svg>
  )
}

function Brand() {
  return (
    <a
      className="brand"
      href="#top"
      aria-label="Expert Home Physiotherapy, back to top"
    >
      <span className="brand-icon" aria-hidden="true">
        <Monogram />
      </span>
      <span className="brand-name">Expert Home Physiotherapy </span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)
  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}
    >
      <div className="container header-inner">
        <Brand />{' '}
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-controls="main-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? 'nav nav-open' : 'nav'}
          aria-label="Main navigation"
        >
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#how-it-works" onClick={closeMenu}>
            First visit
          </a>
          <a href="#areas" onClick={closeMenu}>
            Areas
          </a>
          <a href="#about" onClick={closeMenu}>
            Team
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
        <a className="header-action" href="tel:+447342941712">
          Call 07342 941712 <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          Physiotherapy <span>at home</span>
        </h1>
        <p>
          Getting up from a chair, climbing stairs or walking to the shops can
          be difficult after an illness or operation. We work with you at home
          on the movements that matter to you.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="tel:+447342941712">
            Call Johnson George <Phone size={18} aria-hidden="true" />
          </a>
          <a className="quiet-link" href="#services">
            Our services <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="locality">
          Near Hereford, Worcester, Hemel Hempstead or Aylesbury?{' '}
          <a href="#areas">Check home visit areas</a>
        </p>
      </div>
      <div className="hero-image-wrap">
        <img
          src={heroImage}
          alt="A physiotherapist supporting an older man using a walking stick at home"
          width="1122"
          height="1402"
        />
      </div>
    </section>
  )
}

function Introduction() {
  return (
    <section className="value-section" aria-labelledby="value-title">
      <div className="container value-layout">
        <div className="value-heading">
          <h2 id="value-title">Meet Johnson George</h2>
        </div>
        <div className="intro-bio">
          <p>
            Johnson is your first contact for home visits. He has 26 years of
            clinical experience, including four years as a Senior Community
            Physiotherapist in the NHS.
          </p>
          <a href="#about" className="quiet-link">
            Meet both physiotherapists{' '}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section
      className="services-section section-pad"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-intro">
          <div>
            <h2 id="services-title">How we can help</h2>
            <p>
              We offer home physiotherapy for adults, including older people
              recovering from a fall, a hospital stay or surgery.
            </p>
          </div>
        </div>
        <div className="service-groups">
          <div className="service-group service-group-full">
            <div className="group-head">
              <h3>Our services</h3>
            </div>
            <div className="group-items">
              {services.map(([title, detail]) => (
                <details className="service-detail" key={title}>
                  <summary>
                    <span>{title}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <div className="detail-body">
                    <p>{detail}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
        <p className="scope-note">
          <strong>Please note:</strong> paediatric and neurological
          physiotherapy are not currently provided.
        </p>
      </div>
    </section>
  )
}

function FirstVisit() {
  return (
    <section
      className="process-section section-pad"
      id="how-it-works"
      aria-labelledby="process-title"
    >
      <div className="container process-layout">
        <div className="process-lead">
          <h2 id="process-title">Your first home visit</h2>
          <p>
            Your physiotherapist will ask what you find difficult at home. For
            example, if you want to use the stairs again, you can discuss what
            makes that hard and agree on a goal together.
          </p>
          <a className="quiet-link" href="#contact">
            Ask about a first visit <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-number">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section
      className="about-section section-pad"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container about-layout">
        <div>
          <h2 id="about-title">Your physiotherapists</h2>
          <p className="about-lead">
            Contact Johnson to arrange a visit and confirm which physiotherapist
            will come to your home.
          </p>
        </div>
        <div className="about-detail">
          <article>
            <h3>Johnson George</h3>
            <strong>Senior Physiotherapist</strong>
            <p>
              Johnson worked for 12 years as a Senior Physiotherapist in the
              Bahrain Defence Force. His NHS experience includes supporting
              people in the community.
            </p>
            <p>
              He holds bachelor’s and master’s degrees in physiotherapy, is
              registered with the Health and Care Professions Council (HCPC) and
              is a member of the Chartered Society of Physiotherapy (CSP).
            </p>
          </article>
          <article>
            <h3>Jimmy George</h3>
            <strong>Clinical Director</strong>
            <p>
              Jimmy has 25 years of NHS experience covering orthopaedics,
              recovery after surgery, care for older adults, community care and
              stroke rehabilitation.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section
      className="faq-section section-pad"
      id="faqs"
      aria-labelledby="faq-title"
    >
      <div className="container faq-layout">
        <div>
          <h2 id="faq-title">Common questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                <span>{question}</span>
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
          <div className="faq-pending">
            <strong>Appointment details</strong>
            <p>
              <a href="tel:+447342941712">Call Johnson on 07342 941712</a> to
              ask about fees, visit length, appointment times, referrals,
              payment or cancellations.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      className="contact-section section-pad"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container contact-layout">
        <div>
          <h2 id="contact-title">Arrange a home visit</h2>
          <p>
            Give Johnson your postcode so he can check whether a visit is
            possible. If you use WhatsApp or email, please save medical details
            for a call.
          </p>
        </div>
        <div className="contact-panel" id="contact-details">
          <h3>Contact Johnson George</h3>
          <a className="contact-line" href="tel:+447342941712">
            <Phone size={20} aria-hidden="true" />
            <span>
              <strong>Call Johnson</strong>07342 941712
            </span>
          </a>
          <a
            className="contact-line"
            href="https://wa.me/447342941712"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={20} aria-hidden="true" />
            <span>
              <strong>Message on WhatsApp</strong>07342 941712
            </span>
          </a>
          <a className="contact-line" href="mailto:johnskgpt@gmail.com">
            <Mail size={20} aria-hidden="true" />
            <span>
              <strong>Email Johnson</strong>johnskgpt@gmail.com
            </span>
          </a>
          <p className="contact-footnote">
            This service cannot respond to emergencies. In a medical emergency,
            call 999.
          </p>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Introduction />
        <Services />
        <FirstVisit />
        <ServiceAreaMap />
        <Team />
        <Questions />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-top">
          <Brand />
          <a href="#top">
            Back to top <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Expert Home Physiotherapy</span>
        </div>
      </footer>
    </div>
  )
}

export default App
