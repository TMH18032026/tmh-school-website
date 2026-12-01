import { site } from '../config/siteConfig'

// Every form on the website sends through sendEnquiry(fields, subject).
// It runs fully in the browser (no server of your own) and uses two FREE services:
//
//   EMAIL     EmailJS (https://www.emailjs.com) sends the email through your Gmail account
//             to EVERY address in VITE_NOTIFY_EMAILS.
//   WHATSAPP  Green API (https://green-api.com, free Developer plan) sends a WhatsApp message
//             from the school's own WhatsApp number to EVERY chat in VITE_WHATSAPP_RECIPIENTS.
//             Tip: the free plan allows 3 chats, so put all admins in ONE WhatsApp group and
//             use that group's id as a single recipient.
//
// Both channels are sent at the same time. The form counts as sent when at least one
// message goes out. If EmailJS and Green API are not set up in .env yet, it falls back to
// a plain email through FormSubmit (VITE_QUERY_EMAIL) so the forms never stop working.

const COOLDOWN_MS = 15000 // stops a visitor (or a bot) from firing forms back to back

const whenIST = () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
const escapeHtml = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function emailText(fields, subject) {
  return [subject, '', ...Object.entries(fields).map(([k, v]) => `${k}: ${v}`), '', `Received: ${whenIST()} (IST) from ${site.fullName} website`].join('\n')
}

function emailHtml(fields, subject) {
  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0">${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')
  return `<div style="font-family:Arial,sans-serif;color:#0f172a"><h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2><table style="border-collapse:collapse;font-size:14px">${rows}</table><p style="color:#64748b;font-size:12px">Received ${escapeHtml(whenIST())} (IST) from ${escapeHtml(site.fullName)} website</p></div>`
}

function whatsappText(fields, subject) {
  return [`*${subject}*`, `_${site.fullName}_`, '', ...Object.entries(fields).map(([k, v]) => `*${k}:* ${v}`), '', `_${whenIST()} IST_`].join('\n').slice(0, 1500)
}

// ---- EMAIL: EmailJS -> Gmail (one email per address in VITE_NOTIFY_EMAILS) ----
async function sendEmails(fields, subject) {
  const n = site.notify
  const message = emailText(fields, subject)
  const message_html = emailHtml(fields, subject)
  const results = await Promise.allSettled(
    n.emails.map(async (to) => {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: n.emailjsServiceId,
          template_id: n.emailjsTemplateId,
          user_id: n.emailjsPublicKey,
          template_params: { to_email: to, subject, message, message_html, reply_to: fields.Email || to, school_name: site.fullName },
        }),
      })
      if (!res.ok) throw new Error(`EmailJS ${res.status} ${(await res.text().catch(() => '')).slice(0, 120)}`)
    })
  )
  results.forEach((r) => r.status === 'rejected' && console.warn('[email]', r.reason?.message || r.reason))
  return results.filter((r) => r.status === 'fulfilled').length
}

// ---- WHATSAPP: Green API (one message per chat in VITE_WHATSAPP_RECIPIENTS) ----
async function sendWhatsApps(fields, subject) {
  const w = site.notify.whatsapp
  const url = `${w.apiUrl}/waInstance${w.idInstance}/sendMessage/${w.token}`
  const message = whatsappText(fields, subject)
  const results = await Promise.allSettled(
    w.chats.map(async (chatId) => {
      try {
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chatId, message }) })
        if (!res.ok) throw new Error(`Green API ${res.status} ${(await res.text().catch(() => '')).slice(0, 120)}`)
      } catch (err) {
        if (!(err instanceof TypeError)) throw err
        // Browser blocked reading the reply (CORS). Send once more as a simple request; the reply cannot be read.
        await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ chatId, message }) })
      }
    })
  )
  results.forEach((r) => r.status === 'rejected' && console.warn('[whatsapp]', r.reason?.message || r.reason))
  return results.filter((r) => r.status === 'fulfilled').length
}

// ---- Fallback when EmailJS / Green API are not configured yet ----
async function viaFormSubmit(fields, subject) {
  const [primary, ...others] = site.notify.emails
  if (!primary) throw new Error('Messages are not set up. Add the email and WhatsApp keys in the .env file.')
  let response
  try {
    response = await fetch(`https://formsubmit.co/ajax/${primary}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...fields,
        ...(fields.Email ? { _replyto: fields.Email } : {}),
        ...(others.length ? { _cc: others.join(',') } : {}),
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
      }),
    })
  } catch {
    throw new Error('No internet connection. Please check and try again.')
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.success === false || data.success === 'false') throw new Error(data.message || 'Could not send your message. Please try again or call us.')
  return data
}

export async function sendEnquiry(fields, subject) {
  const n = site.notify
  const emailOn = Boolean(n.emailjsServiceId && n.emailjsTemplateId && n.emailjsPublicKey && n.emails.length)
  const waOn = Boolean(n.whatsapp.idInstance && n.whatsapp.token && n.whatsapp.chats.length)
  if (!emailOn && !waOn) return viaFormSubmit(fields, subject)

  try {
    const last = Number(localStorage.getItem('tmh_last_enquiry') || 0)
    if (Date.now() - last < COOLDOWN_MS) throw new Error('Please wait a few seconds before sending another message.')
  } catch (e) {
    if (e.message.startsWith('Please wait')) throw e
  }

  const [mail, wa] = await Promise.all([emailOn ? sendEmails(fields, subject) : 0, waOn ? sendWhatsApps(fields, subject) : 0])
  if (!mail && !wa) throw new Error('Could not send your message. Please check your internet and try again, or call us.')
  try {
    localStorage.setItem('tmh_last_enquiry', String(Date.now()))
  } catch {}
  return { email: mail, whatsapp: wa }
}
