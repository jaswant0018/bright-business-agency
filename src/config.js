
// Bright Business Agency - Business Configuration

export const BUSINESS = {
  name: "Bright Business Agency",
  shortName: "Bright Business",

  // Contact Details
  email: "jaswant00189@gmail.com",
  phoneDisplay: "+91 73070 18968",
  phoneLink: "+917307018968",
  whatsappNumber: "917307018968",

  // Business Address
  address: "SCO 272, Market, Sector 20, Panchkula, Haryana 134117",
  location: "Panchkula, Chandigarh, Mohali & Zirakpur",

  // Google Maps
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=SCO+272+Market+Sector+20+Panchkula+Haryana+134117",

  // WhatsApp Message
  whatsappMessage:
    "Hi Bright Business Agency, I would like to discuss a website for my business."
};

// WhatsApp Click-to-Chat URL
export const whatsappUrl = () => {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS.whatsappMessage
  )}`;
};

// Phone Call URL
export const phoneUrl = () => {
  return `tel:${BUSINESS.phoneLink}`;
};

// Email URL
export const emailUrl = () => {
  return `mailto:${BUSINESS.email}`;
};