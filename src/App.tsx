import { useEffect } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  PhoneCall,
  MapPin,
  Home,
  Building2,
  Sparkles,
  MessageCircle,
  Star,
  Search,
  Award,
  Phone,
  X,
} from 'lucide-react'
import { NavBar } from './components/ui/tubelight-navbar'
import { featuredProperties, cityOptions, propertyTypes } from './data/properties'
import { testimonials } from './data/testimonials'
import { stats } from './data/stats'
import { usePropertySearch } from './hooks/usePropertySearch'

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

function App() {
  const navItems: NavItem[] = [
    { name: 'Featured', url: '#featured', icon: Star },
    { name: 'Search', url: '#search', icon: Search },
    { name: 'Why Us', url: '#why', icon: Award },
    { name: 'Testimonials', url: '#testimonials', icon: MessageCircle },
    { name: 'Contact', url: '#contact', icon: Phone },
  ]

  const { filters, filteredProperties, isSearching, updateFilter, handleSearch, resetSearch } = usePropertySearch(featuredProperties)

  useEffect(() => {
    let mounted = true
    let teardown: (() => void) | undefined

    const animePromise = import('animejs')
    animePromise
      .then((animeModule) => {
        if (!mounted || !animeModule) return
        const anime = animeModule.default
        teardown = runAnimations(anime)
      })
      .catch((error) => {
        console.error('Anime.js failed to load', error)
      })

    function runAnimations(anime: any) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!reduceMotion) {
        anime
          .timeline({ easing: 'easeOutQuad' })
          .add({
            targets: '.hero-badge',
            translateY: [-24, 0],
            opacity: [0, 1],
            duration: 600,
          })
          .add(
            {
              targets: '.hero-headline span',
              translateY: [50, 0],
              opacity: [0, 1],
              duration: 700,
              delay: anime.stagger(80),
            },
            '-=320',
          )
          .add(
            {
              targets: '.hero-cta a',
              scale: [0.82, 1],
              opacity: [0, 1],
              duration: 480,
              delay: anime.stagger(140),
            },
            '-=280',
          )
      }

      const counters = document.querySelectorAll('[data-counter]')
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const el = entry.target as HTMLElement
            const targetValue = Number(el.dataset.target || 0)
            const suffix = el.dataset.suffix || ''

            if (reduceMotion) {
              el.textContent = `${targetValue}${suffix}`
            } else {
              anime({
                targets: { value: 0 },
                value: targetValue,
                duration: 1600,
                easing: 'easeOutExpo',
                round: 1,
                update: (anim: any) => {
                  const value = Math.round(anim.animations[0].currentValue)
                  el.textContent = `${value}${suffix}`
                },
              })
            }

            observer.unobserve(el)
          })
        },
        { threshold: 0.45 },
      )

      counters.forEach((counter) => {
        if (!reduceMotion) counter.textContent = '0'
        counterObserver.observe(counter)
      })

      let propertyObserver: IntersectionObserver | undefined
      if (!reduceMotion) {
        const propertyCards = document.querySelectorAll('.property-card')
        propertyObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return
              anime({
                targets: entry.target,
                translateY: [40, 0],
                opacity: [0, 1],
                duration: 720,
                easing: 'easeOutCubic',
              })
              propertyObserver?.unobserve(entry.target)
            })
          },
          { threshold: 0.3 },
        )

        propertyCards.forEach((card) => {
          const cardEl = card as HTMLElement
          cardEl.style.opacity = '0'
          cardEl.style.transform = 'translateY(40px)'
          propertyObserver?.observe(card)
        })
      }

      return () => {
        counterObserver.disconnect()
        propertyObserver?.disconnect()
      }
    }

    return () => {
      mounted = false
      teardown?.()
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'))
    const progressBar = document.querySelector('.scroll-progress') as HTMLElement | null
    let ticking = false

    const update = () => {
      const scrollY = window.scrollY
      const docHeight = root.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`
      }

      parallaxNodes.forEach((node) => {
        const element = node as HTMLElement
        const speed = Number(element.dataset.speed || '0.18')
        const tilt = Number(element.dataset.tilt || '12')
        const rect = element.getBoundingClientRect()
        const offset = rect.top - window.innerHeight / 2
        const movement = -offset * speed
        element.style.transform = `translate3d(${movement * 0.25}px, ${movement}px, 0) rotate(${movement * 0.01 * tilt}deg)`
      })
    }

    const handleScroll = () => {
      if (ticking) return
      window.requestAnimationFrame(() => {
        update()
        ticking = false
      })
      ticking = true
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-1 bg-white/10">
        <div className="scroll-progress h-full origin-left scale-x-0 bg-accent" style={{ transform: 'scaleX(0)' }} />
      </div>

      <NavBar items={navItems} />

      <div className="min-h-screen bg-secondary text-contrast">
        <header className="border-b border-contrast/10 bg-secondary/80 backdrop-blur-xl pt-16 sm:pt-4">
          <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-5">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-heading font-semibold text-white shadow-accent">
                BN
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-contrast/70">BrickNest Estates</p>
                <p className="font-heading text-xl font-semibold text-contrast">BrickNest Realty Collective</p>
              </div>
            </a>
          </div>
        </header>

        <main id="top" className="relative overflow-hidden">
          <section className="relative bg-surface text-contrast">
            <div className="absolute inset-0 bg-hero-gradient" />
            <div
              data-parallax
              data-speed="0.08"
              data-tilt="6"
              className="pointer-events-none absolute -left-24 top-10 hidden h-72 w-72 rounded-full bg-primary/40 blur-3xl md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.12"
              data-tilt="-10"
              className="pointer-events-none absolute bottom-0 right-[-8rem] hidden h-96 w-96 rounded-full bg-accent/30 blur-3xl md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.22"
              data-tilt="18"
              className="pointer-events-none absolute left-[6%] top-[22%] hidden h-32 w-32 rounded-[2.5rem] border border-white/20 bg-white/10 backdrop-blur-md md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.12"
              data-tilt="6"
              className="pointer-events-none absolute right-[18%] top-[28%] hidden h-24 w-24 rounded-full bg-gradient-to-br from-accent/40 to-transparent blur-2xl md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.18"
              data-tilt="-12"
              className="pointer-events-none absolute right-[6%] bottom-[12%] hidden h-40 w-40 rounded-[2rem] border border-white/15 bg-white/5 md:block will-change-transform"
            />

            <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:py-32">
              <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-contrast/10 bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-contrast/80 backdrop-blur">
                <Sparkles size={16} /> 2025 Trend Edition
              </span>
              <h1 className="hero-headline mt-8 font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                <span>Find Your Dream Home</span>
                <span className="block text-accent">in India&apos;s Fastest Growing Cities</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-contrast/80">
                Premium, anime-powered storytelling meets intelligent property discovery. Explore curated listings,
                concierge services, and immersive experiences tailored to modern Indian buyers.
              </p>
              <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#search"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-contrast shadow-accent transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Search size={18} /> Explore Properties
                </a>
                <a
                  href={`tel:${import.meta.env.VITE_PHONE_NUMBER || '+919876543210'}`}
                  className="inline-flex items-center gap-3 rounded-full border border-contrast/20 px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-contrast/90 transition hover:border-contrast/40 hover:bg-muted/40"
                >
                  <PhoneCall size={18} /> Contact Agent
                </a>
              </div>
              <div className="mt-16 grid gap-6 rounded-3xl border border-contrast/10 bg-muted/40 p-8 backdrop-blur-lg md:grid-cols-3">
                {featuredProperties.map((property) => (
                  <div key={property.id} className="space-y-3 text-sm text-contrast/80">
                    <p className="font-heading text-xs uppercase tracking-[0.32em] text-contrast/60">{property.tag}</p>
                    <p className="text-lg font-semibold text-contrast">{property.name}</p>
                    <p className="flex items-center gap-2 text-contrast/70">
                      <MapPin size={16} className="text-accent" /> {property.location}
                    </p>
                    <p className="font-heading text-sm uppercase tracking-wide text-accent">{property.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="search" className="relative -mt-24 px-6">
            <div className="mx-auto max-w-5xl rounded-3xl border border-contrast/10 bg-muted/60 shadow-glass backdrop-blur-xl">
              <div className="grid gap-6 px-6 py-10 md:grid-cols-[1.2fr,1fr,1fr,0.8fr] md:px-10">
                <div>
                  <label htmlFor="city-select" className="mb-2 block text-sm font-semibold text-contrast/70">City</label>
                  <div className="flex items-center gap-2 rounded-2xl border border-contrast/15 bg-muted/80 px-4 py-3 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
                    <MapPin size={18} className="text-primary" />
                    <select
                      id="city-select"
                      value={filters.city}
                      onChange={(e) => updateFilter('city', e.target.value)}
                      className="w-full border-none bg-transparent text-sm font-medium text-contrast outline-none"
                    >
                      {cityOptions.map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="property-type-select" className="mb-2 block text-sm font-semibold text-contrast/70">Property Type</label>
                  <div className="flex items-center gap-2 rounded-2xl border border-contrast/15 bg-muted/80 px-4 py-3 shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
                    <Home size={18} className="text-primary" />
                    <select
                      id="property-type-select"
                      value={filters.propertyType}
                      onChange={(e) => updateFilter('propertyType', e.target.value)}
                      className="w-full border-none bg-transparent text-sm font-medium text-contrast outline-none"
                    >
                      {propertyTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="budget-input" className="mb-2 block text-sm font-semibold text-contrast/70">Budget (₹)</label>
                  <input
                    id="budget-input"
                    type="text"
                    value={filters.budget}
                    onChange={(e) => updateFilter('budget', e.target.value)}
                    placeholder="1.5 Cr - 4 Cr"
                    className="h-[52px] w-full rounded-2xl border border-contrast/15 bg-muted/80 px-4 text-sm font-medium text-contrast placeholder:text-contrast/40 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleSearch}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                    aria-label="Search properties"
                  >
                    <Search size={18} /> Search
                  </button>
                </div>
              </div>
              {isSearching && (
                <div className="border-t border-contrast/10 px-6 py-4 md:px-10">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-contrast/70">
                      Found {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
                    </p>
                    <button
                      onClick={resetSearch}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-contrast"
                    >
                      <X size={16} /> Clear filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section id="featured" className="relative mx-auto max-w-6xl px-6 py-24">
            <div
              data-parallax
              data-speed="0.14"
              data-tilt="10"
              className="pointer-events-none absolute -left-24 top-1/2 hidden h-36 w-36 rounded-full bg-primary/10 blur-2xl md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.1"
              data-tilt="-15"
              className="pointer-events-none absolute right-[-3rem] top-20 hidden h-32 w-32 rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-transparent to-transparent md:block will-change-transform"
            />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-primary/80">
                  {isSearching ? 'Search Results' : 'Featured Properties'}
                </p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-contrast">
                  {isSearching ? `Properties in ${filters.city}` : 'Curated Residences for 2025'}
                </h2>
                <p className="mt-2 max-w-2xl text-base text-contrast/70">
                  {isSearching
                    ? `Showing ${filteredProperties.length} ${filteredProperties.length === 1 ? 'property' : 'properties'} matching your search criteria.`
                    : 'Discover homes shaped for modern Indian living. Every listing is vetted for design excellence, investment potential, and urban connectivity.'}
                </p>
              </div>
              {!isSearching && (
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-contrast"
                >
                  View all collections <ArrowRight size={18} />
                </a>
              )}
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="property-card group relative overflow-hidden rounded-3xl border border-contrast/10 bg-surface shadow-glass backdrop-blur-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-secondary/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-contrast">
                      {property.tag}
                    </span>
                  </div>
                  <div className="space-y-5 p-6">
                    <div>
                      <h3 className="font-heading text-2xl font-semibold text-contrast">{property.name}</h3>
                      <p className="mt-2 flex items-center gap-2 text-sm text-contrast/70">
                        <MapPin size={16} className="text-primary" /> {property.location}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                      {property.highlights.map((highlight) => (
                        <li key={highlight} className="rounded-full bg-primary/10 px-3 py-1">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <p className="font-heading text-sm uppercase tracking-wide text-contrast/80">{property.price}</p>
                      <button className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-xs font-heading uppercase tracking-wide text-primary transition hover:bg-primary hover:text-contrast">
                        Book Visit <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
                ))
              ) : (
                <div className="col-span-3 flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-muted/50 p-6 mb-4">
                    <Search size={48} className="text-primary/50" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-contrast mb-2">No properties found</h3>
                  <p className="text-contrast/70 mb-6">Try adjusting your search criteria to find more properties.</p>
                  <button
                    onClick={resetSearch}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    View all properties
                  </button>
                </div>
              )}
            </div>
          </section>

          <section id="why" className="relative bg-secondary">
            <div
              data-parallax
              data-speed="0.1"
              data-tilt="8"
              className="pointer-events-none absolute left-10 top-12 hidden h-24 w-24 rounded-full bg-primary/10 blur-xl md:block will-change-transform"
            />

            <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.2fr,1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-primary/90">Why Choose BrickNest</p>
                <h2 className="mt-4 font-heading text-4xl font-bold text-contrast">Built for decisive, design-led buyers</h2>
                <p className="mt-3 text-base text-contrast/70">
                  Our concierge model blends data-backed recommendations with human expertise. From smart lead routing to
                  immersive storytelling, every touchpoint is engineered for speed, trust, and delight.
                </p>
                <div className="mt-10 grid gap-6 text-sm text-contrast/70 sm:grid-cols-2">
                  <div className="rounded-2xl border border-contrast/10 bg-muted/50 p-6">
                    <h3 className="font-heading text-lg font-semibold text-primary">Live Availability</h3>
                    <p className="mt-2">
                      Integrated CRM handoffs ensure sales teams connect with high-intent buyers in under 12 hours.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-contrast/10 bg-muted/50 p-6">
                    <h3 className="font-heading text-lg font-semibold text-primary">Immersive Previews</h3>
                    <p className="mt-2">
                      Glassmorphic galleries, virtual tours, and hyperlocal insights build confidence before site visits.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-contrast/10 bg-muted/50 p-8 shadow-inner">
                <div className="space-y-8">
                  {stats.map((stat) => (
                    <div key={stat.id} className="flex flex-col gap-2">
                      <p
                        data-counter
                        data-target={stat.value}
                        data-suffix={stat.suffix}
                        className="text-4xl font-extrabold text-primary"
                      >
                        0
                      </p>
                      <p className="text-xs font-semibold uppercase tracking-wide text-contrast/70">{stat.label}</p>
                      <p className="text-sm text-contrast/60">{stat.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="testimonials" className="relative mx-auto max-w-6xl px-6 py-24">
            <div
              data-parallax
              data-speed="0.16"
              data-tilt="-10"
              className="pointer-events-none absolute left-[-3rem] top-1/3 hidden h-32 w-32 rounded-[2.5rem] border border-primary/10 bg-primary/5 md:block will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.09"
              data-tilt="14"
              className="pointer-events-none absolute right-[-2rem] bottom-10 hidden h-28 w-28 rounded-full bg-gradient-to-br from-accent/40 to-transparent blur-2xl md:block will-change-transform"
            />

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-primary/80">Testimonials</p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-contrast">Voices of modern Indian buyers</h2>
              </div>
              <p className="max-w-xl text-base text-contrast/70">
                Trust is earned through service. Hear how BrickNest partnered with creators, founders, and families to
                secure their next address.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="rounded-3xl border border-contrast/10 bg-surface/80 p-8 shadow-glass backdrop-blur"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-heading text-lg font-semibold text-contrast">{testimonial.name}</p>
                      <p className="text-xs uppercase tracking-wide text-contrast/60">{testimonial.title}</p>
                    </div>
                  </div>
                  <p className="mt-6 text-sm text-contrast/70">"{testimonial.quote}"</p>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="relative overflow-hidden bg-secondary py-24 text-contrast">
            <div className="absolute inset-0 bg-cta-gradient opacity-90" />
            <div
              data-parallax
              data-speed="0.18"
              data-tilt="-16"
              className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl will-change-transform"
            />
            <div
              data-parallax
              data-speed="0.16"
              data-tilt="14"
              className="pointer-events-none absolute bottom-[-6rem] left-[-4rem] h-96 w-96 rounded-full bg-primary/40 blur-3xl will-change-transform"
            />

            <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-contrast/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-contrast/80">
                <Building2 size={18} /> Start Your Property Journey Today
              </span>
              <h2 className="max-w-3xl font-heading text-4xl font-bold leading-tight">
                Bespoke advisory for high-growth Indian real estate — schedule your discovery call now.
              </h2>
              <p className="max-w-2xl text-base text-contrast/80">
                Speak with our concierge team for personalized recommendations, site visit planning, and financing
                guidance. Available 7 days a week.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'}`}
                  className="inline-flex items-center gap-2 rounded-full bg-contrast px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-secondary shadow-lg transition hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} /> Chat with Concierge
                </a>
                <a
                  href={`tel:${import.meta.env.VITE_PHONE_NUMBER || '+919876543210'}`}
                  className="inline-flex items-center gap-3 rounded-full border border-contrast/40 px-6 py-3 font-heading text-sm font-semibold uppercase tracking-wide text-contrast transition hover:border-contrast/60 hover:bg-muted/40"
                >
                  <PhoneCall size={18} /> Request Call Back
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-secondary text-contrast">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="font-heading text-xl font-semibold">BrickNest Realty Collective</p>
              <p className="text-sm text-contrast/70">Premium Indian real estate crafted for 2025 buyers.</p>
            </div>
            <nav className="flex flex-wrap gap-6 text-sm text-contrast/70">
              <a href="#top" className="transition hover:text-contrast">
                About
              </a>
              <a href="#featured" className="transition hover:text-contrast">
                Careers
              </a>
              <a href="#" className="transition hover:text-contrast">
                Terms
              </a>
              <a href="#contact" className="transition hover:text-contrast">
                Contact
              </a>
            </nav>
          </div>
          <div className="border-t border-contrast/10 py-6 text-center text-xs text-contrast/50">
            &copy; {new Date().getFullYear()} BrickNest Realty Collective. Crafted with Anime.js motion + Tailwind surfaces.
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
