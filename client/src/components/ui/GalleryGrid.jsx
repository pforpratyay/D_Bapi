import { useState } from 'react'
import { useSiteConfig } from '../../hooks/useSiteConfig'
import GalleryLightbox from './GalleryLightbox'
import Reveal from './Reveal'

const GalleryGrid = ({ images = [], title, subtitle }) => {
  const { ui } = useSiteConfig()
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const openAt = (i) => {
    setIndex(i)
    setOpen(true)
  }

  return (
    <>
      {(title || subtitle) && (
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          {title ? (
            <h2 className="font-display text-3xl font-semibold leading-tight text-on-surface sm:text-4xl md:text-5xl">
              {title}
            </h2>
          ) : null}
          {subtitle ? (
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-on-surface-variant sm:mt-4 md:text-base">
              {subtitle}
            </p>
          ) : null}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {images.map((image, i) => (
          <Reveal key={image.id || image.src} delay={Math.min(i, 8) * 50}>
            <button
              type="button"
              onClick={() => openAt(i)}
              aria-label={`${ui.openGalleryImage}: ${image.alt}`}
              className="group relative block w-full overflow-hidden rounded-lg bg-surface-container-high shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="img-hd aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:size-9">
                <span className="material-symbols-outlined text-lg">zoom_out_map</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <GalleryLightbox
        images={images}
        index={index}
        open={open}
        onClose={() => setOpen(false)}
        onChangeIndex={setIndex}
      />
    </>
  )
}

export default GalleryGrid
