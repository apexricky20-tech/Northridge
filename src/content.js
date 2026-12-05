// ALL copy lives here. Items marked TODO_CONFIRM are unverified: confirm with Isaac.
export default {
  SITE_URL: "https://northridge-guesthouse.pages.dev", // TODO: real domain
  name: "Northridge Guest House Kimana",
  phone: "254720366779", phoneShow: "+254 720 366 779", // TODO_CONFIRM (also listed: 0794 512 743)
  address: "Choma Zone, Sabasaba area, Kimana–Loitoktok Road, Kimana, Kajiado County, Kenya",
  rating: "4.8", checkIn: "15:00", checkOut: "12:00",
  mapsQuery: "Northridge Guest House Kimana",
  hero: { eyebrow: "Kimana · Gateway to Amboseli", h: ["Where Kilimanjaro", "watches you eat."], sub: "Stay in Kimana, wake to mountain views, end the day by the fire." },
  verified: ["Mountain views", "Garden & terrace", "Free private parking", "Free WiFi", "On-site bar"], // as reported by listings
  TODO_CONFIRM: {
    chomaOwnVenue: "Is Choma Zone Isaac's own venue or a neighbour's?",
    ownRestaurant: "Does Northridge have its own restaurant? (one listing says no)",
    rooms: "Room types, count (~5 reported) and nightly rates",
    hours: "Opening hours for bar and Choma Zone",
    whatsapp: "Exact WhatsApp number (+254 720 366 779 vs 0794 512 743)",
    amboseli: "Exact distance to Amboseli (listings say ~40 km)"
  },
  rooms: [ // TODO_CONFIRM names/types. Prices intentionally absent.
    { id: "room-1", name: "Guest Room (type to confirm)", blurb: "Quiet room with mountain-view surroundings.", tags: ["WiFi", "Parking", "Mountain view"] },
    { id: "room-2", name: "Guest Room with Terrace (to confirm)", blurb: "Step out to the terrace or garden.", tags: ["WiFi", "Parking", "Terrace"] },
    { id: "room-3", name: "Family Room (to confirm)", blurb: "Space for the whole group.", tags: ["WiFi", "Parking", "Garden"] }
  ],
  menu: [ // TODO_CONFIRM: placeholders only, no real menu or prices
    { n: "Nyama choma", d: "Grilled over open coals. Ask what's on today." },
    { n: "Sides & accompaniments", d: "Confirm with the kitchen." },
    { n: "Drinks", d: "Available at the on-site bar." }
  ],
  hours: "Opening hours: ask on WhatsApp", // TODO_CONFIRM
  gallery: ["exterior", "signage", "room-1", "terrace", "choma-grill", "butchery", "lounge", "grounds", "structure"],
  area: ["Amboseli National Park is reported at roughly 40 km from Kimana (confirm).", "Kimana sits on the Kimana–Loitoktok Road.", "Ask us on WhatsApp for transfers and park-entry tips."]
};
