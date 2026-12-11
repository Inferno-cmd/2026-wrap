/*
  The cards in "2026 Wrapped" story mode. Edit freely.

  kind     title | words | count | stat | pick | outro
  theme    night | rose | peach | sun | lilac | aqua | sky   (the colour world of the card)
  seconds  how long it plays before moving on by itself (leave out to wait for a tap)
  emoji    the big floating emoji (optional)
*/
export const cards = [
  {
    id: 'title', kind: 'title', theme: 'night', emoji: '✨',
    big: '2026 Wrapped',
    text: 'My year, in a few taps.',
    seconds: 5,
  },
  {
    id: 'words', kind: 'words', theme: 'rose',
    kicker: 'My year in three words',
    words: ['Brave.', 'Hopeful.', 'Growing.'],
    seconds: 6,
  },
  {
    id: 'business', kind: 'stat', theme: 'peach', emoji: '🥟',
    kicker: 'Biggest leap',
    big: 'My own business',
    text: 'In April I started selling chips, samosas and blended juice.',
    seconds: 6,
  },
  {
    id: 'menu', kind: 'count', theme: 'sun', emoji: '🧃',
    kicker: 'The plot twist',
    from: 3, to: 6,
    text: 'products on my menu after the market shifted and I adapted.',
    seconds: 6,
  },
  {
    id: 'school', kind: 'stat', theme: 'lilac', emoji: '🎓',
    kicker: 'Most chased',
    big: 'Grad school',
    text: 'Applications, scholarships and a lot of research for study in the United States.',
    seconds: 6,
  },
  {
    id: 'swim', kind: 'stat', theme: 'aqua', emoji: '🏊‍♀️',
    kicker: 'New skill unlocked',
    big: 'Swimming',
    text: 'Something I couldn’t do before. Now I can.',
    seconds: 6,
  },
  {
    id: 'ai', kind: 'stat', theme: 'sky', emoji: '💻',
    kicker: 'Now learning',
    big: 'AI & digital skills',
    text: 'Building practical skills for the next chapter.',
    seconds: 6,
  },
  {
    id: 'lesson', kind: 'stat', theme: 'rose', emoji: '🌱',
    kicker: 'Top lesson',
    big: 'Keep going',
    text: 'Progress is not always visible, but it still counts.',
    seconds: 6,
  },
  {
    id: 'pick', kind: 'pick', theme: 'night', emoji: '🔮',
    kicker: 'Pick a card for 2027',
    text: 'Tap one to see what is waiting.',
  },
  {
    id: 'outro', kind: 'outro', theme: 'sun', emoji: '🌅',
    big: 'On to 2027',
    text: 'Thank you for walking through my year with me.',
  },
];

/* The pool the "pick a card" game deals from (three random ones each time). */
export const goals = [
  { emoji: '🎓', text: 'Fully funded graduate study in the US' },
  { emoji: '💻', text: 'Practical AI and digital skills' },
  { emoji: '🥟', text: 'A growing business' },
  { emoji: '💼', text: 'Meaningful work' },
  { emoji: '🌍', text: 'More financial independence' },
  { emoji: '📚', text: 'Keep learning and growing' },
  { emoji: '🏡', text: 'A better future for my family and community' },
];
