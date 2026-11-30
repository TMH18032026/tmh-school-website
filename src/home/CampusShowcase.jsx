import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../config/siteConfig'
import { Icon } from '../components/Icon'
import { Reveal, SectionTitle } from '../components/ui'
import { images } from '../config/images'

// Modern home-page sections built from the real school photos:
//   1. VideoTour      - slideshow video of the school and classrooms
//   2. CampusGallery  - modern photo grid with filter tabs and a full-screen viewer
//   3. AdmissionPoster - the admission flyer next to key details
// Photos and video are set in src/config/images.js (files live in public/school and public/video).

const ALL = [
  ...images.school.map((p) => ({ ...p, group: 'School' })),
  ...images.classrooms.map((p) => ({ ...p, group: 'Classrooms' })),
]
const TABS = ['All', 'School', 'Classrooms']

// Which tiles are larger, so each tab fills the grid without gaps
function spanClass(i, n, tab) {
  if (tab === 'All') return i === 0 ? 'col-span-2 row-span-2' : i === n - 1 ? 'col-span-2' : ''
  if (tab === 'School') return i === 0 ? 'col-span-2' : ''
  return i === 0 || i >= 3 ? 'col-span-2' : ''
}

/* ---------- 1. Video tour ---------- */
// Plays automatically when the page opens (muted and looping, because browsers only
// allow autoplay without sound). Visitors can switch sound on, or pause it.
// It pauses while scrolled out of view and resumes when it comes back.
export function VideoTour() {
  const videoRef = useRef(null)
  const userPaused = useRef(false)
  const [paused, setPaused] = useState(true)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true // React does not always set the muted attribute; autoplay needs it
    v.play().catch(() => setPaused(true)) // blocked (e.g. data saver): the play button stays visible

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (v.paused && !userPaused.current) v.play().catch(() => {})
  }

  const btn = 'flex h-11 w-11 items-center justify-center rounded-full bg-blue-950/70 text-white backdrop-blur transition hover:bg-amber-400 hover:text-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400'

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 py-20 text-white">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle light title="Take a virtual tour" text={`See our campus and classrooms at ${site.name} in about a minute.`} />
        <Reveal>
          <div className="relative mx-auto overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl shadow-black/40 ring-4 ring-amber-400/20">
            <video
              ref={videoRef}
              className="aspect-video w-full object-cover"
              src={images.tourVideo}
              poster={images.tourPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
            >
              Your browser does not support the video tag.
            </video>

            {/* Tap anywhere on the video to pause or play */}
            <button type="button" onClick={togglePlay} aria-label={paused ? 'Play school video' : 'Pause school video'} className="absolute inset-0 cursor-pointer">
              {paused && (
                <span className="absolute inset-0 flex items-center justify-center bg-blue-950/30">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-blue-950 shadow-xl sm:h-24 sm:w-24">
                    <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 sm:h-10 sm:w-10" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              )}
            </button>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-blue-950/80 to-transparent p-4 sm:p-5">
              <span className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">School tour</span>
              <div className="pointer-events-auto flex items-center gap-2">
                <button type="button" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className={btn}>
                  {muted ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="m22 9-6 6M16 9l6 6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
          {muted && <p className="mt-3 text-center text-sm text-blue-200">Video starts without sound. Tap the speaker icon to listen.</p>}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- 2. Photo gallery ---------- */
export function CampusGallery() {
  const [tab, setTab] = useState('All')
  const [active, setActive] = useState(null)
  const items = tab === 'All' ? ALL : ALL.filter((p) => p.group === tab)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % items.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, items.length])

  const current = active !== null ? items[active] : null

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionTitle title="Our campus & classrooms" text="Real moments from our school building and learning spaces." />

      <div className="mb-8 flex justify-center gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
              tab === t ? 'bg-blue-900 text-white shadow-lg' : 'bg-slate-100 text-blue-950 hover:bg-amber-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[230px] md:grid-cols-4 md:gap-4">
        {items.map((p, i) => (
          <Reveal key={p.src} delay={(i % 4) * 80} className={`h-full ${spanClass(i, items.length, tab)}`}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-slate-200 text-left shadow-md transition-shadow duration-300 hover:shadow-2xl"
              style={{ height: '100%' }}
            >
              <img
                src={p.src}
                alt={`${p.label} - ${site.name}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/0 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute left-3 top-3 rounded-full bg-blue-950/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{p.group}</span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-base font-bold text-white sm:text-lg">{p.label}</span>
                <span className="mt-0.5 hidden text-xs text-blue-100 sm:block">{p.text}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link to="/gallery" className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800">
          View full gallery <Icon name="arrow" className="h-5 w-5" />
        </Link>
      </div>

      {current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <button type="button" aria-label="Close" onClick={() => setActive(null)} className="absolute right-4 top-4 rounded-full bg-white/15 px-4 py-2 text-xl font-bold text-white hover:bg-white/30">
            ✕
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); setActive((a) => (a - 1 + items.length) % items.length) }}
            className="absolute left-3 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/30"
          >
            ‹
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.label} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-white">
              <span className="font-semibold">{current.label}</span>
              <span className="text-blue-200"> · {current.text}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); setActive((a) => (a + 1) % items.length) }}
            className="absolute right-3 rounded-full bg-white/15 px-4 py-3 text-2xl text-white hover:bg-white/30"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

/* ---------- 3. Admission poster ---------- */
export function AdmissionPoster() {
  const points = ['ICSE & CBSE board based curriculum', 'Smart classrooms and digital learning', 'Hostel facility available', 'Daily happiness class: yoga, meditation & morality']
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-3 rotate-2 rounded-3xl bg-amber-400/40" />
            <img src={images.admissionFlyer} alt={`${site.name} admission open poster`} loading="lazy" className="relative w-full rounded-2xl shadow-2xl" />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-600">Admission open · {site.session}</p>
          <h2 className="text-3xl font-bold text-blue-950 sm:text-4xl">Play Group to Class 12</h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-amber-400" />
          <p className="mt-5 text-slate-600">ICSE board from Play Group to Class 8 and CBSE board for Class 9 to 12, with Olympiad, NTSE, Pre-JEE and Pre-Medical preparation.</p>
          <ul className="mt-6 space-y-3">
            {points.map((t) => (
              <li key={t} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-blue-950">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/admissions" className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800">
              Apply now <Icon name="arrow" className="h-5 w-5" />
            </Link>
            <a href={images.admissionFlyer} download className="inline-flex items-center rounded-md border border-blue-900 px-6 py-3 font-semibold text-blue-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50">
              Download poster
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
