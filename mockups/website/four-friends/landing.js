const campaigns = {
  friends: {
    title: 'Who gets to pick Friday’s movie?',
    description:
      'Maya starts a Space for her Friday movie friends. This week everyone photographs their neighbourhood like a film still. Two friends judge the entries. The winner chooses Friday’s movie.',
    steps: [
      ['Invite', 'The Friday Movie Club group chat'],
      ['Play', 'A one-photo creative challenge'],
      ['Celebrate', 'Let the winner pick the film'],
    ],
    photo: 'assets/shortlist.jpg',
    alt: 'Photo entries showing a city bus, a saxophonist and the coast',
    caption: 'Friday Movie Club · Sample Space',
  },
  brand: {
    title: 'Give the regulars a reason to dig through the crates.',
    description:
      'A record shop starts a weekly music quiz in its Space. Fans who know the deep cuts get a moment in the spotlight, and the winner picks a record from the shop.',
    steps: [
      ['Host', 'A Friday deep-cuts quiz'],
      ['Reward', 'A record of the winner’s choice'],
      ['Bring them back', 'A different genre next Friday'],
    ],
    photo: 'assets/listening-club.jpg',
    alt: 'Friends browsing records at a neighbourhood music shop',
    caption: 'Record shop Fridays · Sample brand campaign',
  },
  creator: {
    title: 'Let your listeners help open the show.',
    description:
      'A DJ invites listeners into a Space before a listening party. Fans trade codes at the door, then share cover artwork for a jury to score.',
    steps: [
      ['Meet in person', 'Code Swap at the listening party'],
      ['Create', 'Fan-made cover art'],
      ['Reward', 'Feature the winning artwork at the next set'],
    ],
    photo: 'assets/listening-club.jpg',
    alt: 'Three music fans looking through records together',
    caption: 'The listening party · Sample campaign',
  },
}
function selectButton(group, value) {
  document
    .querySelectorAll('[data-' + group + ']')
    .forEach((button) =>
      button.setAttribute(
        'aria-pressed',
        String(button.dataset[group] === value),
      ),
    )
}
function campaign(key) {
  const item = campaigns[key]
  selectButton('campaign', key)
  const photo = document.querySelector('#campaign-photo')
  photo.src = item.photo
  photo.alt = item.alt
  document.querySelector('#campaign-caption').textContent = item.caption
  document.querySelector('#campaign-content').innerHTML =
    '<h3>' +
    item.title +
    '</h3><p>' +
    item.description +
    '</p><dl>' +
    item.steps
      .map(
        ([name, value]) =>
          '<div><dt>' + name + '</dt><dd>' + value + '</dd></div>',
      )
      .join('') +
    '</dl>'
}
document
  .querySelectorAll('[data-campaign]')
  .forEach(
    (button) => (button.onclick = () => campaign(button.dataset.campaign)),
  )
function openLinkedCampaign() {
  campaign(location.hash === '#brand-space' ? 'brand' : 'friends')
}
openLinkedCampaign()
window.addEventListener('hashchange', openLinkedCampaign)
for (const link of document.querySelectorAll(
  'a[href="#brand-space"], .actions a[href="#hosts"]',
)) {
  link.addEventListener('click', () =>
    campaign(link.hash === '#brand-space' ? 'brand' : 'friends'),
  )
}

const formats = [
  {
    name: 'Creative',
    title: 'Lagos in one frame',
    space: 'Nollywood Lovers',
    art: 'photos',
    detail:
      'Fans submit their photos. Jurors score the entries. Try judging the three-photo shortlist for how well it captures the city.',
    prompt: 'What score would you give the first frame?',
    choices: ['1', '2', '3', '4', '5'],
    response: 'Sample juror score recorded.',
  },
  {
    name: 'Word Chain',
    title: 'From beat to beak',
    space: 'Wordplay Social',
    art: 'chain',
    visual: 'BEAT <i>→</i> BEA_',
    detail:
      'Use the given letters to fill connected words in order. In this example, change one letter at each step.',
    prompt: 'BEAT → BEA_ → BEAK. Which word fits the middle?',
    choices: ['BEAR', 'BOOK', 'BOAT'],
    answer: 'BEAR',
    response: 'BEAT → BEAR → BEAK. Each step changes one letter.',
  },
  {
    name: 'Quiz',
    title: 'Know your Afrobeats?',
    space: 'Lagos Listening Club',
    art: 'quiz',
    visual: 'A <i>B</i> C',
    detail:
      'Answer each question before the round closes. A host can use submission zones to reward early correct answers.',
    prompt: 'Which instrument is associated with Fela Kuti?',
    choices: ['Saxophone', 'Harp', 'Cello'],
    answer: 'Saxophone',
    response: 'Fela Kuti was known for playing the saxophone.',
  },
  {
    name: 'Prediction',
    title: 'The weekend forecast',
    space: 'Naija Sports Fans',
    art: 'pitch',
    visual: 'ARS <i>v</i> CHE',
    detail:
      'Build one slip across three fixtures. Try the first of six picks before kickoff.',
    prompt: 'Arsenal v Chelsea · Match result',
    choices: ['Arsenal', 'Draw', 'Chelsea'],
    response:
      'Sample pick saved. Your other fixtures are Liverpool v Spurs and Brighton v Man City.',
  },
  {
    name: 'Moment',
    title: 'Catch that detail',
    space: 'Nollywood Lovers',
    art: 'moment',
    detail:
      'A picture, a question and one tap to answer. Look closely at the listening room.',
    prompt: 'What is the group holding?',
    choices: ['A vinyl sleeve', 'A film reel', 'A match ticket'],
    answer: 'A vinyl sleeve',
    response: 'It’s a vinyl sleeve.',
  },
  {
    name: 'Word Reveal',
    title: 'Behind the letters',
    space: 'Wordplay Social',
    art: 'reveal',
    visual: 'V I _ Y L',
    detail:
      'A theme and a few visible letters are your clues. Find the hidden words, then submit the board.',
    prompt: 'Record shop finds · V I _ Y L',
    choices: ['VINYL', 'VIOLA', 'VOCAL'],
    answer: 'VINYL',
    response: 'The missing letter is N. The word is VINYL.',
  },
  {
    name: 'Code Swap',
    title: 'Meet before the music',
    space: 'Lagos Listening Club',
    art: 'swap',
    visual: 'AFRO <i>⇄</i> BEAT',
    detail:
      'Enrol before the party. When play opens, meet your assigned group online or at the venue and exchange codes. The first groups to finish take the winning places.',
    prompt:
      'Your code is AFRO. Your groupmate shares BEAT. Which code do you enter?',
    choices: ['BEAT', 'AFRO'],
    answer: 'BEAT',
    response:
      'That records your sample check-in. Your groupmate enters your code on their own device.',
  },
  {
    name: 'Vote',
    title: 'Choose the encore',
    space: 'Lagos Listening Club',
    art: 'vote',
    visual: '64% <i>/</i> 36%',
    detail:
      'See how the room voted on the last song of the night. Here’s the published result from a sample vote.',
    prompt: 'The encore result',
    result: 'Side A · 64%   /   Side B · 36%',
  },
]
const games = document.querySelector('#games')
games.innerHTML = formats
  .map(
    (game, index) =>
      '<button class="game" data-game="' +
      index +
      '"><span class="game-art ' +
      game.art +
      '" aria-hidden="true"><b>' +
      (game.visual || '') +
      '</b></span><span class="game-info"><small>' +
      game.name +
      '</small><strong>' +
      game.title +
      '</strong><span>' +
      game.space +
      '</span></span><i aria-hidden="true">↗</i></button>',
  )
  .join('')
const dialog = document.querySelector('dialog')
const demo = document.querySelector('#demo')
function openGame(index) {
  const game = formats[index]
  demo.innerHTML =
    '<p class="kicker">' +
    game.name +
    ' · Sample contest</p><h2 id="demo-title">' +
    game.title +
    '</h2><small>' +
    game.space +
    '</small><p>' +
    game.detail +
    '</p>' +
    (game.art === 'photos' || game.art === 'moment'
      ? '<img class="demo-img" alt="' +
        (game.art === 'photos'
          ? 'Shortlist featuring a yellow bus, a saxophonist and the coast'
          : 'Music fans with a vinyl sleeve') +
        '" src="' +
        (game.art === 'photos'
          ? 'assets/shortlist.jpg'
          : 'assets/listening-club.jpg') +
        '">'
      : '') +
    '<strong>' +
    game.prompt +
    '</strong><div class="choices"></div><p role="status"></p>'
  const choices = demo.querySelector('.choices')
  if (game.result) choices.textContent = game.result
  for (const choice of game.choices || []) {
    const button = document.createElement('button')
    button.textContent = choice
    button.setAttribute('aria-pressed', 'false')
    button.onclick = () => {
      for (const other of choices.children)
        other.setAttribute('aria-pressed', String(other === button))
      demo.querySelector('[role=status]').textContent =
        (game.answer
          ? game.answer === choice
            ? 'Correct. '
            : 'Good try. '
          : '') + game.response
    }
    choices.append(button)
  }
  dialog.showModal()
}
games
  .querySelectorAll('button')
  .forEach(
    (button) => (button.onclick = () => openGame(Number(button.dataset.game))),
  )
dialog.querySelector('.close').onclick = () => dialog.close()

const boards = {
  live: {
    title: 'Awards night predictions',
    sub: 'Live contest ranking',
    unit: 'pts',
    desc: 'See the standings change as each award is announced.',
    rows: [
      ['Amara O.', 18],
      ['Tobi A.', 16],
      ['Ada E.', 14],
    ],
  },
  buddy: {
    title: 'The Saturday regulars',
    sub: 'Invite-only Buddy Board',
    unit: 'pts',
    desc: 'Invite friends from the same contest. Pick how many win and choose a reward. This group plays for Saturday breakfast.',
    rows: [
      ['Tobi A.', 16],
      ['Femi B.', 12],
      ['Lola K.', 10],
    ],
  },
  space: {
    title: 'Friday Movie Club',
    sub: 'Weekly Space leaderboard',
    unit: 'pts',
    desc: 'Follow the wider Space across contests. This sample shows the weekly standings.',
    rows: [
      ['Ada E.', 86],
      ['Amara O.', 78],
      ['Tobi A.', 72],
    ],
  },
}
let nextResult = false
function board(key) {
  selectButton('board', key)
  const b = boards[key]
  const advanced = key === 'live' && nextResult
  const rows = advanced
    ? [
        ['Tobi A.', 21],
        ['Amara O.', 20],
        ['Ada E.', 16],
      ]
    : b.rows
  document.querySelector('#standings').innerHTML =
    '<div class="board-label"><span>' +
    b.sub +
    '</span><small>Sample</small></div><h3>' +
    b.title +
    '</h3><p>' +
    b.desc +
    '</p><ol>' +
    rows
      .map(
        ([name, score], i) =>
          '<li><small>0' +
          (i + 1) +
          '</small><span class="initial">' +
          name.charAt(0) +
          '</span><b>' +
          name +
          '</b><strong>' +
          score +
          ' ' +
          b.unit +
          '</strong></li>',
      )
      .join('') +
    '</ol>' +
    (key === 'live'
      ? '<button id="next-result">' +
        (advanced ? 'Reset sample ranking' : 'Reveal the next award') +
        ' →</button>'
      : '')
  const next = document.querySelector('#next-result')
  if (next)
    next.onclick = () => {
      nextResult = !nextResult
      board('live')
      document.querySelector('#next-result').focus()
    }
}
document
  .querySelectorAll('[data-board]')
  .forEach((button) => (button.onclick = () => board(button.dataset.board)))
board('live')
const position = document.querySelector('#position')
position.oninput = () => {
  const rank = Number(position.value)
  document.querySelector('#order').textContent = rank + ' of 100'
  document.querySelector('#points').textContent =
    (rank <= 25 ? 100 : rank <= 75 ? 90 : 80) + ' pts'
}
