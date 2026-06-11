import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Coffee, 
  Wine, 
  Utensils, 
  Menu as MenuIcon, 
  X 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Recensioni estratte dai dati reali del locale
const REVIEWS = [
  {
    name: "Francesco Aiello",
    rating: 5,
    text: "Ottimi aperitivi, da gustarli soprattutto in estate seduti in Piazza Duomo. Cibo di ottima qualità e un servizio cordiale.",
    date: "6 mesi fa"
  },
  {
    name: "Orlando Castagnini",
    rating: 5,
    text: "Bar situato in Piazza Duomo, personale gentile ed educato. Ci vado ogni volta che scendo a Nola. Tappa fissa per ritrovare gli amici.",
    date: "4 mesi fa"
  },
  {
    name: "Pasticceria & Aperitivi",
    rating: 4,
    text: "Vasta scelta di prodotti di pasticceria per la prima colazione e ottimi aperitivi serviti al tavolo con abbondanti stuzzichini.",
    date: "Di recente"
  }
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [activeNav, setActiveNav] = useState('home');
  
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const menuRef = useRef(null);
  const reviewsRef = useRef(null);
  const contactsRef = useRef(null);

  // Gestione del carosello recensioni
  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const scrollToSection = (ref, name) => {
    setActiveNav(name);
    
    const sections = Array.from(document.querySelectorAll('.stack-section'));
    const index = sections.findIndex(sec => sec.id === name);
    
    if (index !== -1) {
      const targetTop = index * window.innerHeight;
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    } else if (ref && ref.current) {
      const targetTop = ref.current.offsetTop;
      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    }

    setTimeout(() => {
      setMobileMenuOpen(false);
    }, 100);
  };

  useEffect(() => {
    // Gestione dell'active state della navbar basata sulla posizione dello scroll
    const sections = [
      { id: 'home', ref: heroRef },
      { id: 'chi-siamo', ref: aboutRef },
      { id: 'menu', ref: menuRef },
      { id: 'recensioni', ref: reviewsRef },
      { id: 'contatti', ref: contactsRef }
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        if (section.ref.current) {
          const top = section.ref.current.offsetTop;
          const height = section.ref.current.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNav(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Animazioni GSAP al caricamento e allo scorrimento
    const ctx = gsap.context(() => {
      // Animazione Logo Hero
      gsap.from('.hero-logo-animate', {
        y: -50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2
      });

      // Animazioni per sezione About
      gsap.from('.about-animate', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out'
      });

      // Animazioni per sezione Menu
      gsap.from('.menu-animate', {
        scrollTrigger: {
          trigger: menuRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out'
      });

      // Animazioni per sezione Recensioni
      gsap.from('.reviews-animate', {
        scrollTrigger: {
          trigger: reviewsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
      });

      // Animazioni per sezione Contatti
      gsap.from('.contacts-animate', {
        scrollTrigger: {
          trigger: contactsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="stack-container">
      {/* Header & Navigation */}
      <nav className="header-nav">
        <div className="nav-container">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection(heroRef, 'home'); }} className="nav-logo">
            COCO'S <span className="gold-text">NOLA</span>
          </a>
          
          <ul className="nav-links">
            <li>
              <a 
                href="#home" 
                onClick={(e) => { e.preventDefault(); scrollToSection(heroRef, 'home'); }} 
                className={`nav-link ${activeNav === 'home' ? 'active' : ''}`}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#chi-siamo" 
                onClick={(e) => { e.preventDefault(); scrollToSection(aboutRef, 'chi-siamo'); }} 
                className={`nav-link ${activeNav === 'chi-siamo' ? 'active' : ''}`}
              >
                Chi Siamo
              </a>
            </li>
            <li>
              <a 
                href="#menu" 
                onClick={(e) => { e.preventDefault(); scrollToSection(menuRef, 'menu'); }} 
                className={`nav-link ${activeNav === 'menu' ? 'active' : ''}`}
              >
                Il Menu
              </a>
            </li>
            <li>
              <a 
                href="#recensioni" 
                onClick={(e) => { e.preventDefault(); scrollToSection(reviewsRef, 'recensioni'); }} 
                className={`nav-link ${activeNav === 'recensioni' ? 'active' : ''}`}
              >
                Recensioni
              </a>
            </li>
            <li>
              <a 
                href="#contatti" 
                onClick={(e) => { e.preventDefault(); scrollToSection(contactsRef, 'contatti'); }} 
                className={`nav-link ${activeNav === 'contatti' ? 'active' : ''}`}
              >
                Contatti
              </a>
            </li>
          </ul>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <ul className="mobile-nav-menu">
          <li>
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection(heroRef, 'home'); }} 
              className={`nav-link ${activeNav === 'home' ? 'active' : ''}`}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#chi-siamo" 
              onClick={(e) => { e.preventDefault(); scrollToSection(aboutRef, 'chi-siamo'); }} 
              className={`nav-link ${activeNav === 'chi-siamo' ? 'active' : ''}`}
            >
              Chi Siamo
            </a>
          </li>
          <li>
            <a 
              href="#menu" 
              onClick={(e) => { e.preventDefault(); scrollToSection(menuRef, 'menu'); }} 
              className={`nav-link ${activeNav === 'menu' ? 'active' : ''}`}
            >
              Il Menu
            </a>
          </li>
          <li>
            <a 
              href="#recensioni" 
              onClick={(e) => { e.preventDefault(); scrollToSection(reviewsRef, 'recensioni'); }} 
              className={`nav-link ${activeNav === 'recensioni' ? 'active' : ''}`}
            >
              Recensioni
            </a>
          </li>
          <li>
            <a 
              href="#contatti" 
              onClick={(e) => { e.preventDefault(); scrollToSection(contactsRef, 'contatti'); }} 
              className={`nav-link ${activeNav === 'contatti' ? 'active' : ''}`}
            >
              Contatti
            </a>
          </li>
        </ul>
      )}

      {/* 1. SECTION: HERO */}
      <section 
        ref={heroRef} 
        id="home" 
        className="stack-section" 
        style={{ backgroundImage: `url('/images/hero_bg.png')` }}
      >
        <div className="section-overlay"></div>
        <div className="section-content">
          <h1 className="hero-logo hero-logo-animate">
            COCO'S <span className="gold-text">NOLA</span>
          </h1>
          <p className="section-subtitle hero-logo-animate" style={{ fontSize: '1.5rem', marginBottom: '2.5rem' }}>
            L'anima della notte a Nola.
          </p>
          <p className="hero-logo-animate" style={{ color: 'var(--text-gray)', maxWidth: '600px', marginBottom: '3rem', fontSize: '1.1rem' }}>
            Benvenuti al Coco's. Dove la qualità incontra la movida nolana. Goditi un'atmosfera elegante ed informale, con luci soffuse, arredi di design e musica selezionata.
          </p>
          <div className="hero-logo-animate" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a 
              href="#menu" 
              onClick={(e) => { e.preventDefault(); scrollToSection(menuRef, 'menu'); }} 
              className="btn-gold"
            >
              Esplora Menu
            </a>
            <a 
              href="#contatti" 
              onClick={(e) => { e.preventDefault(); scrollToSection(contactsRef, 'contatti'); }} 
              className="btn-outline"
            >
              Contatti & Orari
            </a>
          </div>
        </div>
      </section>

      {/* 2. SECTION: CHI SIAMO */}
      <section 
        ref={aboutRef} 
        id="chi-siamo" 
        className="stack-section" 
        style={{ backgroundImage: `url('/images/about_bg.png')` }}
      >
        <div className="section-overlay"></div>
        <div className="section-content">
          <div className="about-grid">
            <div className="glass-card about-animate">
              <h2 className="section-title" style={{ fontSize: '2.5rem', textAlign: 'left' }}>
                Un Angolo di <span className="gold-text">Paradiso</span>
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-white)', marginBottom: '1.5rem' }}>
                Un angolo di paradiso nel cuore di Nola, nato per offrire cocktail ricercati e momenti indimenticabili. 
              </p>
              <p style={{ color: 'var(--text-gray)', marginBottom: '2rem' }}>
                Che sia per una colazione fragrante all'alba o per un cocktail sofisticato sotto le stelle di Piazza Duomo, da Coco's Nola troverai l'equilibrio ideale tra ricercatezza ed accoglienza. Il nostro locale fonde eleganza ed informalità, arricchito da luci calde e soffuse, arredi dal design contemporaneo e una selezione musicale che dona ritmo alla movida nolana.
              </p>
              
              <div className="about-features">
                <div className="feature-item">
                  <span className="feature-title">Atmosfera</span>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>Elegante, accogliente con luci soffuse ed arredi di design.</p>
                </div>
                <div className="feature-item">
                  <span className="feature-title">Location</span>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>Nel centro storico di Nola, proprio in Piazza Duomo.</p>
                </div>
              </div>
            </div>

            <div className="about-animate" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Clock className="gold-text" size={36} />
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>Caffetteria & Movida</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>Dalla colazione ai drink fino a tarda notte.</p>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Wine className="gold-text" size={36} />
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>Mixology Ricercata</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>Ingredienti premium e ricette d'autore.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: MENU */}
      <section 
        ref={menuRef} 
        id="menu" 
        className="stack-section"
        style={{ backgroundColor: 'var(--bg-medium)' }}
      >
        <div className="section-content" style={{ justifyContent: 'flex-start', paddingTop: '5.5rem' }}>
          <h2 className="section-title menu-animate">
            Il <span className="gold-text">Menu</span>
          </h2>
          <p className="section-subtitle menu-animate">
            Dalla colazione della tradizione agli aperitivi gourmet e i nostri signature cocktail.
          </p>

          <div className="menu-grid">
            {/* Caffetteria */}
            <div className="glass-card menu-animate" style={{ padding: '1.8rem' }}>
              <h3 className="menu-category-title">
                <Coffee size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Caffetteria
              </h3>
              <div className="menu-items-list">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Caffè Sciumato</div>
                    <div className="menu-item-desc">Caffè espresso con schiuma di latte densa e vellutata.</div>
                  </div>
                  <span className="menu-item-price">€ 1.50</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Caffè Marocchino</div>
                    <div className="menu-item-desc">Espresso, cacao in polvere e schiuma di latte.</div>
                  </div>
                  <span className="menu-item-price">€ 2.00</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Cornetto Pistacchio</div>
                    <div className="menu-item-desc">Cornetto sfogliato con ricca crema artigianale al pistacchio.</div>
                  </div>
                  <span className="menu-item-price">€ 1.80</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Frolla o Riccia</div>
                    <div className="menu-item-desc">La tipica sfogliatella napoletana appena sfornata.</div>
                  </div>
                  <span className="menu-item-price">€ 1.80</span>
                </div>
              </div>
            </div>

            {/* Signature Cocktails */}
            <div className="glass-card menu-animate" style={{ padding: '1.8rem', borderColor: 'var(--gold-primary)' }}>
              <h3 className="menu-category-title" style={{ color: '#fff' }}>
                <Wine size={20} style={{ marginRight: '8px', verticalAlign: 'middle', color: 'var(--gold-primary)' }} />
                <span className="gold-text">Signature Drinks</span>
              </h3>
              <div className="menu-items-list">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name" style={{ color: 'var(--gold-primary)' }}>Coco's Passion</div>
                    <div className="menu-item-desc">Cocktail fruttato a base di rum, frutto della passione fresco e lime.</div>
                  </div>
                  <span className="menu-item-price">€ 8.00</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Nola Mule</div>
                    <div className="menu-item-desc">La nostra variante con Vodka premium, zenzero fresco, lime e soda.</div>
                  </div>
                  <span className="menu-item-price">€ 8.00</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Dark & Stormy</div>
                    <div className="menu-item-desc">Rum scuro speziato, ginger beer, lime fresco e ghiaccio tritato.</div>
                  </div>
                  <span className="menu-item-price">€ 7.50</span>
                </div>
              </div>

              {/* Decorative image slot inside menu card */}
              <div style={{ marginTop: '1.5rem', borderRadius: '10px', overflow: 'hidden', height: '110px' }}>
                <img 
                  src="/images/cocktail_menu.png" 
                  alt="Signature Cocktail" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Food */}
            <div className="glass-card menu-animate" style={{ padding: '1.8rem' }}>
              <h3 className="menu-category-title">
                <Utensils size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Food & Sfizi
              </h3>
              <div className="menu-items-list">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Taglieri Gourmet</div>
                    <div className="menu-item-desc">Selezione premium di salumi e formaggi locali, confetture e miele.</div>
                  </div>
                  <span className="menu-item-price">€ 12.00</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Stuzzichini Locali</div>
                    <div className="menu-item-desc">Arancini mignon, fritturine campane e bruschette sfiziose.</div>
                  </div>
                  <span className="menu-item-price">€ 6.00</span>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">Aperitivo della Casa</div>
                    <div className="menu-item-desc">Mix servito al tavolo per accompagnare i vostri drink serali.</div>
                  </div>
                  <span className="menu-item-price">€ 8.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION: RECENSIONI */}
      <section 
        ref={reviewsRef} 
        id="recensioni" 
        className="stack-section"
        style={{ backgroundColor: 'var(--bg-light)' }}
      >
        <div className="section-content">
          <h2 className="section-title reviews-animate">
            Cosa Dicono <span className="gold-text">di Noi</span>
          </h2>
          <p className="section-subtitle reviews-animate">
            La soddisfazione dei nostri clienti è la nostra più grande ricompensa. Recensioni da Google Maps.
          </p>

          <div className="reviews-animate glass-card" style={{ width: '100%', maxWidth: '800px', padding: '3rem 2rem' }}>
            <div className="reviews-container">
              <div className="review-card">
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={24} 
                      fill={i < REVIEWS[currentReview].rating ? 'var(--gold-primary)' : 'none'} 
                      stroke="var(--gold-primary)" 
                    />
                  ))}
                </div>
                <p className="review-text">
                  "{REVIEWS[currentReview].text}"
                </p>
                <div>
                  <div className="review-author">{REVIEWS[currentReview].name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)', marginTop: '0.2rem' }}>
                    Google Review · {REVIEWS[currentReview].date}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2.5rem' }}>
              <button onClick={prevReview} className="review-nav-btn" aria-label="Recensione Precedente">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextReview} className="review-nav-btn" aria-label="Recensione Successiva">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION: CONTATTI (FOOTER) */}
      <section 
        ref={contactsRef} 
        id="contatti" 
        className="stack-section"
        style={{ backgroundColor: 'var(--bg-dark)' }}
      >
        <div className="section-overlay" style={{ opacity: 0.95 }}></div>
        <div className="section-content" style={{ justifyContent: 'flex-start', paddingTop: '5.5rem' }}>
          <h2 className="section-title contacts-animate">
            Dove <span className="gold-text">Trovarci</span>
          </h2>
          <p className="section-subtitle contacts-animate">
            Vieni a vivere l'esperienza di Coco's Nola in Piazza Duomo.
          </p>

          <div className="contacts-grid">
            <div className="glass-card contacts-animate" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <MapPin className="contact-icon" size={24} />
                  <div>
                    <div className="contact-text-title">Indirizzo</div>
                    <a 
                      href="https://maps.google.com/?q=Piazza+Duomo,+7,+80035+Nola+NA" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="contact-text-value"
                      style={{ textDecoration: 'none', transition: 'color 0.3s' }}
                    >
                      Piazza Duomo, 7, 80035 Nola (NA)
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Phone className="contact-icon" size={24} />
                  <div>
                    <div className="contact-text-title">Telefono</div>
                    <a href="tel:0815129119" className="contact-text-value" style={{ textDecoration: 'none' }}>
                      081 512 9119
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Mail className="contact-icon" size={24} />
                  <div>
                    <div className="contact-text-title">Email</div>
                    <a href="mailto:barcocosnola@libero.it" className="contact-text-value" style={{ textDecoration: 'none' }}>
                      barcocosnola@libero.it
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Clock className="contact-icon" size={24} />
                  <div>
                    <div className="contact-text-title">Orari di Apertura</div>
                    <div className="contact-text-value">Aperto tutti i giorni · Chiude alle ore 01:00</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <a 
                  href="https://www.facebook.com/cocosnola/?locale=it_IT" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-gold" 
                  style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  Seguici su Facebook
                </a>
              </div>
            </div>

            <div className="contacts-animate map-wrapper">
              <iframe 
                title="Posizione Bar Coco's Nola"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.9450410425624!2d14.526830576579899!3d40.92791657136159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133bafb47fa65e9f%3A0xe5f8888ce0f62295!2sBar%20Coco&#39;s!5e0!3m2!1sit!2sit!4v1781084700000!5m2!1sit!2sit" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '3rem', fontSize: '0.8rem', color: 'var(--text-gray)' }}>
            © {new Date().getFullYear()} Coco's Nola. Tutti i diritti riservati.
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
