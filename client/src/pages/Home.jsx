import { Link } from 'react-router-dom'
import FeatureCard from '../components/restaurant/FeatureCard'
import MenuCard from '../components/restaurant/MenuCard'
import OutletPreviewCard from '../components/restaurant/OutletPreviewCard'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import FoodImage from '../components/ui/FoodImage'
import GlassCard from '../components/ui/GlassCard'
import { galleryImages } from '../data/gallery'
import { menuCategories, menuItems } from '../data/menu'
import { outlets } from '../data/outlets'

const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC0JBOrdfw0hGHLo8abW96cNO16zLT7K8SzhuKb4KOsUUut8EwVWTrbTPne51mEDV9ILhLETDzHaS82-HufEFh3I4MaNNt_VS7kbsFKA4Wu7fAoyq84ozM-QN6MF-1A-Wh68lbtiThTQ-RI11X3V0XytDc_5U9fXVutP61I4fj9LYe7fkuutXTolKgbCWkX11dz0SfxhIdGW9_IZhiy_xVYfnCGxPPXyufuwrn9k7YA-y3FVd2N9tJQuQ'

const storyImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAHLfTSRg4ZNUFkm8H97W9WuFezqK5kFcyfF95-EOfUlYY_NGGJYcJkoNHfK0YM0d681Mr26Hd0AahP8TTVGEZADloWdHt4FCOUxC3Cfrvvc7yz96_5jqqeFD6kIFVKUiTxn-UUt7eb6nRDcPcx4mgLt_AfpG-NFEUo5bupthrRoXcDf2dupEvnZASvbLPfgVc6WG844KsKKDU7ShRYzmDMgI7LQ6W9eTlgkICn-HtxI0_6uJ-OxioHBA'

const promiseItems = [
  {
    icon: 'local_florist',
    title: 'Fresh Spices',
    description: 'Hand-pounded daily to ensure maximum aroma and flavour in every bite.',
  },
  {
    icon: 'verified',
    title: 'Authentic Recipe',
    description: 'Staying true to the roots of Kolkata biryani lineage without compromise.',
  },
  {
    icon: 'cleaning_services',
    title: 'Strict Hygiene',
    description: 'State-of-the-art kitchens maintaining the highest standards of cleanliness.',
  },
  {
    icon: 'restaurant',
    title: 'Royal Ambience',
    description: 'Experience true hospitality in an elegant setting designed for the perfect meal.',
  },
]

const testimonials = [
  {
    quote:
      'The Mutton Biriyani here is unparalleled. The balance of spices and the perfect potato make it a true royal feast.',
    author: 'Rajesh M.',
  },
  {
    quote:
      "A nostalgic journey with every bite. D Bapi's has preserved the authentic flavor of Kolkata Biriyani for decades.",
    author: 'Sneha B.',
  },
  {
    quote:
      'The Chicken Chaap is incredibly rich and pairs perfectly with the biriyani. Highly recommended for food lovers.',
    author: 'Amit K.',
  },
]

const faqs = [
  {
    question: 'Do you offer home delivery?',
    answer:
      'Yes, we deliver across Kolkata through our delivery partners. You can order directly via our website or app.',
  },
  {
    question: 'Is table reservation required?',
    answer:
      'Walk-ins are welcome, but we recommend reserving a table during weekends and festivals to avoid waiting.',
  },
  {
    question: 'Do you cater for events?',
    answer:
      'We provide catering services for weddings, corporate events, and private parties. Contact us for custom packages.',
  },
]

const SectionTitle = ({ children, className = '', subtitle }) => (
  <div className={['mx-auto mb-12 max-w-3xl text-center', className].join(' ')}>
    <h2 className="font-display text-4xl font-semibold leading-tight text-on-surface md:text-5xl">
      {children}
    </h2>
    {subtitle ? (
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant md:text-base">
        {subtitle}
      </p>
    ) : null}
  </div>
)

const Home = () => {
  return (
    <>
      <section className="relative -mt-20 flex min-h-[92vh] items-center justify-center overflow-hidden px-page pt-20 text-center">
        <div className="absolute inset-0">
          <img
            alt="Steaming handi of authentic Bengali biriyani"
            className="h-full w-full scale-105 object-cover opacity-60"
            src={heroImage}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/65 to-background" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <Badge className="mb-7 normal-case tracking-normal">
            <span aria-hidden="true" className="material-symbols-outlined text-sm">
              star
            </span>
            4.9/5 from 10k+ reviews
            <span className="size-1 rounded-full bg-outline" />
            <span aria-hidden="true" className="material-symbols-outlined text-sm">
              restaurant
            </span>
            Dine-in Experience
          </Badge>

          <h1 className="font-display text-5xl font-bold leading-[1.05] text-on-background drop-shadow-2xl md:text-7xl">
            The Royal Taste of Authentic Bengali <span className="text-primary">Biryani</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-on-surface-variant md:text-lg">
            Experience the heritage of slow-cooked perfection. A symphony of aromatic spices, tender
            meat, and fragrant rice, crafted for the discerning palate.
          </p>
          <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <Button size="lg" to="/menu" className="rounded-full">
              Explore Menu
              <span aria-hidden="true" className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full" to="/#story">
              Our Story
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop" id="story">
        <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <FoodImage
              alt="Chef preparing biriyani in a traditional copper handi"
              className="h-[430px] rounded-xl shadow-2xl md:h-[560px]"
              imageClassName="hover:scale-105"
              src={storyImage}
            />
            <div className="absolute -bottom-4 -right-4 grid size-28 place-items-center rounded-full border border-outline-variant/40 bg-surface-container text-center shadow-2xl md:size-32">
              <span className="font-display text-2xl font-semibold leading-none text-primary">
                25+
                <br />
                <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                  Years
                </span>
              </span>
            </div>
          </div>

          <div>
            <p className="mb-5 flex items-center gap-4 font-label text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="h-px w-12 bg-primary" />
              Our Heritage
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight text-on-surface md:text-5xl">
              A Legacy of Spices & Royal Hospitality
            </h2>
            <p className="mt-6 text-sm leading-7 text-on-surface-variant md:text-base">
              For over two decades, D Bapi&apos;s has been the custodian of an ancestral biryani
              recipe, whispered down through generations. We don&apos;t just cook; we craft
              experiences that transport you to the grand dining halls of old Bengal. Every grain of
              rice tells a story of meticulous preparation and uncompromising quality.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 font-label text-sm font-bold text-primary transition-colors hover:text-primary-fixed"
              to="/"
            >
              Read Full Story
              <span aria-hidden="true" className="material-symbols-outlined">
                trending_flat
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest px-page py-section-mobile md:py-section-desktop" id="menu">
        <div className="mx-auto max-w-container">
          <SectionTitle subtitle="Curated delicacies prepared with hand-ground spices and the finest ingredients.">
            Our Signature Menu
          </SectionTitle>

          <div className="mb-12 flex gap-3 overflow-x-auto pb-2 md:justify-center">
            {menuCategories.map((category, index) => (
              <button
                className={[
                  'shrink-0 rounded-full px-5 py-2 font-label text-xs font-semibold transition-colors',
                  index === 0
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary',
                ].join(' ')}
                key={category}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <MenuCard item={item} key={item.id} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="ghost" to="/menu">
              Explore Full Menu
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-surface-container px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <SectionTitle>The D Bapi Promise</SectionTitle>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promiseItems.map((item) => (
              <FeatureCard {...item} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop" id="outlets">
        <div className="mx-auto max-w-container">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-outline-variant/30 pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl font-semibold text-on-surface">Find Us</h2>
              <p className="mt-2 text-sm text-on-surface-variant">
                Experience dine-in or pick up from an outlet near you.
              </p>
            </div>
            <Button variant="ghost" to="/outlets">
              View All Locations
              <span aria-hidden="true" className="material-symbols-outlined">
                arrow_forward
              </span>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {outlets.map((outlet) => (
              <OutletPreviewCard key={outlet.id} outlet={outlet} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-page py-section-mobile md:py-section-desktop" id="gallery">
        <div className="mx-auto max-w-container">
          <SectionTitle>The Royal Gallery</SectionTitle>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryImages.map((image) => (
              <FoodImage
                alt={image.alt}
                className="h-44 rounded-lg shadow-xl md:h-52"
                imageClassName="hover:scale-105"
                key={image.id}
                src={image.src}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <SectionTitle>Words of Connoisseurs</SectionTitle>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <GlassCard className="p-6" key={testimonial.author}>
                <p className="text-sm italic leading-7 text-on-surface-variant">
                  &quot;{testimonial.quote}&quot;
                </p>
                <p className="mt-5 font-label text-sm font-semibold text-primary">
                  - {testimonial.author}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-3xl">
          <SectionTitle>Frequently Asked Questions</SectionTitle>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <GlassCard className="p-6" key={faq.question}>
                <h3 className="font-display text-xl font-semibold text-on-surface">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-on-surface-variant">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile md:py-section-desktop" id="contact">
        <GlassCard className="mx-auto max-w-container p-8 text-center md:p-12">
          <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
            Contact The Royal Kitchen
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-on-surface-variant md:text-base">
            For inquiries, reservations, or catering orders, reach out to us and our team will be
            delighted to assist you.
          </p>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-8 text-left md:grid-cols-2">
            <div className="space-y-4">
              <p className="flex items-center gap-4 text-sm text-on-surface">
                <span aria-hidden="true" className="material-symbols-outlined text-primary">
                  call
                </span>
                +91 98765 43210
              </p>
              <p className="flex items-center gap-4 text-sm text-on-surface">
                <span aria-hidden="true" className="material-symbols-outlined text-primary">
                  mail
                </span>
                hello@dbapisbiriyani.com
              </p>
              <p className="flex items-center gap-4 text-sm text-on-surface">
                <span aria-hidden="true" className="material-symbols-outlined text-primary">
                  schedule
                </span>
                Everyday: 11:30 AM - 11:00 PM
              </p>
            </div>

            <form className="space-y-4">
              <input
                className="w-full rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Your Name"
                type="text"
              />
              <input
                className="w-full rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Your Email"
                type="email"
              />
              <textarea
                className="w-full resize-none rounded border border-outline-variant bg-surface-container px-4 py-3 text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Your Message"
                rows="3"
              />
              <Button className="w-full" type="button">
                Send Message
              </Button>
            </form>
          </div>
        </GlassCard>
      </section>
    </>
  )
}

export default Home
