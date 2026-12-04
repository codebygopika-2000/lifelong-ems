import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Info, Phone, Send } from 'lucide-react'
import { AMBULANCE_TYPES, PHONES, PRIMARY_PHONE, WHATSAPP_DISPLAY, telLink, waLink } from '../data/site'
import { Reveal, SectionHeading, WhatsAppIcon } from './ui'

const EMPTY = {
  name: '',
  phone: '',
  pickup: '',
  destination: '',
  type: '',
  date: '',
  time: '',
  notes: '',
}

const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter the patient or contact person name.'
  const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit mobile number.'
  if (v.pickup.trim().length < 2) e.pickup = 'Please enter the pickup location.'
  if (v.destination.trim().length < 2) e.destination = 'Please enter the destination.'
  if (!v.type) e.type = 'Please choose an ambulance type.'
  if (v.date && v.date < today()) e.date = 'Date cannot be in the past.'
  return e
}

function buildMessage(v) {
  const lines = [
    'Hello LIFE LONG Emergency Medical Service, I would like to enquire about an ambulance.',
    '',
    '*Ambulance Enquiry*',
    `• Name: ${v.name.trim()}`,
    `• Contact Number: ${v.phone.trim()}`,
    `• Pickup Location: ${v.pickup.trim()}`,
    `• Destination: ${v.destination.trim()}`,
    `• Ambulance Type: ${v.type}`,
    `• Date: ${v.date || 'Not specified'}`,
    `• Preferred Time: ${v.time || 'Not specified'}`,
  ]
  if (v.notes.trim()) lines.push(`• Additional Requirements: ${v.notes.trim()}`)
  lines.push('', 'Please contact me to confirm.')
  return lines.join('\n')
}

function Field({ label, id, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label} {required && <span className="text-emergency">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs font-semibold text-emergency"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Enquiry() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sentLink, setSentLink] = useState(null)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const inputProps = (k) => ({
    id: `enq-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': errors[k] ? `enq-${k}-error` : undefined,
    className: `field ${errors[k] ? 'field-error' : ''}`,
  })

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = document.getElementById(`enq-${Object.keys(found)[0]}`)
      first?.focus()
      return
    }
    const link = waLink(buildMessage(values))
    setSentLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="enquiry" className="section relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-emergency/10 blur-[100px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Enquiry / Booking"
          title={<>Book an <span className="text-emergency">ambulance</span></>}
          text="Fill in the details and we’ll prepare a WhatsApp message to our team. For a medical emergency, please call directly."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Patient / Contact Person Name" id="enq-name" error={errors.name} required>
                  <input {...inputProps('name')} autoComplete="name" placeholder="Full name" />
                </Field>
                <Field label="Contact Number" id="enq-phone" error={errors.phone} required>
                  <input {...inputProps('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" />
                </Field>
                <Field label="Pickup Location" id="enq-pickup" error={errors.pickup} required>
                  <input {...inputProps('pickup')} placeholder="e.g. Parippally" />
                </Field>
                <Field label="Destination Location" id="enq-destination" error={errors.destination} required>
                  <input {...inputProps('destination')} placeholder="e.g. Hospital name, city" />
                </Field>
                <Field label="Ambulance Type Required" id="enq-type" error={errors.type} required>
                  <select {...inputProps('type')}>
                    <option value="">Select ambulance type</option>
                    {AMBULANCE_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Date" id="enq-date" error={errors.date}>
                    <input {...inputProps('date')} type="date" min={today()} />
                  </Field>
                  <Field label="Preferred Time" id="enq-time" error={errors.time}>
                    <input {...inputProps('time')} type="time" />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Additional Requirements" id="enq-notes" error={errors.notes}>
                    <textarea
                      {...inputProps('notes')}
                      rows={4}
                      placeholder="e.g. oxygen required, patient condition, wheelchair, number of attendants…"
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button type="submit" className="btn-wa w-full !py-4 text-base sm:w-auto">
                  <Send className="h-5 w-5" /> Submit Enquiry
                </button>
                <p className="flex items-start gap-2 text-sm text-slate-500">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  Opens WhatsApp with your details pre-filled. Fields marked * are required.
                </p>
              </div>

              <AnimatePresence>
                {sentLink && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"
                    role="status"
                  >
                    <p className="flex items-center gap-2 font-bold">
                      <AlertTriangle className="h-4 w-4" /> One more step: your enquiry is not sent yet.
                    </p>
                    <p className="mt-2">
                      WhatsApp has opened with your enquiry details. Please press <strong>Send</strong> in WhatsApp to
                      deliver it to LIFE LONG (WhatsApp {WHATSAPP_DISPLAY}). Our team will reply to confirm availability. This
                      is not a confirmed booking until we respond.
                    </p>
                    <p className="mt-3 flex flex-wrap gap-3">
                      <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-bold text-whatsapp-dark underline">
                        WhatsApp didn’t open? Tap here
                      </a>
                      <span className="text-amber-700">·</span>
                      <a href={telLink(PRIMARY_PHONE.raw)} className="font-bold underline">
                        Or call {PRIMARY_PHONE.display}
                      </a>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* Quick enquiry side panel */}
          <Reveal delay={0.15} className="space-y-5">
            <div className="rounded-3xl bg-emergency p-7 text-white shadow-glow">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Emergency?</p>
              <h3 className="mt-2 text-2xl font-extrabold text-white">Don’t wait. Call now.</h3>
              <p className="mt-2 text-sm text-white/85">Calling is the fastest way to reach us, 24 hours a day.</p>
              <div className="mt-5 space-y-2.5">
                {PHONES.map((p) => (
                  <a
                    key={p.raw}
                    href={telLink(p.raw)}
                    className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 font-bold transition hover:bg-white hover:text-emergency"
                  >
                    <Phone className="h-4 w-4" /> {p.display}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
              <h3 className="text-lg font-extrabold">Quick WhatsApp enquiry</h3>
              <p className="mt-2 text-sm text-slate-600">Prefer to chat? Send us a message and we’ll get back to you.</p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa mt-5 w-full">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
