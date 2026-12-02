const app = document.querySelector('#app')
const names = {
  activity: 'Activity',
  prediction: 'Prediction slip',
  swap: 'Code Swap',
  result: 'Personal result',
}
let screen = new URLSearchParams(location.search).get('screen')
const state = {
  tab: 'Schedule',
  fixture: 0,
  picks: ['Arsenal', null, null, null, null, null],
  boost: false,
  submitted: false,
  checked: false,
  code: '',
  error: '',
}
const matches = [
  {
    teams: ['Arsenal', 'Chelsea'],
    kits: ['#f77772', '#96b6fc'],
    time: 'Sat 5 Dec · 12:30',
    q: 'Will both teams score?',
    options: ['Yes', 'No'],
  },
  {
    teams: ['Liverpool', 'Spurs'],
    kits: ['#df6969', '#fbf7f0'],
    time: 'Sat 5 Dec · 17:30',
    q: 'Total goals?',
    options: ['0–2', '3 or more'],
  },
  {
    teams: ['Brighton', 'Man City'],
    kits: ['#a6c1ed', '#92d9ea'],
    time: 'Sun 6 Dec · 14:00',
    q: 'Who scores first?',
    options: ['Brighton', 'Man City', 'No goals'],
  },
]
const awards = [
  ['Best film', 'Market Day', 8],
  ['Best director', 'Teni Cole', 6],
  ['Best score', 'After the Rain', 6],
]
const ic = (n) => '<i aria-hidden="true" class="ic">' + glyphs[n] + '</i>'
const button = (txt, act, cls = '') =>
  '<button class="' + cls + '" data-act="' + act + '">' + txt + '</button>'
const iconButton = (txt, n, act) =>
  '<button class="icon-btn" data-act="' +
  act +
  '" aria-label="' +
  txt +
  '">' +
  ic(n) +
  '</button>'
const action = (txt, act, disabled = false) =>
  '<button class="cta full" data-act="' +
  act +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  txt +
  '</button>'
const heading = (label, extra = '') =>
  '<div class="duo"><h2>' + label + '</h2>' + extra + '</div>'
const title = (name, sub) =>
  '<strong>' + name + '</strong><span class="quiet">' + sub + '</span>'
const dateRow = (day, date, label, sub, act) =>
  button(
    '<span class="date"><small>' +
      day +
      '</small><b>' +
      date +
      '</b></span><span>' +
      title(label, sub) +
      '</span>' +
      ic('chevron-right'),
    'go-' + act,
    'event-row'
  )
const row = (sym, label, sub, act, color = '') =>
  button(
    '<span class="thumb ' +
      color +
      '">' +
      ic(sym) +
      '</span><span>' +
      title(label, sub) +
      '</span><i class="ic right">' +
      glyphs['chevron-right'] +
      '</i>',
    act,
    'row'
  )
const meter = (num, total) =>
  '<div aria-hidden="true" class="segments">' +
  Array.from(
    { length: total },
    (_, i) => '<i class="' + (i < num ? 'filled' : '') + '"></i>'
  ).join('') +
  '</div>'
function section(name, body, extra = '') {
  return (
    '<section class="section">' + heading(name, extra) + body + '</section>'
  )
}
function activity() {
  const upcoming = state.tab === 'Schedule'
  return (
    '<div class="seg">' +
    ['Schedule', 'Results']
      .map(
        (t) =>
          '<button data-act="tab-' +
          t +
          '" aria-pressed="' +
          (state.tab === t) +
          '" class="' +
          (state.tab === t ? 'sel' : '') +
          '">' +
          t +
          '</button>'
      )
      .join('') +
    '</div>' +
    (upcoming
      ? '<article class="hero-act"><span class="tagline">Lagos Listening Club</span><h1>Before the first track</h1><p>Code Swap · Room 04 is open</p>' +
        button(
          (state.checked ? 'View your check-in' : 'Open your room') +
            ' ' +
            ic('arrow-right'),
          'go-swap',
          'cta light'
        ) +
        '</article>' +
        section(
          'On your schedule',
          '<div class="whitebox ledger">' +
            dateRow(
              'Sat',
              '05',
              'The weekend forecast',
              state.submitted
                ? 'Slip submitted · View receipt'
                : 'Naija Sports Fans · Closes 12:30',
              'prediction'
            ) +
            dateRow(
              'Sun',
              '06',
              'Lagos in one frame',
              'Friday Movie Club · Judging closes 20:00',
              'jury'
            ) +
            '</div>'
        ) +
        section(
          'Your latest result',
          '<div class="whitebox ledger">' +
            row(
              'trophy-outline',
              'Awards night picks',
              '1st of 24 · 20 points',
              'go-result',
              'gold'
            ) +
            '</div>'
        )
      : section(
          'Your results',
          '<div class="whitebox ledger">' +
            row(
              'filmstrip',
              'Awards night picks',
              'Friday Movie Club · Final result',
              'go-result',
              'gold'
            ) +
            (state.submitted
              ? row(
                  'clipboard-text-outline',
                  'The weekend forecast',
                  'Submission received · Results pending',
                  'receipt',
                  'mint'
                )
              : '') +
            '</div>'
        )) +
    section(
      'Your competitions',
      '<div class="whitebox ledger">' +
        row(
          'podium',
          'Buddy Boards',
          'Your groups and invitations',
          'buddy',
          'tin'
        ) +
        '</div>'
    )
  )
}
function options(q, choices, pts) {
  const idx = state.fixture * 2 + q
  return (
    '<div class="opt-row">' +
    choices
      .map(
        (v, i) =>
          '<button data-act="pick-' +
          q +
          '-' +
          i +
          '" aria-pressed="' +
          (state.picks[idx] === v) +
          '">' +
          v +
          '<small>' +
          pts[i] +
          ' pts</small></button>'
      )
      .join('') +
    '</div>'
  )
}
function prediction() {
  if (state.submitted)
    return (
      '<div class="inside"><article class="whitebox"><span class="stamp">' +
      ic('check') +
      ' Submission received</span><h1 style="margin:12px 0">The weekend forecast</h1><p>Your six picks are in. Your result will appear when the fixtures are graded.</p></article>' +
      section('Submitted picks', summary()) +
      '</div>'
    )
  const m = matches[state.fixture],
    count = state.picks.filter(Boolean).length
  const side = (n) =>
    '<div class="side"><i class="shirt" style="--kit:' +
    m.kits[n] +
    '"></i>' +
    m.teams[n] +
    '</div>'
  return (
    '<div class="inside"><p class="crumb">Naija Sports Fans</p><h1>The weekend forecast</h1><p class="subtitle">Picks close Saturday at 12:30.</p><div class="match"><span class="tagline">Fixture ' +
    (state.fixture + 1) +
    ' of 3</span><div class="duel">' +
    side(0) +
    '<span class="versus">VS</span>' +
    side(1) +
    '</div><div class="match-time">' +
    m.time +
    '</div></div><div class="fixture-nav">' +
    ['ARS · CHE', 'LIV · TOT', 'BHA · MCI']
      .map(
        (v, i) =>
          '<button aria-pressed="' +
          (i === state.fixture) +
          '" data-act="fixture-' +
          i +
          '">' +
          v +
          '</button>'
      )
      .join('') +
    '</div><div class="strip"><b>Your picks</b><span>' +
    count +
    ' of 6 selected</span></div>' +
    meter(count, 6) +
    '<article class="whitebox question"><small class="tagline soft">Pick ' +
    (state.fixture * 2 + 1) +
    '</small><h2>Match result</h2>' +
    options(0, [m.teams[0], 'Draw', m.teams[1]], [3, 4, 3]) +
    '</article><article class="whitebox question"><small class="tagline soft">Pick ' +
    (state.fixture * 2 + 2) +
    '</small><h2>' +
    m.q +
    '</h2>' +
    options(
      1,
      m.options,
      m.options.map(() => 2)
    ) +
    (state.fixture === 0
      ? '<button data-act="boost" class="boost" aria-pressed="' +
        state.boost +
        '" ' +
        (!state.picks[1] ? 'disabled' : '') +
        '>' +
        ic('star-outline') +
        ' Double up <span>' +
        (state.boost ? 'On' : 'Off') +
        ' · ±4 pts</span></button>'
      : '') +
    '</article></div>'
  )
}
function summary() {
  return (
    '<div class="whitebox">' +
    matches
      .map(
        (m, i) =>
          '<div class="result-row"><div>' +
          title(
            m.teams.join(' v '),
            state.picks
              .slice(i * 2, i * 2 + 2)
              .map((p) => p || 'Pick needed')
              .join(' · ') + (i === 0 && state.boost ? ' · Double up' : '')
          ) +
          '</div></div>'
      )
      .join('') +
    '</div>'
  )
}
function swap() {
  const members = [
    ['A', 'Ada · You', state.checked],
    ['T', 'Tobi', true],
    ['L', 'Lola', false],
  ]
  return (
    '<div class="inside"><p class="crumb">Lagos Listening Club</p><h1>Before the first track</h1><p class="subtitle">Code Swap · Enrolled · Room 04</p><article class="ticket"><div class="ticket-top"><div><p class="tagline">Your exchange code</p><div class="code" aria-label="Your code 4618"><b>4</b><b>6</b><b>1</b><b>8</b></div></div><div class="record" aria-hidden="true"></div></div><div class="ticket-bottom"><p>Share this number with someone in Room 04.</p></div></article><div style="margin:14px 0">' +
    (state.checked
      ? '<div class="ok"><strong>' +
        ic('check-circle-outline') +
        ' You’re checked in</strong><p>Your group is waiting for Lola.</p></div>'
      : '<div class="whitebox"><label class="text-label" for="room-code">Enter a groupmate’s code</label><input id="room-code" class="digits" type="text" inputmode="numeric" maxlength="4" placeholder="– – – –" autocomplete="off" value="' +
        state.code +
        '"><p id="error" class="err" role="status">' +
        state.error +
        '</p><details class="aide"><summary>Try a sample exchange</summary>Tobi shares 5824. Enter it to check yourself in.</details></div>') +
    '</div>' +
    heading(
      'Room 04',
      '<span class="meta">' +
        (state.checked ? 2 : 1) +
        ' of 3 checked in</span>'
    ) +
    meter(state.checked ? 2 : 1, 3) +
    '<div class="whitebox ledger" style="margin-top:9px">' +
    members
      .map(
        ([a, n, done]) =>
          '<div class="room-row"><b class="avatar">' +
          a +
          '</b><b>' +
          n +
          '</b><small class="' +
          (done ? 'done' : '') +
          '">' +
          (done ? 'Checked in' : 'Waiting') +
          '</small></div>'
      )
      .join('') +
    '</div></div>'
  )
}
function result() {
  return (
    '<div class="inside"><article class="movie"><div class="movie-top"><span class="tagline">Friday Movie Club · Final result</span><h1>Awards night picks</h1><div class="rank"><b>1st</b><small>of 24 fans</small></div></div><div class="movie-foot"><b>Ada · You</b><strong>20 points</strong></div></article><div class="prize" style="margin:12px 0 16px">' +
    ic('ticket-outline') +
    '<div><strong>You’re picking Friday’s film.</strong><small>Host reward · Message Maya with your choice.</small></div></div>' +
    heading('How you scored') +
    '<div class="whitebox ledger">' +
    awards
      .map(
        ([q, v, n]) =>
          '<div class="result-row">' +
          ic('check-circle-outline') +
          '<div><b>' +
          v +
          '</b><small>' +
          q +
          ' · Correct pick</small></div><span class="mark-score">+' +
          n +
          ' pts</span></div>'
      )
      .join('') +
    '</div>' +
    headingWithGap() +
    '</div>'
  )
}
function headingWithGap() {
  return (
    '<div style="margin-top:16px">' +
    heading('The final standings') +
    '<div class="whitebox ledger">' +
    row(
      'podium',
      'Contest scoreboard',
      'See where the other fans placed',
      'standings',
      'tin'
    ) +
    '</div></div>'
  )
}
function footer() {
  if (screen === 'activity')
    return (
      '<nav class="tabs">' +
      [
        ['Home', 'newspaper-variant-outline', 'home'],
        ['Spaces', 'account-group-outline', 'spaces'],
        ['Play', 'gamepad-variant-outline', 'play'],
        ['Activity', 'calendar-check-outline', 'activity'],
        ['You', 'account-outline', 'you'],
      ]
        .map(([n, s, a]) =>
          button(
            ic(s) + '<span>' + n + '</span>',
            a,
            a === 'activity' ? 'on' : ''
          )
        )
        .join('') +
      '</nav>'
    )
  let c = ''
  if (screen === 'prediction')
    c = state.submitted
      ? action('Back to Activity', 'go-activity')
      : action(
          state.fixture === 2
            ? 'Review picks'
            : 'Next fixture ' + ic('arrow-right'),
          state.fixture === 2 ? 'review' : 'next'
        )
  if (screen === 'swap')
    c = state.checked
      ? action('Back to Activity', 'go-activity')
      : action('Check in', 'check-in', state.code.length !== 4)
  if (screen === 'result')
    c = action(ic('share-variant-outline') + ' Share result', 'share')
  return '<div class="foot-action">' + c + '</div>'
}
function render() {
  app.innerHTML =
    '<div class="app-shell"><div class="status" aria-hidden="true"><b>9:41</b><span>' +
    ic('signal-cellular-3') +
    ' ' +
    ic('wifi') +
    ' ' +
    ic('battery-high') +
    '</span></div><header class="head">' +
    (screen !== 'activity'
      ? iconButton('Back to Activity', 'arrow-left', 'go-activity')
      : '') +
    '<b>' +
    names[screen] +
    '</b></header><div class="scroll">' +
    { activity, prediction, swap, result }[screen]() +
    '</div>' +
    footer() +
    '<div class="safe" aria-hidden="true"></div></div><dialog class="sheet" aria-labelledby="sheet-title"></dialog>'
}
function show(label, html) {
  const d = app.querySelector('dialog')
  d.innerHTML =
    iconButton('Close', 'close', 'close') +
    '<h2 id="sheet-title">' +
    label +
    '</h2>' +
    html
  d.showModal()
}
function act(a) {
  if (a.startsWith('go-')) {
    const dest = a.substring(3)
    if (dest === 'jury') {
      location.href = '../core-screens/index.html?screen=detail'
      return
    }
    screen = dest
    render()
    return
  }
  if (a === 'activity') {
    state.tab = 'Schedule'
    render()
    return
  }
  if (['home', 'spaces', 'play'].includes(a)) {
    location.href = '../core-screens/index.html?screen=' + a
    return
  }
  if (a === 'you') {
    show(
      'Ada’s profile',
      '<p>Member of Friday Movie Club, Lagos Listening Club and Naija Sports Fans.</p>'
    )
    return
  }
  if (a.startsWith('tab-')) {
    state.tab = a.substring(4)
    render()
    return
  }
  if (a.startsWith('fixture-')) {
    state.fixture = Number(a.slice(8))
    render()
    return
  }
  if (a.startsWith('pick-')) {
    const [q, v] = a.slice(5).split('-').map(Number)
    const m = matches[state.fixture]
    state.picks[state.fixture * 2 + q] = (
      q === 0 ? [m.teams[0], 'Draw', m.teams[1]] : m.options
    )[v]
    render()
    return
  }
  if (a === 'boost') {
    state.boost = !state.boost
    render()
    return
  }
  if (a === 'next') {
    state.fixture++
    render()
    return
  }
  if (a === 'review') {
    const left = state.picks.filter((p) => !p).length
    show(
      'Review your slip',
      summary() +
        (left
          ? '<p>' +
            left +
            ' picks remaining.</p>' +
            action('Finish picks', 'missing')
          : action('Submit sample slip', 'submit'))
    )
    return
  }
  if (a === 'missing') {
    state.fixture = Math.floor(state.picks.indexOf(null) / 2)
    render()
    return
  }
  if (a === 'submit') {
    state.submitted = true
    render()
    return
  }
  if (a === 'receipt') {
    screen = 'prediction'
    render()
    return
  }
  if (a === 'check-in') {
    if (state.code !== '5824') {
      state.error =
        state.code === '4618'
          ? 'That’s your code. Enter a groupmate’s code.'
          : 'That code doesn’t match this sample room.'
      document.querySelector('#error').textContent = state.error
      return
    }
    state.checked = true
    render()
    return
  }
  if (a === 'standings') {
    show(
      'Contest scoreboard',
      '<p>Friday Movie Club · Awards night picks</p><ol><li>Ada · 20 points</li><li>Maya · 18 points</li><li>Tobi · 16 points</li></ol><small>Top three of 24 fans</small>'
    )
    return
  }
  if (a === 'share') {
    show(
      'Share preview',
      '<p><b>Ada placed 1st in Awards night picks.</b></p><p>20 points · Friday Movie Club</p><small>Sample result card</small>'
    )
    return
  }
  if (a === 'buddy') {
    show(
      'Your Buddy Boards',
      '<p><b>The Saturday regulars</b></p><p>Tobi leads on 16 points, Femi has 12 and Lola has 10.</p>'
    )
    return
  }
  if (a === 'close') app.querySelector('dialog').close()
}
if (Object.hasOwn(names, screen)) {
  render()
  app.onclick = (e) => {
    const b = e.target.closest('button[data-act]')
    if (b) act(b.dataset.act)
  }
  app.oninput = (e) => {
    if (e.target.id !== 'room-code') return
    state.code = e.target.value.replace(/\D/g, '').slice(0, 4)
    e.target.value = state.code
    state.error = ''
    document.querySelector('#error').textContent = ''
    document.querySelector('[data-act="check-in"]').disabled =
      state.code.length !== 4
  }
} else {
  app.innerHTML =
    '<div class="study"><h1>Fans Contest</h1><p>Mobile design study · Playing and results</p><div class="devices">' +
    Object.entries(names)
      .map(
        ([id, label]) =>
          '<article><a class="device-link" href="?screen=' +
          id +
          '">' +
          label +
          ' ↗</a><iframe title="' +
          label +
          '" src="?screen=' +
          id +
          '"></iframe></article>'
      )
      .join('') +
    '</div></div>'
}
