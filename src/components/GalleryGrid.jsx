"use client"
import { useState, useRef, useEffect } from 'react'

export default function GalleryGrid({ images = null }) {
  const defaultImages = images || [
    '/img/48.jpg',
    '/img/34.jpg',
    '/img/slide.jpeg',
    '/img/protection.jpeg'
  ]

  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const startX = useRef(0)
  const deltaX = useRef(0)

  useEffect(() => {
    function onKey(e) {
      if (!open) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index])

  function openAt(i) {
    setIndex(i)
    setOpen(true)
  }
  function close() {
    setOpen(false)
  }
  function next() {
    setIndex((i) => (i + 1) % defaultImages.length)
  }
  function prev() {
    setIndex((i) => (i - 1 + defaultImages.length) % defaultImages.length)
  }

  function onTouchStart(e) {
    startX.current = e.touches[0].clientX
    deltaX.current = 0
  }
  function onTouchMove(e) {
    deltaX.current = e.touches[0].clientX - startX.current
  }
  function onTouchEnd() {
    const threshold = 50
    if (deltaX.current > threshold) prev()
    else if (deltaX.current < -threshold) next()
  }

  return (
    <section id="gallery" className="gallery py-2">
      <section className="breadcrumbs">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <h2>Gallery</h2>
            <ol>
              <li><a href="/">Home</a></li>
              <li>Gallery</li>
            </ol>
          </div>
        </div>
      </section>
      <div className="container">
       

        <div className="row gallery-container py-3">
          {defaultImages.map((src, i) => (
            <div key={src} className="col-lg-4 col-md-6 gallery-item">
              <div className="gallery-wrap">
                <img
                  src={src}
                  className="img-fluid gallery-thumb"
                  alt={`Gallery ${i + 1}`}
                  onClick={() => openAt(i)}
                  style={{ cursor: 'pointer' }}
                />
                <div className="gallery-links">
                  <button className="btn btn-sm" onClick={() => openAt(i)} aria-label={`Open image ${i + 1}`}>
                    <i className="bi bi-plus" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <div className="glightbox-overlay" role="dialog" aria-modal="true" onClick={close}>
          <div
            className="glightbox-container"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <button className="glightbox-close" onClick={close} aria-label="Close">✕</button>
            <button className="glightbox-prev" onClick={prev} aria-label="Previous">‹</button>
            <div className="glightbox-slide">
              <img src={defaultImages[index]} alt={`Image ${index + 1}`} style={{ maxHeight: '80vh', maxWidth: '90vw' }} />
            </div>
            <button className="glightbox-next" onClick={next} aria-label="Next">›</button>
          </div>
          <style jsx>{`
            /* Overlay / lightbox */
            .glightbox-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.85); display:flex; align-items:center; justify-content:center; z-index:2000 }
            .glightbox-container { position:relative; display:flex; align-items:center; gap:1rem; padding: 1rem }
            .glightbox-slide img { display:block; border-radius:6px; max-width: 100%; height: auto }
            .glightbox-close, .glightbox-prev, .glightbox-next { position:absolute; background:transparent; border:none; color:white; font-size:2.25rem; padding:0.5rem; cursor:pointer }
            .glightbox-close { top:1rem; right:1rem }
            .glightbox-prev { left: -3rem }
            .glightbox-next { right: -3rem }

            /* Gallery thumbnails */
            .gallery-container { display: flex; flex-wrap: wrap; gap: 1rem }
            .gallery-item { padding: 0.25rem }
            .gallery-wrap { position: relative }
            .gallery-thumb { width: 100%; height: 220px; object-fit: cover; border-radius: 6px }
            .gallery-links { position: absolute; inset: auto 0 0 0; display:flex; justify-content:flex-end; padding: 0.5rem }

            /* Responsive adjustments */
            @media (max-width: 992px) {
              .gallery-thumb { height: 200px }
            }
            @media (max-width: 640px) {
              .glightbox-container { flex-direction: column; gap: 0 }
              .glightbox-prev { left: 0.5rem; top: 50%; transform: translateY(-50%) }
              .glightbox-next { right: 0.5rem; top: 50%; transform: translateY(-50%) }
              .glightbox-close { top: 0.5rem; right: 0.5rem }

              /* make thumbnails single column on small screens */
              .gallery-item { width: 100% }
              .gallery-thumb { height: 180px }
              .gallery-links { justify-content: center }
            }
          `}</style>
        </div>
      )}
    </section>
  )
}

