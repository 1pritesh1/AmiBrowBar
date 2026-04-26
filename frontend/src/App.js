import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MapPin,
  Clock,
  Phone,
  Instagram,
  Facebook,
  ArrowUpRight,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./App.css";

const FRESHA_URL =
  "https://www.fresha.com/en-GB/a/ami-brow-and-lash-bar-rugby-unit-4-swan-centre-18-chapel-street-f6sk0jpn/all-offer?venue=true&pId=220139";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Gift Cards", href: "#gift-cards" },
  { label: "Visit", href: "#visit" },
];

const SERVICES = [
  {
    key: "brows",
    overline: "01 — Eyebrows",
    title: "Brow Artistry",
    description:
      "Tailored brow design that frames the face and complements your features — from precise threading to long-lasting microblading.",
    image:
      "https://images.unsplash.com/photo-1569103585828-6a7af4cd7ca4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxleWVicm93JTIwc2hhcGluZyUyMG1ha2V1cCUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzc3MTU2MDkyfDA&ixlib=rb-4.1.0&q=85",
    items: [
      { name: "Threading", note: "Hair-by-hair precision shaping." },
      { name: "Waxing", note: "Soft wax for clean definition." },
      { name: "Tinting", note: "Bespoke colour matched to your tone." },
      { name: "Henna Brows", note: "Plant-based stain that lasts up to six weeks." },
      { name: "Microblading", note: "Natural hair-stroke semi-permanent technique." },
    ],
  },
  {
    key: "lashes",
    overline: "02 — Lashes",
    title: "Lash Couture",
    description:
      "From a soft, classic flutter to a dramatic Russian volume set — lashes designed in proportion to your eye shape.",
    image:
      "https://customer-assets.emergentagent.com/job_lash-brow-lounge/artifacts/u4nk0yu8_Gemini_Generated_Image_3fyj9k3fyj9k3fyj.png",
    imageObjectPosition: "50% 35%",
    items: [
      { name: "Classic Extensions", note: "One extension per natural lash." },
      { name: "Russian Volume", note: "Hand-made fans for full density." },
      { name: "Flirty / Hybrid", note: "A balance of classic & volume." },
      { name: "Lash Lift", note: "An effortless natural curl that lasts weeks." },
      { name: "Lash Tinting", note: "Deeper definition without mascara." },
    ],
  },
  {
    key: "additional",
    overline: "03 — Additional Care",
    title: "Skin & Body",
    description:
      "Considered treatments to renew skin, soften hands and complete the ritual — performed in a calm, private setting.",
    image:
      "https://images.unsplash.com/photo-1750036015902-c6f5ebca924e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHw0fHxzcGElMjBpbnRlcmlvciUyMG1pbmltYWxpc3QlMjBsdXh1cnl8ZW58MHx8fHwxNzc3MTU2MDk4fDA&ixlib=rb-4.1.0&q=85",
    items: [
      { name: "Body Waxing", note: "Underarms, legs, bikini & full body." },
      { name: "Microdermabrasion Facial", note: "Resurfacing for luminous skin." },
      { name: "Express Facial", note: "A 30-minute glow refresh." },
      { name: "Manicure", note: "Shape, condition and polish." },
      { name: "Pedicure", note: "With our signature mini foot massage." },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote: "Perfect eyebrows every time! The team understand exactly what suits my face — I never leave disappointed.",
    name: "Hannah W.",
    location: "Rugby",
  },
  {
    quote: "Excellent service, the mini-massage at the end is a lovely touch. Genuinely the most relaxing hour of my week.",
    name: "Olivia P.",
    location: "Leamington",
  },
  {
    quote: "Beautifully clean studio, considered details and lashes that finally feel like mine. Worth every minute.",
    name: "Priya S.",
    location: "Coventry",
  },
  {
    quote: "I came in for henna brows and walked out feeling brand new. So much care taken — I'll never go anywhere else.",
    name: "Charlotte D.",
    location: "Rugby",
  },
];

const HERO_IMAGE =
  "https://customer-assets.emergentagent.com/job_lash-brow-lounge/artifacts/fkjkem96_Gemini_Generated_Image_eb2ay5eb2ay5eb2a.png";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1750036015902-c6f5ebca924e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHw0fHxzcGElMjBpbnRlcmlvciUyMG1pbmltYWxpc3QlMjBsdXh1cnl8ZW58MHx8fHwxNzc3MTU2MDk4fDA&ixlib=rb-4.1.0&q=85";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

/* ------------------------------- Navigation ------------------------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#FCFAFA]/75 border-b border-stone-200/70"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="flex items-center justify-between py-5 md:py-6">
          <a
            href="#top"
            data-testid="brand-logo"
            className="font-serif-display text-lg md:text-xl tracking-[0.18em] text-stone-900"
          >
            AMI<span className="text-[#A89F95]">·</span>BROW & LASH BAR
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[13px] font-medium tracking-[0.18em] uppercase text-stone-700 hover:text-stone-900 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={FRESHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-book-now-btn"
              className="hidden md:inline-flex items-center gap-2 bg-stone-900 text-stone-50 px-6 py-3 text-[12px] tracking-[0.22em] uppercase hover:bg-stone-800 transition-colors"
            >
              Book Now <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 -mr-2 text-stone-900"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-stone-200 bg-[#FCFAFA]"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-6 space-y-5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setOpen(false)}
                  className="block text-sm tracking-[0.18em] uppercase text-stone-800"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-book-now-btn"
                className="inline-flex items-center gap-2 bg-stone-900 text-stone-50 px-6 py-3 text-[12px] tracking-[0.22em] uppercase"
              >
                Book Now <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------------------------- Hero ---------------------------------- */
function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="eyebrow mb-10"
        >
          Swan Centre · Rugby · Est. Beauty Studio
        </motion.p>

        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="col-span-12 lg:col-span-7"
          >
            <h1 className="font-serif-display text-[44px] sm:text-6xl lg:text-[88px] leading-[1.02] tracking-tight text-stone-900 font-light">
              Enhancing your
              <br />
              <span className="italic text-[#A89F95]">natural</span> beauty
              <br />
              with expert precision.
            </h1>

            <p className="mt-10 max-w-md text-stone-600 text-[15px] leading-relaxed font-light">
              A considered space for brows, lashes and skin — led by experienced
              therapists and tailored entirely to you.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-book-now-btn"
                className="group inline-flex items-center gap-3 bg-stone-900 text-stone-50 px-8 py-4 text-[12px] tracking-[0.24em] uppercase hover:bg-stone-800 transition-colors"
              >
                Book Now
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#services"
                data-testid="hero-explore-link"
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.24em] uppercase text-stone-800 border-b border-stone-400 pb-1 hover:border-stone-900"
              >
                Explore Services
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Smiling client with beautifully defined brows in the studio"
                className="w-full h-[420px] sm:h-[520px] lg:h-[640px] object-cover object-[70%_35%] scale-[1.15]"
                loading="eager"
              />
            </div>
            <div className="hidden lg:flex absolute -left-10 bottom-10 bg-[#FCFAFA] border border-stone-200 px-6 py-5 max-w-[260px]">
              <div>
                <p className="eyebrow mb-2">Since 2018</p>
                <p className="font-serif-display text-lg text-stone-900 leading-snug">
                  Hand-finished detail, every appointment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marquee strip */}
        <div className="mt-20 md:mt-28 border-y border-stone-200 py-5 overflow-hidden" data-testid="hero-marquee">
          <div className="flex w-max animate-marquee gap-12 text-[12px] tracking-[0.22em] uppercase text-stone-500 whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex items-center gap-12 shrink-0" aria-hidden={dup === 1}>
                {[
                  "Brow Lamination",
                  "Russian Volume",
                  "Henna Brows",
                  "Microblading",
                  "Lash Lift",
                  "Microdermabrasion",
                ].map((label) => (
                  <span key={`${dup}-${label}`} className="flex items-center gap-12 shrink-0">
                    <span>{label}</span>
                    <span className="text-[#D4B59E]">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */
function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-24 md:py-32 bg-[#FCFAFA]"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="col-span-12 lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#F3EBE3] -z-0" />
              <img
                src={ABOUT_IMAGE}
                alt="Calm, minimalist studio interior"
                className="relative w-full h-[480px] lg:h-[600px] object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="col-span-12 lg:col-span-7 lg:pl-8"
          >
            <p className="eyebrow mb-6">Our Expertise</p>
            <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-stone-900 leading-[1.05]">
              A studio built around
              <br />
              <span className="italic text-[#A89F95]">precision</span> & calm.
            </h2>

            <div className="mt-10 grid sm:grid-cols-2 gap-8 max-w-3xl">
              <p className="text-stone-600 text-[15px] leading-relaxed font-light">
                Tucked inside the Swan Centre in Rugby, Ami Brow & Lash Bar is
                led by a team of highly experienced therapists who specialise
                in tailored beauty treatments — never rushed, never templated.
              </p>
              <p className="text-stone-600 text-[15px] leading-relaxed font-light">
                Every appointment is a private consultation first. We listen,
                map your features, and design results that look like the very
                best version of you.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-stone-200 pt-8 max-w-2xl">
              <div data-testid="stat-experience">
                <p className="font-serif-display text-3xl md:text-4xl text-stone-900 font-light">20+</p>
                <p className="eyebrow mt-2">Years experience</p>
              </div>
              <div data-testid="stat-clients">
                <p className="font-serif-display text-3xl md:text-4xl text-stone-900 font-light">15k+</p>
                <p className="eyebrow mt-2">Treatments</p>
              </div>
              <div data-testid="stat-rating">
                <p className="font-serif-display text-3xl md:text-4xl text-stone-900 font-light">4.9</p>
                <p className="eyebrow mt-2">Avg. rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Services -------------------------------- */
function ServiceBlock({ service, index }) {
  const reverse = index % 2 === 1;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      data-testid={`service-block-${service.key}`}
      className={`grid grid-cols-12 gap-y-10 lg:gap-x-16 items-stretch py-16 md:py-20 border-b border-stone-200 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="col-span-12 lg:col-span-5">
        <div className="relative overflow-hidden h-[360px] md:h-[460px] lg:h-[540px] group">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            style={service.imageObjectPosition ? { objectPosition: service.imageObjectPosition } : undefined}
            className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7 lg:pl-6 flex flex-col justify-center">
        <p className="eyebrow mb-5">{service.overline}</p>
        <h3 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-stone-900">
          {service.title}
        </h3>
        <p className="mt-5 max-w-xl text-stone-600 text-[15px] leading-relaxed font-light">
          {service.description}
        </p>

        <ul className="mt-10 divide-y divide-stone-200 border-t border-stone-200 max-w-2xl">
          {service.items.map((it) => (
            <li
              key={it.name}
              className="group/row py-5 flex items-baseline justify-between gap-6"
              data-testid={`service-item-${service.key}-${it.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              <span className="font-serif-display text-lg md:text-xl text-stone-900 font-normal">
                {it.name}
              </span>
              <span className="text-stone-500 text-sm font-light text-right max-w-[60%]">
                {it.note}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`service-book-${service.key}`}
          className="mt-10 inline-flex items-center gap-2 text-[12px] tracking-[0.24em] uppercase text-stone-900 border-b border-stone-400 pb-1 self-start hover:border-stone-900"
        >
          Book a {service.title.split(" ")[0]} appointment
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-24 md:py-32 bg-white border-t border-stone-200"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-y-8 lg:gap-x-16 items-end mb-16 md:mb-20">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow mb-6">The Treatment Menu</p>
            <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-stone-900 leading-[1.05]">
              Considered services,
              <br />
              <span className="italic text-[#A89F95]">finely</span> finished.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-stone-600 text-[15px] leading-relaxed font-light max-w-md lg:ml-auto">
              Treatments are organised into three quiet, deliberate
              categories. Tap below to see the full menu, or book directly
              through Fresha.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-200">
          {SERVICES.map((s, i) => (
            <ServiceBlock service={s} index={i} key={s.key} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */
function Testimonials() {
  const [idx, setIdx] = useState(0);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 6500);
    return () => clearInterval(t);
  }, [total]);

  const next = () => setIdx((i) => (i + 1) % total);
  const prev = () => setIdx((i) => (i - 1 + total) % total);

  const current = TESTIMONIALS[idx];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-24 md:py-32 bg-[#F3EBE3] relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1100px] px-6 md:px-10 lg:px-16 text-center">
        <p className="eyebrow mb-10">Kind Words</p>

        <Quote className="h-10 w-10 mx-auto text-[#A89F95] mb-10" strokeWidth={1} />

        <div className="min-h-[220px] md:min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              data-testid={`testimonial-${idx}`}
              className="font-serif-display text-2xl md:text-4xl lg:text-[44px] leading-[1.25] text-stone-900 font-light italic"
            >
              "{current.quote}"
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={`name-${idx}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mt-12"
          >
            {current.name} · {current.location}
          </motion.p>
        </AnimatePresence>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            data-testid="testimonial-prev"
            aria-label="Previous testimonial"
            className="p-3 border border-stone-300 hover:bg-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-stone-700" />
          </button>
          <div className="flex items-center gap-3">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                data-testid={`testimonial-dot-${i}`}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-[2px] transition-all ${
                  i === idx ? "w-10 bg-stone-900" : "w-5 bg-stone-400"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            data-testid="testimonial-next"
            aria-label="Next testimonial"
            className="p-3 border border-stone-300 hover:bg-white transition-colors"
          >
            <ChevronRight className="h-4 w-4 text-stone-700" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Gift Cards ------------------------------- */
function GiftCards() {
  return (
    <section
      id="gift-cards"
      data-testid="gift-cards-section"
      className="py-24 md:py-32 bg-white relative"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="relative bg-[#F3EBE3] border border-stone-200 px-8 md:px-16 lg:px-24 py-20 md:py-28 overflow-hidden grain">
          <div className="grid grid-cols-12 gap-y-10 lg:gap-x-16 items-center relative z-10">
            <div className="col-span-12 lg:col-span-7">
              <p className="eyebrow mb-6">Gift Cards</p>
              <h2 className="font-serif-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-stone-900 leading-[1.05]">
                Give the gift
                <br />
                of <span className="italic text-[#A89F95]">quiet luxury</span>.
              </h2>
              <p className="mt-8 max-w-xl text-stone-700 text-[15px] leading-relaxed font-light">
                A beautifully presented Ami Brow & Lash Bar gift card —
                redeemable against any treatment, available in any amount.
                The most thoughtful way to say thank you, congratulations or
                simply, you deserve this.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={FRESHA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="gift-cards-buy-btn"
                  className="inline-flex items-center gap-3 bg-stone-900 text-stone-50 px-8 py-4 text-[12px] tracking-[0.24em] uppercase hover:bg-stone-800 transition-colors"
                >
                  Purchase via Fresha
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#visit"
                  data-testid="gift-cards-visit-link"
                  className="inline-flex items-center gap-2 text-[12px] tracking-[0.24em] uppercase text-stone-800 border-b border-stone-500 pb-1"
                >
                  In-store collection
                </a>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5">
              <div className="relative bg-white border border-stone-200 p-10 md:p-12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.15)] rotate-[-1.5deg]">
                <div className="flex items-center justify-between mb-12">
                  <span className="eyebrow">Ami Brow & Lash</span>
                  <span className="font-serif-display italic text-stone-500">No. 04</span>
                </div>
                <p className="font-serif-display text-3xl md:text-4xl text-stone-900 font-light leading-tight">
                  £75
                </p>
                <p className="eyebrow mt-2">Gift Card</p>
                <div className="mt-12 pt-6 border-t border-stone-200 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-stone-500">To</p>
                    <p className="font-serif-display text-lg italic text-stone-900">For You</p>
                  </div>
                  <div className="font-serif-display italic text-stone-400 text-sm">
                    Rugby · Swan Centre
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer -------------------------------- */
function Footer() {
  return (
    <footer
      id="visit"
      data-testid="site-footer"
      className="bg-stone-900 text-stone-300"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16 pt-24 md:pt-28 pb-12">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow !text-stone-400 mb-6">Visit</p>
            <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-light text-stone-50 leading-tight">
              Find us in the
              <br />
              Swan Centre,<br />
              <span className="italic text-[#D4B59E]">Rugby</span>.
            </h2>
            <a
              href={FRESHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-book-now-btn"
              className="mt-10 inline-flex items-center gap-3 bg-stone-50 text-stone-900 px-8 py-4 text-[12px] tracking-[0.24em] uppercase hover:bg-white transition-colors"
            >
              Book Appointment <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-3 lg:col-start-6">
            <p className="eyebrow !text-stone-400 mb-6">Address</p>
            <div className="space-y-2 text-stone-200 text-[15px] font-light leading-relaxed flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#D4B59E]" strokeWidth={1.5} />
              <p data-testid="footer-address">
                Unit 4, Swan Centre
                <br />
                18 Chapel Street
                <br />
                Rugby, CV21 3EB
              </p>
            </div>

            <p className="eyebrow !text-stone-400 mt-10 mb-6">Contact</p>
            <div className="space-y-3 text-stone-200 text-[15px] font-light">
              <a
                href="tel:+441788432306"
                data-testid="footer-phone"
                className="flex items-center gap-3 hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#D4B59E]" strokeWidth={1.5} />
                01788 432306
              </a>
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/amibrowbar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  data-testid="footer-instagram"
                  className="p-2 border border-stone-700 hover:border-stone-500 transition-colors"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <a
                  href="https://www.facebook.com/AmiBrowBar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  data-testid="footer-facebook"
                  className="p-2 border border-stone-700 hover:border-stone-500 transition-colors"
                >
                  <Facebook className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <p className="eyebrow !text-stone-400 mb-6">Opening Hours</p>
            <div className="flex items-start gap-3" data-testid="footer-hours">
              <Clock className="h-4 w-4 mt-1 shrink-0 text-[#D4B59E]" strokeWidth={1.5} />
              <ul className="space-y-2 text-stone-200 text-[15px] font-light">
                <li className="flex justify-between gap-8">
                  <span>Mon — Sat</span>
                  <span className="text-stone-400">9:30 — 5:30</span>
                </li>
                <li className="flex justify-between gap-8">
                  <span>Sunday</span>
                  <span className="text-stone-400">11:00 — 2:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 md:mt-20 border border-stone-800 overflow-hidden" data-testid="footer-map">
          <iframe
            title="Ami Brow & Lash Bar Location"
            src="https://www.google.com/maps?q=Swan+Centre,+18+Chapel+Street,+Rugby+CV21+3EB&output=embed"
            width="100%"
            height="380"
            style={{ border: 0, filter: "grayscale(0.6) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-serif-display text-stone-400 text-sm">
            © {new Date().getFullYear()} Ami Brow & Lash Bar. All rights reserved.
          </p>
          <p className="text-[11px] tracking-[0.24em] uppercase text-stone-500">
            Crafted with quiet care · Rugby, UK
          </p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------- Mobile Sticky Book CTA -------------------------- */
function MobileStickyBook() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="mobile-sticky-book"
          href={FRESHA_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-sticky-book-now-btn"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden fixed bottom-4 right-4 z-[60] inline-flex items-center gap-2 bg-stone-900 text-stone-50 px-5 py-3 text-[11px] tracking-[0.22em] uppercase shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] hover:bg-stone-800"
        >
          Book Now
          <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ----------------------------------- App ---------------------------------- */
function App() {
  return (
    <div className="App font-sans-body bg-[#FCFAFA] text-stone-900">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <GiftCards />
      </main>
      <Footer />
      <MobileStickyBook />
    </div>
  );
}

export default App;
