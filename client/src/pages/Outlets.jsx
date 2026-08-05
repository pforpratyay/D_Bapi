// 

import OutletCard from '../components/restaurant/OutletCard'
import SectionHeader from '../components/ui/SectionHeader'
import { outlets } from '../data/outlets'

const Outlets = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB77EPs40juU4cG-GxDy9dgAB_xfcCGyimnaVzZkv3WEC1D3ZjqIxb9RE2TN-KpI3EJS0Cwu6YWByFzMjrQPM-LwWkDxZx4Y6RxRqgMO4Zd8GnLdmyTY_IZZ7VgQS3JbTA0_P3BwlOUPL-fQLd0wgkpmd_mn3i32MzqlzNX6JfuI7I3thdh_XXwcsMunxN294RJRr_ulvhVADKXyG7AZuvH_w8yB0ZJagz9FpY8YzLOY3rIrLGMMODC9Q')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/70 to-background" />

        {/* Decorative Glow */}
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[22rem] items-center justify-center px-page py-24 text-center md:min-h-[32rem]">
          <SectionHeader
            eyebrow="Visit Us"
            title="Our Locations"
            subtitle="Experience Royal Hospitality across our signature dining rooms."
          />
        </div>
      </section>

      {/* Outlet Cards */}
      <section className="bg-background px-page py-section-mobile md:py-section-desktop">
        <div className="mx-auto max-w-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {outlets.map((outlet) => (
              <OutletCard
                key={outlet.id}
                outlet={outlet}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Outlets