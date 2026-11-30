
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Camera,
  ScanSearch,
  FileText,
  ThermometerSun,
  ShieldCheck,
  Wind,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Send,
  ChevronDown,
} from "lucide-react";

const translations = {
  pl: {
    nav: ["Strona główna", "O nas", "Usługi", "Technologia", "Kontakt"],
    quote: "Zamów wycenę",
    eyebrow: "INSPEKCJE MORSKICH FARM WIATROWYCH",

heroTitle: "PRECYZJA DLA ENERGII PRZYSZŁOŚCI.",

heroText:
  "Specjalistyczne inspekcje morskich turbin wiatrowych z wykorzystaniem nowoczesnych technologii dronowych.",

aboutTitle:
  "Offshore wind. Nowoczesne podejście do inspekcji.",

aboutText:
  "Specjalizujemy się w inspekcjach morskich turbin wiatrowych. Łączymy zaawansowane technologie dronowe z precyzyjną dokumentacją i analizą techniczną.",
  aboutPoints: [
    "Inspekcje morskich turbin wiatrowych",
    "Precyzyjna dokumentacja wizualna",
    "Nowoczesne technologie dronowe",
  ],
servicesTitle:
  "Inspekcje morskich turbin wiatrowych",

technologyTitle:
  "Technologia dla wymagającego środowiska offshore.",

technologyText:
  "Wykorzystujemy nowoczesne platformy dronowe i specjalistyczny sprzęt do dokumentowania stanu technicznego turbin pracujących w środowisku morskim.",

footerText: "OFFSHORE WIND TURBINE INSPECTIONS",
 
    servicesLabel: "NASZA OFERTA",
    servicesTitle: "Kompleksowe inspekcje turbin wiatrowych",
    servicesText:
      "Dostarczamy szczegółowe dane, które pomagają ocenić stan techniczny i planować działania serwisowe.",
    services: [
      {
        title: "Inspekcje wizualne",
        text: "Szczegółowa dokumentacja fotograficzna łopat i elementów konstrukcyjnych.",
      },
      {
        title: "Ocena stanu łopat",
        text: "Wykrywanie pęknięć, erozji, uszkodzeń powierzchni i innych nieprawidłowości.",
      },
      {
        title: "Analiza termowizyjna",
        text: "Obrazowanie termiczne i identyfikacja anomalii temperaturowych.",
      },
      {
        title: "Raporty techniczne",
        text: "Przejrzyste raporty, dokumentacja zdjęciowa i zestawienie wyników inspekcji.",
      },
    ],
    technologyLabel: "TECHNOLOGIA",
    technologyTitle: "Nowoczesne narzędzia. Wiarygodne wyniki.",
    technologyText:
      "Wykorzystujemy zaawansowane platformy dronowe i specjalistyczny sprzęt inspekcyjny, aby uzyskać szczegółowy obraz kontrolowanych elementów.",
    technologyPoints: [
      "Wysokiej jakości obrazowanie",
      "Precyzyjne dane inspekcyjne",
      "Dokumentacja i analiza wyników",
    ],
    whyLabel: "DLACZEGO WIND SURVEY",
    whyTitle: "Inspekcja bez kompromisów.",
    advantages: [
      ["Precyzja", "Szczegółowe dane i dokumentacja wizualna."],
      ["Bezpieczeństwo", "Ograniczenie konieczności bezpośredniego dostępu do kontrolowanych elementów."],
      ["Efektywność", "Nowoczesne metody inspekcji i sprawna realizacja."],
    ],
    contactLabel: "POROZMAWIAJMY",
    contactTitle: "Zaplanuj swoją inspekcję.",
    contactText:
      "Opowiedz nam o swoim projekcie. Przygotujemy rozwiązanie dopasowane do Twoich potrzeb.",
    name: "Imię i nazwisko",
    email: "Adres e-mail",
    phone: "Numer telefonu",
    message: "Opisz zakres inspekcji",
    send: "Wyślij zapytanie",
    formNote: "Odpowiemy na Twoje zapytanie najszybciej, jak to możliwe.",
    footerText: "INSPEKCJE WIATRAKÓW DRONAMI",
    footerRights: "Wszelkie prawa zastrzeżone.",
    location: "Polska",
  },
  en: {
    nav: ["Home", "About", "Services", "Technology", "Contact"],
    quote: "Request a quote",
    eyebrow: "OFFSHORE WIND FARM INSPECTIONS",

heroTitle: "PRECISION FOR THE ENERGY OF TOMORROW.",

heroText:
  "Specialised offshore wind turbine inspections using advanced drone technology.",

aboutTitle:
  "Offshore wind. A modern approach to inspection.",

aboutText:
  "We specialise in offshore wind turbine inspections, combining advanced drone technology with precise documentation and technical analysis.",
  aboutPoints: [
    "Offshore wind turbine inspections",
    "Precise visual documentation",
    "Advanced drone technology",
  ],
servicesTitle:
  "Offshore wind turbine inspections",

technologyTitle:
  "Technology for demanding offshore environments.",

technologyText:
  "We use advanced drone platforms and specialist equipment to document the technical condition of wind turbines operating in marine environments.",

footerText: "OFFSHORE WIND TURBINE INSPECTIONS",
   
    servicesLabel: "OUR SERVICES",
    servicesTitle: "Comprehensive wind turbine inspections",
    servicesText:
      "We deliver detailed data to help assess technical condition and plan maintenance activities.",
    services: [
      {
        title: "Visual inspections",
        text: "Detailed photographic documentation of blades and structural components.",
      },
      {
        title: "Blade condition assessment",
        text: "Detection of cracks, erosion, surface damage and other irregularities.",
      },
      {
        title: "Thermal imaging",
        text: "Thermal imaging and identification of temperature anomalies.",
      },
      {
        title: "Technical reporting",
        text: "Clear reports, photographic documentation and inspection findings.",
      },
    ],
    technologyLabel: "TECHNOLOGY",
    technologyTitle: "Advanced tools. Reliable results.",
    technologyText:
      "We use advanced drone platforms and specialist inspection equipment to obtain a detailed view of inspected components.",
    technologyPoints: [
      "High-quality imaging",
      "Precise inspection data",
      "Documentation and analysis",
    ],
    whyLabel: "WHY WIND SURVEY",
    whyTitle: "Inspection without compromise.",
    advantages: [
      ["Precision", "Detailed data and visual documentation."],
      ["Safety", "Reduced need for direct access to inspected components."],
      ["Efficiency", "Modern inspection methods and efficient delivery."],
    ],
    contactLabel: "LET'S TALK",
    contactTitle: "Plan your inspection.",
    contactText:
      "Tell us about your project. We will prepare a solution tailored to your needs.",
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    message: "Describe your inspection requirements",
    send: "Send an enquiry",
    formNote: "We will respond to your enquiry as soon as possible.",
    footerText: "DRONE WIND TURBINE INSPECTIONS",
    footerRights: "All rights reserved.",
    location: "Poland",
  },
};

const serviceIcons = [
  ScanSearch,
  Wind,
  ThermometerSun,
  FileText,
];

const serviceNumbers = ["01", "02", "03", "04"];

export default function Home() {
  const [language, setLanguage] = useState<"pl" | "en">("pl");
  const [mobileMenu, setMobileMenu] = useState(false);

  const t = translations[language];

  const links = ["#home", "#about", "#services", "#technology", "#contact"];

  return (
    <main>
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand">
            <Image
              src="/logo.png"
              alt="Wind Survey"
              width={260}
              height={260}
              className="brand-logo"
              priority
            />
          </a>

          <nav className="desktop-nav">
            {t.nav.map((item, index) => (
              <a key={item} href={links[index]}>
                {item}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="language-switch">
              <button
                onClick={() => setLanguage("pl")}
                className={language === "pl" ? "active" : ""}
              >
                PL
              </button>
              <span>/</span>
              <button
                onClick={() => setLanguage("en")}
                className={language === "en" ? "active" : ""}
              >
                EN
              </button>
            </div>

            <a href="#contact" className="button button-dark header-quote">
              {t.quote}
              <ArrowUpRight size={16} />
            </a>

            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <nav className="mobile-nav">
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={links[index]}
                onClick={() => setMobileMenu(false)}
              >
                {item}
              </a>
            ))}
            <div className="mobile-languages">
              <button onClick={() => setLanguage("pl")}>PL</button>
              <button onClick={() => setLanguage("en")}>EN</button>
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">{t.eyebrow}</span>

            <h1>{t.heroTitle}</h1>

            <p>{t.heroText}</p>

            <div className="hero-buttons">
              <a href="#services" className="button button-blue">
                {t.servicesTitle}  
                <ArrowRight size={18} />
              </a>

              <a href="#contact" className="button button-outline">
                {t.contactTitle}
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>WIND SURVEY</span>
            <span>INSPIRED BY CHALLENGES</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="container about-grid">
          <div className="about-image">
          <Image
  src="/images/about-offshore.jpg"
  alt="Offshore wind farm in the North Sea"
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
/>
            <div className="image-caption">
              <Wind size={19} />
              <span>WIND SURVEY / 01</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">{t.aboutLabel}</span>
            <h2>{t.aboutTitle}</h2>
            <p className="section-description">{t.aboutText}</p>

            <div className="check-list">
              {t.aboutPoints.map((point) => (
                <div key={point}>
                  <CheckCircle2 size={19} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="text-link">
              {t.secondaryButton}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{t.servicesLabel}</span>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesText}</p>
          </div>

          <div className="services-grid">
            {t.services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <span>{serviceNumbers[index]}</span>
                    <ArrowUpRight size={20} />
                  </div>

                  <div className="service-icon">
                    <Icon size={34} strokeWidth={1.5} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="technology" className="section technology-section">
        <div className="technology-image">
        <Image
  src="/images/technology-offshore.jpg"
  alt="Offshore wind energy infrastructure"
  fill
  sizes="100vw"
/>
        </div>

        <div className="technology-overlay" />

        <div className="container technology-content">
          <span className="section-label light">
            {t.technologyLabel}
          </span>

          <h2>{t.technologyTitle}</h2>
          <p>{t.technologyText}</p>

          <div className="technology-points">
            {t.technologyPoints.map((point) => (
              <div key={point}>
                <CheckCircle2 size={18} />
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="section advantages-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">{t.whyLabel}</span>
            <h2>{t.whyTitle}</h2>
          </div>

          <div className="advantages-grid">
            {t.advantages.map(([title, description], index) => (
              <div className="advantage" key={title}>
                <span className="advantage-number">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-content">
            <span className="section-label">{t.contactLabel}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>

            <div className="contact-details">
              <div>
                <Mail size={20} />
                <span>Adres e-mail – do uzupełnienia</span>
              </div>
              <div>
                <Phone size={20} />
                <span>Telefon – do uzupełnienia</span>
              </div>
              <div>
                <MapPin size={20} />
                <span>{t.location}</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              {t.name}
              <input type="text" name="name" required />
            </label>

            <label>
              {t.email}
              <input type="email" name="email" required />
            </label>

            <label>
              {t.phone}
              <input type="tel" name="phone" />
            </label>

            <label>
              {t.message}
              <textarea name="message" rows={4} required />
            </label>

            <button type="submit" className="button button-dark submit-button">
              {t.send}
              <Send size={17} />
            </button>

            <span className="form-note">{t.formNote}</span>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="footer-brand">
            <Image
              src="/logo.png"
              alt="Wind Survey"
              width={180}
              height={180}
            />
            <span>{t.footerText}</span>
          </a>

          <div className="footer-center">
            © {new Date().getFullYear()} WIND SURVEY. {t.footerRights}
          </div>

          <a href="#home" className="back-to-top">
            <ChevronDown size={18} />
          </a>
        </div>
      </footer>
    </main>
  );
}
