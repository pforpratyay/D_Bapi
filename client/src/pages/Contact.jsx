// import SectionHeader from '../components/ui/SectionHeader'

// const Contact = () => {
//   return (
//     <section className="px-page py-section-mobile md:py-section-desktop">
//       <SectionHeader
//         eyebrow="Contact"
//         subtitle="Contact information and inquiry form will be implemented in a later step."
//         title="Contact Royalty"
//       />
//     </section>
//   )
// }

// export default Contact

import ContactInfoCard from '../components/restaurant/ContactInfoCard'
import Button from '../components/ui/Button'
import FoodImage from '../components/ui/FoodImage'
import GlassCard from '../components/ui/GlassCard'
import SectionHeader from '../components/ui/SectionHeader'

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-background px-page py-24 text-center md:py-32">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Royalty"
          subtitle="Reach out to us to experience the true essence of authentic Bengali biriyani, crafted with royal heritage and served with warmth."
        />
      </section>

      {/* Contact Section */}
      <section className="bg-background px-page pb-section-mobile md:pb-section-desktop">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-gutter">

          {/* Left Column */}
          <div className="flex flex-col gap-8 lg:col-span-5">

            <ContactInfoCard
              icon="location_on"
              title="Corporate Office"
            >
              <p>Mumtaz Estate,</p>
              <p>Kolkata, West Bengal</p>
              <p>India</p>
            </ContactInfoCard>

            <ContactInfoCard
              icon="call"
              title="Phone"
            >
              <a
                href="tel:9903975614"
                className="transition-colors hover:text-primary"
              >
                99039 75614
              </a>
            </ContactInfoCard>

            <ContactInfoCard
              icon="mail"
              title="Email"
            >
              <a
                href="mailto:royalty@dbapisbiriyani.com"
                className="transition-colors hover:text-primary"
              >
                royalty@dbapisbiriyani.com
              </a>
            </ContactInfoCard>

            <FoodImage
              alt="D Bapi's Biriyani"
              className="h-64"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBD3BszwEfCs0quDhVwUaL4w30ksvlHZqJq_-P6V-5pY_LVR3838h1TR1R9jn3K-8vUikejqA7RsXG-einkTzqXJCQpE_ahBWOJF3z8R5JPCuV_ymdevgYdNjfTJQkB8MCfoRoG4ttTODHV07sGoinWavAXKyRm-5aT_YSOV6VYENizcWs_Y7j_5L5CiB_qnqMaJbC74xdbLdw-H86LqTsInB0Z20FtxYvklyv2BZizuzzJ1k4oEdlr2C5SeDtmNg9D9dM"
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
              <GlassCard className="h-full p-8 md:p-12">
              <h2 className="border-b border-primary/20 pb-4 font-display text-4xl font-semibold text-primary">
                Send an Inquiry
              </h2>

              <form className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block font-label text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant"
                    >
                      Full Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block font-label text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant"
                    >
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      placeholder="Your Phone"
                      className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-label text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block font-label text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant"
                  >
                    Subject
                  </label>

                  <select
                    id="subject"
                    className="w-full rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  >
                    <option>General Inquiry</option>
                    <option>Bulk Ordering / Catering</option>
                    <option>Feedback</option>
                    <option>Franchise Opportunities</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-label text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    placeholder="How can we serve you today?"
                    className="w-full resize-none rounded border border-outline-variant bg-surface-container-high px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                >
                  Send Message
                </Button>
              </form>
            </GlassCard>          
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact