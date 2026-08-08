import Badge from '../ui/Badge'
import FoodImage from '../ui/FoodImage'

const variants = {
  light: {
    article:
      'bg-[#f8f6f2] text-[#111111] shadow-[0_18px_36px_rgba(0,0,0,0.42)] card-glow-hover hover:scale-[1.02]',
    title: 'text-[#111111]',
    description: 'text-[#444444]',
    divider: 'border-outline/20',
    meta: 'text-[#690000]',
    price: 'text-[#111111]',
  },
  dark: {
    article:
      'border border-primary/20 bg-surface-container/60 text-on-surface shadow-[0_24px_48px_rgba(0,0,0,0.4)] backdrop-blur-2xl card-glow-hover hover:scale-[1.02]',
    title: 'text-on-surface',
    description: 'text-on-surface-variant',
    divider: 'border-outline-variant/50',
    meta: 'text-primary',
    price: 'text-primary',
  },
}

const MenuCard = ({ item, variant = 'light' }) => {
  const styles = variants[variant]

  return (
    <article
      className={[
        'group flex h-full flex-col overflow-hidden rounded-xl transition-transform duration-300',
        styles.article,
      ].join(' ')}
    >
      <div className="relative h-48 overflow-hidden sm:h-56 md:h-64">
        <FoodImage
          alt={item.name}
          className="h-full rounded-none"
          imageClassName="group-hover:scale-105"
          src={item.image}
        />
        {item.badge ? (
          <Badge className="absolute right-3 top-3 border-secondary-container bg-secondary-container text-on-secondary-container sm:right-4 sm:top-4">
            {item.badge}
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3
          className={[
            'font-display text-xl font-semibold leading-tight sm:text-2xl',
            styles.title,
          ].join(' ')}
        >
          {item.name}
        </h3>
        <p className={['mt-2 flex-1 text-sm leading-6 sm:mt-3', styles.description].join(' ')}>
          {item.description}
        </p>
        <div
          className={[
            'mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 sm:mt-5 sm:pt-4',
            styles.divider,
          ].join(' ')}
        >
          <span
            className={[
              'font-label text-[10px] font-semibold uppercase tracking-wider sm:text-xs',
              styles.meta,
            ].join(' ')}
          >
            {item.meta}
          </span>
          <span className={['font-display text-xl font-semibold sm:text-2xl', styles.price].join(' ')}>
            {item.price}
          </span>
        </div>
      </div>
    </article>
  )
}

export default MenuCard
