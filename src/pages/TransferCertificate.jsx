import React from 'react'
import { site } from '../config/siteConfig'
import { Icon } from '../components/Icon'
import logo from '../assets/logo.jpg'

// Printable Transfer Certificate form: opens as a clean page; use Print > Save as PDF.
const ITEMS = [
  'Name of the Student',
  "Father's Name",
  "Mother's Name",
  { label: 'Date of Birth (as per School Record)', date: true },
  'Nationality',
  'Category (Optional)',
  { label: 'Date of Admission to the School', date: true },
  'Class in which the student last studied',
  'Last Examination Passed',
  'Whether the student is qualified for promotion to the next class',
  'Class to which the student was promoted (if applicable)',
  'Subjects Studied',
  'Total Working Days',
  'Total Attendance',
  'Whether all dues have been paid',
  'Conduct and Character',
  'Reason for Leaving the School',
  { label: 'Date of Issue of the Certificate', date: true },
  'Any Other Remarks',
]

const Line = ({ className = '' }) => <span className={`h-5 border-b border-slate-500 ${className}`} />

const DateBlank = () => (
  <span className="flex items-end gap-1 text-slate-700">
    <Line className="w-10" /> / <Line className="w-10" /> / <Line className="w-16" />
  </span>
)

export default function TransferCertificate() {
  return (
    <div className="bg-slate-100 py-8 print:bg-white print:py-0">
      <div className="mx-auto mb-4 flex max-w-3xl items-center justify-between gap-4 px-4 print:hidden">
        <p className="text-sm text-slate-600">Click Print, then choose “Save as PDF” to download.</p>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800">
          <Icon name="printer" className="h-5 w-5" /> Print / Save as PDF
        </button>
      </div>

      <div className="mx-auto max-w-3xl bg-white p-8 shadow print:max-w-none print:p-0 print:shadow-none">
        <header className="flex items-center gap-4 border-b-2 border-blue-950 pb-4">
          <img src={logo} alt="" className="h-16 w-16 object-contain" />
          <div className="flex-1 text-center">
            <h1 className="text-2xl font-extrabold uppercase text-blue-950">{site.name}</h1>
            <p className="text-sm text-slate-600">{site.address}</p>
            <p className="text-sm text-slate-600">{site.email}</p>
          </div>
          <div className="w-16" />
        </header>

        <h2 className="mt-5 text-center text-xl font-bold uppercase tracking-wide text-blue-950 underline underline-offset-4">Transfer Certificate</h2>

        <div className="mt-5 grid gap-x-8 text-sm text-slate-700 sm:grid-cols-2">
          <div className="flex items-end gap-2 py-1.5"><span className="shrink-0">Admission No.</span><Line className="flex-1" /></div>
          <div className="flex items-end gap-2 py-1.5"><span className="shrink-0">Transfer Certificate No.</span><Line className="flex-1" /></div>
          <div className="flex items-end gap-2 py-1.5"><span className="shrink-0">Date:</span><DateBlank /></div>
        </div>

        <h3 className="mt-4 bg-blue-950 px-3 py-1.5 text-sm font-bold uppercase tracking-wide text-white print:bg-slate-200 print:text-black">Student details</h3>
        <ol className="mt-1">
          {ITEMS.map((it, i) => {
            const label = typeof it === 'string' ? it : it.label
            return (
              <li key={label} className="flex items-end gap-2 py-[7px] text-sm text-slate-700 break-inside-avoid">
                <span className="shrink-0 font-semibold">{i + 1}.</span>
                <span className="shrink-0">{label}:</span>
                {typeof it === 'object' && it.date ? <DateBlank /> : <Line className="flex-1" />}
              </li>
            )
          })}
        </ol>

        <div className="mt-14 flex justify-between text-sm font-semibold text-slate-700 break-inside-avoid">
          {['Office In-Charge', 'Checked By', 'Principal'].map((t) => (
            <span key={t} className="w-40 border-t border-slate-500 pt-1 text-center">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
