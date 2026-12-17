// Editable copy. Hand-lettered parts (headline, chart, section headings, "Is this you?", the "Get notified when applications open" button, "What happens next?")
// are drawings in src/assets/drawn/ — changing their words means redrawing them.

/** Where "Get notified when applications open" leads. */
export const EXPRESS_INTEREST_URL = 'https://avolqh.s.gy/AP'

/** Heron's main site, linked from "By Heron". */
export const HERON_URL = 'https://heronsec.ai'

export const headline = 'The most important frontier AI safety organizations need to be founded today.'

export const launch = {
  before: 'Heron is launching ',
  name: 'Wingspan,',
  after: ' a full-time program for senior Israeli founders who want to build ventures that solve the biggest problems in frontier AI safety.',
}

export const focus =
  'Our focus is safeguarding humanity from the risks of advanced AI. If your primary focus is conventional information security rather than frontier AI safety, this program is not the right fit.'

/** Under the chart. */
export const gapNote =
  '*AI systems are scaling fast. The tools to secure, test and control them aren’t keeping up. Few companies are working on that gap.'

// Text in [square brackets] is a placeholder still to be filled in; the page shows it highlighted.

export const couldBuild = [
  '[Securing frontier model weights against state-level attackers]',
  '[Evaluations and red-teaming for dangerous capabilities]',
  '[Monitoring and control of autonomous AI agents]',
  '[Compute and hardware verification]',
]
export const differentIdea = 'Have a different idea? Even better.'

/** "Not this / This" comparison. */
export const notThisThis: [string, string][] = [
  ['Stopping employees from leaking data into chatbots', 'Stopping nation-states from stealing frontier model weights'],
  ['AI-powered SOC and threat detection', 'Detecting when AI agents deceive, scheme or act outside their mandate'],
  ['Securing a company’s AI usage', 'Testing models for dangerous capabilities before release'],
  ['Compliance tooling for AI', 'Verifying where compute goes and what it’s used for'],
]

/** "What you get" facts. */
export const youGet = [
  { label: 'Funding', value: '[$X in grant / investment, on terms Y]' },
  { label: 'Salary', value: 'A salary while you build [amount]' },
  { label: 'Length', value: '12–14 weeks, full-time, starting March 2027' },
  { label: 'Cohort', value: '3–5 teams' },
  { label: 'Location', value: 'Israel-based and on site for full-timers, plus 2 funded trips to San Francisco' },
  { label: 'Mentors & access', value: 'Mentors, plus access to AI labs and compute' },
]

export const behind =
  'Heron is a Tel Aviv–based not-for-profit helping elite cybersecurity professionals become the people who secure the world’s most advanced AI systems. It runs an international fellowship, the Deep Dives seminar, hackathons and meetups, and connects people to grants and jobs.'

export const timeline = [
  { label: 'Applications open', when: '[date]' },
  { label: 'Deadline', when: '[date]' },
  { label: 'Program starts', when: 'March 2027' },
]

export const checklist = [
  'A second-time founder, or a professional with 10+ years of experience in security, ML or systems, including leadership experience.',
  'Motivated by solving the biggest challenges in frontier AI safety.',
  'Ready to go full-time when the program starts in March 2027.',
]

export const whatNext = 'We’ll reach out once applications open.'
