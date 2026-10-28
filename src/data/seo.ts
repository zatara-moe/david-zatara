/* Search and AI-answer text for each case study. Titles stay under 60 characters with " · David Zatara" added; descriptions under 155. */

export const CASE_SEO: Record<string, { title: string; description: string; faq: { q: string; a: string }[] }> = {
  'neighbor-radio': {
    title: 'Neighbor Radio: plain answers about neighbors',
    description: 'How David Zatara created Neighbor Radio, a free site with plain, sourced answers about the faiths, cultures and holidays of the people next door.',
    faq: [
      { q: 'What is Neighbor Radio?', a: 'Neighbor Radio (neighborradio.com) is a free website with plain, sourced answers about the faiths, cultures and holidays of the people next door, along with recorded conversations and a holiday calendar.' },
      { q: 'Who created Neighbor Radio, and why?', a: "David Zatara noticed that most people never actually hear their neighbors' stories, so headlines and guesses fill in what they know about the people next door. He came up with Neighbor Radio to give plain answers about their faiths, cultures and holidays, and set one rule: every answer names its source, so anyone can check it." },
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
      { q: 'Who created MOEx, and why?', a: "David Zatara noticed that the day a family begins to wonder whether their child is neurodivergent, a flood of confusing advice arrives all at once. He came up with MOEx as short guides for one step at a time, in English and Spanish, and decided everything should stay private on the family's own device." },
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
