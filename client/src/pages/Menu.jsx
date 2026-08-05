import MenuCard from '../components/restaurant/MenuCard'
import Badge from '../components/ui/Badge'
import FoodImage from '../components/ui/FoodImage'
import GlassCard from '../components/ui/GlassCard'
import { classicMenuItems, featuredMenuItem, specialMenuItems } from '../data/menu'

const getBentoClasses = (span) => {
  if (span === 'wide-left') {
    return {
      article: 'md:col-span-8',
      overlay: 'bg-gradient-to-r from-background via-background/80 to-transparent',
      content: 'items-start text-left md:w-2/3',
    }
  }

  if (span === 'wide-right') {
    return {
      article: 'md:col-span-8',
      overlay: 'bg-gradient-to-l from-background via-background/80 to-transparent',
      content: 'items-start text-left md:ml-auto md:w-2/3 md:items-end md:text-right',
    }
  }

  return {
    article: 'md:col-span-4',
    overlay: 'bg-gradient-to-t from-background to-transparent opacity-90',
    content: 'items-center text-center',
  }
}

const BentoMenuItem = ({ item }) => {
  const classes = getBentoClasses(item.span)

  return (
    <article
      className={[
        'group relative min-h-[18rem] overflow-hidden rounded-xl border border-primary/20 bg-surface-container shadow-[0_24px_48px_rgba(0,0,0,0.35)]',
        classes.article,
      ].join(' ')}
    >
      <img
        alt={item.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        src={item.image}
      />
      <div className={['absolute inset-0', classes.overlay].join(' ')} />
      <div className={['absolute inset-0 flex flex-col justify-end p-6 md:p-8', classes.content].join(' ')}>
        <h3 className="font-display text-2xl font-semibold leading-tight text-primary md:text-3xl">
          {item.name}
        </h3>
        {item.description ? (
          <p className="mt-2 max-w-md text-sm leading-6 text-on-surface-variant">{item.description}</p>
        ) : null}
        <p className="mt-4 font-label text-xs font-semibold text-on-surface">{item.price}</p>
      </div>
    </article>
  )
}

const Menu = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-background px-page py-24 text-center md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.10)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        <div className="absolute left-1/4 top-1/4 size-64 rounded-full bg-primary/10 blur-[110px]" />
        <div className="absolute bottom-1/4 right-1/4 size-80 rounded-full bg-secondary-container/10 blur-[130px]" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            The Culinary Heritage
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.08] text-on-surface drop-shadow-2xl md:text-7xl">
            A Symphony of Spices & Royal Traditions
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-on-surface-variant md:text-lg">
            Experience the authentic flavors of Kolkata. Slow-cooked perfection, aromatic basmati,
            and the undeniable charm of our signature potato.
          </p>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-gutter">
          <div className="order-2 md:order-1 md:col-span-5">
            <Badge className="mb-6 bg-secondary-container text-on-secondary-container">
              <span aria-hidden="true" className="material-symbols-outlined text-sm">
                star
              </span>
              {featuredMenuItem.badge}
            </Badge>
            <h2 className="font-display text-4xl font-semibold leading-tight text-primary md:text-5xl">
              {featuredMenuItem.name}
            </h2>
            <p className="mt-5 text-base leading-7 text-on-surface-variant md:text-lg">
              {featuredMenuItem.description}
            </p>
            <div className="mt-7 flex items-end gap-4">
              <span className="font-display text-3xl font-semibold text-on-surface">
                {featuredMenuItem.price}
              </span>
              <span className="pb-1 text-sm text-on-surface-variant line-through">
                {featuredMenuItem.originalPrice}
              </span>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative">
              <div className="absolute inset-0 -z-10 bg-primary/20 blur-[60px]" />
              <GlassCard className="p-2">
                <FoodImage
                  alt={featuredMenuItem.name}
                  className="h-[20rem] rounded-lg md:h-[31rem]"
                  imageClassName="hover:scale-105"
                  src={featuredMenuItem.image}
                />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low/50 px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <div className="mb-14 text-center">
            <h2 className="font-display text-4xl font-semibold text-on-surface">The Classics</h2>
            <div className="mx-auto mt-3 h-0.5 w-16 bg-primary" />
          </div>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
            {classicMenuItems.map((item) => (
              <BentoMenuItem item={item} key={item.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {specialMenuItems.map((item) => (
            <MenuCard item={item} key={item.id} variant="dark" />
          ))}
        </div>
      </section>
    </>
  )
}

export default Menu
