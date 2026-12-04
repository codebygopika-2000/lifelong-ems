// Single source of truth for business details. Edit here and the whole site updates.

export const BUSINESS = {
  name: 'LIFE LONG',
  fullName: 'LIFE LONG Emergency Medical Service',
  tagline: 'OUR PROMISES NEVER ENDS...',
  address: 'MCH, Parippally, Kollam, Kerala, India',
  addressShort: 'MCH, Parippally, Kollam',
  instagramHandle: '@lifelong_emergency__',
  instagramUrl: 'https://www.instagram.com/lifelong_emergency__/',
  // Map search for the location shown on the business card (no invented coordinates).
  mapsQuery: 'Medical College Hospital, Parippally, Kollam, Kerala',
}

// Primary call number first: used by the main CALL NOW buttons.
export const PHONES = [
  { display: '85474 86300', raw: '8547486300', label: 'Primary · Emergency Calls', primary: true },
  { display: '73562 41223', raw: '7356241223', label: 'Calls & WhatsApp' },
  { display: '90723 41710', raw: '9072341710', label: 'Emergency Line' },
]

export const PRIMARY_PHONE = PHONES[0]

// WhatsApp enquiries go to 7356241223.
export const WHATSAPP_NUMBER = '917356241223'
export const WHATSAPP_DISPLAY = '73562 41223'

export const telLink = (raw) => `tel:${raw}`

export const DEFAULT_WA_MESSAGE =
  'Hello LIFE LONG Emergency Medical Service, I would like to enquire about ambulance services. Please contact me.'

export const waLink = (message = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const serviceWaMessage = (service) =>
  `Hello LIFE LONG Emergency Medical Service, I would like to enquire about your ${service} service. Please contact me.`

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapsQuery)}&output=embed`
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS.mapsQuery)}`

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'ambulances', label: 'Our Ambulances' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'enquiry', label: 'Enquiry' },
]

// Descriptions stay factual: they describe the type of transport, without
// claiming specific equipment beyond what the business card states.
export const SERVICES = [
  {
    key: 'icu',
    title: 'ICU Ambulance',
    icon: 'HeartPulse',
    text: 'Ambulance transport for critically ill patients who need intensive-care level support while moving between hospitals or to a care facility.',
  },
  {
    key: 'nicu',
    title: 'NICU Ambulance',
    icon: 'Baby',
    text: 'Dedicated transport for newborns who need neonatal care, handled with the extra attention the smallest patients deserve.',
  },
  {
    key: 'picu',
    title: 'PICU Ambulance',
    icon: 'Smile',
    text: 'Transport for infants and children who need paediatric critical-care support during a transfer.',
  },
  {
    key: 'normal',
    title: 'Normal Ambulance',
    icon: 'Ambulance',
    text: 'Everyday patient transport for hospital visits, admissions, discharges and non-critical transfers.',
  },
  {
    key: 'basic',
    title: 'Basic Ambulance',
    icon: 'Cross',
    text: 'Basic ambulance service for patients who need safe, supervised transport without critical-care support.',
  },
  {
    key: 'ac',
    title: 'AC Ambulance',
    icon: 'Snowflake',
    text: 'Air-conditioned ambulances for a more comfortable journey, especially over longer distances and in hot weather.',
  },
  {
    key: 'nonac',
    title: 'Non-AC Ambulance',
    icon: 'Wind',
    text: 'Reliable non-air-conditioned ambulances for local and short-distance patient transport.',
  },
  {
    key: 'interstate',
    title: 'Interstate Emergency Transportation',
    icon: 'Route',
    text: 'Long-distance patient transport across state borders, planned with you from pickup to destination.',
  },
  {
    key: 'mortuary',
    title: 'Mobile Mortuary Service',
    icon: 'Flower2',
    text: 'Respectful mobile mortuary service to support families with dignity during difficult times.',
  },
  {
    key: 'team',
    title: 'Expert Medical Team',
    icon: 'Stethoscope',
    text: 'Our medical team accompanies patients to provide care and support during the journey.',
  },
  {
    key: 'oxygen',
    title: 'Oxygen Available',
    icon: 'Wind',
    text: 'Oxygen is available in our ambulances. Let us know the requirement when you call or enquire.',
    highlight: true,
  },
]

export const AMBULANCE_TYPES = [
  'ICU',
  'NICU',
  'PICU',
  'Normal Ambulance',
  'AC Ambulance',
  'Non-AC Ambulance',
  'Interstate Transportation',
  'Other',
]

export const WHY_US = [
  { icon: 'Clock', title: '24/7 Emergency Services', text: 'Day or night, weekends and holidays, our lines are open.' },
  { icon: 'Ambulance', title: 'Multiple Ambulance Options', text: 'ICU, NICU, PICU, AC, Non-AC and basic ambulances.' },
  { icon: 'HeartPulse', title: 'ICU, NICU & PICU Transport', text: 'Critical-care transport for adults, newborns and children.' },
  { icon: 'Wind', title: 'Oxygen Available', text: 'Oxygen available in our ambulances on request.' },
  { icon: 'Route', title: 'Interstate Transportation', text: 'Long-distance transfers beyond Kerala.' },
  { icon: 'Stethoscope', title: 'Expert Medical Team', text: 'Care and support from our medical team on the move.' },
  { icon: 'PhoneCall', title: 'Easy Phone & WhatsApp Contact', text: 'Three phone lines plus WhatsApp enquiries.' },
  { icon: 'MapPin', title: 'Based in Parippally, Kollam', text: 'Located at MCH, Parippally, serving nearby areas.' },
]

export const FAQS = [
  {
    q: 'How do I book an ambulance in an emergency?',
    a: 'Call us directly on 8547486300, 7356241223 or 9072341710. For an emergency, calling is the fastest way to reach us. For planned transfers you can also use the WhatsApp enquiry form on this page.',
  },
  {
    q: 'Are you available at night and on holidays?',
    a: 'Yes. LIFE LONG Emergency Medical Service operates 24/7, including nights, weekends and holidays.',
  },
  {
    q: 'What types of ambulances do you have?',
    a: 'We offer ICU, NICU, PICU, normal/basic, AC and Non-AC ambulances, along with interstate emergency transportation and a mobile mortuary service.',
  },
  {
    q: 'Do you provide oxygen in the ambulance?',
    a: 'Yes, oxygen is available. Please mention the requirement when you call or send your enquiry so we can prepare.',
  },
  {
    q: 'Can you transport patients to other states?',
    a: 'Yes, we provide interstate emergency transportation. Share the pickup and destination details and we will discuss the arrangements with you.',
  },
  {
    q: 'Is the enquiry form a confirmed booking?',
    a: 'No. The form prepares a WhatsApp message with your details. You need to press Send in WhatsApp, and our team will reply to confirm availability. For emergencies, please call.',
  },
  {
    q: 'What are your charges?',
    a: 'Charges depend on the ambulance type, distance and requirements. Please call or WhatsApp us with your trip details for a quote.',
  },
]
