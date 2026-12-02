// Review fixtures are public contest summaries. Publication and entry availability are independent.
const programme = [
  {id: 'derby', type: 'prediction', format: 'Prediction', title: 'The London derby', host: 0, status: 'Open', time: 'Sat · 17:30 UTC', story: 'Naija Sports Fans gathers before kickoff to call Arsenal versus Chelsea.'},
  {id: 'one-frame', type: 'creative', format: 'Creative', title: 'The one-frame film club', host: 2, status: 'Open', time: 'Gallery open', story: 'Three fans tell a Lagos story in a single frame. Explore the published shortlist and meet the photographers.'},
  {id: 'roll-call', type: 'checkin', format: 'Code Swap', title: 'Listening party roll call', host: 1, status: 'Open', time: 'Sat · 20:00 UTC', story: 'Pair up with another listener and swap codes before the first record drops.'},
  {id: 'hidden-track', type: 'guess', format: 'Word Reveal', title: 'The hidden track list', host: 1, status: 'Open', time: 'Round in progress', story: 'Five tracks, five sets of clues. The listening club is finding the missing words in its weekend playlist.'},
  {id: 'terrace', type: 'guess', format: 'Word Chain', title: 'From pitch to terrace', host: 0, status: 'Upcoming', time: 'Sun · 16:00 UTC', story: 'A chain of football words connects the pitch to the stands. Each answer links to the next one.'},
  {id: 'opening-shot', type: 'mc', format: 'Moment', title: 'Opening shot', host: 2, status: 'Upcoming', time: 'Sun · 18:00 UTC', story: 'The film club has selected six opening frames for its next recognition round. The host will publish a frame-by-frame recap after the contest.'},
  {id: 'chants', type: 'guess', format: 'Fans Feud', title: 'What goes in the match bag?', host: 0, status: 'Finished', time: 'Answer board published', story: 'Supporters compared their guesses with the items fans most often bring to a match.', board: [['Club scarf', '42 fans'], ['Match ticket', '34 fans'], ['Water bottle', '24 fans']]},
  {id: 'encore', type: 'vote', format: 'Vote', title: 'The encore is yours', host: 1, status: 'Finished', time: 'Ballot published', story: 'The club asked fans which set should close the listening party. The host published the full count.'},
  {id: 'sleeves', type: 'mc', format: 'Quiz', title: 'Know your liner notes?', host: 1, status: 'Finished', time: 'Standings published', story: 'Ten questions on the people behind the records. Ada named every producer, guest vocalist and sleeve artist.', board: [['Ada E.', '10 / 10'], ['Femi A.', '9 / 10'], ['Tobi K.', '8 / 10']]},
  {id: 'freeze', type: 'mc', format: 'Moment', title: 'Name that frame', host: 2, status: 'Finished', time: 'Round recap published', story: 'The final frame took fans behind the camera. Revisit the host’s reveal from the closing round.', board: [['Tola B.', '960 pts'], ['Ada E.', '925 pts'], ['Femi A.', '890 pts']]},
  {id: 'next-screening', type: 'vote', format: 'Vote', title: 'What screens on Sunday?', host: 2, status: 'Open', time: 'Ballot open', story: 'Nollywood Lovers is choosing a programme for its next screening. The line-up includes a comedy short, a street documentary and a dance film.'},
  {id: 'chart-week', type: 'prediction', format: 'Prediction', title: 'Last week’s chart predictions', host: 1, status: 'Finished', time: 'Reward announced', story: 'Lagos Listening Club awarded two seats at its listening party to the fan who called every pick correctly.'}
]

const voteCounts = [['Highlife horns', 144], ['Afrobeats set', 72], ['Acoustic session', 24]]
const ballotTotal = voteCounts.reduce((total, entry) => total + entry[1], 0)
const reasons = {
  creative: 'The submission and judging tools for this showcase are in the mobile app.',
  guess: 'The mobile rounds give every fan the same clue-reveal controls.',
  vote: 'This ballot collects votes through the mobile app.',
  mc: 'Answer speed affects scoring, and this round uses the mobile timer.'
}

function voteBreakdown(showCounts) {
  return '<ul class="vote-stats">' + voteCounts.map(([label, votes]) => {
    const share = Math.round(100 * votes / ballotTotal)
    const result = showCounts ? votes + ' votes · ' + share + '%' : share + '%'
    return `<li><div><span>${label}</span><strong>${result}</strong></div><span class="vote-track" aria-hidden="true"><i style="width:${share}%"></i></span></li>`
  }).join('') + '</ul>'
}

function renderProgramme(status) {
  const visible = programme.filter(contest => status === 'All' || contest.status === status)
  document.querySelectorAll('[data-status]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.status === status)
  })
  document.querySelector('#programme-list').innerHTML = visible.map(contest => `
    <li><button class="programme-row" data-contest="${contest.id}">
      <span class="programme-format format-${contest.type}">${contest.format}</span>
      <span class="programme-title"><strong>${contest.title}</strong><small>${spaces[contest.host]}</small></span>
      <span class="programme-state">${contest.status}<span aria-hidden="true"> ↗</span></span>
    </button></li>`).join('')
}

function publishedRecap(contest) {
  if (contest.id === 'encore') return `<h3>Final count</h3>${voteBreakdown(true)}<p>${ballotTotal} votes total. Highlife horns closes the show.</p>`
  if (!contest.board) return ''
  const isFeud = contest.id === 'chants'
  const frame = contest.id === 'freeze' ? `<figure class="recap-frame"><img src="${photos}nollywood.jpg" alt="A filmmaker with a camera on set"><figcaption>Round 6 reveal · Behind the camera</figcaption></figure>` : ''
  return frame + `<h3>${isFeud ? 'The published answer board' : 'Final standings'}</h3>
    <ol class="results-list">${contest.board.map(([name,score]) => `<li><strong>${name}</strong><span>${score}</span></li>`).join('')}</ol>`
}

function showProgrammeContest(id) {
  const contest = programme.find(item => item.id === id)
  if (!contest) return
  if (id === 'chart-week') return showReward()
  const canEnter = contest.status === 'Open' && (contest.type === 'prediction' || contest.type === 'checkin')
  let actions = ''
  if (canEnter) {
    actions = contest.type === 'prediction'
      ? '<button class="primary-btn" data-pick="0">Make your prediction</button>'
      : '<button class="primary-btn" data-swap>Try the Code Swap</button>'
  } else if (id === 'one-frame') {
    actions = '<button class="primary-btn" data-gallery="0">View shortlist</button>'
  }
  const mobileNote = contest.status !== 'Finished' && reasons[contest.type]
    ? `<aside class="entry-info"><strong>Participation</strong><p>${reasons[contest.type]} Participation is available in the Fans Contest mobile app.</p></aside>` : ''
  show(contest.format + ' · ' + contest.status, contest.title,
    `<div class="contest-byline">${spaces[contest.host]} · ${contest.time}</div>
    <p>${contest.story}</p>${contest.status === 'Finished' ? publishedRecap(contest) : ''}
    <div class="choices">${actions}<button class="choice" data-space="${contest.host}">Visit the Space</button></div>${mobileNote}`)
}

function showProgrammeSpace(id) {
  const contests = programme.filter(contest => contest.host === id)
  show('Public Space', spaces[id], `<p>${['Matchday predictions and friendly rivalries.', 'Listening parties and music discoveries.', 'A community for film fans and makers.'][id]}</p>
    <ul class="space-programme">${contests.map(contest => `<li><button data-contest="${contest.id}"><strong>${contest.title}</strong><small>${contest.format} · ${contest.status}</small></button></li>`).join('')}</ul>`)
}

document.querySelector('#vote-preview').innerHTML = voteBreakdown(false)
renderProgramme('All')
document.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.dataset.status) renderProgramme(button.dataset.status)
  if (button.dataset.contest) showProgrammeContest(button.dataset.contest)
})
