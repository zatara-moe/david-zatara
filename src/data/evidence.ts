/* The problem each case study solves, backed by published research, and what the site does about it.
   Every number here is dated and names its source, so it stays true without upkeep.
   value: the big number shown. meter: 0–100 fill for the bar (leave out for non-percent numbers).
   compare: an optional second bar for "everyone else". */

export type Stat = { value: string; meter?: number; compare?: { meter: number; label: string }; label: string; source: string; url: string };
export type Chart = { title: string; rows: [string, number][]; source: string; url: string };
export type Evidence = {
  /* One headline number for the homepage slider and cards. */
  headline: { value: string; label: string; source: string };
  problem: string;
  stats: Stat[];
  chart?: Chart;
  more?: { source: string; url: string }[];
  fixes: [string, string][];
  walkaway: string;
};

export const EVIDENCE: Record<string, Evidence> = {
  moex: {
    headline: { value: '61%', label: 'of U.S. autism centers had waits of more than four months for an evaluation', source: 'Survey of 111 autism centers, 2023' },
    problem:
      "For parents, most practical help starts only after a diagnosis, and the wait for one can run for months. For adults it is harder. Many were told they had something else first. When the right answer finally comes, there is little written for them and no pill for autism itself, so the path forward is counseling, phone calls and appointments. That is exhausting when talking to strangers is part of what is hard.",
    stats: [
      { value: '61%', meter: 61, label: 'of U.S. autism centers had a wait of more than four months for an evaluation. 15% had a wait of more than a year.', source: 'Survey of 111 U.S. autism centers, Cognoa, USC and UC Irvine, 2023', url: 'https://www.cms.gov/files/document/wait-times-and-processes-autism-diagnostic-evaluations-first-report-survey-autism-centers-us.pdf' },
      { value: '1 in 4', meter: 25, label: 'autistic adults were given a different psychiatric diagnosis before learning they were autistic. For women it was nearly 1 in 3.', source: 'Kentrou et al., eClinicalMedicine, 2024', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11001629/' },
      { value: '62%', meter: 62, compare: { meter: 16, label: 'Other adults: 16%' }, label: 'of autistic adults find it hard to book a doctor by phone.', source: 'Doherty et al., BMJ Open, 2022', url: 'https://bmjopen.bmj.com/content/bmjopen/12/2/e056904.full.pdf' },
    ],
    more: [
      { source: 'No medication is approved for autism’s core traits: The Carlat Report, 2026', url: 'https://www.thecarlatreport.com/articles/6385-pharmacological-treatments-for-autism' },
      { source: 'The services cliff for young adults: Drexel Autism Institute, 2015', url: 'https://drexel.edu/~/media/Files/autismoutcomes/publications/LCO%20Fact%20Sheet%20Services%20Cliff.ashx' },
    ],
    fixes: [
      ['Families wait months for an evaluation before help starts', 'Parents start reading short, plain guides today, with no diagnosis needed'],
      ['Adults are often told it was something else for years', 'A path written for adults who found out later in life'],
      ['Phone calls, intake forms and waiting rooms are hard', 'Nothing to call, book or sign up for, and everything stays on your own device'],
    ],
    walkaway: 'Parents start learning today instead of after the waiting list. Adults understand what is going on, and what to do next, without picking up the phone.',
  },

  'neighbor-radio': {
    headline: { value: '26%', label: 'of Americans know all or most of their neighbors', source: 'Pew Research Center, 2025' },
    problem:
      "Most people want to be good neighbors. They just don't want to say the wrong thing. Few people really know the families around them, and fewer know their faith or their holidays, so they don't ask, and headlines and guesses fill the gap.",
    stats: [
      { value: '26%', meter: 26, label: 'of Americans know all or most of their neighbors. 12% don’t know any of them.', source: 'Pew Research Center, 2025', url: 'https://www.pewresearch.org/short-reads/2025/05/08/how-connected-do-americans-feel-to-their-neighbors/' },
      { value: '14 of 32', meter: 44, label: 'is the average score when Americans answer basic questions about religion. That is less than half.', source: 'Pew Research Center, 2019', url: 'https://www.pewresearch.org/short-reads/2019/07/23/6-facts-about-what-americans-know-about-religion/' },
      { value: '76%', meter: 76, compare: { meter: 46, label: 'People who don’t know a Muslim: 46%' }, label: 'of people who know a Muslim can name Ramadan as an Islamic holy month.', source: 'Pew Research Center, 2019', url: 'https://www.pewresearch.org/short-reads/2019/07/23/6-facts-about-what-americans-know-about-religion/' },
    ],
    fixes: [
      ['Most people barely know the families around them', 'Pick your moment, like a new neighbor, a holiday or a loss, and get the few answers that matter'],
      ['Most Americans know little about other faiths', 'Plain answers about faiths, cultures and holidays, with no course to take'],
      ['Knowing someone changes what you understand', 'Recorded conversations in neighbors’ own words'],
    ],
    walkaway: 'The confidence to knock, and something kind and right to say when the door opens.',
  },

  'hope-for-americans': {
    headline: { value: '49%', label: 'of adults who went without mental health care they needed didn’t know where to get it', source: 'SAMHSA, 2023' },
    problem:
      "Free help for faith, family and hard days already exists, but people don't find it. Many assume help will cost money, and many don't know where to start. A page of website logos doesn't solve that, because nobody looks for help by a website's name.",
    stats: [
      { value: '60%', meter: 60, label: 'of adults who felt they needed mental health care and didn’t get it said it would cost too much.', source: 'National Survey on Drug Use and Health, SAMHSA, 2023', url: 'https://www.samhsa.gov/data/report/2023-nsduh-annual-national-report' },
      { value: '49%', meter: 49, label: 'said they didn’t know how or where to get it.', source: 'National Survey on Drug Use and Health, SAMHSA, 2023', url: 'https://www.samhsa.gov/data/report/2023-nsduh-annual-national-report' },
    ],
    fixes: [
      ['People assume help will cost money', 'Every website behind the front door is free to open'],
      ['People don’t know where to start', 'Say what’s going on in one sentence, and get one website and one first step'],
    ],
    walkaway: 'One free website and one first step, chosen in seconds.',
  },

  'free-constitution': {
    headline: { value: '18%', label: 'of Americans can’t name a single First Amendment right', source: 'Annenberg Public Policy Center, 2025' },
    problem:
      "People are told they have rights, but few can name them, and the founding documents are written in 200-year-old language. When a right matters most, like a police stop, a protest or trouble at school, there's no time to read the original or sort through someone's opinion of it.",
    stats: [
      { value: '18%', meter: 18, label: 'of Americans can’t name a single First Amendment right. Only 9% can name all five.', source: 'Annenberg Public Policy Center, 2025', url: 'https://www.annenbergpublicpolicycenter.org/americans-knowledge-of-civics-increases-annenberg-survey-finds/' },
      { value: '21%', meter: 21, label: 'think the First Amendment protects the right to bear arms. That right is in the Second.', source: 'Annenberg Public Policy Center, 2025', url: 'https://www.annenbergpublicpolicycenter.org/americans-knowledge-of-civics-increases-annenberg-survey-finds/' },
    ],
    chart: {
      title: 'Americans who can name each First Amendment right',
      rows: [['Freedom of speech', 79], ['Freedom of religion', 48], ['Right to assemble', 36], ['Freedom of the press', 34], ['Right to petition', 12]],
      source: 'Annenberg Public Policy Center, 2025',
      url: 'https://www.annenbergpublicpolicycenter.org/americans-knowledge-of-civics-increases-annenberg-survey-finds/',
    },
    fixes: [
      ['Few people can name their rights', 'Every article and amendment in plain English, with the original beside it'],
      ['Rights get mixed up between amendments', 'Search any word across the Constitution, the Declaration and the Bill of Rights'],
      ['Rights matter most in a stressful moment', 'Situation cards for a police stop, a protest, school and work'],
    ],
    walkaway: 'What the Constitution actually says about their situation, in plain English, before they need it.',
  },

  'numbers-world': {
    headline: { value: '3 in 10', label: 'U.S. adults consult astrology, tarot or a fortune teller every year', source: 'Pew Research Center, 2025' },
    problem:
      "Curiosity about numbers is common, and a whole industry sells the answers. Most numerology sites keep the method hidden, so the reading stays for sale and the visitor keeps coming back.",
    stats: [
      { value: '3 in 10', meter: 30, label: 'U.S. adults consult astrology, tarot cards or a fortune teller at least once a year.', source: 'Pew Research Center, 2025', url: 'https://www.pewresearch.org/religion/2025/05/21/3-in-10-americans-consult-astrology-tarot-cards-or-fortune-tellers/' },
      { value: '$2.3B', label: 'is what Americans spent on psychic services in 2025.', source: 'IBISWorld, 2025', url: 'https://www.ibisworld.com/united-states/market-size/psychic-services/4413/' },
    ],
    fixes: [
      ['Readings are sold and the method is hidden', 'Every step of the math is on screen, so anyone can check it'],
      ['People see a number on the clock and wonder', 'Type it in and see what the tradition says it reflects'],
      ['Paid readings promise to predict the future', 'It describes and explains, and leaves the future to you'],
    ],
    walkaway: 'The answer, plus the skill to work out the next one without anyone’s help.',
  },
};
