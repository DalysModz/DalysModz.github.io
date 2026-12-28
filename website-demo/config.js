/* ============================================================
   YOUR SERVER'S DETAILS
   This is the only file you need to edit. Change the text between
   the quote marks, save, and refresh the page. See README.md.

   Tip: anything you don't need can be left empty ("" or []) and
   that part of the site hides itself.
   ============================================================ */

window.SITE = {

  /* ---- Basics ------------------------------------------------ */
  name: "Northgate RP",                       // your server's name
  tagline: "A serious roleplay city with a community that actually shows up.",
  shortName: "NGRP",                          // shown in the logo box if you have no logo
  logo: "",                                   // e.g. "assets/img/logo.png" (leave "" to use shortName)
  favicon: "",                                // browser tab icon, e.g. "assets/img/icon.png" ("" = made from shortName)

  /* ---- Look ---------------------------------------------------
     theme: "neon", "police", "street" or "luxe". Each one changes the
     colours, fonts and corner style of the whole site.
     colours: leave "" to use the theme's colours, or set your own. */
  theme: "neon",
  colours: {
    accent:  "",          // buttons, highlights      e.g. "#ff2e88"
    accent2: "",          // second highlight         e.g. "#2ee6d6"
    bg:      "",          // page background          e.g. "#07080c"
  },

  /* ---- Links ------------------------------------------------- */
  discord: "https://discord.gg/your-invite",  // your invite link (also used for the member count)
  store:   "https://your-store.tebex.io",     // leave "" to hide the store
  connect: "cfx.re/join/abc123",              // your cfx.re join code (F8 > connect ...)
  socials: {                                  // leave any of these "" to hide it
    tiktok:  "https://www.tiktok.com/@yourserver",
    youtube: "https://www.youtube.com/@yourserver",
    twitch:  "",
    x:       "",
    instagram: "",
  },

  /* ---- Live server status (optional) ------------------------
     serverCode: your cfx.re join code without "cfx.re/join/", e.g. "abc123".
     Shows online/offline, players online and (if you want) their names.
     Leave "" to hide the status panel. */
  serverCode: "",
  maxPlayers: 64,                             // used if the server list doesn't say
  showPlayerNames: true,                      // false = show only the number

  /* ---- Discord card (optional) -------------------------------
     Shows your member count and how many are online, read from your
     invite link above. Make sure the invite never expires.
     false = hide the card. */
  discordCard: true,

  /* ---- Announcement bar (optional) ---------------------------
     A strip across the top of every page. Visitors can close it; it comes
     back when you change the text. Leave text "" to hide it. */
  announcement: {
    text: "Police and EMS applications are open this week.",
    link: "team.html",                        // where it goes when clicked ("" = no link)
  },

  /* ---- Countdown (optional) ----------------------------------
     A timer on the home page, for a launch, wipe or event. It hides itself
     once the time has passed. Use your local time like the example, or
     leave date "" to hide it. */
  countdown: {
    title: "Season 2 launches in",
    date: "",                                 // e.g. "2027-02-14T20:00" (year-month-dayThour:minute)
  },

  /* ---- Hero image -------------------------------------------- */
  heroImage: "assets/img/hero.jpg",           // swap for your own screenshot (1920x1080 works best)
  heroImageMobile: "assets/img/hero-sm.jpg",  // smaller copy for phones (960x540) so the page loads faster; "" = use heroImage everywhere
  heroVideo: "",                              // optional: an .mp4 file that plays behind the hero instead

  /* ---- Feature cards ------------------------------------------
     icons: shield, car, badge, spark, users, map, money, home, gun, heart */
  features: [
    { icon: "shield",  title: "Active staff",      text: "Staff online every evening and a ticket system that gets answered." },
    { icon: "money",   title: "Real economy",      text: "Player-run businesses, a car market and jobs that pay what they should." },
    { icon: "badge",   title: "Whitelisted jobs",  text: "Police, EMS and mechanics with proper training and ranks." },
    { icon: "spark",   title: "Custom scripts",    text: "Hand-picked scripts and maps you won't find on every other server." },
  ],

  /* ---- Departments / jobs ------------------------------------
     status: "open", "closed" or "" (no badge). requirements: shown on the
     Team page under "Applications". apply: link to your form or Discord. */
  departments: [
    { name: "Police",    colour: "#3b82f6", status: "open",   text: "Patrol, investigate and keep the city running. Academy and ranks included.",
      requirements: ["Aged 18 or over", "Working microphone", "Two weeks in the city first"], apply: "https://discord.gg/your-invite" },
    { name: "EMS",       colour: "#ef4444", status: "open",   text: "Respond to calls, treat patients and run the hospital.",
      requirements: ["Aged 16 or over", "Working microphone"], apply: "https://discord.gg/your-invite" },
    { name: "Mechanics", colour: "#f59e0b", status: "closed", text: "Repairs, tuning and towing from your own garage.",
      requirements: ["Interview with the garage owner"], apply: "https://discord.gg/your-invite" },
    { name: "Civilians", colour: "#22c55e", status: "",       text: "Start a business, join a crew or just live your life in the city.",
      requirements: [], apply: "" },
  ],

  /* ---- How to join (steps) ----------------------------------- */
  steps: [
    { title: "Join the Discord",       text: "Read the rules and verify yourself to unlock the server." },
    { title: "Install FiveM",          text: "Download FiveM from fivem.net and link your Rockstar account." },
    { title: "Apply for whitelist",    text: "Fill in the short form in #apply-whitelist. Most applications are answered within a day." },
    { title: "Connect",                text: "Press Connect on this page, or open FiveM, press F8 and type the connect address." },
  ],

  /* ---- Updates / news (updates.html; latest 3 also on the home page)
     Newest first. text: separate paragraphs with a blank line (\n\n);
     start a line with "- " for a bullet point. image is optional.
     Leave the list empty [] to hide the Updates page. */
  updates: [
    { date: "2027-01-10", tag: "Update", title: "Winter update: new garages and a reworked economy",
      image: "assets/img/gallery/g3.jpg",
      text: "The biggest update since launch is live.\n\n- Five new garages around the city\n- Job pay rebalanced across the board\n- Faster hospital check-in for EMS\n\nThanks to everyone who tested it on the dev server." },
    { date: "2027-01-03", tag: "Event", title: "Car meet at the docks this Saturday",
      image: "assets/img/gallery/g4.jpg",
      text: "Bring your best build down to the docks at 8pm. Prizes for best in show, voted by the crowd." },
    { date: "2026-12-20", tag: "Jobs", title: "EMS recruitment drive",
      image: "",
      text: "The hospital is hiring. Applications are open in the Discord until the end of the month." },
  ],

  /* ---- Gallery (gallery.html; first 6 also on the home page)
     Your own screenshots. Leave the list empty [] to hide the Gallery page. */
  gallery: [
    { src: "assets/img/gallery/g1.jpg", caption: "Night shift" },
    { src: "assets/img/gallery/g2.jpg", caption: "The hospital on a busy night" },
    { src: "assets/img/gallery/g3.jpg", caption: "The garage after hours" },
    { src: "assets/img/gallery/g4.jpg", caption: "Saturday car meet" },
    { src: "assets/img/gallery/g5.jpg", caption: "Opening night at the club" },
    { src: "assets/img/gallery/g6.jpg", caption: "The view from the hills" },
  ],

  /* ---- Rules (rules.html; a preview is on the home page) ----- */
  rules: [
    { category: "General", items: [
      "Be respectful to everyone, in and out of character.",
      "No hate speech, harassment or discrimination of any kind.",
      "Staff decisions are final in game. Take disputes to a ticket.",
    ]},
    { category: "Roleplay", items: [
      "Stay in character at all times while in the city.",
      "No random deathmatch (RDM) or vehicle deathmatch (VDM).",
      "Value your life: act as if you only have one.",
      "No metagaming: information from streams or Discord isn't known in character.",
    ]},
    { category: "Crime", items: [
      "Robberies need a minimum number of police on duty (see Discord).",
      "No crime in safe zones such as the hospital and police station.",
      "Hostages must be real players, never friends acting as fake hostages.",
    ]},
    { category: "Vehicles", items: [
      "Drive realistically. Supercars don't go off-road.",
      "No combat logging during chases or scenes.",
    ]},
  ],

  /* ---- Staff team (team.html). Leave the list empty [] to hide it.
     avatar: an image path, or "" for their initial. */
  staff: [
    { name: "Alex",   role: "Owner",      avatar: "", about: "Started the city in 2024." },
    { name: "Sam",    role: "Management", avatar: "", about: "Handles events and the economy." },
    { name: "Jordan", role: "Admin",      avatar: "", about: "Tickets, reports and appeals." },
    { name: "Riley",  role: "Developer",  avatar: "", about: "Scripts, maps and the dev server." },
  ],

  /* ---- FAQ --------------------------------------------------- */
  faq: [
    { q: "Do I need a whitelist?", a: "Yes. Apply in our Discord. It's a short form and most are answered within a day." },
    { q: "What are the PC requirements?", a: "If you can run GTA V, you can play here. FiveM handles the rest." },
    { q: "Is there a minimum age?", a: "Players must be 16 or older." },
    { q: "Can I stream on the server?", a: "Yes, and streamers can ask for a streamer role in Discord." },
  ],

  /* ---- Footer ------------------------------------------------ */
  footerNote: "Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.",
};
