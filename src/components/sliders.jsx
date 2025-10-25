"use client"
import Link from 'next/link'
import React, { useEffect, useRef } from 'react'

function Sliders() {
  const carouselRef = useRef(null)
  const bsInstanceRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    // Initialize Bootstrap Carousel if bootstrap JS is loaded
    if (typeof window !== 'undefined' && window.bootstrap && carouselRef.current) {
      try {
        // eslint-disable-next-line no-undef
        bsInstanceRef.current = new window.bootstrap.Carousel(carouselRef.current, {
          interval: 4000,
          ride: false,
        })
        // start automatic cycling via bootstrap API
        if (bsInstanceRef.current && typeof bsInstanceRef.current.cycle === 'function') {
          bsInstanceRef.current.cycle()
        }
      } catch (e) {
        // ignore if bootstrap not present or already initialized
        // console.warn('Bootstrap carousel init failed', e)
      }
      return () => {
        // dispose bootstrap instance on unmount
        if (bsInstanceRef.current && typeof bsInstanceRef.current.dispose === 'function') {
          bsInstanceRef.current.dispose()
        }
      }
    }
    // Fallback when bootstrap JS is not present: start manual interval
    intervalRef.current = setInterval(() => {
      try {
        nextSlide()
      } catch (err) {
        // ignore
      }
    }, 4000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  function nextSlide() {
    if (bsInstanceRef.current && typeof bsInstanceRef.current.next === 'function') {
      bsInstanceRef.current.next()
      return
    }

    // Fallback: manual DOM manipulation
    const el = carouselRef.current
    if (!el) return
    const items = Array.from(el.querySelectorAll('.carousel-item'))
    const activeIndex = items.findIndex((it) => it.classList.contains('active'))
    const nextIndex = (activeIndex + 1) % items.length
    items.forEach((it) => it.classList.remove('active'))
    items[nextIndex].classList.add('active')
  }

  function prevSlide() {
    if (bsInstanceRef.current && typeof bsInstanceRef.current.prev === 'function') {
      bsInstanceRef.current.prev()
      return
    }

    const el = carouselRef.current
    if (!el) return
    const items = Array.from(el.querySelectorAll('.carousel-item'))
    const activeIndex = items.findIndex((it) => it.classList.contains('active'))
    const prevIndex = (activeIndex - 1 + items.length) % items.length
    items.forEach((it) => it.classList.remove('active'))
    items[prevIndex].classList.add('active')
  }

  return (
  <section className="container-fluid my-2">
    <div ref={carouselRef} id="newImageCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
      <div className="carousel-inner rounded-2 shadow-lg">

        <div className="carousel-item active">
          <img src="/img/slide.jpeg" className="d-block w-100 " alt="Free Milk Distribution" style={{ objectFit: "cover", height: "420px" }}/>
          <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 rounded-3 p-4">
            <h2 className="fw-bold display-5">Rescuing & Caring for Gauvansh</h2>
            <p className="lead">
              We rescue and shelter cows in need with proper food, care, and medical support.</p>
            <Link href="/donations" className="btn btn-warning btn-lg">Help Now →</Link>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/img/protection.jpeg" className="d-block w-100" alt="Stray Gauvansh Feeding Program" style={{ objectFit: "cover", height: "420px" }}/>
          <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 rounded-3 p-4">
            <h2 className="fw-bold display-5">Stray Gauvansh Feeding Program</h2>
            <p className="lead">
              All stray cows and bulls are sheltered and fed with green fodder, husk, and more to ensure their happiness.
            </p>
            <Link href="/donations" className="btn btn-warning btn-lg">Donate Fodder →</Link>
          </div>
        </div>

        <div className="carousel-item">
          <img src="/img/farming.jpg" className="d-block w-100" alt="Organic Farming" style={{ objectFit: "cover", height: "420px" }}/>
          <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 rounded-3 p-4">
            <h2 className="fw-bold display-5">Feeding & Healing</h2>
            <p className="lead"/>
            <p>We provide healthy food and medical attention to each rescued cow with compassion.</p>
            <Link href="/donations" className="btn btn-warning btn-lg">See More →</Link>
          </div>
        </div>
        <div className="carousel-item">
          <img src="/img/farming.jpg" className="d-block w-100" alt="Organic Farming" style={{ objectFit: "cover", height: "420px" }}/>
          <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 rounded-3 p-4">
            <h2 className="fw-bold display-5">Join as a Volunteer</h2>
            <p className="lead"/>
            <p>Be a part of our cow protection mission by giving your time and love.</p>
            <Link href="/volunteer" className="btn btn-warning btn-lg">Join us →</Link>
          </div>
        </div>
      </div>
      <button className="carousel-control-prev" type="button" onClick={prevSlide} aria-label="Previous slide">
       
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" onClick={nextSlide} aria-label="Next slide">
     
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </section>
  )
}

export default Sliders
