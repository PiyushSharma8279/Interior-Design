// Central place for all business/brand info used across the site.
// Update the values below and every page (header, footer, contact, WhatsApp button) updates with it.

const siteConfig = {
  businessName: "Homespace Interiors & Designs",
  shortName: "Homespace",
  tagline: "Interiors | Exteriors | Commercial | Architecture | Landscaping | Constructions | Renovation | Fabrication | 3D Design",

  // Contact
  phoneDisplay: "+91 84455 61749",
  phoneRaw: "+918445561749", // for tel: links
  whatsappNumber: "918445561749", // digits only, with country code, for wa.me links
  whatsappDefaultMessage:
    "Hi Homespace Interiors & Designs, I'm interested in an interior design consultation. Could you share more details?",
  email: "info@homespaceinterior.in", // TODO: confirm/replace with your exact business email
  address: {
    line1: "Hyderabad, Telangana", // TODO: add your exact street address / office location
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
  },
  hours: "Mon – Sat / 10:00 AM – 7:00 PM",

  // Web / social
  website: "https://www.homespaceinterior.in",
  instagram: "https://www.instagram.com/homespace_interiors_designs/",
  facebook: "", // TODO: add if available
  youtube: "", // TODO: add if available

  // Derived helpers
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      this.whatsappDefaultMessage
    )}`;
  },
  get telLink() {
    return `tel:${this.phoneRaw}`;
  },
  get mailLink() {
    return `mailto:${this.email}`;
  },
};

export default siteConfig;
