import { Link } from 'react-router-dom'
import FeatureCard from '../components/restaurant/FeatureCard'
import MenuCard from '../components/restaurant/MenuCard'
import OutletPreviewCard from '../components/restaurant/OutletPreviewCard'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import FoodImage from '../components/ui/FoodImage'
import GalleryGrid from '../components/ui/GalleryGrid'
import GlassCard from '../components/ui/GlassCard'
import MenuCategoryFilter from '../components/ui/MenuCategoryFilter'
import Reveal from '../components/ui/Reveal'
import { useMenuFilter } from '../hooks/useMenuFilter'
import { useSiteConfig } from '../hooks/useSiteConfig'

const SectionTitle = ({ children, className = '', subtitle }) => (
  <div className={['mx-auto mb-8 max-w-3xl text-center sm:mb-12', className].join(' ')}>
    <h2 className="font-display text-3xl font-semibold leading-tight text-on-surface sm:text-4xl md:text-5xl">
      {children}
    </h2>
    {subtitle ? (
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-on-surface-variant sm:mt-4 md:text-base">
        {subtitle}
      </p>
    ) : null}
  </div>
)

const Home = () => {
  const { brand, home, menu, outlets, ui } = useSiteConfig()
  const { hero, story, menuPreview, promises, outlets: outletsSection, gallery, testimonials, faqs, contactCta } =
    home

  const {
    categories,
    activeCategory,
    setActiveCategory,
    filteredItems,
  } = useMenuFilter(menu.categories, menu.items, {
    limitWhenAll: menu.homePreviewLimit ?? 6,
  })

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-16 flex min-h-[min(92vh,900px)] items-center justify-center overflow-hidden px-page pt-16 text-center sm:-mt-20 sm:pt-20">
        <div className="absolute inset-0">
          <img
            alt={hero.imageAlt}
            className="hero-ken-burns img-hd h-full w-full object-cover opacity-55"
            decoding="async"
            fetchPriority="high"
            src={hero.image}
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center py-10 sm:py-16">
          <div className="animate-fade-in-up">
            <Badge className="mb-5 max-w-full flex-wrap justify-center normal-case tracking-normal sm:mb-7">
              {hero.badges.map((b, i) => (
                <span key={b.label} className="inline-flex items-center gap-2">
                  {i > 0 ? <span className="size-1 rounded-full bg-outline" /> : null}
                  <span aria-hidden="true" className="material-symbols-outlined text-sm">
                    {b.icon}
                  </span>
                  <span className="text-[11px] sm:text-xs">{b.label}</span>
                </span>
              ))}
            </Badge>
          </div>

          <h1 className="animate-fade-in-up-delay-1 px-1 font-display text-4xl font-bold leading-[1.08] text-on-background drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
            {brand.name}
            <span className="mt-2 block text-primary sm:mt-3">
              <span className="gold-shimmer">{brand.tagline}</span>
            </span>
          </h1>
          <p className="animate-fade-in-up-delay-2 mt-4 max-w-2xl px-1 text-sm leading-7 text-on-surface-variant sm:mt-6 sm:text-base md:text-lg">
            {hero.description}
          </p>
          <div className="animate-fade-in-up-delay-3 mt-8 flex w-full max-w-md flex-col justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
            <Button size="lg" to={hero.primaryCta.to} className="w-full rounded-full sm:w-auto">
              {hero.primaryCta.label}
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full sm:w-auto"
              to={hero.secondaryCta.to}
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-on-surface-variant md:flex">
          <span className="font-label text-[10px] uppercase tracking-[0.2em]">{ui.scroll}</span>
          <span className="float-soft material-symbols-outlined text-primary">expand_more</span>
        </div>
      </section>

      {/* Story */}
      <section className="bg-background px-page py-section-mobile md:py-section-desktop" id="story">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 sm:gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="relative mx-auto w-full max-w-lg md:mx-0 md:max-w-none">
            <FoodImage
              alt={story.imageAlt}
              className="h-[280px] rounded-xl shadow-2xl sm:h-[400px] md:h-[520px] lg:h-[560px]"
              imageClassName="hover:scale-105"
              src={story.image}
            />
            <div className="float-soft absolute -bottom-3 -right-2 grid size-20 place-items-center rounded-full border border-outline-variant/40 bg-surface-container text-center shadow-2xl sm:-bottom-4 sm:-right-4 sm:size-28 md:size-32">
              <span className="font-display text-lg font-semibold leading-none text-primary sm:text-2xl">
                {story.stat.value}
                <br />
                <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant sm:text-xs">
                  {story.stat.label}
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="mb-4 flex items-center gap-3 font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-primary sm:mb-5 sm:gap-4 sm:text-xs">
              <span className="h-px w-8 bg-primary sm:w-12" />
              {story.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-on-surface sm:text-4xl md:text-5xl">
              {story.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-on-surface-variant sm:mt-6 md:text-base">
              {story.body}
            </p>
            <Link
              className="mt-6 inline-flex items-center gap-2 font-label text-sm font-bold text-primary transition-colors hover:text-primary-fixed sm:mt-7"
              to={story.linkTo}
            >
              {story.linkLabel}
              <span aria-hidden="true" className="material-symbols-outlined">
                trending_flat
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Menu preview */}
      <section
        className="bg-surface-container-lowest px-page py-section-mobile md:py-section-desktop"
        id="menu"
      >
        <div className="mx-auto max-w-container">
          <Reveal>
            <SectionTitle subtitle={menuPreview.subtitle}>{menuPreview.title}</SectionTitle>
          </Reveal>

          <Reveal delay={80}>
            <MenuCategoryFilter
              className="mb-8 sm:mb-12"
              categories={categories}
              activeId={activeCategory}
              onChange={setActiveCategory}
            />
          </Reveal>

          {filteredItems.length === 0 ? (
            <p className="py-12 text-center text-sm text-on-surface-variant">
              {menu.emptyFilterMessage}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, i) => (
                <Reveal key={item.id} delay={Math.min(i, 6) * 70}>
                  <MenuCard item={item} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal className="mt-10 text-center sm:mt-12">
            <Button variant="ghost" to={menuPreview.viewAllTo}>
              {menuPreview.viewAllLabel}
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Promises */}
      <section className="bg-surface-container px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <Reveal>
            <SectionTitle>{promises.title}</SectionTitle>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {promises.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <FeatureCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outlets preview */}
      <section className="bg-background px-page py-section-mobile md:py-section-desktop" id="outlets">
        <div className="mx-auto max-w-container">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-outline-variant/30 pb-5 sm:mb-10 sm:gap-5 sm:pb-6 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-semibold text-on-surface sm:text-4xl">
                  {outletsSection.title}
                </h2>
                <p className="mt-2 text-sm text-on-surface-variant">{outletsSection.subtitle}</p>
              </div>
              <Button variant="ghost" to={outletsSection.viewAllTo} className="self-start md:self-auto">
                {outletsSection.viewAllLabel}
                <span aria-hidden="true" className="material-symbols-outlined">
                  arrow_forward
                </span>
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outlets.locations.map((outlet, i) => (
              <Reveal key={outlet.id} delay={i * 80}>
                <OutletPreviewCard outlet={outlet} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        className="bg-surface-container-low px-page py-section-mobile md:py-section-desktop"
        id="gallery"
      >
        <div className="mx-auto max-w-container">
          <GalleryGrid
            images={gallery.items}
            title={gallery.title}
            subtitle={gallery.subtitle}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <Reveal>
            <SectionTitle>{testimonials.title}</SectionTitle>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.items.map((testimonial, i) => (
              <Reveal key={testimonial.author} delay={i * 80}>
                <GlassCard className="card-glow-hover h-full p-5 sm:p-6">
                  <p className="text-sm italic leading-7 text-on-surface-variant">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <p className="mt-4 font-label text-sm font-semibold text-primary sm:mt-5">
                    - {testimonial.author}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface-container-low px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionTitle>{faqs.title}</SectionTitle>
          </Reveal>
          <div className="space-y-3 sm:space-y-4">
            {faqs.items.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 70}>
                <GlassCard className="p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-on-surface sm:text-xl">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-on-surface-variant sm:mt-3">{faq.answer}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        className="bg-background px-page py-section-mobile pb-24 md:py-section-desktop md:pb-section-desktop"
        id="contact"
      >
        <Reveal>
          <GlassCard className="mx-auto max-w-container p-5 text-center sm:p-8 md:p-12">
            <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl md:text-5xl">
              {contactCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant sm:mt-5 md:text-base">
              {contactCta.description}
            </p>
            <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-6 text-left sm:mt-8 sm:gap-8 md:grid-cols-2">
              <div className="space-y-3 sm:space-y-4">
                <p className="flex items-start gap-3 text-sm text-on-surface sm:items-center sm:gap-4">
                  <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-primary">
                    call
                  </span>
                  <span className="break-all">{brand.phone}</span>
                </p>
                <p className="flex items-start gap-3 text-sm text-on-surface sm:items-center sm:gap-4">
                  <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-primary">
                    mail
                  </span>
                  <span className="break-all">{brand.email}</span>
                </p>
                <p className="flex items-start gap-3 text-sm text-on-surface sm:items-center sm:gap-4">
                  <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-primary">
                    schedule
                  </span>
                  {brand.hours}
                </p>
              </div>

              <form className="space-y-3 sm:space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  className="w-full rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder={contactCta.form.namePlaceholder}
                  type="text"
                />
                <input
                  className="w-full rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder={contactCta.form.emailPlaceholder}
                  type="email"
                />
                <textarea
                  className="w-full resize-none rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder={contactCta.form.messagePlaceholder}
                  rows="3"
                />
                <Button className="w-full" type="button">
                  {contactCta.form.submitLabel}
                </Button>
              </form>
            </div>
          </GlassCard>
        </Reveal>
      </section>
    </>
  )
}

export default Home
