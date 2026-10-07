// Everything you'd normally change on the site lives in this file.
// Edit, commit to main, and GitHub Pages republishes in about a minute.
// Empty values ("" or []) hide that part of the page.

window.SITE = {
  // Your brand. "name" shows in the header, footer and browser tab.
  name: "Hussam Clips",

  // The big animated caption at the top. Each line is one caption beat.
  caption: ["Long videos in.", "Short clips out."],

  intro:
    "I cut podcasts, streams and interviews into vertical clips for Instagram Reels. " +
    "Running a clipping campaign? Send it over and I'll clip it, caption it and post it.",

  // How fast clips go up after you send a campaign. Used in the steps below.
  turnaround: "24 hours",

  // One honest line of proof once you have numbers, e.g.
  // "1.2M views across 140 clips since September."
  // Leave it empty until it's true.
  proof: "",

  // Line above your contact links
  contactLine: "Send the link and the rules, and I'll get back to you.",

  contact: {
    instagram: "hussamclips",        // handle only, no @  (placeholder)
    email: "",                       // e.g. "clips@yourdomain.com"
    whop: "",                        // full link to your Whop profile
    discord: "",                     // your Discord username
  },

  // Your clips, newest first. Each one opens the Reel on Instagram.
  //   url:    link to the Reel
  //   thumb:  optional image in the clips/ folder, 9:16, e.g. "clips/podcast-1.jpg"
  //   line:   the caption hook from the clip, shown on the card
  //   source: whose content or which campaign
  //   views:  e.g. "248K" (leave "" to hide)
  clips: [
    // { url: "https://www.instagram.com/reel/XXXXXXXX/", thumb: "clips/one.jpg", line: "He said what about rent?", source: "The Money Pod", views: "248K" },
  ],

  // What you clip. Edit freely.
  niches: [
    { name: "Podcasts", line: "The one answer the whole comment section argues about." },
    { name: "Streams", line: "The reaction, without the three hours around it." },
    { name: "Interviews", line: "The quote people screenshot and send to a friend." },
    { name: "Business and money", line: "One clear lesson in under 40 seconds." },
    { name: "Sports talk", line: "Hot takes, cut while they're still hot." },
  ],

  steps: [
    {
      title: "Send me the campaign",
      text: "The Whop link or your long videos, plus the rules: pay per view, required tags, sounds and anything off limits.",
    },
    {
      title: "I clip and post",
      text: "Vertical cuts with burned-in captions, posted to Instagram within {turnaround}.",
    },
    {
      title: "Views get counted",
      text: "Every clip is submitted with its link, so views are tracked and paid the way the campaign says.",
    },
  ],

  rules:
    "I stick to each campaign's rules: the right tags and sounds, disclosure where it's needed, " +
    "and no reuploads of other clippers' work.",
};
