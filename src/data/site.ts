/* Everything the site says lives here. Edit text in this one file. */

export const SITE = {
  url: 'https://davidzatara.com',
  name: 'David Zatara',
  roles: ['Engineer', 'Data scientist', 'Product builder'],
  email: 'hello@davidzatara.com',
  tagline: 'He finds the real problem, then builds what helps.',
  summary: 'David Zatara is an engineer and data scientist in Flagstaff, Arizona. He spent fifteen years in engineering, data and business, including eleven years running Sherwood Digital, a marketing agency for healthcare professionals. Now he builds free websites that answer the questions his neighbors ask, including Neighbor Radio.',
  place: 'Flagstaff, Arizona',
  };

export type Project = { shots?: { src: string; alt: string }[]; slug: string; question: string; need: string; seo: string; short: string; name: string; domain: string; shelf: string; icon: string; summary: string; problem: string; fix: string; who: string; part: string; featured: boolean; stats?: string[][]; challenge?: string; did?: string[]; result?: string };
export const SHELVES = [
 {
  "id": "faith",
  "title": "Faith",
  "sub": "Scripture, prayer and Bible stories",
  "icon": "church"
 },
 {
  "id": "family",
  "title": "Family and community",
  "sub": "Help for parents and for neighbors nearby",
  "icon": "heart"
 },
 {
  "id": "learn",
  "title": "Learning and publishing",
  "sub": "Founding documents and help sharing what you know",
  "icon": "book"
 }
];
export const FEATURED = ["neighbor-radio", "hope-for-americans", "moex", "free-constitution", "numbers-world"];
export const PROJECTS: Project[] = [
{
 "slug": "numbers-world",
 "question": "What does that number mean?",
 "need": "data",
 "seo": "Case study",
 "short": "Free numerology, honestly done. Every step of the math shown, described, never predicted.",
 "name": "Numbers World",
 "domain": "numbersworld.org",
 "shelf": "learn",
 "icon": "/icons/numbers-world.png",
 "shots": [
  {
   "src": "/shots/numbers-world.jpg",
   "alt": "Numbers World home page: what does that number mean?"
  },
  {
   "src": "/shots/numbers-world-calculator.jpg",
   "alt": "The calculator, with every step of the reduction shown"
  },
  {
   "src": "/shots/numbers-world-blueprint.jpg",
   "alt": "Your blueprint: where your Life Path meets the year you are in"
  }
 ],
 "summary": "Build your birth chart, explore the nine numbers and decode any date. The whole Pythagorean system, every step explained.",
 "problem": "Most numerology sites are built to sell readings.",
 "fix": "Teach the system so you can read it yourself, with every step of the math on screen.",
 "who": "Anyone curious about numerology who wants to see the method, not buy a fortune.",
 "part": "",
 "featured": true
},
{
 "slug": "neighbor-radio",
 "shots": [{"src": "/shots/neighbor-radio.jpg", "alt": "Neighbor Radio home page: Get to know the people next door, with Listen and Read"}, {"src": "/shots/neighbor-radio-ask.jpg", "alt": "The library of plain answers"}, {"src": "/shots/neighbor-radio-neighbors.jpg", "alt": "A page for each community"}, {"src": "/shots/neighbor-radio-holidays.jpg", "alt": "The holiday calendar"}],
 "question": "What do my neighbors believe, and what do they wish I'd just ask?",
 "need": "radio",
 "seo": "Case study",
 "short": "Plain, sourced answers about the faiths, cultures and holidays of the people next door.",
 "name": "Neighbor Radio",
 "domain": "neighborradio.com",
 "shelf": "family",
 "icon": "/icons/neighbor-radio.svg",
 "summary": "Plain, sourced answers about the faiths, cultures and holidays of the people next door, with recorded conversations.",
 "problem": "Most people never hear their neighbors' stories, so headlines and guesses fill the gap.",
 "fix": "Plain answers, recorded conversations and a holiday calendar, with the sources named in every answer.",
 "who": "Anyone curious about the people next door, plus reporters, teachers and congregations who need a plain answer they can check.",
 "part": "",
 "featured": true,
 "stats": [
  [
   "150",
   "questions answered in plain words"
  ],
  [
   "10",
   "communities, each with its own page"
  ],
  [
   "27",
   "holidays, with dates for the next few years"
  ],
  [
   "70",
   "plain-word meanings"
  ]
 ],
 "challenge": "Questions about a neighbor's faith or culture usually get answered by a headline, a rumor or no one at all. People don't ask because they're afraid of saying the wrong thing, and the numbers they do hear rarely come with a source.",
 "did": [
  "Every answer follows one shape: a short answer, what people believe and how they know it, what it feels like, and how to be a good neighbor.",
  "Every answer names its sources, such as the U.S. Constitution, the Census Bureau and Pew Research Center, so any number in it can be checked.",
  "A page for each of 10 communities, with a timeline of the moments that shaped them.",
  "A holiday calendar with dates for the next few years, and 70 plain-word meanings matched inside every answer.",
  "Recorded conversations in neighbors' own words. Nothing autoplays, and there are no computer voices."
 ],
 "result": "A neighbor gets a plain, sourced answer to the question they were afraid to ask out loud."
},
 {
  "slug": "hope-for-americans",
  "shots": [{"src": "/shots/hope-for-americans.jpg", "alt": "Hope for Americans home page: For every neighbor. Faith, family, and the life in between."}, {"src": "/shots/hope-for-americans-tools.jpg", "alt": "Every free website, sorted by need"}, {"src": "/shots/hope-for-americans-how.jpg", "alt": "How we work"}],

  "question": "Which of these free websites is for me?",
  "need": "front",
  "seo": "Case study",
  "short": "One front door that points each visitor to the right free website.",
  "name": "Hope for Americans",
  "domain": "hopeforamericans.net",
  "shelf": "family",
  "icon": "/icons/hope-for-americans.svg",
  "summary": "One home page that points to free websites for faith, family and neighbors.",
  "problem": "Visitors couldn't tell which free site was theirs.",
  "fix": "Pick the sentence that fits you, and get one site and a first step.",
  "who": "Anyone looking for a free website for faith, family or local help.",
  "part": "Site layout, the \"help me choose\" guide and the shared design system.",
  "featured": true,
  "stats": [
   ["1", "front door for every free site"],
   [
    "5",
    "groups, sorted by need"
   ],
   [
    "2",
    "languages, English and Spanish"
   ],
   [
    "0",
    "accounts needed"
   ]
  ],
  "challenge": "Each free website was built for a different need: family, mental health, local help, learning and faith. As the list grew, visitors arrived with no idea which one was theirs, and a page of logos did not help them choose.",
  "did": [
   "Sorted every website into groups by need, so people look for what they need, not for a name they have never heard.",
   "Built a \"help me choose\" guide. A visitor picks the sentence that fits them and gets one website and one first step.",
   "Gave every website the same row layout: what it does, a first step, and one button to open it.",
   "Made one shared set of colors, type and page parts that every site in the group can reuse."
  ],
  "result": "One clear front door. Each visitor sees one website and one first step instead of ten choices."
 },
 {
  "slug": "moex",
  "shots": [{"src": "/shots/moex.jpg", "alt": "MOEx home page: pick the sentence that fits, for my child or for me"}, {"src": "/shots/moex-kids.jpg", "alt": "The parents' guide"}, {"src": "/shots/moex-diagnosis.jpg", "alt": "We just got a diagnosis: the next steps"}],

  "question": "I think my child might be autistic. Where do I start?",
  "need": "mental",
  "seo": "Case study",
  "short": "Free, private guides for neurodivergent kids, parents and adults.",
  "name": "MOEx",
  "domain": "ilovemoe.com",
  "shelf": "family",
  "icon": "/icons/moex.svg",
  "summary": "Guides for parents of neurodivergent kids and for adults diagnosed late.",
  "problem": "Families face a flood of confusing advice.",
  "fix": "Short guides for each step, in English and Spanish, plus calm tools.",
  "who": "Parents of neurodivergent kids, and adults diagnosed later in life.",
  "part": "",
  "featured": true,
  "stats": [
   [
    "60+",
    "guides and tools"
   ],
   [
    "11",
    "calm games"
   ],
   [
    "2",
    "languages, English and Spanish"
   ],
   [
    "100%",
    "private: nothing leaves your device"
   ]
  ],
  "challenge": "Parents of autistic and ADHD kids, and adults who find out later in life, often face a flood of advice at their hardest moment. Most of it is long, confusing, or behind a sign-up.",
  "did": [
   "Every visitor starts with one sentence, like \"I'm starting to wonder,\" \"We just got a diagnosis,\" or \"We're in a hard moment.\"",
   "Separate paths for parents, adults, teens and loved ones, so each person only sees what fits them.",
   "Short guides for each step, plus a toolkit for routines, appointments and hard days.",
   "Calm games for any age, and a full Spanish version.",
   "Private by design: no account, and nothing a visitor does leaves their device. Sources and corrections are published."
  ],
  "result": "Families and adults get one plain next step instead of a flood of advice."
 },
 {
  "slug": "free-scripture",
  "shots": [{"src": "/shots/free-scripture.jpg", "alt": "Free Scripture home page: Bible stories, one scene at a time"}, {"src": "/shots/free-scripture-read.jpg", "alt": "John 3 in the World English Bible, with the story told scene by scene beside it"}],

  "question": "Where do I even start with the Bible?",
  "need": "faith",
  "seo": "Bible in readable scenes",
  "short": "The Bible in short, readable scenes, with the verse beside each one.",
  "name": "Free Scripture",
  "domain": "freescripture.org",
  "shelf": "faith",
  "icon": "/icons/free-scripture.svg",
  "summary": "The Bible in plain, readable scenes, with a timeline of the whole story.",
  "problem": "The full Bible feels like a wall of text.",
  "fix": "Each story is split into short scenes, with the verse right beside it.",
  "who": "Adults who want to read the Bible but find it hard to know where to start.",
  "part": "Product direction, story structure and the reading design.",
  "featured": false
 },
 {
  "slug": "fable-pixels",
  "shots": [{"src": "/shots/fable-pixels.jpg", "alt": "Fable Pixels home page: pick a story and step inside"}, {"src": "/shots/fable-pixels-story.jpg", "alt": "Daniel and the Lions: four choices, read aloud, calm mode"}, {"src": "/shots/fable-pixels-stories.jpg", "alt": "Every story, in English and Spanish"}],

  "question": "How do I help my kids remember Bible stories?",
  "need": "faith",
  "seo": "Bible stories for kids",
  "short": "Bible stories kids step inside, with the real ending read aloud.",
  "name": "Fable Pixels",
  "domain": "fablepixels.com",
  "shelf": "faith",
  "icon": "/icons/fable-pixels.svg",
  "summary": "Bible stories kids step inside, read aloud.",
  "problem": "Kids hear Bible stories but forget them fast.",
  "fix": "Kids make a choice inside the story, then hear what really happened.",
  "who": "Children, and the parents and teachers who read with them.",
  "part": "Interaction design, story flow and the read-aloud experience.",
  "featured": false
 },
 {
  "slug": "luthers-world",
  "shots": [{"src": "/shots/luthers-world.jpg", "alt": "Luther's World home page: learn the faith, one short step at a time"}, {"src": "/shots/luthers-world-lessons.jpg", "alt": "Lessons for confirmation and beyond"}],

  "question": "How do I teach my kids the basics of our faith?",
  "need": "faith",
  "seo": "Faith lessons for kids",
  "short": "Faith basics for kids in everyday words, with puzzles and stamps.",
  "name": "Luther's World",
  "domain": "luthersworld.com",
  "shelf": "faith",
  "icon": "/icons/luthers-world.png",
  "summary": "Lessons on the catechism (the basics of the Christian faith) in everyday words, with puzzles and stamps to collect.",
  "problem": "The catechism can feel like a long list to memorize, especially for kids.",
  "fix": "Short lessons in everyday words, with puzzles along the way.",
  "who": "Kids and families learning the basics of the Christian faith.",
  "part": "",
  "featured": false
 },
 {
  "slug": "digital-lutheran-church",
  "shots": [{"src": "/shots/digital-lutheran-church.jpg", "alt": "Digital Lutheran Church home page: this hour's prayer and this Sunday's Gospel"}, {"src": "/shots/digital-lutheran-church-pray.jpg", "alt": "Daily prayer: Matins, Vespers, Compline and Four Minutes"}, {"src": "/shots/digital-lutheran-church-learn.jpg", "alt": "Learn: plain answers about the faith"}],

  "question": "I can't get to church today. Where can I pray?",
  "need": "faith",
  "seo": "Daily prayer online",
  "short": "A short daily prayer and the day's readings, on any phone.",
  "name": "Digital Lutheran Church",
  "domain": "digitallutheranchurch.com",
  "shelf": "faith",
  "icon": "/icons/digital-lutheran-church.png",
  "summary": "A short daily prayer with the day's readings, plus an open library.",
  "problem": "Not everyone can get to a church on any given day.",
  "fix": "A daily prayer and readings that open on any phone.",
  "who": "Anyone who wants a short daily prayer, wherever they are.",
  "part": "",
  "featured": false
 },
 {
  "slug": "mama-shepherd",
  "shots": [{"src": "/shots/mama-shepherd.jpg", "alt": "Mama Shepherd home page: Good morning, mama. Free, plain help for mothers, sorted by your baby's age"}, {"src": "/shots/mama-shepherd-school.jpg", "alt": "The school years"}],

  "question": "It's 3 a.m. and I have a question about my baby.",
  "need": "community",
  "seo": "Plain answers for moms",
  "short": "Plain answers for moms, from pregnancy through the school years.",
  "name": "Mama Shepherd",
  "domain": "mamashepherd.com",
  "shelf": "family",
  "icon": "/icons/mama-shepherd.svg",
  "summary": "Plain answers for mothers from pregnancy through the school years.",
  "problem": "Moms get mixed advice, often at 3 a.m.",
  "fix": "Clear answers, one topic at a time, easy to read with one hand.",
  "who": "Mothers, from pregnancy through the school years.",
  "part": "",
  "featured": false
 },
 {
  "slug": "shepherd-flagstaff",
  "shots": [{"src": "/shots/shepherd-flagstaff.jpg", "alt": "Shepherd Flagstaff home page: pick one need and get a real place, its hours and a number to call"}, {"src": "/shots/shepherd-flagstaff-food.jpg", "alt": "Food: pantries and meals in Flagstaff, with hours"}],

  "question": "Where can I get help near Flagstaff?",
  "need": "community",
  "seo": "Help in Flagstaff",
  "short": "Food, shelter, money and health help around Flagstaff, in one list.",
  "name": "Shepherd Flagstaff",
  "domain": "shepherdflagstaff.com",
  "shelf": "family",
  "icon": "/icons/shepherd-flagstaff.png",
  "summary": "Food, shelter, money help and health care around Flagstaff, Arizona.",
  "problem": "Local help was spread across dozens of offices and pages.",
  "fix": "Every kind of help nearby, in one plain list.",
  "who": "People in and around Flagstaff, Arizona, who need help with food, shelter, money or health care.",
  "part": "",
  "featured": false
 },
 {
  "slug": "free-constitution",
  "shots": [{"src": "/shots/free-constitution.jpg", "alt": "Free Constitution home page: read your Constitution, know your rights"}, {"src": "/shots/free-constitution-amendments.jpg", "alt": "The First Amendment, with a plain-English version beside it"}],

  "question": "What does the Constitution actually say?",
  "need": "learning",
  "seo": "Founding documents",
  "short": "The founding documents in full, searchable and easy to read.",
  "name": "Free Constitution",
  "domain": "freeconstitution.org",
  "shelf": "learn",
  "icon": "/icons/free-constitution.svg",
  "summary": "The founding documents in full, searchable, in the order they were written.",
  "problem": "The founding documents are easy to quote and hard to read in full.",
  "fix": "The complete texts, searchable, in the order they were written.",
  "who": "Students, teachers and anyone who wants to read the founding documents for themselves.",
  "part": "",
  "featured": false
 },
 {
  "slug": "sherwood-digital",
  "shots": [{"src": "/shots/sherwood-digital.jpg", "alt": "Sherwood Digital home page: Most people have something worth sharing."}, {"src": "/shots/sherwood-digital-start.jpg", "alt": "Tell us what you have: how a project starts"}],

  "question": "Our church has something to share, but we can't afford to publish it.",
  "need": "learning",
  "seo": "Free publishing for churches",
  "short": "Free building and publishing for congregations and community groups that can't buy it.",
  "name": "Sherwood Digital",
  "domain": "sherwooddigital.org",
  "shelf": "learn",
  "icon": "/icons/sherwood-digital.png",
  "summary": "A charity that helps congregations turn what they know into a book, a podcast, a course or a shop, for free.",
  "problem": "Many congregations have something worth sharing but no budget to publish it.",
  "fix": "Volunteers turn it into a book, a podcast, a course or a shop, in the congregation's own name.",
  "who": "Congregations, pastors and church teachers.",
  "part": "",
  "featured": false
 }
];
export const DATA_TOPICS = [
 {
  "slug": "how-big-we-think-groups-are",
  "shelf": "What people get wrong",
  "title": "How big we think groups are",
  "icon": "eye",
  "lead": "People guess that small groups are much bigger than they are, and that big groups are smaller.",
  "big": "1 in 100",
  "caption": "U.S. adults are Muslim. Most people guess 27.",
  "value": 1,
  "guess": 27,
  "bullets": [
   "The typical guess is that 27 in 100 U.S. adults are Muslim. The real number is about 1.",
   "People guessed too high for every small group in the survey, even left-handed people.",
   "The biggest groups, like Christians, were guessed too low."
  ],
  "chartTitle": "What people guessed, next to the real number",
  "chartNote": "The smaller the group, the further the guess runs high. Because left-handed people were guessed too high too, the pattern is about how people estimate, not how they feel about one group.",
  "pairs": [
   [
    "Black Americans",
    41,
    12
   ],
   [
    "Jewish Americans",
    30,
    2
   ],
   [
    "Muslim Americans",
    27,
    1
   ],
   [
    "Native Americans",
    27,
    1
   ],
   [
    "Asian Americans",
    29,
    6
   ],
   [
    "Left-handed adults",
    34,
    11
   ],
   [
    "Married adults",
    55,
    51
   ],
   [
    "Parents",
    58,
    57
   ],
   [
    "Christians",
    58,
    70
   ],
   [
    "High school graduates",
    65,
    89
   ]
  ],
  "source": "YouGov for U.S. News, January 14\u201320, 2022",
  "method": "Two online samples of 1,000 U.S. adult citizens each. Guesses are medians (the middle answer). The real figures are the reference numbers YouGov published with the survey. Left-handed adults are 10 to 12 in 100; the chart shows 11."
 },
 {
  "slug": "immigrants",
  "shelf": "Heritage",
  "title": "Immigrants in the U.S.",
  "icon": "globe",
  "lead": "People living in the U.S. who were born in another country. More than half are U.S. citizens.",
  "big": "14 in 100",
  "caption": "U.S. residents (all ages) were born in another country.",
  "value": 14,
  "bullets": [
   "About 14 in 100 U.S. residents were born in another country. That's about 47.8 million people.",
   "That's about the same share as in 1890 and 1910.",
   "More than half of immigrants are U.S. citizens."
  ],
  "chartTitle": "Immigrants are a bigger share of some states than others",
  "chartNote": "More than half of all immigrants live in California, Texas, Florida and New York.",
  "bars": [
   [
    "California",
    27
   ],
   [
    "New Jersey",
    24
   ],
   [
    "New York",
    23
   ],
   [
    "Florida",
    22
   ],
   [
    "Nevada",
    19
   ],
   [
    "U.S. overall",
    14
   ],
   [
    "Arizona",
    13
   ]
  ],
  "source": "U.S. Census Bureau, American Community Survey, 2023",
  "method": "American Community Survey 1-year estimate. Exact share: 14.3%. \"Born in another country\" includes citizens, green-card holders, people on visas and people without legal status."
 },
 {
  "slug": "christians",
  "shelf": "Faith",
  "title": "Christians",
  "icon": "church",
  "lead": "Catholic, evangelical, mainline and more. Still most of the country.",
  "big": "62 in 100",
  "caption": "U.S. adults are Christian.",
  "value": 62,
  "bullets": [
   "About 62 in 100 U.S. adults are Christian.",
   "That's down from 78 in 100 in 2007, but it has held steady since about 2019.",
   "Younger adults are less likely to be Christian: about 46 in 100 adults aged 18 to 24, compared with 80 in 100 aged 74 and older."
  ],
  "chartTitle": "Evangelicals and Catholics are the two largest groups",
  "chartNote": "Mainline Protestant churches have seen the biggest drop since 2007.",
  "bars": [
   [
    "Evangelical Protestant",
    23
   ],
   [
    "Catholic",
    19
   ],
   [
    "Mainline Protestant",
    11
   ],
   [
    "Historically Black Protestant",
    5
   ],
   [
    "Latter-day Saint",
    2
   ],
   [
    "Other Christian",
    2
   ]
  ],
  "source": "Pew Research Center, Religious Landscape Study, 2023\u201324",
  "method": "Survey of 36,908 U.S. adults, July 17, 2023 to March 4, 2024, online, by mail and by phone. Margin of error for the full sample: plus or minus 0.8 points."
 },
 {
  "slug": "no-religion",
  "shelf": "Faith",
  "title": "No religion",
  "icon": "circle",
  "lead": "Americans who don't belong to any religion. Most say \"nothing in particular.\"",
  "big": "29 in 100",
  "caption": "U.S. adults have no religion.",
  "value": 29,
  "bullets": [
   "About 29 in 100 U.S. adults have no religion.",
   "That's up from 16 in 100 in 2007.",
   "Younger adults are far more likely to have no religion: 43 in 100 aged 18 to 24, compared with 13 in 100 aged 74 and older."
  ],
  "chartTitle": "Most people with no religion aren't atheists",
  "chartNote": "These are rounded, so they add up to 30, not 29.",
  "bars": [
   [
    "Nothing in particular",
    19
   ],
   [
    "Agnostic",
    6
   ],
   [
    "Atheist",
    5
   ]
  ],
  "source": "Pew Research Center, Religious Landscape Study, 2023\u201324",
  "method": "Survey of 36,908 U.S. adults, July 17, 2023 to March 4, 2024, online, by mail and by phone. Margin of error for the full sample: plus or minus 0.8 points."
 }
];
export const PARTS = [
 {
  "n": 1,
  "id": "ground",
  "name": "Reading the ground",
  "years": "2011\u20132016",
  "from": 2011,
  "to": 2014,
  "color": "--p1",
  "idea": "A few samples stand in for ground you never see. Learn how far to trust them.",
  "rows": [
   {
    "date": "2011\u20132016",
    "title": "Engineer on drill sites",
    "line": "Logged soil, rock and water as it came out of the ground.",
    "story": "On a drill site, the ground comes up a few feet at a time: clay, then sand, then rock, then water. David wrote down every layer. Builders used those notes to decide how deep and how strong a foundation needed to be.",
    "note": "He worked on hundreds of these site checks for AESCO.",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2011\u20132016",
    "title": "Engineer in the office",
    "line": "Wrote the plans that catch problems before concrete is poured.",
    "story": "Back in the office, David wrote quality plans for foundations, ground leveling, concrete and paving. A good plan says what to check, when to check it, and what to do if something looks wrong.",
    "note": "Some early plans missed things. Fixing them taught him more than getting them right the first time.",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 2,
  "id": "build",
  "name": "Building a business",
  "years": "2014\u20132019",
  "from": 2014,
  "to": 2019,
  "color": "--p2",
  "idea": "You can't write good steps for a job you've never done.",
  "rows": [
   {
    "date": "2014\u20132025",
    "title": "Started Sherwood Digital",
    "line": "Did every job himself before hiring anyone.",
    "story": "David started Sherwood Digital (viasherwood.com), a marketing agency for healthcare professionals in Orange County, California. He did each job himself first: branding, ads and data reports. Once a job worked, he wrote down the steps so the next person could follow them.",
    "note": "Those written steps helped the company grow past 100 clients.",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2015\u20132018",
    "title": "Clean water data for UNICEF",
    "line": "Lined up water data from 15 countries.",
    "story": "Fifteen countries counted clean water fifteen different ways. David helped line the numbers up so they could be compared fairly.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2016\u20132019",
    "title": "Operations at CIK Power Telecom",
    "line": "Found where work slipped between teams.",
    "story": "Each team at the phone company did its part, but jobs still stalled when they passed from one team to the next. David mapped those handoffs and fixed the slow spots.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2017\u20132018",
    "title": "Hiring software at Blackbox AI",
    "line": "Checked the data a computer used to sort job applicants.",
    "story": "Software was sorting job applicants using data nobody had checked. David asked a simple question: is this data fair and complete enough to trust?",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 3,
  "id": "flow",
  "name": "Fixing how work flows",
  "years": "2019\u20132024",
  "from": 2019,
  "to": 2024,
  "color": "--p3",
  "idea": "Measure what happens between teams, not only inside them.",
  "rows": [
   {
    "date": "2019\u20132022",
    "title": "Online store consulting",
    "line": "Helped online shops find where orders got stuck.",
    "story": "Online stores lose sales in small, hidden places: a slow step, a missed email, a confusing page. David tracked orders from start to finish to find those spots.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2021",
    "title": "Data science training",
    "line": "Earned the IBM Data Science certificate.",
    "story": "The training gave him a step-by-step method for something he already did: take a process apart, find where it breaks, and build a tool that holds it together.",
    "note": "",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "2022\u20132024",
    "title": "Pediatrics Board Review",
    "line": "Smoothed the steps behind a medical exam prep company.",
    "story": "At a company that helps doctors prepare for their pediatrics board exam, David improved the steps behind the scenes so work moved smoothly from team to team.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   }
  ]
 },
 {
  "n": 4,
  "id": "neighbors",
  "name": "Serving neighbors",
  "years": "2024\u2013now",
  "from": 2024,
  "to": 2027,
  "color": "--p4",
  "idea": "Build it well. Then offer it free to the people who need it most.",
  "rows": [
   {
    "date": "2024\u20132026",
    "title": "Studied public health data",
    "line": "Read the government's own health numbers closely.",
    "story": "David read public health spending data line by line. He found patterns the totals hid, like fewer staff working on weekends.",
    "note": "",
    "mark": false,
    "link": "",
    "label": ""
   },
   {
    "date": "2025\u2013now",
    "title": "Free websites for neighbors",
    "line": "Each one answers a question a neighbor asked.",
    "story": "Each website started with a question a neighbor asked: a mom awake at 3 a.m., a parent wondering about their child, a family looking for help nearby. David builds the answer, then offers it free.",
    "note": "",
    "mark": false,
    "link": "/work/",
    "label": "See the websites"
   },
   {
    "date": "Now",
    "title": "Sherwood Digital, the charity",
    "line": "The same skills, offered free to congregations and communities who can't buy them.",
    "story": "The agency spent eleven years helping more than 100 healthcare clients. David carried its name and skills into a charity, Sherwood Digital at sherwooddigital.org. It builds, designs and publishes for congregations and community groups that have something worth sharing and no budget for a website, a book, a podcast or a course. It is deliberately for them, not for everyone: a small team can serve its own neighbors well, not the whole internet.",
    "note": "",
    "mark": true,
    "link": "",
    "label": ""
   },
   {
    "date": "Now",
    "title": "Neighbor Radio",
    "line": "Plain, sourced answers about the people next door.",
    "story": "150 plain answers about the faiths, cultures and holidays of the people next door, with recorded conversations. Every answer names its sources, so any number in it can be checked.",
    "note": "",
    "mark": false,
    "link": "/work/neighbor-radio/",
    "label": "Read the case study"
   }
  ]
 }
];
export const IDEAS = [
 {
  "from": "From the drill site",
  "title": "A small sample speaks for a big place",
  "text": "An engineer pulls up one thin tube of soil and uses it to judge a whole hillside. A news number works the same way. A small count speaks for millions of people.",
  "takeaway": "Before you trust a number, ask who got counted and who got missed.",
  "svg": "<svg viewBox=\"0 0 400 170\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\">\n      <path d=\"M0 52 Q100 30 200 46 T400 40 V170 H0z\" fill=\"var(--p1)\"/><path d=\"M0 86 Q120 70 220 84 T400 78 V170 H0z\" fill=\"var(--p2)\"/><path d=\"M0 118 Q140 104 240 116 T400 112 V170 H0z\" fill=\"var(--p3)\"/><path d=\"M0 146 Q150 136 260 146 T400 142 V170 H0z\" fill=\"var(--p4)\"/>\n      <rect x=\"186\" y=\"10\" width=\"28\" height=\"150\" rx=\"6\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/>\n      <g transform=\"translate(300 18)\"><rect width=\"26\" height=\"132\" rx=\"5\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"3\" y=\"3\" width=\"20\" height=\"30\" fill=\"var(--p1)\"/><rect x=\"3\" y=\"33\" width=\"20\" height=\"34\" fill=\"var(--p2)\"/><rect x=\"3\" y=\"67\" width=\"20\" height=\"32\" fill=\"var(--p3)\"/><rect x=\"3\" y=\"99\" width=\"20\" height=\"30\" fill=\"var(--p4)\"/></g>\n      <path d=\"M220 60 C250 40 270 40 292 52\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah)\"/>\n      <defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <text x=\"20\" y=\"26\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">The whole hill</text>\n      <text x=\"398\" y=\"15\" text-anchor=\"end\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">One sample</text></svg>"
 },
 {
  "from": "From the phone company",
  "title": "Most mistakes happen in the handoff",
  "text": "At a phone company, every team did its job, yet work still went missing. The problem was never inside a team. It was in the space where one team passed work to the next.",
  "takeaway": "To fix a slow process, watch the handoffs, not the people.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <rect x=\"30\" y=\"50\" width=\"130\" height=\"74\" rx=\"14\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"240\" y=\"50\" width=\"130\" height=\"74\" rx=\"14\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <text x=\"95\" y=\"93\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"var(--ink)\">Team A</text><text x=\"305\" y=\"93\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"var(--ink)\">Team B</text>\n      <path d=\"M164 74 H232\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah2)\"/>\n      <defs><marker id=\"ah2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <rect x=\"186\" y=\"96\" width=\"22\" height=\"16\" rx=\"3\" fill=\"var(--hi)\" transform=\"rotate(18 197 104)\"/><path d=\"M197 120 v18\" stroke=\"var(--hi)\" stroke-width=\"2\" stroke-dasharray=\"3 4\"/>\n      <text x=\"200\" y=\"158\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"var(--ink)\">Work gets lost here</text></svg>"
 },
 {
  "from": "From his first company",
  "title": "Do the job before you teach it",
  "text": "David never hired someone for a job he hadn't done himself. He did it, wrote the steps down, then handed them off. That is how his agency grew past 100 clients.",
  "takeaway": "Good instructions come from doing the work, not guessing at it.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <rect x=\"110\" y=\"22\" width=\"190\" height=\"128\" rx=\"12\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <g font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"16.5\" font-weight=\"700\" fill=\"var(--ink)\"><text x=\"156\" y=\"62\">Do the job</text><text x=\"156\" y=\"96\">Write the steps</text><text x=\"156\" y=\"130\">Teach someone</text></g>\n      <g fill=\"none\" stroke=\"var(--cobalt)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M128 56l6 6 12-13\"/><path d=\"M128 90l6 6 12-13\"/><path d=\"M128 124l6 6 12-13\"/></g>\n      </svg>"
 },
 {
  "from": "From where he is now",
  "title": "Help you need right now shouldn't come with a bill",
  "text": "Somewhere along the way, nearly everything online became a subscription, even the sites people reach for in a hard moment: a prayer, a parenting answer, help after a diagnosis. Those are the moments when nobody should need a credit card or good credit to get in.",
  "takeaway": "If someone needs it today, it should open today, free.",
  "svg": "<svg viewBox=\"0 0 400 170\" aria-hidden=\"true\">\n      <g fill=\"var(--hi)\" stroke=\"var(--ink)\" stroke-width=\"2\"><ellipse cx=\"80\" cy=\"128\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"114\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"100\" rx=\"34\" ry=\"9\"/><ellipse cx=\"80\" cy=\"86\" rx=\"34\" ry=\"9\"/></g>\n      <text x=\"80\" y=\"160\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">Earlier work</text>\n      <path d=\"M134 100 H246\" stroke=\"var(--ink)\" stroke-width=\"2\" marker-end=\"url(#ah3)\"/>\n      <defs><marker id=\"ah3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--ink)\"/></marker></defs>\n      <text x=\"190\" y=\"90\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">already paid</text>\n      <path d=\"M268 84 L320 44 L372 84 V140 H268z\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"306\" y=\"100\" width=\"28\" height=\"40\" rx=\"3\" fill=\"var(--p4)\" stroke=\"var(--ink)\" stroke-width=\"2\"/>\n      <text x=\"320\" y=\"160\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"var(--ink-2)\">Open to neighbors</text></svg>"
 }
];
export const FAQ = [
 {
  "q": "Who is David Zatara?",
  "a": "An engineer who became a data scientist, based in Flagstaff, Arizona. He worked fifteen years in engineering, data and business, including eleven years running Sherwood Digital, a marketing agency for healthcare professionals in Orange County."
 },
 {
  "q": "What does he build?",
  "a": "Free websites that answer the questions his neighbors ask about family, mental health, local help, learning and faith. The newest is Neighbor Radio, plain and sourced answers about the faiths, cultures and holidays of the people next door."
 },
 {
  "q": "Why is everything free?",
  "a": "Because of what he watched happen online. After years building and marketing websites, he saw nearly all of them turn into subscriptions, including the ones for faith and mental health, which people need most in the moment they can least afford a bill. So he builds the kind that open for anyone, with nothing to pay and nothing to sign up for."
 },
 {
  "q": "Where do the facts on Neighbor Radio come from?",
  "a": "Public sources such as the U.S. Census Bureau, Pew Research Center and the founding documents, plus the communities themselves. Every answer lists its sources at the bottom."
 },
 {
  "q": "How do I reach him?",
  "a": "Email hello@davidzatara.com."
 }
];
export const ICONS: Record<string, string> = {"arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "out": "<path d=\"M7 17L17 7M9 7h8v8\"/>", "book": "<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M9 7h6\"/>", "puzzle": "<path d=\"M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z\"/>", "route": "<circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "church": "<path d=\"M12 2v4M10 4h4M6 21V11l6-4 6 4v10M10 21v-5h4v5\"/>", "heart": "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>", "radio": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 8l10-5\"/><circle cx=\"15\" cy=\"14\" r=\"2.5\"/><path d=\"M6 13h4M6 16h4\"/>", "pin": "<path d=\"M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "home": "<path d=\"M3 11l9-7 9 7v9H3z\"/><path d=\"M9 20v-6h6v6\"/>", "brief": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18\"/>", "hat": "<path d=\"M4 17h16M6 17v-3a6 6 0 0 1 12 0v3M10 8.5V6h4v2.5\"/><path d=\"M3 17v2h18v-2\"/>", "layers": "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/><path d=\"M3 17.5l9 4.5 9-4.5\" opacity=\".6\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12l3 3 5-6\"/>", "alert": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v6M12 16.5v.5\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18\"/>", "eye": "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "star": "<path d=\"M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.5l1.1-6L3.4 9.3l6-.8z\"/>", "circle": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12h8\"/>"};

export const GROUPS = [
 {
  "id": "community",
  "title": "Family and community",
  "sub": "For parents, and for neighbors who need help nearby",
  "icon": "heart"
 },
 {
  "id": "learning",
  "title": "Learning and publishing",
  "sub": "For reading the founding documents and sharing what you know",
  "icon": "book"
 },
 {
  "id": "faith",
  "title": "Faith",
  "sub": "For neighbors who want to read, pray and pass faith on to their kids",
  "icon": "church"
 }
];
export const LESSONS = [
 {
  "years": "2011\u20132016",
  "era": "Under the ground",
  "idea": 0,
  "part": "ground"
 },
 {
  "years": "2014\u20132025",
  "era": "Sherwood Digital",
  "idea": 2,
  "part": "build"
 },
 {
  "years": "2016\u20132024",
  "era": "Operations work",
  "idea": 1,
  "part": "flow"
 }
];
export const SOON = [
 [
  "Native Americans",
  "About 3 in 100",
  "U.S. Census Bureau, 2020 Census"
 ],
 [
  "Jewish Americans",
  "About 2 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Latter-day Saints",
  "About 2 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Muslim Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Hindu Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Buddhist Americans",
  "About 1 in 100",
  "Pew Research Center, 2023\u201324"
 ],
 [
  "Sikh Americans",
  "Too few to measure well",
  "Pew Research Center, 2012"
 ]
];
export const CHECKS = [
 [
  "Who counted?",
  "A census, a survey, or police records?"
 ],
 [
  "Out of how many?",
  "\"Up 40%\" means little until you know the starting number."
 ],
 [
  "Compared to what?",
  "One group's number only means something next to everyone else's, measured the same way."
 ],
 [
  "What's left out?",
  "Every count misses someone. Ask who."
 ]
];

/* Brand story for featured projects: what moment each one is for, and what a visitor walks away with.
   Cards and case studies lead with these instead of content counts. */
export type Moment = [icon: string, moment: string, gets: string];
export type Story = {
  note?: string;
  hood?: string[];
  hook: string; promise: string; moments: Moment[]; momentsTitle: string;
  insight?: string; problem?: string; built?: string[]; result?: string;
  dial?: [string, string][];
  answer?: { q: string; steps: [string, string, string][]; checked: string };
  proof?: { title: string; rows: [string, number][]; note: string; source: string; url: string };
};
export const STORY: Record<string, Story> = {
 "neighbor-radio": {
  hood: ["No database. Every answer, holiday, word and timeline is a text file checked against one schema on every build.", "An admin that commits to GitHub: anyone can change any word from a form, and the same schema check runs before it saves, so a form can't break the site.", "Audio uploads straight from the browser to Vercel Blob, at any length. Nothing autoplays and there are no computer voices."],
  hook: "For the moment you don't know what to say.",
  promise: "Plain answers about the faiths, cultures and holidays of the people next door, so you know what to say, what to bring and how to show up.",
  momentsTitle: "Made for these moments",
  moments: [
   ["home", "Someone new moved in next door", "“Is it rude to ask ‘Where are you from?’”"],
   ["star", "Their holiday is coming up", "“What is Ramadan, and how do I wish a Muslim neighbor well?”"],
   ["church", "You're invited to a service", "What to expect at a church, mosque, synagogue, gurdwara or powwow"],
   ["heart", "Someone just lost someone", "“What is shiva, and should I visit?”"]
  ],
  problem: "Most people want to be good neighbors. They just don't want to say the wrong thing. So they don't ask, and headlines and guesses fill the gap.",
  insight: "People don't need a course on world religions. They need the one right thing to say at the door.",
  built: [
   "Start from your situation. Pick the sentence that fits, like “My neighbor's holiday is coming up,” and get the few answers that matter right now.",
   "First-visit guides for eight places, from a church to a powwow: what to wear, what to bring and what not to do.",
   "A holiday calendar with dates for the next few years, and a plain way to wish anyone well.",
   "Recorded conversations in neighbors' own words, sorted by topic like stations on a dial."
  ],
  result: "You walk in knowing what to wear, what to bring and what to say.",
  dial: [["88.5","Understanding each other"],["91.7","Family"],["95.1","Heritage and identity"],["98.7","Faith and beliefs"],["100.7","Minds next door"],["102.9","Why we're here"],["105.3","Holidays and customs"],["107.3","Doubt and hard days"]],
  answer: {
   q: "Am I American enough?",
   steps: [
    ["Mind", "What's true", "The 14th Amendment says all persons born or naturalized here are citizens. Nothing in it mentions skin, last names or religion."],
    ["Heart", "What it feels like", "It's tiring to be asked where you're really from when the answer is Fresno."],
    ["Hands", "What to do", "If you're the neighbor, say it out loud sometime: “You belong here.”"]
   ],
   checked: "The last time you decided someone wasn't quite from here, what were you looking at?"
  },
  proof: {
   title: "Hispanic adults who most often call themselves simply “American”",
   rows: [["Immigrants", 4], ["Second generation", 22], ["Third generation", 33]],
   note: "From the answer to “Am I American enough?” Every answer lists the sources it was checked against.",
   source: "Pew Research Center, 2020",
   url: "https://www.pewresearch.org/short-reads/2020/09/24/the-ways-hispanics-describe-their-identity-vary-across-immigrant-generations/"
  }
 },
 "moex": {
  note: "Your child processes deeper, questions longer, notices what everyone else scrolled past. That is not a deficit. That is a frequency most people cannot pick up. When the environment fits the mind, the output is extraordinary. That is not despite how your child is built. It is because of it.",
  hood: ["Plain HTML, CSS and a little JavaScript. No framework, no build step, no account.", "Nothing a visitor does leaves their device. Sources and corrections are published on the site.", "A full Spanish edition, kept in step with the English."],
  hook: "For the day you start to wonder.",
  promise: "Every visitor starts with one sentence and gets one plain next step, not a flood of advice.",
  momentsTitle: "Start with the sentence that fits",
  moments: [
   ["eye", "“I'm starting to wonder.”", "Short guides for each step, in plain words"],
   ["check", "“We just got a diagnosis.”", "A path for parents, teens, adults or loved ones"],
   ["heart", "“We're in a hard moment.”", "Calm games and a toolkit for hard days"],
   ["bulb", "“I found out as an adult.”", "A path made for adults diagnosed later in life"]
  ],
  built: [
   "Separate paths for parents, adults, teens and loved ones, so each person only sees what fits them.",
   "Short guides for each step, plus a toolkit for routines, appointments and hard days.",
   "Calm games for any age, and a full Spanish version.",
   "Private by design: no account, and nothing a visitor does leaves their device. Sources and corrections are published."
  ]
 },
 "hope-for-americans": {
  hood: ["Everything that changes lives in one file. Add one object and the tile, its page, the sitemap, the structured data and the FAQ schema all update.", "Next.js 15 with TypeScript strict. Static pages; the only client code is the text-size control and the shelf index.", "Build fails if an internal link or a page's meta tags break, so a renamed page never ships half-connected."],
  hook: "Say what's going on. Get one website and one first step.",
  promise: "Ten free websites for faith, family and local help, behind one front door.",
  momentsTitle: "Pick the sentence that fits",
  moments: [
   ["heart", "“I have a new baby.”", "Mama Shepherd, plain answers from pregnancy on"],
   ["eye", "“My child thinks or learns differently.”", "MOEx, guides for parents of neurodivergent kids"],
   ["home", "“I need food, housing or bill help.”", "Shepherd Flagstaff, local help in one list"],
   ["book", "“I want to read the Bible.”", "Free Scripture, in short readable scenes"]
  ],
  problem: "Each free website was built for a different need: family, mental health, local help, learning and faith. As the list grew, visitors arrived with no idea which one was theirs, and a page of logos did not help them choose.",
  insight: "Nobody is looking for a website by name. They're looking for the sentence that sounds like their day.",
  result: "One clear front door. Each visitor sees one website and one first step instead of ten choices."
 }, "fable-pixels": {
  hook: "For the child who wants to choose what happens next.",
  promise: "Bible stories kids step inside. Your child picks what they would do, then hears what really happened. Every word read aloud, with puzzles after each story.",
  momentsTitle: "What do you want to explore?",
  moments: [
   ["star", "Being brave", "Daniel and the Lions: would you keep praying if it were against the rules?"],
   ["heart", "Big feelings", "Jonah and the Big Fish, for the days when running away sounds easier"],
   ["home", "Coming home", "The Lost Sheep: why go looking for just one?"],
   ["globe", "In English and Spanish", "Switch the language of every story with one tap"]
  ],
  problem: "Kids' apps are built to keep a child tapping and a parent paying.",
  insight: "A child can finish a story, feel good, and put the tablet down.",
  built: ["Four choices in every story, then the real ending read aloud.","Calm mode makes the scary parts gentler, and every word can be read aloud.","Puzzles after each story, and paths that sort stories by what a child is feeling.","Every story in English and Spanish."],
  result: "A child chooses, listens, and learns what really happened, without being kept on the screen."
 },
 "digital-lutheran-church": {
  hook: "For the hour you need a prayer and there's no church nearby.",
  promise: "A quiet place to pray each day, with this hour's prayer, this Sunday's Gospel and plain answers about the faith. No account needed.",
  momentsTitle: "Pray at any hour",
  moments: [
   ["star", "Morning", "Morning Prayer (Matins): psalms, a reading and the Song of Zechariah, about 15 minutes"],
   ["heart", "Evening", "Evening Prayer (Vespers): light, thanks for the day, and the Song of Mary"],
   ["home", "Bedtime", "Night Prayer (Compline): confession, a psalm and a blessing"],
   ["check", "Four minutes", "One psalm, one reading, one prayer, for the days when that's all there is"]
  ],
  problem: "A congregation's website has to serve its own building. Someone far from one, or between Sundays, has nowhere to go.",
  insight: "The church has prayed at these hours for over a thousand years. Put them on any phone.",
  built: ["The day's prayer and readings, matched to the church year, on the home page.","Four set prayers, each one readable or read aloud.","What Jesus said about everyday things: short studies from the Gospels.","A church finder, for the day you want to walk in somewhere."],
  result: "Anyone can walk with Jesus between Sundays, one short step at a time."
 },
 "free-constitution": {
  hood: ["A Python build script and Markdown, no framework. The output is a plain folder that hosts anywhere.", "Every homepage jump point is validated against the generated section anchors. A renamed heading fails the build loudly, not silently.", "Plain-English text beside every article and amendment, with the original always in view."],
  hook: "For the moment you need to know your rights.",
  promise: "Every word of the Constitution, plus a plain-English version you can read anytime. Nothing steering you.",
  momentsTitle: "Questions people are asking right now",
  moments: [
   ["eye", "“Can police search my phone?”", "The Fourth Amendment, in the original and in plain English"],
   ["book", "“Do I have to answer police questions?”", "A situation card with the amendment behind it"],
   ["globe", "“What are my rights at a protest?”", "The First Amendment, with what it does and doesn't cover"],
   ["check", "Start with the Preamble", "The documents in full, searchable and in plain order"]
  ],
  problem: "Most sites about the Constitution want to tell you what it means. Few just let you read it.",
  insight: "The text stands on its own. Read the documents and decide what they say.",
  built: ["Every article and amendment, with a plain-English version beside the original.","Situation cards that start from a real moment and point to the right amendment.","Full search across the Constitution, the Declaration and the Bill of Rights."],
  result: "A citizen reads the document itself, in minutes, with nothing in the way."
 },
 "sherwood-digital": {
  hook: "For the person with something worth sharing and no budget to publish it.",
  promise: "Free help turning what you know into a book, podcast, course or shop. The work ships in your name.",
  momentsTitle: "Tell us what you have",
  moments: [
   ["book", "A story only you can tell", "A book, edited, designed and published"],
   ["radio", "A voice people should hear", "A podcast, recorded and released"],
   ["bulb", "Something you know how to teach", "A course, built and hosted"],
   ["home", "Something your congregation makes", "A storefront, set up and handed over"]
  ],
  problem: "Congregations and community groups often have the most worth sharing and the least to spend on it. Publishing services are priced for people who already have a platform and a budget.",
  insight: "We are just the hands. The work is always yours.",
  built: ["Every project ships in the client's name, at no cost, funded by the community.","One form to start: tell us what you have.","The same skills from eleven years of agency work, now offered free to congregations."],
  result: "What you carry reaches the people it was meant for."
 },
 "mama-shepherd": {
  hook: "For the hard hours, from pregnancy through the school years.",
  promise: "Plain answers sorted by your child's age, with a verse when you need one and help near you.",
  momentsTitle: "Choose your child's age, then your question",
  moments: [
   ["heart", "Expecting", "What's normal, what isn't, and when to call"],
   ["home", "Newborn", "The 3 a.m. questions, answered plainly"],
   ["star", "Toddler and preschool", "Sleep, food, tantrums and the rest"],
   ["book", "School years", "Friends, screens, worries and growing up"]
  ],
  problem: "A parenting app makes its money off knowing you are awake.",
  insight: "With nothing to sell, a site can simply answer the question and point you to real help.",
  result: "A tired parent gets one plain answer and a next step."
 },
 "shepherd-flagstaff": {
  hook: "For the day you need help near Flagstaff.",
  promise: "Food, shelter, money help and health care in Flagstaff. Each entry is current and ready to call.",
  momentsTitle: "Pick what you need",
  moments: [
   ["home", "Food", "Pantries and meals, with hours"],
   ["star", "Shelter", "Where to sleep tonight"],
   ["check", "Money help", "Rent, bills and emergency aid"],
   ["heart", "Health care", "Clinics that see you without insurance"]
  ],
  problem: "A search engine sells the top spot to whoever pays.",
  insight: "This list answers to the town, not to advertisers.",
  result: "One list, current, and ready to call."
 },
 "free-scripture": {
  hook: "For anyone who wants to read the Bible and not be sold to.",
  promise: "A calm Bible reader with three translations and full search. Just the words.",
  momentsTitle: "Start anywhere",
  moments: [
   ["book", "Pick a book", "Short, readable scenes, with the verse beside each one"],
   ["eye", "Search any word", "Every verse that uses it, across three translations"],
   ["star", "Read a scene", "The story in plain words, then the text itself"],
   ["check", "Keep your place", "Come back to where you left off, on any device"]
  ],
  problem: "Most Bible apps make money from your attention, so they are built to keep you tapping, not reading.",
  insight: "A reader should be calm. Just the words.",
  result: "Someone opens the Bible and reads, with nothing pulling at them."
 },
 "numbers-world": {
  note: "Numerology has been around since ancient Greece. Most sites that teach it are built to keep you guessing, not to hand you the system. This one teaches you the whole thing, step by step, so you can read any chart yourself.",
  hook: "For the number you keep catching on the clock.",
  promise: "Free numerology, honestly done. Type what you saw and read what it reflects, described, never predicted, with every step of the math shown.",
  momentsTitle: "Start with what you noticed",
  moments: [
   ["eye", "A repeating number", "11:11, 333, 444: what the tradition says it reflects"],
   ["star", "Your birth date", "Life Path, planes and grid, with every step of the reduction on screen"],
   ["check", "Your blueprint", "Where your Life Path meets the year you're in"],
   ["book", "The method itself", "Chaldean vs. Pythagorean, a glossary and a bibliography"]
  ],
  problem: "Most numerology sites are built to sell readings. The method stays hidden so the reading stays for sale.",
  insight: "Show every step of the math, and the reader can do it themselves. A way to learn it, not a fortune.",
  result: "A reader sees the whole system, step by step, and decides for themselves what to make of it.",
  hood: [
   "The calculation engine is ported to TypeScript and reproduces the acceptance cases exactly, including hidden master numbers and the full reduction ladder.",
   "Zero client JavaScript by default. The reveal is one framework-free custom element that loads only when it scrolls into view.",
   "Static output, dual light and dark themes, with plane colors identical across themes because they carry meaning."
  ]
 },
 "luthers-world": {
  hook: "For faith basics at your own pace, at any age.",
  promise: "Gentle, plain lessons on the Lord's Prayer, the Creeds and the Small Catechism. Tap any church word and it explains itself.",
  momentsTitle: "Pick a lesson",
  moments: [
   ["book", "The Lord's Prayer", "One line at a time, in everyday words"],
   ["star", "The Creeds", "What the church believes, and why it says it out loud"],
   ["check", "The Small Catechism", "Luther's short answers, with puzzles and stamps"],
   ["bulb", "Any church word", "Tap it and it explains itself"]
  ],
  problem: "Confirmation classes are designed for a room full of teenagers with a pastor and a schedule.",
  insight: "No room, no calendar, no age requirement. The text is there when you are ready for it.",
  result: "A kid, or a grown-up, learns the basics in everyday words."
 }
};



/* Audience doors on the home page: one path per kind of visitor. */
export const DOORS = [
 { id: "hire", icon: "brief", title: "I'm hiring or looking for a partner", line: "See how he works, then the proof.", href: "/how-he-works/", cta: "How he works" },
 { id: "press", icon: "book", title: "I'm writing about David or his work", line: "Bio, headshot, logos and how to cite.", href: "/press/", cta: "Press and partners" },
 { id: "need", icon: "home", title: "Our church can't afford a website", line: "Sherwood Digital builds it with you, free, in your name.", href: "https://sherwooddigital.org/", cta: "Sherwood Digital", out: true },
 { id: "curious", icon: "radio", title: "I came from Neighbor Radio", line: "Who David is, in three lines, then the full story.", href: "#who", cta: "Who he is" }
];

/* How he works: four habits, each tied to the work that shows it. */
export const HABITS = [
 { title: "Read what's underneath", from: "Drill sites, 2011–2016", text: "One thin tube of soil speaks for a whole hillside. So before trusting a number, he asks who got counted and who got missed.", shows: [["neighbor-radio", "Every answer on Neighbor Radio lists the sources it was checked against."]] },
 { title: "Do the job before you teach it", from: "Sherwood Digital, 2014–2025", text: "He never hired someone for a job he hadn't done himself. He did it, wrote the steps down, then handed them off.", shows: [["neighbor-radio", "Anyone can change any word from a form, and the same check he wrote runs before it saves."]] },
 { title: "Watch the handoff, not the people", from: "CIK Power Telecom, 2016–2019", text: "Every team did its job and work still went missing. The problem lives in the space between teams.", shows: [["hope-for-americans", "One front door hands each visitor to the right site with one first step."]] },
 { title: "Start from the person, not the product", from: "Hope for Americans, 2024–now", text: "Every site opens with a sentence a real person would say, like \"We just got a diagnosis,\" and gives one next step.", shows: [["moex", "Four starting sentences, four paths."], ["neighbor-radio", "Pick your moment: a new neighbor, a holiday, an invitation, a loss."]] }
];
export const SKILLS = [
 ["Data and sources", ["neighbor-radio", "numbers-world"]],
 ["Content systems with schema checks", ["neighbor-radio", "hope-for-americans"]],
 ["Build pipelines that fail loudly", ["free-constitution", "hope-for-americans"]],
 ["Static sites, no database", ["neighbor-radio", "free-constitution", "numbers-world"]],
 ["Product design", ["hope-for-americans", "moex", "neighbor-radio"]],
 ["Plain-language writing", ["neighbor-radio", "free-constitution", "moex"]],
 ["Accessibility and reading comfort", ["moex", "neighbor-radio", "numbers-world"]],
 ["Bilingual, English and Spanish", ["moex", "hope-for-americans"]],
 ["Privacy by design", ["moex", "neighbor-radio"]]
] as [string, string[]][];

/* Press kit */
export const BIO = {
 short: "David Zatara is an engineer and data scientist in Flagstaff, Arizona, who builds free websites that answer the questions his neighbors ask.",
 medium: "David Zatara is an engineer and data scientist in Flagstaff, Arizona. He spent fifteen years in engineering, data and business, including eleven years running Sherwood Digital, a marketing agency for healthcare professionals. Today he builds free websites with the volunteers behind Hope for Americans, including Neighbor Radio, MOEx and Free Scripture, each one started by a question a neighbor asked.",
 long: "David Zatara is an engineer and data scientist in Flagstaff, Arizona. He began on drill sites as a geotechnical engineer, where one thin tube of soil had to speak for a whole hillside, a habit he still applies to every number he publishes. He founded Sherwood Digital in 2014 and grew it past 100 healthcare clients over eleven years, then carried its name into a charity that helps congregations publish for free. Along the way he lined up clean-water data across fifteen countries for UNICEF and fixed how work moved between teams at a telecom company. Since 2024 he has built free websites with the volunteers behind Hope for Americans, including Neighbor Radio, plain and sourced answers about the faiths, cultures and holidays of the people next door. Every site he builds starts with a question a neighbor asked. He builds them free because he watched the web turn into subscriptions, including the sites people reach for in a hard moment, and he thinks help you need today should open today, with no bill attached."
};

/* The three disciplines the site is about, and the projects that prove each one. */
export const DISCIPLINES = [
 { id: "data", title: "Data", line: "Numbers you can check. Every one names who counted it.", proofs: [["neighbor-radio", "Every answer lists the sources it was checked against."], ["numbers-world", "Every step of the math on screen."]] },
 { id: "engineering", title: "Engineering", line: "Systems that fail loudly and can't be broken by a form.", proofs: [["neighbor-radio", "No database. One schema checks every file on build and before every save."], ["free-constitution", "A Python build that fails on a single broken anchor."], ["hope-for-americans", "One data file drives every page, sitemap and schema."]] },
 { id: "web", title: "Web development", line: "Free, fast, accessible sites people can use at 3 a.m.", proofs: [["hope-for-americans", "Next.js 15, static, mobile first."], ["moex", "No framework, no account, nothing leaves the device."], ["numbers-world", "Zero client JavaScript by default."]] }
];
/* Built with the Hope for Americans volunteers; full catalog on hopeforamericans.net */
export const ALSO = [
 ["Fable Pixels", "fable-pixels", "/icons/fable-pixels.svg"], ["Digital Lutheran Church", "digital-lutheran-church", "/icons/digital-lutheran-church.png"], ["Free Scripture", "free-scripture", "/icons/free-scripture.svg"],
 ["Luther's World", "luthers-world", "/icons/luthers-world.png"], ["Mama Shepherd", "mama-shepherd", "/icons/mama-shepherd.svg"], ["Shepherd Flagstaff", "shepherd-flagstaff", "/icons/shepherd-flagstaff.png"], ["Sherwood Digital", "sherwood-digital", "/icons/sherwood-digital.png"]
] as [string, string, string][];

/* Institutions Neighbor Radio's answers are checked against. Names only: counts change, names don't. */
export const SOURCES = [
 "Pew Research Center", "U.S. Census Bureau", "Congress.gov", "National Archives", "Library of Congress", "Smithsonian",
 "CDC", "National Institute of Mental Health", "988 Suicide & Crisis Lifeline", "Encyclopaedia Britannica", "Stanford Encyclopedia of Philosophy", "Harvard Pluralism Project",
 "Sefaria", "My Jewish Learning", "Quran.com", "Hindu American Foundation", "Sikh Coalition", "National Congress of American Indians"
];
export const CREDENTIALS = [
 ["Geotechnical and civil engineering", "AESCO, 2011–2016. Drill sites and quality plans."],
 ["IBM Data Science Professional Certificate", "2021"],
 ["Founder, Sherwood Digital", "2014–2025. A marketing agency for healthcare professionals, 100+ clients."],
 ["Clean-water data for UNICEF", "2015–2018, across fifteen countries."],
 ["Operations and process improvement", "CIK Power Telecom, 2016–2019; Pediatrics Board Review, 2022–2024."]
] as [string, string][];

/* What David says yes to. The kind of work, and the values behind it. */
export const YES = [
 ["Free tools for neighbors", "A website that answers the one question a congregation, a nonprofit or a town keeps getting asked. Free to open, with no account and no bill, for the people who need it that day."],
 ["Numbers a newsroom can check", "Plain-language answers and data for shows, reporters and teachers, with every source named."],
 ["Finding where work goes missing", "A process that's slow for no reason anyone can see. He watches the handoffs and writes down the fix."]
] as [string, string][];
