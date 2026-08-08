import ContactInfoCard from '../components/restaurant/ContactInfoCard'
import Button from '../components/ui/Button'
import FoodImage from '../components/ui/FoodImage'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { useSiteConfig } from '../hooks/useSiteConfig'

const Contact = () => {
  const { brand, contact } = useSiteConfig()
  const { hero, office, phone, email, image, form } = contact

  return (
    <>
      <section className="bg-background px-page py-16 text-center sm:py-24 md:py-32">
        <div className="animate-fade-in-up">
          <SectionHeader eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
        </div>
      </section>

      <section className="bg-background px-page pb-24 md:pb-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-gutter">
          <div className="flex flex-col gap-5 sm:gap-8 lg:col-span-5">
            <Reveal>
              <ContactInfoCard icon="location_on" title={office.title}>
                {office.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={80}>
              <ContactInfoCard icon="call" title={phone.title}>
                <a href={`tel:${phone.tel}`} className="transition-colors hover:text-primary">
                  {phone.display}
                </a>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={140}>
              <ContactInfoCard icon="mail" title={email.title}>
                <a
                  href={`mailto:${email.address}`}
                  className="break-all transition-colors hover:text-primary"
                >
                  {email.address}
                </a>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={200}>
              <FoodImage alt={`${brand.name} ambience`} className="h-48 sm:h-64" src={image} />
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={100}>
            <GlassCard className="h-full p-5 sm:p-8 md:p-12">
              <h2 className="border-b border-primary/20 pb-3 font-display text-2xl font-semibold text-primary sm:pb-4 sm:text-3xl md:text-4xl">
                {form.title}
              </h2>

              <form className="mt-6 space-y-5 sm:mt-8 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs"
                    >
                      {form.fields.name.label}
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder={form.fields.name.placeholder}
                      className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-on-surface outline-none transition-colors focus:border-primary sm:text-base"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs"
                    >
                      {form.fields.phone.label}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder={form.fields.phone.placeholder}
                      className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-on-surface outline-none transition-colors focus:border-primary sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs"
                  >
                    {form.fields.email.label}
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder={form.fields.email.placeholder}
                    className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-on-surface outline-none transition-colors focus:border-primary sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs"
                  >
                    {form.fields.subject.label}
                  </label>
                  <select
                    id="subject"
                    className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-on-surface outline-none transition-colors focus:border-primary sm:text-base"
                  >
                    {form.fields.subject.options.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs"
                  >
                    {form.fields.message.label}
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder={form.fields.message.placeholder}
                    className="w-full resize-none rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-sm text-on-surface outline-none transition-colors focus:border-primary sm:text-base"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  {form.submitLabel}
                </Button>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default Contact
