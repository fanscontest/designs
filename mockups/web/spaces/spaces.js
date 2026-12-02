// Design-review fixtures. All controls below operate on these local records.
const assets = '../assets/'
const rooms = [
  {name:'Lagos Listening Club', code:'LLC', kind:'Music', region:'Nigeria', style:'record', photo:'listening-club.jpg', members:246, host:'Amara', joined:true, hosting:true, invite:'For the ones who always ask, “What song is this?”', activity:'Friday’s listening party', note:'Bring one track you wish more people knew.', when:'Friday · 19:00 WAT'},
  {name:'Naija Sports Fans', code:'NSF', kind:'Football', region:'Nigeria', style:'pitch', photo:assets+'matchday.jpg', members:384, host:'Tobi', joined:true, invite:'There’s always room on the matchday sofa.', activity:'The London derby watch party', note:'Arsenal or Chelsea? The Space is making its picks.', when:'Saturday · 18:30 WAT'},
  {name:'One Frame Club', code:'1F', kind:'Photography', region:'Worldwide', style:'frame', photo:assets+'shortlist.jpg', members:112, host:'Ife', joined:true, invite:'A place for people who notice the little things.', activity:'Lagos in one frame', note:'Three photographs made the shortlist. Take a look around the gallery.', when:'Gallery open'},
  {name:'Nollywood Lovers', code:'NL', kind:'Film', region:'Nigeria', style:'cinema', photo:assets+'nollywood.jpg', members:192, host:'Ada', invite:'For the fans who stay through the credits.', activity:'Name that Nollywood moment', note:'Revisit the scenes that got everyone talking.', when:'This weekend'},
  {name:'Accra Record Circle', code:'ARC', kind:'Music', region:'Ghana', style:'label', members:86, host:'Esi', invite:'Deep cuts and new discoveries, passed from fan to fan.', activity:'Sunday record exchange', note:'Share the record you keep coming back to.', when:'Sunday · 16:00 GMT'},
  {name:'Sunday Sketchbook', code:'SS', kind:'Art', region:'Worldwide', style:'paper', members:59, host:'Zara', invite:'Open sketchbooks and a warm welcome for first-timers.'}
]
const member = document.body.dataset.view === 'member'
const main = document.querySelector('main')
const arrow = '<span aria-hidden="true">↗</span>'
const emblem = r => '<span class="emblem '+r.style+'" aria-hidden="true"><b>'+r.code+'</b></span>'
const id = r => rooms.indexOf(r)
const visit = (r,text='Visit Space') => '<button class="visit" data-room="'+id(r)+'">'+text+' '+arrow+'</button>'
const photo = (r,cls='') => '<img class="'+cls+'" src="'+r.photo+'" alt="">'
const search = '<div class="search"><label><span aria-hidden="true">⌕</span><input type="search" id="query" aria-label="Search Spaces" placeholder="Search Spaces"></label><select id="region" aria-label="Region">'+['All regions','Nigeria','Ghana','Worldwide'].map(v=>'<option>'+v+'</option>').join('')+'</select></div>'
const lead = rooms[0]
const details = document.querySelector('#detail')
const tabs = '<div class="localnav"><a href="index.html" '+(!member?'aria-current="page"':'')+'>Discover</a><a href="clubhouse.html" '+(member?'aria-current="page"':'')+'>Your Spaces</a>'+(member?'<button id="hosting" aria-pressed="false">Hosting</button>':'')+'</div>'
const stat = r => r.members+' members'
const cover = r => r.photo?photo(r):'<div class="type-cover '+r.style+'" aria-hidden="true">'+r.code+'</div>'
function card(r){
  return '<article class="dcard"><button class="image-link" aria-label="Visit '+r.name+'" data-room="'+id(r)+'">'+cover(r)+'</button><div class="card-content">'+emblem(r)+'<small>'+r.kind+' · '+r.region+'</small><h3><button data-room="'+id(r)+'">'+r.name+'</button></h3><p>'+r.invite+'</p><div class="card-base"><span>'+stat(r)+'</span><button data-room="'+id(r)+'" aria-label="Visit '+r.name+'">'+arrow+'</button></div></div></article>'
}
function guest(){
  main.innerHTML='<div class="page-top"><div><p class="overline">Spaces</p><h1>Find your people<span>.</span></h1></div>'+search+'</div>'+tabs+
    '<section class="invitation" aria-labelledby="invite"><div class="portrait">'+photo(lead)+'<div class="photo-caption">'+emblem(lead)+'<span><b>Amara’s Space</b><small>Lagos, Nigeria</small></span></div></div><div class="invite-copy"><p class="overline">Space in focus</p><h2 id="invite">Lagos <br>Listening Club<span>.</span></h2><p>'+lead.invite+'</p><div class="invite-actions">'+visit(lead)+'<span>'+stat(lead)+'</span></div></div></section>'+
    '<section class="discover-section" id="directory"><div class="section-title"><h2>Discover Spaces</h2><div id="topics" class="filters" aria-label="Interest"></div></div><div id="cards" class="cards"></div><div id="no-results" hidden><p>No Spaces match this search.</p><button id="clear">Clear filters</button></div></section>'
  let topic='All'
  const list=document.querySelector('#topics')
  for(const t of ['All','Music','Football','Photography','Film','Art']){
    const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',t==='All')
    b.onclick=()=>{topic=t;update()};list.appendChild(b)
  }
  const q=document.querySelector('#query'),reg=document.querySelector('#region')
  function update(){
    const needle=q.value.trim().toLowerCase()
    const searching=!!needle||reg.value!=='All regions'||topic!=='All'
    const order=searching?rooms:[rooms[1],rooms[2],rooms[3],rooms[0],rooms[4],rooms[5]]
    const found=order.filter(r=>r.name.toLowerCase().includes(needle)&&(topic==='All'||r.kind===topic)&&(reg.value==='All regions'||r.region===reg.value))
    for(const b of list.children)b.setAttribute('aria-pressed',b.textContent===topic)
    document.querySelector('.invitation').hidden=searching
    document.querySelector('#cards').innerHTML=found.map(card).join('')
    document.querySelector('#no-results').hidden=found.length>0
  }
  q.oninput=reg.onchange=update
  document.querySelector('#clear').onclick=()=>{topic='All';q.value='';reg.selectedIndex=0;update();q.focus()}
  update()
}
function clubhouse(){
  main.innerHTML='<div class="page-top"><div><p class="overline">Spaces</p><h1>Your Spaces<span>.</span></h1></div><a class="create" href="http://localhost:4173/spaces/new">＋ Create a Space</a></div>'+tabs+
    '<div class="member-grid"><aside><div class="aside-title"><h2 id="roster-title">Your communities</h2></div><div id="roster"></div><a class="discover-link" href="index.html">Discover Spaces <span aria-hidden="true">→</span></a></aside><div id="board" aria-live="polite"></div></div>'
  let hosted=false
  function show(r){
    const gathering=r.activity&&'<div class="gathering"><span class="date-tile"><b>'+({'Music':'FRI','Football':'SAT','Photography':'1F'}[r.kind])+'</b><span>'+({'Music':'19:00','Football':'18:30','Photography':'GALLERY'}[r.kind])+'</span></span><div><small>'+r.when+'</small><h3>'+r.activity+'</h3><p>'+r.note+'</p></div></div>'
    const roster=rooms.filter(x=>hosted?x.hosting:x.joined)
    document.querySelector('#roster').innerHTML=roster.map(x=>'<button data-pick="'+id(x)+'" aria-pressed="'+(x===r)+'">'+emblem(x)+'<span><b>'+x.name+'</b><small>'+(x.hosting?'You host this Space':x.kind)+'</small></span><span class="chev" aria-hidden="true">›</span></button>').join('')
    document.querySelector('#board').innerHTML='<article class="member-feature"><div class="member-photo">'+photo(r)+'</div><div class="member-identity">'+emblem(r)+'<div><small>'+r.kind+' · '+r.region+'</small><h2>'+r.name+'</h2></div>'+visit(r)+'</div></article><section class="noticeboard"><h2>On the board</h2>'+gathering+'</section><section class="elsewhere"><div class="section-title"><h2>From your other Spaces</h2></div><div>'+rooms.filter(x=>x.joined&&x!==r).map(x=>'<button data-pick="'+id(x)+'">'+emblem(x)+'<span><small>'+x.name+'</small><b>'+x.activity+'</b></span>'+arrow+'</button>').join('')+'</div></section>'
  }
  main.addEventListener('click',e=>{
    const p=e.target.closest('[data-pick]')
    if(p){const r=rooms[Number(p.dataset.pick)]; if(hosted&&!r.hosting){hosted=false;setTab()}show(r)}
  })
  const host=document.querySelector('#hosting')
  function setTab(){host.setAttribute('aria-pressed',hosted); const a=main.querySelector('[href="clubhouse.html"]');if(hosted)a.removeAttribute('aria-current');else a.setAttribute('aria-current','page');document.querySelector('#roster-title').textContent=hosted?'Spaces you host':'Your communities'}
  host.onclick=()=>{hosted=!hosted;setTab();show(lead)}
  show(rooms[2])
}
main.addEventListener('click',e=>{
  const b=e.target.closest('[data-room]')
  if(!b)return
  const r=rooms[Number(b.dataset.room)]
  document.querySelector('#room').innerHTML='<div class="dialog-cover">'+cover(r)+'</div><div class="dialog-copy">'+emblem(r)+'<small>'+r.kind+' · '+r.region+'</small><h2 id="dialog-title">'+r.name+'</h2><p>'+r.invite+'</p><p>Hosted by '+r.host+' · '+stat(r)+'</p>'+(r.activity?'<div class="dialog-next"><small>'+r.when+'</small><h3>'+r.activity+'</h3><p>'+r.note+'</p></div>':'')+'</div>'
  details.setAttribute('aria-labelledby','dialog-title');details.showModal()
})
details.querySelector('.dismiss').onclick=()=>details.close()
details.addEventListener('click',e=>{if(e.target===details)details.close()})
member?clubhouse():guest()
