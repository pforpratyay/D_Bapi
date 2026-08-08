import MenuCard from '../components/restaurant/MenuCard'
import Badge from '../components/ui/Badge'
import FoodImage from '../components/ui/FoodImage'
import GlassCard from '../components/ui/GlassCard'
import MenuCategoryFilter from '../components/ui/MenuCategoryFilter'
import Reveal from '../components/ui/Reveal'
import { useMenuFilter } from '../hooks/useMenuFilter'
import { useSiteConfig } from '../hooks/useSiteConfig'

const getBentoClasses = (span) => {
  if (span === 'wide-left') {
    return {
      overlay: 'bg-gradient-to-r from-background via-background/80 to-transparent',
      content: 'items-start text-left md:w-2/3',
    }
  }

  if (span === 'wide-right') {
    return {
      overlay: 'bg-gradient-to-l from-background via-background/80 to-transparent',
      content: 'items-start text-left md:w-2/3 md:ml-auto md:items-end md:text-right',
    }
  }

  return {
    overlay: 'bg-gradient-to-t from-background to-transparent opacity-90',
    content: 'items-center text-center',
  }
}

const bentoColSpan = (span) => {
  if (span === 'wide-left' || span === 'wide-right') {
    return 'md:col-span-8'
  }
  return 'md:col-span-4'
}

const BentoMenuItem = ({ item }) => {
  const classes = getBentoClasses(item.span)

  return (
    <article className="card-glow-hover group relative h-full min-h-[16rem] overflow-hidden rounded-xl border border-primary/20 bg-surface-container shadow-[0_24px_48px_rgba(0,0,0,0.35)] sm:min-h-[18rem]">
      <img
        alt={item.name}
        className="img-hd absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        decoding="async"
        loading="lazy"
        src={item.image}
      />
      <div className={['absolute inset-0', classes.overlay].join(' ')} />
      <div
        className={['absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8', classes.content].join(
          ' ',
        )}
      >
        <h3 className="font-display text-xl font-semibold leading-tight text-primary sm:text-2xl md:text-3xl">
          {item.name}
        </h3>
        {item.description ? (
          <p className="mt-2 max-w-md text-xs leading-6 text-on-surface-variant sm:text-sm">
            {item.description}
          </p>
        ) : null}
        <p className="mt-3 font-label text-xs font-semibold text-on-surface sm:mt-4">{item.price}</p>
      </div>
    </article>
  )
}

const Menu = () => {
  const { menu } = useSiteConfig()
  const { hero, featured, classics, specials, emptyFilterMessage, fullMenuTitle } = menu

  const { categories, activeCategory, setActiveCategory, filteredItems } = useMenuFilter(
    menu.categories,
    menu.items,
  )

  return (
    <>
      <section className="relative overflow-hidden bg-background px-page py-16 text-center sm:py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--color-primary)_12%,transparent)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        <div className="absolute left-1/4 top-1/4 size-40 rounded-full bg-primary/10 blur-[110px] sm:size-64" />
        <div className="absolute bottom-1/4 right-1/4 size-48 rounded-full bg-secondary-container/10 blur-[130px] sm:size-80" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <p className="animate-fade-in-up font-label text-[10px] font-semibold uppercase tracking-[0.24em] text-primary sm:text-xs">
            {hero.eyebrow}
          </p>
          <h1 className="animate-fade-in-up-delay-1 mt-4 px-1 font-display text-3xl font-bold leading-[1.1] text-on-surface drop-shadow-2xl sm:mt-5 sm:text-5xl md:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="animate-fade-in-up-delay-2 mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant sm:mt-6 sm:text-base md:text-lg">
            {hero.subtitle}
          </p>
          <div className="animate-fade-in-up-delay-3 mt-6 h-px w-20 bg-gradient-to-r from-transparent via-primary to-transparent sm:mt-8 sm:w-24" />
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-gutter">
          <Reveal className="order-2 md:order-1 md:col-span-5">
            <Badge className="mb-4 bg-secondary-container text-on-secondary-container sm:mb-6">
              <span aria-hidden="true" className="material-symbols-outlined text-sm">
                star
              </span>
              {featured.badge}
            </Badge>
            <h2 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl md:text-5xl">
              {featured.name}
            </h2>
            <p className="mt-4 text-sm leading-7 text-on-surface-variant sm:mt-5 sm:text-base md:text-lg">
              {featured.description}
            </p>
            <div className="mt-5 flex items-end gap-3 sm:mt-7 sm:gap-4">
              <span className="font-display text-2xl font-semibold text-on-surface sm:text-3xl">
                {featured.price}
              </span>
              {featured.originalPrice ? (
                <span className="pb-1 text-sm text-on-surface-variant line-through">
                  {featured.originalPrice}
                </span>
              ) : null}
            </div>
          </Reveal>

          <Reveal className="order-1 md:order-2 md:col-span-7" delay={100}>
            <div className="relative">
              <div className="absolute inset-0 -z-10 bg-primary/20 blur-[60px]" />
              <GlassCard className="p-1.5 sm:p-2">
                <FoodImage
                  alt={featured.name}
                  className="h-[16rem] rounded-lg sm:h-[20rem] md:h-[28rem] lg:h-[31rem]"
                  imageClassName="hover:scale-105"
                  src={featured.image}
                />
              </GlassCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full catalogue with category filter */}
      <section
        className="bg-surface-container-lowest px-page py-section-mobile md:py-section-desktop"
        id="full-menu"
      >
        <div className="mx-auto max-w-container">
          <Reveal>
            <div className="mb-8 text-center sm:mb-10">
              <h2 className="font-display text-3xl font-semibold text-on-surface sm:text-4xl">
                {fullMenuTitle}
              </h2>
              <div className="mx-auto mt-3 h-0.5 w-16 bg-primary" />
            </div>
          </Reveal>

          <Reveal delay={60}>
            <MenuCategoryFilter
              className="mb-8 sm:mb-12"
              categories={categories}
              activeId={activeCategory}
              onChange={setActiveCategory}
            />
          </Reveal>

          {filteredItems.length === 0 ? (
            <p className="py-16 text-center text-sm text-on-surface-variant">{emptyFilterMessage}</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, i) => (
                <Reveal key={item.id} delay={Math.min(i, 8) * 50}>
                  <MenuCard item={item} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface-container-low/50 px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <Reveal>
            <div className="mb-8 text-center sm:mb-14">
              <h2 className="font-display text-3xl font-semibold text-on-surface sm:text-4xl">
                {classics.title}
              </h2>
              <div className="mx-auto mt-3 h-0.5 w-16 bg-primary" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-gutter md:grid-cols-12">
            {classics.items.map((item, i) => (
              <Reveal key={item.id} delay={i * 70} className={bentoColSpan(item.span)}>
                <BentoMenuItem item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile pb-24 md:py-section-desktop md:pb-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
          {specials.map((item, i) => (
            <Reveal key={item.id} delay={i * 90}>
              <MenuCard item={item} variant="dark" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

export default Menu
