/**
 * Personal Link Hub Configuration
 * Edit this file to customize your profile, social icons, and links.
 */
window.SITE_CONFIG = {
  // Page <title> shown in the browser tab
  pageTitle: "Nxmeharu — Personal Links",

  // Profile section
  profile: {
    name: "Nxmeharu",
    bio: "Welcome to my personal links!",
    avatarUrl: "./assets/avatar.jpg",
  },

  // Top social icon row (supports: tiktok, instagram, facebook, discord, twitter, youtube, github, email)
  socials: [
    {
      platform: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@haruchan_6485?lang=en",
    },
  ],

  // Main pill link buttons
  links: [
    {
      title: "Donate!!",
      subtitle: "hiwdo.com/nxmeharu",
      url: "https://hiwdo.com/nxmeharu",
      thumbnail:
        "data:image/svg+xml;utf8," +
        encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <rect width="100" height="100" fill="#fce7f3"/>
            <path d="M50 74S24 57 24 38a15 15 0 0 1 26-10.3A15 15 0 0 1 76 38c0 19-26 36-26 36z" fill="#f472b6"/>
          </svg>
        `),
    },
    {
      title: "TikTok",
      subtitle: "@haruchan_6485",
      url: "https://www.tiktok.com/@haruchan_6485?lang=en",
      thumbnail:
        "data:image/svg+xml;utf8," +
        encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <rect width="100" height="100" fill="#fdf2f8"/>
            <path d="M62 24v35a14 14 0 1 1-10-13.4V54a6 6 0 1 0 4 5.7V24h6c1.5 7 6.5 11.5 13 12.5v6.5c-5-.5-9.5-2.5-13-5.5z" fill="#ec4899"/>
          </svg>
        `),
    },
  ],
};
