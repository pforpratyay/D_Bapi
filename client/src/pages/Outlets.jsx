import OutletCard from '../components/restaurant/OutletCard'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { useSiteConfig } from '../hooks/useSiteConfig'

const Outlets = () => {
  const { outlets } = useSiteConfig()
  const { hero, locations } = outlets

  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${hero.image}')` }}
        />
        <div className="hero-overlay absolute inset-0 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/70 to-background" />
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] sm:h-72 sm:w-72" />

        <div className="relative z-10 flex min-h-[18rem] items-center justify-center px-page py-16 text-center sm:min-h-[22rem] sm:py-24 md:min-h-[32rem]">
          <div className="animate-fade-in-up w-full">
            <SectionHeader eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
          </div>
        </div>
      </section>

      <section className="bg-background px-page py-section-mobile pb-24 md:py-section-desktop md:pb-section-desktop">
        <div className="mx-auto max-w-container">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
            {locations.map((outlet, i) => (
              <Reveal key={outlet.id} delay={i * 90}>
                <OutletCard outlet={outlet} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Outlets
