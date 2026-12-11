/*
  The cards in the short, tap-through version of the story. Edit freely.

  kind     title | words | count | stat | pick | outro
  theme    night | rose | peach | sun | lilac | aqua | sky   (the colour world of the card)
  seconds  how long it plays before moving on by itself (leave out to wait for a tap)
  emoji    the big floating emoji (optional)
*/
export const cards = [
  {
    id: 'title', kind: 'title', theme: 'night', emoji: '🌙',
    kicker: '2026',
    big: 'The Year Nobody Saw',
    text: 'You thought you knew my 2026?',
    seconds: 5,
  },
  {
    id: 'words', kind: 'words', theme: 'rose',
    kicker: 'My year in three words',
    words: ['Quiet.', 'Stubborn.', 'Still here.'],
    seconds: 6,
  },
  {
    id: 'begin', kind: 'stat', theme: 'lilac', emoji: '✨',
    kicker: 'Chapter 1',
    big: 'The audacity to begin',
    text: 'A dream bigger than my circumstances, and a decision to try anyway.',
    seconds: 6,
  },
  {
    id: 'apply', kind: 'stat', theme: 'sky', emoji: '✉️',
    kicker: 'Chapter 2',
    big: 'Applications into the unknown',
    text: 'Sending applications to places I had only imagined visiting.',
    seconds: 6,
  },
  {
    id: 'wait', kind: 'stat', theme: 'aqua', emoji: '📬',
    kicker: 'Chapter 3',
    big: 'The waiting',
    text: 'Some answers took time. I kept going anyway.',
    seconds: 6,
  },
  {
    id: 'build', kind: 'count', theme: 'sun', emoji: '🧃',
    kicker: 'Chapter 4 · Built from almost nothing',
    from: 3, to: 6,
    text: 'products on my menu after I adapted the plan.',
    seconds: 6,
  },
  {
    id: 'battle', kind: 'stat', theme: 'peach', emoji: '🕯️',
    kicker: 'Chapter 5',
    big: 'The battle nobody saw',
    text: 'Deadlines, drafts and dreams competing for space in a little room.',
    seconds: 6,
  },
  {
    id: 'hope', kind: 'stat', theme: 'rose', emoji: '🌱',
    kicker: 'Chapter 6',
    big: 'Hope stayed',
    text: 'It didn’t always feel strong. It stayed anyway.',
    seconds: 6,
  },
  {
    id: 'pick', kind: 'pick', theme: 'night', emoji: '🔮',
    kicker: 'Pick a card for the next chapter',
    text: 'Tap one to see what is waiting.',
  },
  {
    id: 'outro', kind: 'outro', theme: 'sun', emoji: '🌅',
    big: 'To be continued…',
    text: 'The story isn’t over.',
  },
];

/* The pool the "pick a card" game deals from (three random ones each time). */
export const goals = [
  { emoji: '🚪', text: 'A door that finally opens' },
  { emoji: '📬', text: 'Answers worth the wait' },
  { emoji: '🌱', text: 'A little business that keeps growing' },
  { emoji: '💻', text: 'New skills, new people' },
  { emoji: '🌅', text: 'A brighter chapter' },
  { emoji: '📚', text: 'The courage to keep learning' },
  { emoji: '🏡', text: 'The life I imagined' },
];
