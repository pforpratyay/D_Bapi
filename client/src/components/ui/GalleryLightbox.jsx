import { useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useSiteConfig } from '../../hooks/useSiteConfig'

/**
 * Full-screen image carousel / lightbox.
 */
const GalleryLightbox = ({ images = [], index = 0, open, onClose, onChangeIndex }) => {
  const { ui } = useSiteConfig()
  const total = images.length
  const current = images[index]

  const go = useCallback(
    (delta) => {
      if (!total) return
      const next = (index + delta + total) % total
      onChangeIndex?.(next)
    },
    [index, total, onChangeIndex],
  )

  useEffect(() => {
    if (!open) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, go])

  if (!open || !current) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex flex-col bg-black/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Gallery'}
    >
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <p className="min-w-0 flex-1 truncate font-label text-xs text-white/70 sm:text-sm">
          {current.alt}
        </p>
        <p className="shrink-0 font-label text-xs tabular-nums text-white/60 sm:text-sm">
          {index + 1} {ui.imageOf} {total}
        </p>
        <button
          type="button"
          aria-label={ui.closeLightbox}
          onClick={onClose}
          className="ml-2 grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <span className="material-symbols-outlined text-[28px]">close</span>
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16 sm:pb-6">
        {total > 1 ? (
          <button
            type="button"
            aria-label={ui.previousImage}
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:left-4 sm:size-12"
          >
            <span className="material-symbols-outlined text-2xl">chevron_left</span>
          </button>
        ) : null}

        <img
          key={current.id || current.src}
          src={current.src}
          alt={current.alt}
          className="max-h-full max-w-full select-none rounded-lg object-contain shadow-2xl"
          draggable={false}
        />

        {total > 1 ? (
          <button
            type="button"
            aria-label={ui.nextImage}
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:right-4 sm:size-12"
          >
            <span className="material-symbols-outlined text-2xl">chevron_right</span>
          </button>
        ) : null}
      </div>

      {/* Thumb strip */}
      {total > 1 ? (
        <div className="shrink-0 border-t border-white/10 px-3 py-3 sm:px-6">
          <div className="mx-auto flex max-w-4xl gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <button
                key={img.id || img.src}
                type="button"
                onClick={() => onChangeIndex?.(i)}
                className={[
                  'relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all sm:h-16 sm:w-24',
                  i === index
                    ? 'border-primary opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-90',
                ].join(' ')}
              >
                <img src={img.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Backdrop click — only on dim edges handled by close button; avoid accidental close */}
    </div>,
    document.body,
  )
}

export default GalleryLightbox
