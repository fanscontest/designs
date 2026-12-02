// Fixed examples for the design review. A fixture only has a pick when a hosted contest includes it.
const fixtures = [
  {day: 0, league: 'Premier League', kickoff: '17:30', teams: ['Arsenal', 'Chelsea'], kits: [['#cd263b','#f3dadc'],['#2457bc','#2049a3']], contest: 'London derby predictions'},
  {day: 0, league: 'La Liga', kickoff: '20:00', teams: ['Barcelona', 'Sevilla'], kits: [['#254d9c','#a62652'],['#f1edef','#b8404b']]},
  {day: 0, league: 'Serie A', kickoff: '19:45', teams: ['Inter', 'Napoli'], kits: [['#2357ae','#242943'],['#62aed1','#3988ae']]},
  {day: 1, league: 'Premier League', kickoff: '14:00', teams: ['Liverpool', 'Tottenham'], kits: [['#b62131','#9d1c32'],['#f5f2f6','#343556']]},
  {day: 1, league: 'La Liga', kickoff: '17:30', teams: ['Real Madrid', 'Valencia'], kits: [['#f4f0ed','#d7c7a0'],['#eeeae5','#363137']]}
]
const spaces = ['Naija Sports Fans', 'Lagos Listening Club', 'Nollywood Lovers']
const entries = ['London derby predictions','Listening party roll call','The one-frame film club','Derby day with friends']
const photos = '../assets/'
const dialog = document.querySelector('#detail')
const content = document.querySelector('#detail-content')
let pick = ''

function showDay(day) {
  document.querySelectorAll('[data-day]').forEach(button => button.setAttribute('aria-pressed',Number(button.dataset.day) === day))
  const list = document.querySelector('#fixtures')
  list.innerHTML = fixtures.map((event,id) => ({event,id})).filter(({event}) => event.day === day)
    .sort((a,b) => a.event.kickoff.localeCompare(b.event.kickoff))
    .map(({event,id}) => `<button class="fixture" data-fixture="${id}"><span class="fixture-meta"><span>${event.league}</span><time>${event.kickoff}</time></span>${event.teams.map((team,i) => `<span class="team"><i class="shirt" aria-hidden="true" style="--kit:${event.kits[i][0]};--trim:${event.kits[i][1]}"></i>${team}</span>`).join('')}</button>`).join('')
  list.scrollLeft = 0
}
function show(label,title,markup) {
  content.innerHTML = `<div class="dialog-label">${label}</div><h2 id="detail-title">${title}</h2>${markup}`
  if (!dialog.open) dialog.showModal()
  else dialog.querySelector('.close').focus()
}
function showMatch(id, picking = false) {
  const event=fixtures[id]
  if (picking && event.contest) {
    const options=[event.teams[0],'Draw',event.teams[1]]
    show('Prediction · '+spaces[0], 'Who wins the derby?', `<p>${event.teams.join(' vs ')} · ${event.kickoff} UTC</p><div class="choices" role="group" aria-label="Pick an outcome">${options.map((name,i)=>`<button class="choice" data-choice="${i}" aria-pressed="${pick===name}">${name}</button>`).join('')}</div><p class="result-note" role="status">${pick ? 'Preview pick: '+pick : 'Try a pick in this design preview.'}</p>`)
  } else {
    show(event.league, event.teams.join(' vs '), `<p>${event.day?'Sunday':'Saturday'} · ${event.kickoff} UTC</p>`+(event.contest ? `<p>Naija Sports Fans is hosting <strong>${event.contest}</strong>.</p><button class="primary-btn" data-pick="${id}">Make your prediction</button>` : '<p>Fixture preview. No hosted contest is linked to this example.</p>'))
  }
}
const galleryEntries = [
  {title: 'After the rain', maker: 'Femi A.', alt: 'A yellow Lagos minibus reflected in the wet street.'},
  {title: 'The last chorus', maker: 'Ada E.', alt: 'A saxophonist illuminated by magenta stage lights.'},
  {title: 'Before the city wakes', maker: 'Tola B.', alt: 'Two figures with a fishing net beside the surf at dawn.'}
]

function galleryArt(index) {
  const entry = galleryEntries[index]
  return `<span class="film-image frame-${index}" role="img" aria-label="${entry.alt}"></span>`
}

function showGallery(index) {
  const entry = galleryEntries[index]
  const total = galleryEntries.length
  show('Nollywood Lovers · Creative showcase', entry.title, `
    <div class="gallery-view">${galleryArt(index)}</div>
    <div class="gallery-credit"><strong>By ${entry.maker}</strong><span>${index + 1} of ${total}</span></div>
    <div class="gallery-controls">
      <button class="choice" data-gallery="${(index + total - 1) % total}">← Previous</button>
      <button class="choice" data-gallery="${(index + 1) % total}">Next frame →</button>
    </div>`)
}

document.querySelector('#gallery-entries').innerHTML = galleryEntries.map((entry, index) => `
  <button class="film-card" data-gallery="${index}">
    ${galleryArt(index)}
    <span class="film-caption"><span><strong>${entry.title}</strong><small>By ${entry.maker}</small></span><b aria-hidden="true">↗</b></span>
  </button>`).join('')

function showReward() {
  show('Lagos Listening Club · Final result', 'Last week’s chart predictions', `
    <p class="winner-summary"><strong>Amara O.</strong> won two seats at the listening party with five correct picks out of five.</p>
    <ol class="results-list">
      <li><strong>Amara O.</strong><span>5 / 5</span></li>
      <li><strong>Tobi K.</strong><span>4 / 5</span></li>
      <li><strong>Femi A.</strong><span>3 / 5</span></li>
    </ol>
    <button class="choice" data-space="1">Visit Lagos Listening Club</button>`)
}

let swapped = false
function showSwap() {
  show('Lagos Listening Club · Code Swap', 'Swap with Tobi', swapped
    ? '<p class="swap-success">You and Tobi checked in together.</p><button class="choice" data-space="1">Visit the Space</button>'
    : `<p>Your demo code is <strong>BEAT</strong>. Tobi shared <strong>BASS</strong> with you. Try entering Tobi’s code to complete the exchange.</p>
      <form id="swap-form"><label for="partner-code">Partner’s code</label>
      <input id="partner-code" name="code" autocomplete="off" maxlength="8" required>
      <p id="swap-feedback" role="status"></p>
      <button class="primary-btn" type="submit">Exchange codes</button></form>`)
}
dialog.addEventListener('submit', event => {
  if (event.target.id !== 'swap-form') return
  event.preventDefault()
  const input = event.target.elements.code
  if (input.value.trim().toUpperCase() !== 'BASS') {
    document.querySelector('#swap-feedback').textContent = 'Use Tobi’s demo code, BASS.'
    input.focus()
    return
  }
  swapped = true
  showSwap()
})

function showRoom(id) {
  if(id===0) return showMatch(0)
  if(id===1) return showProgrammeContest('roll-call')
  if(id===2) return showProgrammeContest('one-frame')
  show('Buddy Board · '+spaces[0],entries[id],'<p>A private table for friends following the same match. Each person’s prediction counts towards the board standings.</p><ol><li>Amara · 8 points</li><li>Tobi · 6 points</li><li>Me · 4 points</li></ol><p class="result-note">Sample board standings.</p>')
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if (!button) return
  const d=button.dataset
  if('day' in d) showDay(Number(d.day))
  else if('fixture' in d) showMatch(Number(d.fixture))
  else if('gallery' in d) showGallery(Number(d.gallery))
  else if('result' in d) showReward()
  else if('swap' in d) showSwap()
  else if('pick' in d) showMatch(Number(d.pick),true)
  else if('choice' in d) {
    pick=button.textContent
    content.querySelectorAll('[data-choice]').forEach(option=>option.setAttribute('aria-pressed',option===button))
    content.querySelector('[role=status]').textContent='Preview pick: '+pick
  } else if('space' in d) showProgrammeSpace(Number(d.space))
  else if('room' in d) showRoom(Number(d.room))
  else if(button.classList.contains('close')) dialog.close()
})
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()})
showDay(0)
