import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Loader2, Mail, MessageCircle } from 'lucide-react'
import brand, { emailLink, whatsappLink } from '../config/brand'
import { formatEnquiry, initialEnquiry, submitEnquiry, validateEnquiry } from '../utils/enquiry'
import { onProjectIntent } from '../utils/projectIntent'
import Reveal from '../components/Reveal'
import { useMagnetic } from '../hooks/useMagnetic'
import './Contact.css'

const FIELD_ORDER = ['name', 'email', 'phone', 'projectType', 'message']

function Field({ id, label, optional, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional && <span className="field__optional">Optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="field__error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initialEnquiry)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | email | error
  const formRef = useRef(null)
  const submitRef = useMagnetic(0.2)

  useEffect(
    () =>
      onProjectIntent((projectType) => {
        if (brand.projectTypes.includes(projectType)) {
          setValues((v) => ({ ...v, projectType }))
          setErrors((e) => ({ ...e, projectType: undefined }))
        }
      }),
    [],
  )

  const update = (name, value) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validateEnquiry(next))
  }

  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validateEnquiry(values))
  }

  const fieldProps = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: (e) => update(name, e.target.value),
    onBlur: () => blur(name),
    'aria-invalid': Boolean(touched[name] && errors[name]) || undefined,
    'aria-describedby': touched[name] && errors[name] ? `f-${name}-error` : undefined,
  })

  const visibleError = (name) => (touched[name] ? errors[name] : undefined)

  const validateAll = () => {
    const found = validateEnquiry(values)
    setErrors(found)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    const first = FIELD_ORDER.find((f) => found[f])
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus()
    return !first
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validateAll()) return
    setStatus('sending')
    try {
      const { mode } = await submitEnquiry(values)
      setStatus(mode === 'email' ? 'email' : 'sent')
      if (mode === 'sent') {
        setValues(initialEnquiry)
        setTouched({})
      }
    } catch {
      setStatus('error')
    }
  }

  const sendViaWhatsApp = () => {
    if (!validateAll()) return
    window.open(whatsappLink(formatEnquiry(values)), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal>
            <span className="eyebrow">Start a project</span>
          </Reveal>
          <Reveal as="h2" id="contact-title" className="h2 contact__title" delay={0.05}>
            Let’s build something <span className="serif">useful.</span>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Tell us about your business and what you have in mind. A rough idea is enough — we’ll help shape the rest.
          </Reveal>

          <Reveal className="contact__direct" delay={0.15}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="contact__channel">
              <span className="contact__channel-icon contact__channel-icon--wa">
                <MessageCircle size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="contact__channel-label">WhatsApp</span>
                <span className="contact__channel-value">{brand.contact.whatsappDisplay}</span>
              </span>
              <ArrowRight className="contact__channel-arrow" size={18} aria-hidden="true" />
            </a>
            <a href={emailLink()} className="contact__channel">
              <span className="contact__channel-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="contact__channel-label">Email</span>
                <span className="contact__channel-value">{brand.contact.email}</span>
              </span>
              <ArrowRight className="contact__channel-arrow" size={18} aria-hidden="true" />
            </a>
            <p className="contact__note">
              <span className="hero__pulse" aria-hidden="true" /> {brand.contact.responseNote}
            </p>
          </Reveal>
        </div>

        <Reveal className="contact__card" delay={0.1} amount={0.1}>
          <AnimatePresence mode="wait">
            {status === 'sent' || status === 'email' ? (
              <motion.div
                key="done"
                className="contact__done"
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <span className="contact__done-icon">
                  <Check size={26} aria-hidden="true" />
                </span>
                <h3 className="h3">{status === 'sent' ? 'Thank you — enquiry received.' : 'Almost there.'}</h3>
                <p className="muted">
                  {status === 'sent'
                    ? `We’ll get back to you shortly. ${brand.contact.responseNote}`
                    : 'Your email app should have opened with your enquiry filled in — just press send. If it didn’t, email us directly or message us on WhatsApp.'}
                </p>
                <button className="link-arrow" onClick={() => setStatus('idle')}>
                  {status === 'sent' ? 'Send another enquiry' : 'Back to the form'}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                className="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-describedby="form-required-note"
              >
                <p id="form-required-note" className="form__note">
                  Fields marked optional can be left empty.
                </p>
                <div className="form__row">
                  <Field id="f-name" label="Name" error={visibleError('name')}>
                    <input type="text" autoComplete="name" required {...fieldProps('name')} />
                  </Field>
                  <Field id="f-company" label="Business / Company" optional>
                    <input type="text" autoComplete="organization" {...fieldProps('company')} />
                  </Field>
                </div>
                <div className="form__row">
                  <Field id="f-email" label="Email" error={visibleError('email')}>
                    <input type="email" autoComplete="email" inputMode="email" required {...fieldProps('email')} />
                  </Field>
                  <Field id="f-phone" label="Phone / WhatsApp" optional error={visibleError('phone')}>
                    <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps('phone')} />
                  </Field>
                </div>

                <Field id="f-projectType" label="Project type" error={visibleError('projectType')}>
                  <div className="select">
                    <select required {...fieldProps('projectType')}>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {brand.projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>

                <fieldset className="field budget">
                  <legend className="field__label">
                    Budget range <span className="field__optional">Optional</span>
                  </legend>
                  <div className="budget__options">
                    {brand.budgetRanges.map((b) => (
                      <label key={b} className={`budget__option ${values.budget === b ? 'is-on' : ''}`}>
                        <input
                          type="radio"
                          name="budget"
                          value={b}
                          checked={values.budget === b}
                          onChange={() => update('budget', b)}
                        />
                        {b}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field id="f-message" label="Project description" error={visibleError('message')}>
                  <textarea
                    rows={5}
                    required
                    placeholder="What do you need, and what would success look like?"
                    {...fieldProps('message')}
                  />
                </Field>

                {/* Honeypot for bots — hidden from people and assistive tech */}
                <div className="form__hp" aria-hidden="true">
                  <label htmlFor="f-website">Website</label>
                  <input id="f-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
                </div>

                {status === 'error' && (
                  <p className="form__error" role="alert">
                    Something went wrong sending your enquiry. Please try again, or reach us on WhatsApp or email.
                  </p>
                )}

                <div className="form__actions">
                  <button ref={submitRef} type="submit" className="btn btn--primary" disabled={status === 'sending'} data-cursor="hover">
                    <span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
                    {status === 'sending' ? <Loader2 className="spin" aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={sendViaWhatsApp} data-cursor="hover">
                    <span>Send via WhatsApp</span>
                    <MessageCircle aria-hidden="true" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
