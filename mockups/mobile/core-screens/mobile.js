const app = document.querySelector('#app')
const start = new URLSearchParams(location.search).get('screen')
const screens = ['Home', 'Spaces', 'Contest detail', 'Play']
const ids = ['home', 'spaces', 'detail', 'play']
const nav = [
  ['Home', 'newspaper-variant-outline', 'home'],
  ['Spaces', 'account-group-outline', 'spaces'],
  ['Play', 'gamepad-variant-outline', 'play'],
  ['Activity', 'calendar-check-outline', 'activity'],
  ['You', 'account-outline', 'you'],
]
const icon = (name) =>
  '<i class="ic" aria-hidden="true">' + glyphs[name] + '</i>'
const btn = (label, action, cls = '') =>
  '<button class="' + cls + '" data-act="' + action + '">' + label + '</button>'
const ib = (label, name, action) =>
  '<button class="icon-btn" aria-label="' +
  label +
  '" data-act="' +
  action +
  '">' +
  icon(name) +
  '</button>'
const cta = (label, action, light = false) =>
  btn(
    label + ' ' + icon('arrow-right'),
    action,
    'cta' + (light ? ' light' : ''),
  )
const heading = (title, action = '', label = '') =>
  '<div class="duo"><h2>' +
  title +
  '</h2>' +
  (action ? btn(label, action, 'link') : '') +
  '</div>'
const row = (symbol, title, sub, action, color = '') =>
  btn(
    (symbol === 'photo'
      ? '<span class="photo-row"></span>'
      : '<span class="thumb ' + color + '">' + icon(symbol) + '</span>') +
      '<span><strong>' +
      title +
      '</strong><small>' +
      sub +
      '</small></span><i class="ic right">' +
      glyphs['chevron-right'] +
      '</i>',
    action,
    'row',
  )
const groups = [
  [
    'Friday Movie Club',
    'filmstrip',
    'gold',
    'Film stills, familiar faces and plenty of opinions.',
  ],
  [
    'Lagos Listening Club',
    'music-note',
    '',
    'For the ones who always ask, “What song is this?”',
  ],
  [
    'Naija Sports Fans',
    'soccer',
    'mint',
    'The weekend starts with a prediction slip.',
  ],
]
let screen = start,
  trail = [],
  segment = 'Joined',
  club = 0,
  judged = [],
  fixture = 0
const picks = Array(6).fill(null)
const fixtures = [
  ['Arsenal', 'Chelsea'],
  ['Liverpool', 'Spurs'],
  ['Brighton', 'Man City'],
]
const sideQs = [
  ['Will both teams score?', 'Yes', 'No'],
  ['Total goals?', '0–2', '3 or more'],
  ['Who scores first?', 'Brighton', 'Man City', 'No goals'],
]
const entries = ['Last bus home', 'One more song', 'Evening tide']
const initial = () =>
  '<div class="status" aria-hidden="true"><b>9:41</b><span>' +
  icon('signal-cellular-3') +
  ' ' +
  icon('wifi') +
  ' ' +
  icon('battery-high') +
  '</span></div>'
function header() {
  const title =
    screen === 'home'
      ? '<b class="brand"><img alt="" src="assets/fans-contest-192.png">Fans Contest</b>'
      : screen === 'detail'
        ? ib('Back', 'arrow-left', 'back') + '<b>Contest details</b>'
        : '<b>' + screens[ids.indexOf(screen)] + '</b>'
  const act =
    screen === 'home'
      ? ib('Notifications', 'bell-outline', 'inbox')
      : screen === 'spaces'
        ? ib('Search Spaces', 'magnify', 'search')
        : screen === 'play'
          ? ib('Host a contest', 'plus-circle-outline', 'host')
          : ib('Contest menu', 'dots-horizontal', 'menu')
  return (
    '<header class="head">' +
    title +
    '<span class="push"></span>' +
    act +
    '</header>'
  )
}
function tabs() {
  return (
    '<nav class="tabs" aria-label="App tabs">' +
    nav
      .map(([title, i, id]) =>
        btn(
          icon(i) + '<span>' + title + '</span>',
          id,
          id === screen ? 'on' : '',
        ),
      )
      .join('') +
    '</nav>'
  )
}
function roster() {
  return (
    '<div class="roster">' +
    groups
      .map(([name, i, color], n) =>
        btn(
          '<span class="emblem ' +
            color +
            '">' +
            icon(i) +
            '</span><small>' +
            name +
            '</small>',
          'club-' + n,
        ),
      )
      .join('') +
    '</div>'
  )
}
function home() {
  return (
    '<article class="spot"><div class="spot-photo"><span class="chip">' +
    icon('image-multiple-outline') +
    ' Creative</span></div><div class="spot-copy"><span class="eyebrow">Friday Movie Club</span><h1>Lagos in one frame</h1><p>Your club’s photos are in. You’re on the jury.</p>' +
    cta('See the shortlist', 'detail', true) +
    '</div></article><section class="section">' +
    heading('Your Spaces', 'spaces', 'See all') +
    roster() +
    '</section><section class="section">' +
    heading('Around your Spaces') +
    '<div class="contained">' +
    row(
      'music-note',
      'Amara opened the listening room',
      'Lagos Listening Club · Code Swap',
      'swap',
    ) +
    row(
      'podium',
      'The awards-night results are in',
      'Friday Movie Club · Final standings',
      'result',
      'gold',
    ) +
    '</div></section>'
  )
}
function spaces() {
  const g = groups[club]
  const art =
    club === 0
      ? '<div class="marquee"><div class="mark">FRIDAY<br>MOVIE CLUB</div></div>'
      : '<div class="space-photo" style="height:122px;background:url(' +
        (club === 1 ? 'assets/listening-club.jpg' : 'assets/terrace.jpg') +
        ') center 42% / cover"></div>'
  return (
    '<div class="seg">' +
    ['Discover', 'Joined', 'Hosting']
      .map((s) => btn(s, 'seg-' + s, s === segment ? 'sel' : ''))
      .join('') +
    '</div>' +
    (segment === 'Hosting'
      ? '<section class="section">' +
        heading('Spaces you host') +
        '<div class="contained">' +
        row(
          'music-note',
          'Lagos Listening Club',
          'Your hosted Space · View the club',
          'club-1',
        ) +
        '</div></section>'
      : segment === 'Discover'
        ? '<section class="section">' +
          heading('Find your people') +
          '<div class="contained">' +
          groups
            .map(([name, i, c, desc], n) => row(i, name, desc, 'club-' + n, c))
            .join('') +
          '</div></section>'
        : '<section class="club">' +
          art +
          '<div class="club-copy"><span class="eyebrow">Your Space</span><h1>' +
          g[0] +
          '</h1><p>' +
          g[3] +
          '</p><div class="avatars"><i>M</i><i>A</i><i>T</i><span>' +
          [32, 48, 64][club] +
          ' members · Hosted by ' +
          ['Maya', 'Amara', 'Tobi'][club] +
          '</span></div></div></section><section class="section">' +
          heading('On the club board') +
          '<div class="contained">' +
          (club === 0
            ? row(
                'photo',
                'Lagos in one frame',
                'Judging now · 3 entries',
                'detail',
              ) +
              row(
                'podium',
                'Awards-night predictions',
                'Results are in',
                'result',
                'gold',
              )
            : club === 1
              ? row(
                  'music-note',
                  'Before the first track',
                  'Code Swap · Meet your group',
                  'swap',
                )
              : row(
                  'soccer',
                  'The weekend forecast',
                  'Prediction · 3 fixtures',
                  'play',
                  'mint',
                )) +
          '</div></section><section class="section">' +
          heading('Your other Spaces') +
          '<div class="contained">' +
          groups
            .map(([name, i, c], n) =>
              n === club
                ? ''
                : row(
                    i,
                    name,
                    [
                      'Film & photography',
                      'Music & nights out',
                      'Football & matchdays',
                    ][n],
                    'club-' + n,
                    c,
                  ),
            )
            .join('') +
          '</div></section>')
  )
}
function detail() {
  return (
    '<article class="details"><div class="gallery" role="img" aria-label="Three entries showing a city bus, a saxophonist and the coast"><span class="frame"></span><span class="frame"></span><span class="frame"></span></div><span class="chip">' +
    icon('palette-outline') +
    ' Creative · Judging</span><h1>Lagos in one frame</h1>' +
    btn('Friday Movie Club ' + icon('chevron-right'), 'club-0', 'by') +
    '<p>One photograph that makes your neighbourhood feel like a scene from a film.</p><div class="facts"><div><small>Judging closes</small><strong>Sunday · 8:00 PM</strong></div><div><small>Your role</small><strong>Confirmed juror</strong></div></div></article><section class="section">' +
    heading('What you’re judging') +
    '<div class="contained">' +
    row(
      'camera-outline',
      'Story in a single frame',
      'Score each entry from 1 to 5.',
      'judge',
      'tin',
    ) +
    row(
      'trophy-outline',
      'Winner chooses the film',
      'Friday Movie Club’s next screening',
      'reward',
      'gold',
    ) +
    '</div></section>'
  )
}
function play() {
  return (
    '<div class="play-head"><h2>On the contest floor</h2>' +
    btn('Daily contests', 'daily', 'link') +
    '</div><article class="pitch"><div class="pitch-top"><span class="eyebrow">Naija Sports Fans · Prediction</span><h1>The weekend forecast</h1><p>Three fixtures. Six picks.</p></div><div class="slip">' +
    fixtures
      .map(
        ([a, b], n) =>
          '<div class="fixture"><b>' +
          a +
          ' <small>v</small> ' +
          b +
          '</b><small>' +
          ['Sat 12:30', 'Sat 17:30', 'Sun 14:00'][n] +
          '</small></div>',
      )
      .join('') +
    cta('Open prediction slip', 'slip', true) +
    '</div></article><section class="section">' +
    heading('Pick a different pace') +
    '<div class="pair">' +
    btn(
      '<small>Word Chain</small><span>BEA_</span><b>Beat to beak</b>',
      'word',
      'mini lilac',
    ) +
    btn(
      '<small>Code Swap</small><span>♫ ⇄ ♫</span><b>Before the first track</b>',
      'swap',
      'mini butter',
    ) +
    '</div></section><section class="section">' +
    heading('Play together') +
    '<div class="contained">' +
    row(
      'podium',
      'The Saturday regulars',
      'Buddy Board · Compare with friends',
      'buddy',
      'mint',
    ) +
    row(
      'trophy-outline',
      'Movie Club tournament',
      'Three rounds with the club',
      'cup',
      'gold',
    ) +
    '</div></section>'
  )
}
function render() {
  app.innerHTML =
    '<div class="app-shell">' +
    initial() +
    header() +
    '<div class="scroll">' +
    { home, spaces, detail, play }[screen]() +
    '</div>' +
    (screen === 'detail'
      ? '<div class="foot-action">' +
        cta(
          judged.length >= 3 ? 'Review your scores' : 'Judge the entries',
          'judge',
        ) +
        '</div>'
      : tabs()) +
    '<div class="safe" aria-hidden="true"></div></div><dialog class="sheet" aria-labelledby="sheet-title"></dialog>'
}
function go(next) {
  if (screen !== next) {
    trail.push(screen)
    screen = next
  }
  render()
}
function sheet(title, body) {
  const d = document.querySelector('dialog')
  d.innerHTML =
    ib('Close', 'close', 'dismiss') +
    '<h2 id="sheet-title">' +
    title +
    '</h2>' +
    body
  if (!d.open) d.showModal()
}
let entry = 0
function scoreSheet() {
  sheet(
    entries[entry],
    '<div class="frame photo" style="background-position:' +
      ['left', 'center', 'right'][entry] +
      ' center"></div><small>Entry ' +
      (entry + 1) +
      ' of 3 · Sample juror score</small><div class="choices">' +
      [1, 2, 3, 4, 5]
        .map(
          (n) =>
            '<button data-act="score-' +
            n +
            '" aria-pressed="' +
            (judged[entry] === n) +
            '">' +
            n +
            '</button>',
        )
        .join('') +
      '</div>' +
      (judged[entry]
        ? cta(entry === 2 ? 'Finish review' : 'Next entry', 'next-entry')
        : '<p>Choose a score from 1 to 5.</p>'),
  )
}
function slip() {
  const [a, b] = fixtures[fixture]
  const opts = [[a, 'Draw', b], sideQs[fixture].slice(1)]
  sheet(
    a + ' v ' + b,
    '<small>Fixture ' +
      (fixture + 1) +
      ' of 3 · Sample slip</small>' +
      opts
        .map(
          (choices, q) =>
            '<p>' +
            ['Match result', sideQs[fixture][0]][q] +
            '</p><div class="choices">' +
            choices
              .map(
                (label, n) =>
                  '<button data-act="pick-' +
                  q +
                  '-' +
                  n +
                  '" aria-pressed="' +
                  (picks[fixture * 2 + q] === label) +
                  '">' +
                  label +
                  '</button>',
              )
              .join('') +
            '</div>',
        )
        .join('') +
      (fixture > 0
        ? btn('Previous fixture', 'prev-fixture', 'link') + ' &nbsp; '
        : '') +
      cta(fixture === 2 ? 'Review picks' : 'Next fixture', 'next-fixture'),
  )
}
const sheets = {
  daily: [
    'Daily contests',
    'Today’s sample word board is open. Complete the missing word before you submit.',
    'Try Word Chain',
    'word',
  ],
  reward: [
    'Club reward',
    'The winning photographer picks the film for the next Friday Movie Club screening.',
  ],
  inbox: [
    'Notifications',
    'Maya invited you to judge Lagos in one frame.',
    'See contest',
    'detail',
  ],
  menu: [
    'Contest options',
    'Visit the community hosting this contest.',
    'Visit Friday Movie Club',
    'club-0',
  ],
  activity: [
    'Your activity',
    'Your jury invitation is confirmed. Judging closes Sunday at 8:00 PM.',
    'See contest',
    'detail',
  ],
  you: [
    'Your profile',
    'Amara · Member of Friday Movie Club, Lagos Listening Club and Naija Sports Fans.',
    'Your Spaces',
    'spaces',
  ],
  swap: [
    'Before the first track',
    'A Lagos Listening Club icebreaker. Enrol before the party, meet your assigned group and exchange codes when play opens.',
  ],
  word: [
    'Beat to beak',
    'BEAT → BEA_ → BEAK. Change one letter in each step.',
    'Reveal sample answer',
    'solution',
  ],
  solution: ['BEAT → BEAR → BEAK', 'Each word changes one letter.'],
  buddy: [
    'The Saturday regulars',
    'Buddy Board · Tobi leads with 16 points, followed by Femi on 12 and Lola on 10.',
  ],
  cup: [
    'Movie Club tournament',
    'Round 1 · Film quotes. Round 2 · Awards-night predictions. Final · Recognise the scene.',
  ],
  result: [
    'Awards-night results',
    'Final standings · Ada 20 points, Tobi 18, Amara 16.',
  ],
  host: [
    'Host a contest',
    'Choose a Space and build a contest around what your fans love. A prediction slip can include several fixtures and questions.',
    'Explore a sample slip',
    'slip',
  ],
}
function act(key) {
  if (ids.includes(key)) {
    go(key)
    return
  }
  const [action, arg, last] = key.split('-')
  if (action === 'club') {
    club = Number(arg)
    segment = 'Joined'
    go('spaces')
    return
  }
  if (action === 'seg') {
    segment = arg
    render()
    return
  }
  if (key === 'back') {
    screen = trail.pop() || 'home'
    render()
    return
  }
  if (key === 'dismiss') {
    document.querySelector('dialog').close()
    return
  }
  if (key === 'search') {
    sheet(
      'Find a Space',
      '<label>Search Spaces <input type="search" autofocus placeholder="Film, music, football"></label><div id="matches"></div>',
    )
    const input = document.querySelector('input')
    input.oninput = () =>
      (document.querySelector('#matches').innerHTML =
        groups
          .map(([name, i, c, desc], n) =>
            (name + ' ' + desc)
              .toLowerCase()
              .includes(input.value.toLowerCase())
              ? row(i, name, desc, 'club-' + n, c)
              : '',
          )
          .join('') || '<p>No matching Spaces.</p>')
    input.oninput()
    return
  }
  if (key === 'judge') {
    entry = Math.min(judged.length, 2)
    if (judged.length === 3) entry = 0
    scoreSheet()
    return
  }
  if (action === 'score') {
    judged[entry] = Number(arg)
    scoreSheet()
    return
  }
  if (key === 'next-entry') {
    if (entry < 2) {
      entry++
      scoreSheet()
    } else {
      render()
      sheet(
        'Scores recorded',
        '<p>Your three sample scores are ' + judged.join(', ') + '.</p>',
      )
    }
    return
  }
  if (key === 'slip') {
    fixture = 0
    slip()
    return
  }
  if (action === 'pick') {
    const options =
      arg === '0'
        ? [fixtures[fixture][0], 'Draw', fixtures[fixture][1]]
        : sideQs[fixture].slice(1)
    picks[fixture * 2 + Number(arg)] = options[Number(last)]
    slip()
    return
  }
  if (key === 'prev-fixture') {
    fixture--
    slip()
    return
  }
  if (key === 'next-fixture') {
    if (fixture < 2) {
      fixture++
      slip()
    } else {
      sheet(
        'Your prediction slip',
        '<p>' +
          picks.filter(Boolean).length +
          ' of 6 picks selected.</p>' +
          fixtures
            .map(
              ([a, b], i) =>
                '<p><b>' +
                a +
                ' v ' +
                b +
                '</b><br>' +
                picks
                  .slice(i * 2, i * 2 + 2)
                  .map((p) => p || 'No pick')
                  .join(' · ') +
                '</p>',
            )
            .join('') +
          cta('Edit picks', 'slip'),
      )
    }
    return
  }
  const s = sheets[key]
  if (s) sheet(s[0], '<p>' + s[1] + '</p>' + (s[2] ? cta(s[2], s[3]) : ''))
}
if (ids.includes(start)) {
  render()
  app.onclick = (e) => {
    const b = e.target.closest('button[data-act]')
    if (b) act(b.dataset.act)
  }
} else {
  app.innerHTML =
    '<div class="study"><h1>Fans Contest</h1><p>Mobile design study · Signed-in member</p><div class="devices">' +
    ids
      .map(
        (id, i) =>
          '<article><a class="device-link" href="?screen=' +
          id +
          '">' +
          screens[i] +
          ' ↗</a><iframe title="' +
          screens[i] +
          '" src="?screen=' +
          id +
          '"></iframe></article>',
      )
      .join('') +
    '</div></div>'
}
