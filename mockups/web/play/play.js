// Sample events and published records for the Play design review.
const app = 'http://localhost:4175'
const art = '../assets/'
const fixtures = [
  { teams: ['Arsenal', 'Chelsea'], codes: ['ars', 'che'], time: 'Sat · 12:30', extra: 'Will both teams score?', options: ['Yes', 'No'], points:[[3,4,3],[2,2]], doubleAt:1 },
  { teams: ['Liverpool', 'Spurs'], codes: ['liv', 'tot'], time: 'Sat · 17:30', extra: 'Total goals in the match?', options: ['0–2', '3 or more'], points:[[2,4,3],[2,3]] },
  { teams: ['Brighton', 'Man City'], codes: ['bha', 'mci'], time: 'Sun · 14:00', extra: 'Who scores first?', options: ['Brighton', 'Man City', 'No goals'], points:[[4,4,2],[3,2,5]] },
]
const records = [
  { id:'prediction', format:'Prediction', title:'The weekend forecast', space:'Naija Sports Fans', state:'Open', meta:'3 fixtures · 6 picks', action:'View slip', mark:'pitch', web:true },
  { id:'swap', format:'Code Swap', title:'Side A Social', space:'Lagos Listening Club', state:'Open', meta:'Assigned group · Code exchange', action:'View room', mark:'exchange', web:true },
  { id:'word', format:'Word Chain', title:'The terrace word chain', space:'Naija Sports Fans', state:'Open', meta:'Daily · Word board', action:'View contest', mark:'letters', daily:true, reason:'Everyone plays from the same set of clues. Browser hints can affect that challenge, so entries currently open in the mobile app.', about:'Connect the words in order using the given letters. Submit the completed board once.' },
  { id:'creative', format:'Creative', title:'Lagos in three frames', space:'One Frame Club', state:'Finished', meta:'Photography · 3 shortlisted works', action:'View gallery', mark:'photo' },
  { id:'moment', format:'Moment', title:'Know that scene?', space:'Nollywood Lovers', state:'Finished', meta:'Image recognition · Answer revealed', action:'View reveal', mark:'frame' },
  { id:'quiz', format:'Quiz', title:'Deep cuts after dark', space:'Lagos Listening Club', state:'Upcoming', meta:'Daily · Music trivia', action:'View contest', mark:'groove', daily:true, reason:'Answer speed can affect your score. Quiz participation is on mobile while browser timing is being tested.', about:'The Space hosts a timed round on the records its members grew up with.' },
  { id:'reveal', format:'Word Reveal', title:'Names in the credits', space:'Nollywood Lovers', state:'Upcoming', meta:'Prepared word board', action:'View contest', mark:'letters', reason:'The given letters are part of the puzzle. Entries currently open on mobile while browser hints are being tested.', about:'Read the question and complete each answer using its given letters.' },
  { id:'vote', format:'Vote', title:'Pick the encore', space:'Lagos Listening Club', state:'Finished', meta:'Final vote published', action:'See result', mark:'groove' },
]
const find = id => document.getElementById(id)
const sheet = find('sheet')
const detail = find('detail')
const checks = fixtures.map(() => [null,null])
const doubled = fixtures.map(() => false)
let submitted = false, received = false, step = 0, status = 'All', launchButton = null

function teamKit(code) { return '<i aria-hidden="true" class="kit '+code+'"></i>' }
function fixtureName(f) { return f.teams.join(' v ') }
function spaceLink(space) {
  return space === 'One Frame Club' ? space : '<a href="'+app+'/channel/'+space.toLowerCase().replaceAll(' ','-')+'">'+space+' ↗</a>'
}
function updateSlip() {
  const count = checks.flat().filter(x => x !== null).length
  find('feature-action').innerHTML = (submitted?'View your slip':count?'Continue slip · '+count+'/6':'Open the 6-pick slip')+' <span>→</span>'
}
find('fixture-strip').innerHTML = fixtures.map(f => '<div class="fixture"><span class="kits">'+f.codes.map(teamKit).join('')+'</span><div><strong>'+fixtureName(f)+'</strong><small>'+f.time+' UTC</small></div><b>2 picks</b></div>').join('')

function openSheet(format, title, html) {
  if (!sheet.open) launchButton = document.activeElement
  find('sheet-format').textContent = format
  detail.innerHTML = '<h2 id="detail-title" tabindex="-1">'+title+'</h2>'+html
  if (!sheet.open) sheet.showModal()
  find('detail-title').focus()
  sheet.scrollTop = 0
}
find('close').onclick = () => sheet.close()
sheet.addEventListener('close', () => { if (launchButton?.isConnected) launchButton.focus() })
sheet.addEventListener('click', e => {
  if (e.target !== sheet) return
  const box = sheet.getBoundingClientRect()
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) sheet.close()
})
function questionOptions(f, i) { return i===0 ? [f.teams[0],'Draw',f.teams[1]] : f.options }
function possiblePoints() {
  return fixtures.reduce((sum,f,index)=>sum+checks[index].reduce((total,value,q)=>{
    const points=f.points[q][questionOptions(f,q).indexOf(value)] || 0
    return total + points * (f.doubleAt===q && doubled[index]?2:1)
  },0),0)
}
function slipPage() {
  if (submitted || step === fixtures.length) {
    const title = submitted ? 'Your matchweek slip' : 'Review your six picks'
    const lines = fixtures.map((f,i) => '<div class="review-fixture"><b>'+fixtureName(f)+'</b><p>Match result · '+checks[i][0]+'</p><p>'+f.extra+' · '+checks[i][1]+(doubled[i]?' · Double up':'')+'</p></div>').join('')
    openSheet('Prediction · Naija Sports Fans',title,(submitted?'<p class="receipt">✓ Sample slip submitted</p>':'')+'<p>'+possiblePoints()+' possible points</p>'+lines+(submitted?'':'<div class="form-actions"><button data-step="0">Edit picks</button><button class="solid" id="submit-slip">Submit sample slip →</button></div>')+'<a class="host-invite" href="'+app+'/host/new/prediction">Host a prediction for your Space ↗</a>')
    if (!submitted) find('submit-slip').onclick = () => {submitted=true;updateSlip();slipPage()}
    return
  }
  const f=fixtures[step], count=checks.flat().filter(x=>x!==null).length
  const nav=fixtures.map((event,i)=>'<button class="stage" data-step="'+i+'" '+(i===step?'aria-current="step"':'')+' aria-label="Fixture '+(i+1)+', '+fixtureName(event)+'">'+(checks[i].every(x=>x!==null)?'✓ ': '')+'Fixture '+(i+1)+'</button>').join('')
  const fields=['Match result',f.extra].map((q,i)=>'<fieldset class="question"><legend>'+q+'</legend><div>'+questionOptions(f,i).map((v,j)=>'<label><input type="radio" name="q'+i+'" data-question="'+i+'" value="'+j+'" '+(checks[step][i]===v?'checked':'')+'><span>'+v+' <small>'+f.points[i][j]+' pts</small></span></label>').join('')+'</div></fieldset>').join('')
  openSheet('The weekend forecast · Prediction',fixtureName(f),'<p class="fixture-info">'+f.time+' UTC · Hosted by '+spaceLink('Naija Sports Fans')+'</p><div class="stages">'+nav+'</div>'+fields+(f.doubleAt!==undefined?'<label class="double-up"><input type="checkbox" id="double-up" '+(doubled[step]?'checked':'')+'> Double up on “'+f.extra+'”</label>':'')+'<div class="form-actions"><span id="progress" role="status">'+count+' of 6 picked</span><button id="next" class="solid"></button></div>')
  function updateNext() {
    const complete=checks.flat().every(x=>x!==null)
    find('next').disabled=checks[step].some(x=>x===null)
    find('next').textContent=complete?'Review six picks →':'Next fixture →'
    find('next').onclick=()=>{
      step=complete?fixtures.length:checks.findIndex((pair,i)=>i>step&&pair.includes(null))
      if(step===-1) step=checks.findIndex(pair=>pair.includes(null))
      slipPage()
    }
  }
  function showPoints(){
    find('progress').textContent=checks.flat().filter(x=>x!==null).length+' of 6 picked · '+possiblePoints()+' possible pts'
    if(find('double-up'))find('double-up').disabled=checks[step][f.doubleAt]===null
  }
  if(find('double-up'))find('double-up').onchange=e=>{doubled[step]=e.target.checked;showPoints()}
  showPoints()
  detail.querySelectorAll('[data-question]').forEach(input=>input.onchange=()=>{
    const index=Number(input.dataset.question)
    checks[step][index]=questionOptions(f,index)[Number(input.value)]
    showPoints()
    updateNext();updateSlip()
  })
  updateNext()
}
function swapRoom(){
  openSheet('Code Swap · Sample assigned group','Side A Social','<p>Group 4 · '+spaceLink('Lagos Listening Club')+'</p><div class="room-key"><small>Your group code</small><strong>0 1 7</strong><span>Share this code with Ada.</span></div><div class="room-line"><b>You</b><span>'+(received?'Code submitted':'Awaiting code')+'</span></div><div class="room-line"><b>Ada</b><span>Awaiting code</span></div>'+(received?'<p class="receipt">✓ Your code is in. Waiting for your groupmate.</p>':'<form id="swap-form"><label>Ada’s code<input id="swap-input" required inputmode="numeric" maxlength="3" pattern="[0-9]{3}"></label><p class="micro" id="swap-msg" role="status">For this sample room, use 302.</p><button class="solid">Submit sample code →</button></form>')+'<a class="host-invite" href="'+app+'/host/new/code-swap">Host a Code Swap for your Space ↗</a>')
  if (!received) find('swap-form').onsubmit=e=>{e.preventDefault();if(find('swap-input').value==='302'){received=true;swapRoom()}else find('swap-msg').textContent='Use Ada’s sample code, 302.'}
}
const photographs = [
  { title:'At the bus stop', alt:'Yellow Lagos buses beneath a violet evening sky' },
  { title:'The bandstand', alt:'A saxophonist playing under amber and violet stage lights' },
  { title:'On the shore', alt:'Fishing boats and people beside the water at sunset' },
]
function gallery(index=0) {
  const photo=photographs[index]
  openSheet('Creative · Published shortlist','Lagos in three frames',
    '<p class="credit">One Frame Club</p><div class="gallery-print" role="img"></div><div class="gallery-caption"><h3>'+photo.title+'</h3><small>'+(index+1)+' / '+photographs.length+'</small></div><div class="gallery-tabs" role="group" aria-label="Shortlisted photographs">'+photographs.map((item,i)=>'<button data-photo="'+i+'" aria-pressed="'+(i===index)+'">'+item.title+'</button>').join('')+'</div><p>Submitting photographs and judging entries use the creative tools on mobile. All three shortlisted works are public here.</p>')
  const print=detail.querySelector('.gallery-print')
  print.style.backgroundPositionX=(index*50)+'%'
  print.setAttribute('aria-label',photo.alt)
}
function openContest(id) {
  const c=records.find(c=>c.id===id)
  if (!c) return
  if (id==='prediction') {if(!submitted && step===fixtures.length && checks.flat().includes(null)) step=0;slipPage();return}
  if (id==='swap') {swapRoom();return}
  let body=''
  if(id==='creative') {gallery();return}
  if(id==='moment') body='<img class="reveal-art" src="'+art+'nollywood.jpg" alt="The image shown in the sample Moment round"><p class="caps answer">Published answer</p><h3>Last Night in Lagos</h3><p>Players recognized the image on mobile. This round has ended.</p>'
  else if(id==='vote') body='<p>Fans chose the last track of the listening party.</p><div class="vote-result"><label>After Hours · 64%<meter value="64" max="100">64%</meter></label><label>Sunday Drive · 36%<meter value="36" max="100">36%</meter></label></div>'
  else body='<p>'+c.reason+'</p><p>'+c.about+'</p>'
  openSheet(c.format+' · '+c.state,c.title,body+'<p class="credit">'+spaceLink(c.space)+'</p>')
}

const marks={pitch:'╫',exchange:'⇄',letters:'Aa',photo:'▧',frame:'◫',groove:'◎'}
function renderFloor(){
  const query=find('search').value.trim().toLowerCase()
  const visible=records.filter(c=>(status==='All'||(status==='Daily'?c.daily:c.state===status))&&(!find('web').checked||c.web)&&[c.title,c.space,c.format].some(x=>x.toLowerCase().includes(query)))
  find('lineup').innerHTML=visible.map(c=>'<article class="entry"><span aria-hidden="true" class="mark '+c.mark+'">'+marks[c.mark]+'</span><div class="entry-name"><small>'+c.format+' · '+c.space+'</small><h3><button data-contest="'+c.id+'">'+c.title+'</button></h3></div><span class="entry-meta">'+c.meta+'</span><span class="state '+c.state.toLowerCase()+'">'+c.state+'</span><button class="entry-go" data-contest="'+c.id+'">'+c.action+' →</button></article>').join('')
  find('none').hidden=!!visible.length
  for(const b of find('filters').children)b.setAttribute('aria-pressed',b.textContent===status)
}
for (const value of ['All','Open','Upcoming','Finished','Daily']){
  const b=document.createElement('button');b.textContent=value;b.onclick=()=>{status=value;renderFloor()};find('filters').append(b)
}
find('daily-link').onclick=()=>{status='Daily';find('search').value='';find('web').checked=false;renderFloor()}
find('web').onchange=renderFloor;find('search').oninput=renderFloor
find('reset').onclick=()=>{status='All';find('search').value='';find('web').checked=false;renderFloor()}
function studio(format){
  const isPrediction=format==='prediction'
  document.querySelectorAll('[data-host]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.host===format))
  find('studio-preview').innerHTML='<small class="caps">'+(isPrediction?'Prediction builder':'Code Swap setup')+'</small><h3>'+(isPrediction?'Build a matchweek slip':'Bring your group together')+'</h3><p>'+(isPrediction?'Pick events, choose the questions for each fixture, and set the points your fans can earn.':'Choose a Space and set the schedule. Fans enrol, receive a group, and exchange their assigned codes.')+'</p><a class="studio-start" href="'+app+'/host/new/'+(isPrediction?'prediction':'code-swap')+'">'+(isPrediction?'Create a prediction':'Create a Code Swap')+' →</a>'
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.contest)openContest(b.dataset.contest)
  if(b.dataset.photo!==undefined){
    gallery(Number(b.dataset.photo))
    detail.querySelector('[data-photo="'+b.dataset.photo+'"]').focus()
  }
  if(b.dataset.step!==undefined){step=Number(b.dataset.step);slipPage()}
  if(b.dataset.host)studio(b.dataset.host)
})
renderFloor();studio('prediction')
