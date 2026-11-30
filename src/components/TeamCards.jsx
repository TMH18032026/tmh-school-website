import React from 'react'
import { Reveal } from './ui'

// Shared photo cards for the school's leadership team.
// Used on the Home page, About School page and Management page.
// People and photos live in TEAM (src/data/aboutData.js).

const WIDTHS =
  'w-[calc(50%_-_0.5rem)] sm:w-[calc(33.333%_-_1rem)] lg:w-[calc(25%_-_1.125rem)]'

export function TeamCard({ m, dark = false }) {
  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl ${
        dark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white'
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-blue-900">
        <img
          src={m.photo}
          alt={`${m.name}, ${m.role}`}
          width="800"
          height="1000"
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-400 transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <div className="px-3 py-4 text-center sm:px-4">
        <h3 className={`text-base font-semibold leading-snug sm:text-lg ${dark ? 'text-white' : 'text-blue-950'}`}>{m.name}</h3>
        <p className={`mt-1 text-sm font-semibold ${dark ? 'text-amber-400' : 'text-amber-600'}`}>{m.role}</p>
      </div>
    </article>
  )
}

// A centred, wrapping grid of cards (4 + 3 on desktop, 3 + 3 + 1 on tablet, 2 per row on phones)
export function TeamGrid({ members, dark = false }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
      {members.map((m, i) => (
        <Reveal key={m.slug} delay={(i % 4) * 100} className={WIDTHS}>
          <TeamCard m={m} dark={dark} />
        </Reveal>
      ))}
    </div>
  )
}
