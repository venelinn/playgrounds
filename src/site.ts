// Site-wide settings: the address, analytics and Search Console. Everything else is per page.

export const SITE = {
  url: "https://playcss.netlify.app",
  name: "CSS Playgrounds",

  // Analytics: cookie-less, so no consent banner. Leave provider "" to have none.
  //   plausible: domain is the site as added in Plausible (usually the address without https://)
  //   umami:     websiteId from Umami's settings; src is its script (cloud or your own server)
  analytics: {
    provider: "umami",
    plausible: { domain: "playcss.netlify.app", src: "https://plausible.io/js/script.js" },
    umami: { websiteId: "d8385571-3ba6-4ccd-afae-99d6c8f1c569", src: "https://cloud.umami.is/script.js" },
  },

  // Google Search Console: the content="…" value of its google-site-verification meta tag
  googleSiteVerification: "JW8j7uHwb26sH3HapKlfJNXSu2kZ8y9V3tny4M_MM7Q",
};
