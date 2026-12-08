/* ==========================================================================
   SKM Studios — product catalogue
   --------------------------------------------------------------------------
   This file is the single place to add a product. The grid on the home page
   renders itself from this list, so a new app needs no HTML changes.

   Add an object to SKM_PRODUCTS:

     {
       id:        "my-app",                 // unique, used for anchors/keys
       name:      "My App",                 // product name
       suffix:    "What it does",           // optional, shown small
       status:    "live" | "soon",          // live = shipping, soon = in progress
       statusLabel: "Out now",              // badge text
       category:  "Coastal",                // small label above the name
       description: "One or two sentences.",
       meta:      ["Free to start", "Android"],   // chips on the card
       motif:     "tide" | "contour" | "moon" | "grid", // card artwork
       icon:      "assets/img/app-icon-128.webp",       // optional
       links:     { primary: "https://…", appStore: "https://apps.apple.com/…" }, // store URLs
       page:      "shore-guide/",           // optional product page, links the card
       featured:  true,                     // one featured product, large card
       workingTitle: true                   // optional, hides store meta
     }

   `featured: false` products fill the smaller grid below. To promote a
   second real app later, flip its status to "live", give it an icon and a
   store link, and everything else follows.
   ========================================================================== */

window.SKM_PRODUCTS = [
  {
    id: "shore-guide",
    name: "Shore Guide",
    suffix: "Tides & Fishing",
    status: "live",
    statusLabel: "Out now",
    category: "Coastal",
    description:
      "Tide, Sun and Moon for 55,000 beaches, with the hours worth going — and a plain-language reason behind every score. On iPhone, iPad and Android.",
    meta: ["iPhone & iPad", "Android", "Free to start", "Works offline"],
    motif: "tide",
    icon: "assets/img/app-icon-128.webp",
    image: "assets/img/device-tide.webp",
    page: "shore-guide/",
    links: {
      primary:
        "https://play.google.com/store/apps/details?id=com.shoreguide.app",
      appStore: "https://apps.apple.com/app/id6833820014",
    },
    featured: true,
  },
  {
    id: "project-02",
    name: "Project 02",
    workingTitle: true,
    status: "soon",
    statusLabel: "In development",
    category: "Coastal tool",
    description:
      "A second app for the coast, built on the same offline-first core. It gets a name when it earns one.",
    meta: ["In development"],
    motif: "contour",
    links: {
      primary:
        "mailto:kuanmeng.see@gmail.com?subject=Shore%20Guide%20%C2%B7%20tell%20me%20about%20Project%2002",
    },
  },
  {
    id: "project-03",
    name: "Project 03",
    workingTitle: true,
    status: "soon",
    statusLabel: "In exploration",
    category: "Weather & sky",
    description:
      "An idea for the water that is still finding its shape. Small, useful, and quiet on the phone.",
    meta: ["In exploration"],
    motif: "moon",
    links: {
      primary:
        "mailto:kuanmeng.see@gmail.com?subject=Shore%20Guide%20%C2%B7%20tell%20me%20about%20Project%2003",
    },
  },
  {
    id: "more-coming",
    type: "note",
    name: "More on the bench",
    status: "soon",
    statusLabel: "Coming soon",
    category: "The shelf",
    description:
      "New apps will appear here as they ship. Leave an email and you will hear about them first.",
    motif: "grid",
    links: {
      primary:
        "mailto:kuanmeng.see@gmail.com?subject=SKM%20Studios%20%C2%B7%20keep%20me%20posted",
    },
  },
];
