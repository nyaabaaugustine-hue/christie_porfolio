// Central place for site-wide links.

// Booking page link (Cal.com, Calendly or similar), e.g. "https://cal.com/christiana".
// Put the real link here to turn "Schedule Call" into a booking button.
export const BOOKING_URL = "";

// Used when no booking link is set: opens Gmail with a ready request for a call.
export const CALL_REQUEST_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=christie%40smic360.com&su=Request%20a%20call%20with%20Christiana";

export const hasBookingLink = BOOKING_URL.length > 0;
export const scheduleCallUrl = hasBookingLink ? BOOKING_URL : CALL_REQUEST_URL;

// Formspree endpoint for the contact form.
// Paste the form endpoint from your Formspree dashboard, for example:
//   https://formspree.io/f/abcdwxyz
// You can also set VITE_FORMSPREE_ENDPOINT in the build environment.
const PLACEHOLDER_ID = "REPLACE_WITH_FORM_ID";

// Live Formspree form for the contact page.
export const FORMSPREE_ENDPOINT =
  (import.meta.env.VITE_FORMSPREE_ENDPOINT || "").trim() ||
  "https://formspree.io/f/meedzngr";

export const hasFormspreeEndpoint = !FORMSPREE_ENDPOINT.includes(PLACEHOLDER_ID);
