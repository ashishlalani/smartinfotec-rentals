// Site settings. Edit these, then save the file on GitHub; the page picks them up on the next load.
window.RENTAL_CONFIG = {
  // Address of the booking backend (the Cloudflare Worker). Filled in after the Worker is created.
  apiBase: "https://smartinfotec-rentals.ashishlalani.workers.dev",

  business: "SmartInfoTec Rentals",
  car: "2020 BMW Z4",
  tagline: "Top-down driving around Atlanta. Book online, pick up in Lawrenceville.",
  pickup: "Lawrenceville, GA",
  dayRate: 250,          // display only; the backend's DAY_RATE_CENTS decides what is charged
  milesPerDay: 100,
  extraMileFee: "",      // e.g. "$0.75 per mile over the limit"; leave "" to hide
  minAge: 25,
  contactEmail: "",      // shown in the footer if filled in
  contactPhone: "",

  // Photos: upload files into the photos/ folder on GitHub and list them here, e.g. ["photos/front.jpg", "photos/interior.jpg"]
  photos: ["photos/z4-front.jpg"],

  // Edit to match your car exactly
  features: ["Convertible roadster", "2 seats", "Automatic", "Premium fuel"],
};
