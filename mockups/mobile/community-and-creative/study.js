const root = document.querySelector('#app')
const base = '../core-screens/'
const screens = {
  space: 'Space detail',
  entry: 'Creative entry',
  jury: 'Juror scoring',
  board: 'Buddy Board',
}
let page = new URLSearchParams(location.search).get('screen')
const trail = []
const brief =
  'One photograph that makes your neighbourhood feel like a scene from a film.'
const entries = [
  {
    art: 'bus',
    desc: 'A yellow bus on a wet street at dusk',
    member: 'Ada',
    initial: 'A',
  },
  {
    art: 'song',
    desc: 'A saxophonist under the evening lights',
    member: 'Tobi',
    initial: 'T',
  },
  {
    art: 'tide',
    desc: 'A fishing boat on the shore at sunset',
    member: 'Lola',
    initial: 'L',
  },
]
const state = {
  joined: false,
  photo: 0,
  upload: null,
  submitted: false,
  juror: 1,
  scores: [4, null, null],
  draft: [4, null, null],
  boardTab: 'Scores',
  invited: false,
}
const ic = (n) => '<i class="ic" aria-hidden="true">' + glyphs[n] + '</i>'
const b = (label, action, cls = '', attrs = '') =>
  '<button data-act="' +
  action +
  '" class="' +
  cls +
  '" ' +
  attrs +
  '>' +
  label +
  '</button>'
const ib = (name, label, act) =>
  b(ic(name), act, 'icon-btn', 'aria-label="' + label + '"')
const section = (label, extra = '') =>
  '<div class="section-top between"><h2 class="h2">' +
  label +
  '</h2>' +
  extra +
  '</div>'
const loc = (label, act) => b(ic('filmstrip') + label, act, 'community')
const line = (symbol, title, sub, act) =>
  b(
    '<span class="symbol">' +
      ic(symbol) +
      '</span><span><strong>' +
      title +
      '</strong><small>' +
      sub +
      '</small></span><i class="ic end">' +
      glyphs['chevron-right'] +
      '</i>',
    act,
    'simple',
  )
const mainCTA = (label, act, disabled = false) =>
  b(label, act, 'cta', disabled ? 'disabled' : '')
const photo = (i, cls = 'large-photo') =>
  '<div class="art ' +
  entries[i].art +
  ' ' +
  cls +
  '" role="img" aria-label="' +
  entries[i].desc +
  '"></div>'
const tag = (t) => '<span class="pill">' + t + '</span>'
function photoPreview() {
  if (state.upload)
    return (
      '<div class="large-photo"><img alt="Your selected photograph" src="' +
      state.upload +
      '"></div>'
    )
  return photo(state.photo)
}
const selected = () => state.photo !== null || !!state.upload
function space() {
  return (
    '<div class="inside"><article><div class="clubphoto">' +
    tag(ic('account-group-outline') + ' Public Space') +
    '</div><div class="space-copy"><span class="k">Film & photography</span><h1 class="h1">Friday Movie Club</h1><p>We swap film picks, shoot little scenes and give Friday night to the winner.</p><div class="facepile"><i>M</i><i>A</i><i>T</i><small>Hosted by Maya · ' +
    (state.joined ? 33 : 32) +
    ' members</small></div></div></article><div class="spaceStats">' +
    [
      ['account-multiple-outline', 'Members', 'members'],
      ['podium', 'Standings', 'space-ranks'],
      ['trophy-outline', 'Tournaments', 'cup'],
    ]
      .map(([i, l, a]) => b(ic(i) + l, a))
      .join('') +
    '</div>' +
    section('On the club board') +
    b(
      photo(0, 'art') +
        '<span><small class="community">Creative · Open for entries</small><strong>Lagos in one frame</strong><small class="muted">Entries close Friday at 18:00</small></span>' +
        ic('chevron-right'),
      'open-brief',
      'contest-card',
    ) +
    section('Last time together') +
    '<div class="panel ledger">' +
    line(
      'filmstrip',
      'Awards night picks',
      'Final result · Ada won with 20 points',
      'awards',
    ) +
    '</div></div>'
  )
}
function entry() {
  return (
    '<div class="inside">' +
    loc('Friday Movie Club', 'club') +
    '<h1 class="h1">Lagos in one frame</h1><p class="brief">' +
    brief +
    '</p><div class="label-line">' +
    ic('clock-outline') +
    ' Entries close Friday at 18:00</div>' +
    section(
      state.submitted ? 'Submitted entry' : 'Your entry',
      state.submitted ? tag(ic('check') + ' Received') : tag('Photo'),
    ) +
    (selected()
      ? '<figure class="media">' +
        photoPreview() +
        '<figcaption><span>' +
        ic('camera-outline') +
        ' ' +
        (state.upload ? 'Your photograph' : entries[state.photo].desc) +
        '</span></figcaption></figure>'
      : '<button class="drop" data-act="choose">Choose a photograph</button>') +
    (state.submitted
      ? '<div style="margin-top:12px" class="notice">' +
        ic('check-circle-outline') +
        ' Your photograph is in. Judging follows after entries close.</div>'
      : section(
          'Choose your photograph',
          b('Remove', 'remove', 'link', selected() ? '' : 'disabled'),
        ) +
        '<div class="selection">' +
        entries
          .map((e, i) =>
            b(
              '',
              'sample-' + i,
              'art sample ' + e.art,
              'aria-label="Choose ' +
                e.desc +
                '" aria-pressed="' +
                (!state.upload && state.photo === i) +
                '"',
            ),
          )
          .join('') +
        b('From device', 'choose', 'file-btn') +
        '</div><input hidden type="file" id="file" accept="image/*"><p class="review-tip">Jurors will score how well your photograph tells a story in a single frame.</p>') +
    '</div>'
  )
}
function jury() {
  const i = state.juror,
    e = entries[i],
    count = state.scores.filter((v) => v !== null).length
  return (
    '<div class="jury-top"><div class="community">' +
    ic('filmstrip') +
    ' Friday Movie Club</div><h1 class="h1">Lagos in one frame</h1><div class="between"><span class="muted">Judging closes Sunday at 20:00</span>' +
    tag(count + ' of 3 saved') +
    '</div><div class="juror-strip">' +
    entries
      .map((_, n) =>
        b(
          (state.scores[n] !== null ? ic('check') + ' ' : '') +
            'Entry ' +
            (n + 1),
          'item-' + n,
          n === i ? 'current' : '',
          'aria-pressed="' + (i === n) + '"',
        ),
      )
      .join('') +
    '</div></div><div class="inside"><figure class="jury-plate">' +
    photo(i) +
    '<figcaption><i class="av">' +
    e.initial +
    '</i><b>Entry by ' +
    e.member +
    '</b></figcaption></figure>' +
    section('Story in a single frame') +
    '<p class="jury-copy">' +
    brief +
    '</p>' +
    section(
      'Your score',
      tag(
        state.scores[i] === null
          ? 'Unscored'
          : state.draft[i] === state.scores[i]
            ? 'Saved'
            : 'Edited',
      ),
    ) +
    '<div class="scores">' +
    [1, 2, 3, 4, 5]
      .map((n) =>
        b(
          n,
          'rate-' + n,
          '',
          'aria-label="' +
            n +
            ' out of 5" aria-pressed="' +
            (state.draft[i] === n) +
            '"',
        ),
      )
      .join('') +
    '</div><div class="scale"><span>Lowest</span><span>Highest</span></div></div>'
  )
}
const fans = [
  ['Tobi', 'T', '16', '80%', 'sage'],
  ['Femi', 'F', '12', '60%', 'lilac'],
  ['Lola', 'L', '10', '50%', ''],
]
function board() {
  return (
    '<div class="inside"><article class="boardhero"><div class="terrace"><span class="k">Invite-only · Naija Sports Fans</span><h1 class="h1">The Saturday regulars</h1><small>Femi’s Buddy Board</small></div><div class="subrow"><span>Weekend forecast</span>' +
    b('View contest ' + ic('chevron-right'), 'fixture', 'minic') +
    '</div></article><div class="reward">' +
    ic('trophy-outline') +
    '<div><b>Breakfast on Saturday</b><small>Board reward · 1 winner</small></div></div><div class="board-tabs">' +
    ['Scores', 'Winners']
      .map((t) =>
        b(
          t + (t === 'Scores' ? ' · 3' : ''),
          'tab-' + t,
          '',
          'aria-pressed="' + (state.boardTab === t) + '"',
        ),
      )
      .join('') +
    '</div>' +
    (state.boardTab === 'Scores'
      ? '<div class="panel" style="padding:0;overflow:hidden">' +
        fans
          .map(
            ([n, a, p, pct, cl], i) =>
              '<div class="rankrow ' +
              (i === 1 ? 'mine' : '') +
              '"><span class="place">' +
              (i + 1) +
              '</span><span class="av ' +
              cl +
              '">' +
              a +
              '</span><b>' +
              n +
              (i === 1 ? ' · You' : '') +
              '</b><small>' +
              pct +
              '</small><span class="pts">' +
              p +
              ' <small>pts</small></span></div>',
          )
          .join('') +
        '</div>'
      : '<div class="panel"><h3 class="smalltitle">Winner pending</h3><p class="muted">The winner appears here after the contest is graded.</p></div>') +
    section('Your invitations') +
    '<div class="panel ledger">' +
    line(
      'account-multiple-outline',
      'Tobi & Lola',
      'Accepted · On the board',
      'invites',
    ) +
    line(
      'clock-outline',
      state.invited ? 'Maya & Ada' : 'Maya',
      state.invited ? '2 invitations pending' : 'Invitation pending',
      'invites',
    ) +
    '</div></div>'
  )
}
function foot() {
  if (page === 'space')
    return (
      mainCTA(
        state.joined ? 'Open club contest' : 'Join Friday Movie Club',
        state.joined ? 'go-entry' : 'join',
      ) + (state.joined ? b('Manage membership', 'manage', 'text-action') : '')
    )
  if (page === 'entry')
    return (
      mainCTA(
        state.submitted ? 'View your entry' : 'Review entry',
        state.submitted ? 'view' : 'review',
        !selected(),
      ) +
      (state.submitted ? b('Withdraw entry', 'withdraw', 'text-action') : '')
    )
  if (page === 'jury') {
    const i = state.juror,
      all = state.scores.every((v) => v !== null)
    if (state.scores[i] !== null && state.draft[i] === state.scores[i])
      return mainCTA(
        all ? 'Review saved scores' : 'Next unscored entry',
        all ? 'all-scores' : 'next-unscored',
      )
    return mainCTA(
      state.scores[i] === null ? 'Save score' : 'Update score',
      'save',
      state.draft[i] === null,
    )
  }
  return mainCTA(ic('plus-circle-outline') + ' Invite a friend', 'invite')
}
function draw() {
  root.innerHTML =
    '<div class="app-shell"><div class="status" aria-hidden="true"><b>9:41</b><span>' +
    ic('signal-cellular-3') +
    ' ' +
    ic('wifi') +
    ' ' +
    ic('battery-high') +
    '</span></div><header class="head">' +
    ib('arrow-left', 'Back', 'back') +
    '<b>' +
    screens[page] +
    '</b></header><div class="scroll">' +
    { space, entry, jury, board }[page]() +
    '</div><div class="foot-action">' +
    foot() +
    '</div><div class="safe" aria-hidden="true"></div></div><dialog class="sheet" aria-labelledby="sheet-title"></dialog>'
}
function go(next) {
  if (page !== next) trail.push(page)
  page = next
  draw()
}
function sheet(title, body) {
  const d = root.querySelector('dialog')
  d.innerHTML =
    ib('close', 'Close', 'close') +
    '<h2 id="sheet-title">' +
    title +
    '</h2>' +
    body
  if (!d.open) d.showModal()
}
function clearUpload() {
  if (state.upload) URL.revokeObjectURL(state.upload)
  state.upload = null
}
function inviteChoices(term) {
  const normalized = term.trim().toLowerCase()
  return !normalized || 'ada @adafilms'.includes(normalized)
    ? line(
        'account-outline',
        'Ada',
        '@adafilms · ' + (state.invited ? 'Invited' : 'Invite to this board'),
        state.invited ? 'invites' : 'send',
      )
    : '<p>No matching sample fan.</p>'
}
function act(key) {
  if (key === 'close') {
    root.querySelector('dialog').close()
    return
  }
  if (key === 'back') {
    if (trail.length) {
      page = trail.pop()
      draw()
    } else if (window.parent !== window)
      window.parent.location.href = 'index.html'
    else location.href = 'index.html'
    return
  }
  if (key === 'club') {
    go('space')
    return
  }
  if (key === 'join') {
    state.joined = true
    draw()
    return
  }
  if (key === 'manage') {
    sheet(
      'Club membership',
      '<p>You’re a member of Friday Movie Club.</p>' +
        mainCTA('Leave Space', 'leave'),
    )
    return
  }
  if (key === 'leave') {
    state.joined = false
    draw()
    return
  }
  if (key === 'go-entry') {
    go('entry')
    return
  }
  if (key === 'open-brief') {
    sheet(
      'Lagos in one frame',
      '<p>' +
        brief +
        '</p><p><b>Entries close</b> · Friday at 18:00</p>' +
        mainCTA(
          state.joined ? 'Open creative entry' : 'Join and open entry',
          'join-enter',
        ),
    )
    return
  }
  if (key === 'join-enter') {
    state.joined = true
    go('entry')
    return
  }
  if (key === 'choose') {
    document.querySelector('#file').click()
    return
  }
  if (key === 'remove') {
    clearUpload()
    state.photo = null
    draw()
    return
  }
  if (key.startsWith('sample-')) {
    clearUpload()
    state.photo = Number(key.slice(7))
    draw()
    return
  }
  if (key === 'review' || key === 'view') {
    sheet(
      key === 'view' ? 'Your submitted entry' : 'Review your entry',
      photoPreview() +
        '<p>' +
        brief +
        '</p>' +
        mainCTA(
          key === 'view' ? 'Done' : 'Submit sample entry',
          key === 'view' ? 'close' : 'submit',
        ),
    )
    return
  }
  if (key === 'submit') {
    state.submitted = true
    draw()
    return
  }
  if (key === 'withdraw') {
    sheet(
      'Withdraw your entry?',
      '<p>Your photograph will leave the contest. You can enter again before the deadline.</p>' +
        mainCTA('Confirm withdrawal', 'withdraw-yes'),
    )
    return
  }
  if (key === 'withdraw-yes') {
    state.submitted = false
    draw()
    return
  }
  if (key.startsWith('item-')) {
    state.juror = Number(key.slice(5))
    draw()
    return
  }
  if (key.startsWith('rate-')) {
    state.draft[state.juror] = Number(key.slice(5))
    draw()
    return
  }
  if (key === 'save') {
    state.scores[state.juror] = state.draft[state.juror]
    draw()
    return
  }
  if (key === 'next-unscored') {
    state.juror = state.scores.indexOf(null)
    draw()
    return
  }
  if (key === 'all-scores') {
    sheet(
      'Your saved scores',
      entries
        .map(
          (e, i) =>
            '<p><b>Entry ' +
            (i + 1) +
            ' · ' +
            e.member +
            '</b> · ' +
            state.scores[i] +
            '/5</p>',
        )
        .join(''),
    )
    return
  }
  if (key.startsWith('tab-')) {
    state.boardTab = key.slice(4)
    draw()
    return
  }
  if (key === 'invite') {
    sheet(
      'Invite a friend',
      '<label>Search by Fan ID<input type="search" id="fan-search" placeholder="@adafilms"></label><div id="found">' +
        inviteChoices('') +
        '</div>',
    )
    return
  }
  if (key === 'send') {
    state.invited = true
    draw()
    sheet(
      'Invitation sent',
      '<p>Ada can accept the invitation to join your Buddy Board.</p>',
    )
    return
  }
  const sheets = {
    members: [
      'Club members',
      'Maya hosts Friday Movie Club. Members include Ada, Amara and Tobi.',
    ],
    'space-ranks': [
      'Weekly club standings',
      '1. Ada · 20 points<br>2. Maya · 18 points<br>3. Tobi · 16 points',
    ],
    cup: [
      'Movie Club tournament',
      'Round 1 · Film quotes<br>Round 2 · Awards-night predictions<br>Final · Recognise the scene',
    ],
    awards: [
      'Awards night picks',
      'Ada finished first with 20 points and gets to pick Friday’s film.',
    ],
    fixture: [
      'The weekend forecast',
      'Naija Sports Fans · Prediction<br>Three fixtures and six picks. Your Buddy Board compares invited friends’ scores on this contest.',
    ],
    invites: [
      'Board invitations',
      'Tobi · Accepted<br>Lola · Accepted<br>Maya · Pending' +
        (state.invited ? '<br>Ada · Pending' : ''),
    ],
  }
  if (sheets[key]) sheet(sheets[key][0], '<p>' + sheets[key][1] + '</p>')
}
if (Object.hasOwn(screens, page)) {
  draw()
  root.addEventListener('click', (e) => {
    const el = e.target.closest('button[data-act]')
    if (el) act(el.dataset.act)
  })
  root.addEventListener('change', (e) => {
    if (e.target.id !== 'file') return
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      sheet('Choose a photo', '<p>This brief calls for a photograph.</p>')
      return
    }
    clearUpload()
    state.upload = URL.createObjectURL(file)
    state.photo = null
    draw()
  })
  root.addEventListener('input', (e) => {
    if (e.target.id === 'fan-search')
      document.querySelector('#found').innerHTML = inviteChoices(e.target.value)
  })
} else {
  root.innerHTML =
    '<div class="study"><h1>Fans Contest</h1><p>Mobile design study · Community and creative</p><div class="devices">' +
    Object.entries(screens)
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
          '"></iframe></article>',
      )
      .join('') +
    '</div></div>'
}
