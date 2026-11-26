// Event details that are not final yet. Edit the values here and every
// place on the page that shows them updates. Leave a value as null to show
// the fallback text ("to be announced").
export const EVENT = {
  // Shown as written, e.g. "Saturday 19 December 2026"
  date: 'Saturday 19 December 2026',
  // e.g. "11:00 to 19:00"
  hours: 'from 11:00',
  venue: 'Mövenpick Hotel Kigali',
  address: "KG 7 Ave, Boulevard de l'Umuganda, Kigali",
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=M%C3%B6venpick+Hotel+Kigali',

  // Ticket prices as text, e.g. "RWF 25,000"
  prices: {
    classic: null,
    premium: null,
    familyBundle: null, // 2 adults + 2 kids early-bird bundle
  },

  // Where the "Book tickets" buttons go. A full URL (ticketing page,
  // Google Form...) or null to fall back to WhatsApp.
  bookingUrl: null,

  // International format without "+" or spaces, e.g. "250788000000"
  whatsapp: '250784083261',
  email: 'info@ikazepco.com',
  phone: '+250 784 083 261',
  website: 'https://www.ikazepco.com',
  instagram: null, // handle without @
};

export const TBA = 'To be announced';
