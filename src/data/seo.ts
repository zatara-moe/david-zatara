/* Search and AI-answer text for each case study. Titles stay under 60 characters with " · David Zatara" added; descriptions under 155. */

export const CASE_SEO: Record<string, { title: string; description: string; faq: { q: string; a: string }[] }> = {
  churpie: {
    title: 'churpie: a group video card app that edits itself',
    description: 'Case study: a group video card web app. Guests record 15 seconds on any phone with no sign-in, and churpie stitches every clip into one reel.',
    faq: [],
  },
  neighbortable: {
    title: 'NeighborTable: a giving board that never holds the money',
    description: 'Case study: a giving board where neighbors and local charities post needs, and gifts go straight to their PayPal or Ko-fi. The app never holds the money.',
    faq: [],
  },
  integrator: {
    title: 'Back-office automation: payroll and reports, connected',
    description: 'Case study: 18 months connecting tools and automating payroll, reports and team check-ins for a growing medical e-commerce company.',
    faq: [],
  },
  'mama-lamas-kitchen': {
    title: "Mama Lama's Kitchen: a custom fudge ordering site",
    description: "How I designed and built Mama Lama's Kitchen, a custom-order page for homemade fudge with a pan designer, cart, gift boxes and food labels.",
    faq: [
      { q: "What is Mama Lama's Kitchen?", a: "Mama Lama's Kitchen is a custom-order page for homemade fudge made in a Flagstaff, Arizona home kitchen. Customers design a pan or pick a favorite from the menu, pay to reserve it and pick it up fresh." },
      { q: "Who built Mama Lama's Kitchen?", a: "David Zatara designed and built it: the brand, the pan designer, the menu with an allergen filter, the cart, gift options, shareable recipe cards and the food-safety details." },
      { q: "How is Mama Lama's Kitchen built?", a: "One HTML page with plain JavaScript and no framework, published by Cloudflare Pages. A visitor's pan design and cart are saved in their own browser." },
    ],
  },
  'amallana': {
    title: 'Amal Lana: a website for a healer and author',
    description: 'How David Zatara designed and built amallana.com, a calm personal site for an aquatic healer and author: her story, her dream and ways to invite her.',
    faq: [
      { q: 'What is amallana.com?', a: 'amallana.com is the personal website of Amal Lana, an aquatic healer and author in Flagstaff, Arizona. It shares her story, her warm-water sessions, her dream of the Waves of Hope retreat, a community photo wall and ways to invite her.' },
      { q: 'Who built amallana.com?', a: "David Zatara designed and built it with Amal Lana as a home of its own, separate from her book's site, thewellbeingofwater.com, so readers, swimmers and hosts can get to know her first." },
      { q: 'How is amallana.com built?', a: 'Plain HTML, CSS and a little JavaScript, published by Cloudflare Pages, with one settings file for her links, photo wall and shop.' },
    ],
  },
  'neighbor-radio': {
    title: 'Neighbor Radio: plain answers about neighbors',
    description: 'How David Zatara created Neighbor Radio, a free site with plain, sourced answers about the faiths, cultures and holidays of the people next door.',
    faq: [
      { q: 'What is Neighbor Radio?', a: 'Neighbor Radio (neighborradio.com) is a free website with plain, sourced answers about the faiths, cultures and holidays of the people next door, along with recorded conversations and a holiday calendar.' },
      { q: 'Who created Neighbor Radio, and why?', a: "David Zatara noticed that most people want to be good neighbors but don't know what to say, so they say nothing, and headlines fill the silence. He came up with Neighbor Radio so anyone can learn the faiths, cultures and holidays of the people next door and hear them in their own words, then know what to say, what to bring and how to show up." },
    ],
  },
  'hope-for-americans': {
    title: 'Hope for Americans: a front door to free help',
    description: 'How David Zatara created Hope for Americans, one front door that points each visitor to the right free website for faith, family or local help.',
    faq: [
      { q: 'What is Hope for Americans?', a: 'Hope for Americans (hopeforamericans.net) is one home page that points each visitor to the right free website for faith, family or local help.' },
      { q: 'Who created Hope for Americans, and why?', a: "David Zatara noticed that people arriving at the free websites couldn't tell which one was meant for them. He came up with a single front door: you pick the sentence that fits what you're going through, and it gives you one website and one first step." },
    ],
  },
  moex: {
    title: 'MOEx: free guides for neurodivergent families',
    description: 'How David Zatara created MOEx, free and private guides for neurodivergent kids, their parents and adults diagnosed later in life.',
    faq: [
      { q: 'What is MOEx?', a: 'MOEx (ilovemoe.com) offers free, private guides for neurodivergent kids, their parents and adults diagnosed later in life, in English and Spanish, plus calm tools. Everything stays on the visitor\'s device.' },
      { q: 'Who created MOEx, and why?', a: "David Zatara noticed that most practical autism help starts only after a diagnosis, and the wait for one can run for months. Adults diagnosed later in life, often after years of being told it was something else, find little written for them, and there is no pill for autism itself, so the path forward runs through phone calls, counseling and appointments. He came up with MOEx so parents and adults can learn at home, at their own pace, with nothing to call, book or sign up for." },
    ],
  },
  'free-constitution': {
    title: 'Free Constitution: founding documents in full',
    description: 'How David Zatara created Free Constitution, the U.S. founding documents in full and searchable, in the order they were written.',
    faq: [
      { q: 'What is Free Constitution?', a: 'Free Constitution (freeconstitution.org) has the U.S. founding documents in full, searchable, in the order they were written, with plain-English text beside them.' },
      { q: 'Who created Free Constitution, and why?', a: "David Zatara noticed that the founding documents get quoted all the time but are hard to read in full. He came up with Free Constitution to show the complete texts in the order they were written, with plain English beside them, so anyone can check a quote for themselves." },
    ],
  },
  'numbers-world': {
    title: 'Numbers World: free numerology, math shown',
    description: 'How David Zatara created Numbers World, free numerology that shows every step of the math so you can read your own chart.',
    faq: [
      { q: 'What is Numbers World?', a: 'Numbers World (numbersworld.org) is free numerology that shows every step of the math. It teaches the whole Pythagorean system so you can build and read your own chart.' },
      { q: 'Who created Numbers World, and why?', a: "David Zatara noticed that most numerology sites hide the math and sell readings. He came up with Numbers World to teach the whole method instead, with every step on screen, so people can read their own chart." },
    ],
  },
};
