/* RIFAT — editable content. Change text, links, products and stats here. */
window.RIFAT_CONFIG = {
  brand: "RIFAT",
  founder: "Rifat Hosen",
  tagline: "We build software that thinks.",
  email: "rifathosen24x@gmail.com",
  whatsapp: "https://wa.me/8801312812139",
  location: "Tangail 1900, Bangladesh",
  typed: ["AI assistants", "social platforms", "online stores", "automation", "software with a pulse"],
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rifathosen24/" },
    { label: "GitHub", url: "https://github.com/rifatrh1x" },
    { label: "Fiverr", url: "https://www.fiverr.com/rifathosenx" },
    { label: "YouTube", url: "https://www.youtube.com/@RifotAi" }
  ],
  products: [
    {
      id: "rifav", index: "01", name: "Rifav", status: "Live",
      line: "A free social platform — posts, chat, voice and video calls, music, and Milr AI inside one app.",
      tags: ["React", "Supabase", "WebRTC", "PWA"],
      url: "https://rifav-app.vercel.app", accent: "#ff6402", glyph: "r"
    },
    {
      id: "milr", index: "02", name: "Milr AI", status: "Live",
      line: "A free AI assistant that answers in Bangla and English, with verified Bangladesh knowledge at its core.",
      tags: ["AI", "Bangla + English", "Web search", "Voice"],
      url: "https://milr-gamma.vercel.app", accent: "#00e5a0", glyph: "m"
    },
    {
      id: "rifoi", index: "03", name: "RIFOI", status: "Live",
      line: "A Bangladeshi online store with cash on delivery, built for fast phones and real shoppers.",
      tags: ["Next.js", "PostgreSQL", "Commerce", "COD"],
      url: "https://rifoi.vercel.app", accent: "#4da3ff", glyph: "R"
    },
    {
      id: "rifat", index: "04", name: "RIFAT", status: "Live",
      line: "The name behind the products. One founder, one lab, software built in Bangladesh for the world.",
      tags: ["Brand", "Software lab", "Bangladesh"],
      url: "https://rifat-hosen.vercel.app", accent: "#ffd166", glyph: "R"
    }
  ],
  /* Real, checkable numbers only — update here as they grow. */
  stats: [
    { value: 3, suffix: "", label: "Live products", note: "Rifav · Milr · RIFOI" },
    { value: 281, suffix: "+", label: "Verified Milr knowledge chunks", note: "Checked against official sources" },
    { value: 273, suffix: "", label: "Products on RIFOI", note: "Live in the store" },
    { value: 1, suffix: "", label: "Founder", note: "Rifat Hosen, Tangail" }
  ],
  principles: [
    { quote: "We do not race anyone. We grow in our own way.", by: "Rifat Hosen, founder" },
    { quote: "If the AI does not know, it must say so. Never invent.", by: "The Milr rule" },
    { quote: "Fast on a cheap phone, or it does not ship.", by: "The RIFAT build rule" },
    { quote: "Real products, real users, no fake numbers.", by: "The RIFAT honesty rule" }
  ],
  /* Milr demo: front-end mock answers. To connect the real Milr API,
     replace mockReply() in js/main.js with a fetch to your endpoint. */
  aiAnswers: [
    { match: ["rifav"], reply: "Rifav is our free social app — posts, chat, voice and video calls, music, and me, Milr, living inside it. Try it at rifav-app.vercel.app." },
    { match: ["milr", "who are you", "your name"], reply: "I am Milr, the AI built by Rifat, a developer from Bangladesh. I answer in Bangla and English, and my Bangladesh knowledge is verified chunk by chunk." },
    { match: ["rifoi", "shop", "store", "buy"], reply: "RIFOI is our Bangladeshi online store with cash on delivery. Browse it at rifoi.vercel.app." },
    { match: ["price", "cost", "hire", "project", "build"], reply: "Tell us what you want to build in the contact form below, or message Rifat on WhatsApp. Small, honest scope first — then we build." },
    { match: ["bangladesh", "dhaka", "capital"], reply: "The capital of Bangladesh is Dhaka. Ask me in the full Milr app and I can go much deeper — government services, study, jobs and more." },
    { match: ["hello", "hi", "hey", "salam"], reply: "Hello. I am Milr. Ask me about Rifav, RIFOI, or what RIFAT can build for you." }
  ],
  aiFallback: "That is beyond this small demo. Open the full Milr at milr-gamma.vercel.app — it searches the web and answers in Bangla and English."
};
