/**
 * Enquiry form validation + submission.
 *
 * Integration point: set `brand.form.endpoint` in src/config/brand.js.
 *   - Formspree: 'https://formspree.io/f/<id>' works as-is (JSON POST).
 *   - Resend / custom API: point at your own serverless function that
 *     accepts the JSON payload below and sends the email server-side.
 *     (Never call Resend directly from the browser — it would expose your API key.)
 *
 * With no endpoint configured, the enquiry is composed into a pre-filled
 * email so nothing is silently lost and no fake backend is involved.
 */
import brand, { emailLink } from '../config/brand'

export const initialEnquiry = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  message: '',
  website: '', // honeypot — must stay empty
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/

export function validateEnquiry(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone or WhatsApp number.'
  if (!values.projectType) errors.projectType = 'Please choose a project type.'
  if (values.message.trim().length < 20)
    errors.message = 'Tell us a little more — at least 20 characters.'
  return errors
}

export function formatEnquiry(values) {
  const details = [
    `Name: ${values.name}`,
    values.company && `Business / Company: ${values.company}`,
    `Email: ${values.email}`,
    values.phone && `Phone / WhatsApp: ${values.phone}`,
    `Project type: ${values.projectType}`,
    values.budget && `Budget range: ${values.budget}`,
  ].filter(Boolean)
  return `${details.join('\n')}\n\n${values.message}`
}

/**
 * @returns {Promise<{ mode: 'sent' | 'email' }>}
 */
export async function submitEnquiry(values) {
  if (values.website) return { mode: 'sent' } // bot — pretend success, send nothing

  const { endpoint } = brand.form
  if (!endpoint) {
    window.location.href = emailLink(
      `Project enquiry — ${values.projectType} — ${values.name}`,
      formatEnquiry(values),
    )
    return { mode: 'email' }
  }

  const payload = { ...values }
  delete payload.website
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, _subject: `New ${brand.name} enquiry — ${values.projectType}` }),
  })
  if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`)
  return { mode: 'sent' }
}
