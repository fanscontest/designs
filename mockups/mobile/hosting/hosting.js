const app = document.querySelector('#app')
const names = {host:'Host',events:'Choose fixtures',builder:'Slip builder',setup:'Contest setup'}
const start = new URLSearchParams(location.search).get('screen')
const fixtures = [
  {teams:['Arsenal','Chelsea'],kits:['#cf4142','#5080d6'],day:'Saturday',date:'5 Dec',time:'12:30',q:'Will both teams score?'},
  {teams:['Liverpool','Tottenham'],kits:['#ab303a','#bcb7d8'],day:'Saturday',date:'5 Dec',time:'17:30',q:'How many goals?'},
  {teams:['Brighton','Man City'],kits:['#5995d6','#83c5d6'],day:'Sunday',date:'6 Dec',time:'14:00',q:'Who scores first?'},
  {teams:['Fulham','Everton'],kits:['#d4ccbd','#406dba'],day:'Sunday',date:'6 Dec',time:'16:30',q:'Will both teams score?'}
]
const spaces = ['Naija Sports Fans','Saturday Regulars']
const rules = ['Everyone','Fans yet to win','First-time participants','Previous winners']
const otherFormats = [
  ['swap-horizontal','Code Swap','Bring a group together to swap codes.','green'],
  ['palette-outline','Creative','Invite entries and let fans judge.','gold'],
  ['image-multiple-outline','Moment','Build a challenge around a visual clue.',''],
  ['text-box-outline','Word games','Prepare a board for fans to solve.','']
]
const state = {screen:start,space:spaces[0],title:'The weekend forecast',reward:'Breakfast on matchday',winners:1,rule:rules[0],filter:'All',search:'',selections:{},last:'builder'}
const questions = i => ['Match result',fixtures[i].q,'Total corners']
function defaults(i){return {items:[0,1],boost:i===0?1:null}}
if(start==='events') state.selections[0]=defaults(0)
if(start==='builder'||start==='setup') for(let i=0;i<3;i++) state.selections[i]=defaults(i)
const icon = name => '<i class="ic" aria-hidden="true">'+glyphs[name]+'</i>'
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const selected = () => Object.keys(state.selections).map(Number).sort((a,b)=>a-b)
const qty = () => selected().reduce((n,i)=>n+state.selections[i].items.length,0)
const count = (n,s) => n+' '+s+(n===1?'':'s')
const vs = i => fixtures[i].teams.join(' v ')
const kits = i => '<span class="kits">'+fixtures[i].kits.map(c=>'<i aria-hidden="true" class="shirt" style="--kit:'+c+'"></i>').join('')+'</span>'
const primary = (label,act,off=false) => '<button class="primary" data-act="'+act+'" '+(off?'disabled':'')+'>'+label+'</button>'
const txt = (label,act) => '<button class="textbtn" data-act="'+act+'">'+label+'</button>'
const group = (title,html,extra='') => '<section><div class="subhead"><h2>'+title+'</h2>'+extra+'</div>'+html+'</section>'
const item = (g,title,sub,act,color='')=>'<button class="item" data-act="'+act+'"><span class="mark '+color+'">'+icon(g)+'</span><span><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></span>'+icon('chevron-right')+'</button>'
const heading = (title,sub) => '<div class="heading"><h1>'+title+'</h1><p>'+sub+'</p></div>'
function hosting(){
 return '<button class="hostspace" data-act="space"><span class="emblem">'+icon('account-group-outline')+'</span><span><small class="small">Hosting in</small><strong>'+esc(state.space)+'</strong></span>'+icon('chevron-right')+'</button>'+
 '<section class="hero"><div class="heroimg" role="img" aria-label="Fans cheering together on a football terrace"></div><div class="hero-copy"><span class="label">Prediction</span><h1>Host a matchweek</h1><p>Choose the fixtures and the questions your fans will call before kickoff.</p></div></section>'+
 group('More ways to host','<div class="block">'+otherFormats.map(([g,t,s,c],i)=>item(g,t,s,'format-'+i,c)).join('')+'</div>')
}
function fixtureList(){
 const keyword=state.search.trim().toLowerCase()
 let list=''
 for(const day of ['Saturday','Sunday']){
  if(state.filter!=='All'&&state.filter!==day)continue
  const indices=fixtures.map((_,i)=>i).filter(i=>fixtures[i].day===day&&vs(i).toLowerCase().includes(keyword))
  if(!indices.length)continue
  list+='<section><p class="datehead">'+day+' · '+fixtures[indices[0]].date+'</p>'+indices.map(i=>{
   const f=fixtures[i],added=state.selections[i]
   return '<button class="fixture '+(added?'selected':'')+'" data-act="select-'+i+'" aria-label="Choose questions for '+vs(i)+'">'+kits(i)+'<span><strong>'+vs(i)+'</strong><small>'+f.time+' · '+(added?count(added.items.length,'question')+' selected':'Premier League')+'</small></span><i class="tick">'+(added?icon('check'):'+')+'</i></button>'
  }).join('')+'</section>'
 }
 return list||'<p class="empty">No fixtures match your search.</p>'
}
function events(){
 return heading('The weekend fixtures','Premier League · All kickoff times in WAT')+'<div id="fixture-controls"><label class="searchbox">'+icon('magnify')+'<input type="search" aria-label="Search teams" placeholder="Search teams" value="'+esc(state.search)+'"></label>'+
 '<div class="chips">'+['All','Saturday','Sunday'].map(d=>'<button aria-pressed="'+(state.filter===d)+'" data-act="filter-'+d+'">'+d+'</button>').join('')+'</div></div><div id="fixture-list">'+fixtureList()+'</div><p class="note">Select a fixture to choose its questions.</p>'
}
function builder(){
 const ids=selected()
 return '<section class="slip-head"><span class="label">Prediction slip · '+esc(state.space)+'</span><h1>The matchweek slip</h1><div class="line"><strong>'+count(ids.length,'fixture')+'</strong><span>·</span>'+count(qty(),'question')+'</div></section>'+
 '<section><div class="subhead"><h2>On the slip</h2>'+txt('+ Add fixture','events')+'</div><div class="ticket-list">'+
 (ids.length?ids.map(i=>'<article class="ticket"><div class="bar"><span class="itemgroup">'+kits(i)+'</span><span style="flex:1"><strong>'+vs(i)+'</strong><small>'+fixtures[i].date+' · '+fixtures[i].time+'</small></span>'+txt('Edit','select-'+i)+'</div>'+state.selections[i].items.map(q=>'<div class="question">'+icon('check-circle-outline')+questions(i)[q]+(state.selections[i].boost===q?'<span class="boost">Double up</span>':'')+'</div>').join('')+'</article>').join(''):'<p class="empty">Add a fixture and choose its questions to start your slip.</p>')+'</div></section>'
}
function setting(k,v,a){return '<button class="bar" data-act="'+a+'"><span><small>'+k+'</small><strong>'+esc(v)+'</strong></span>'+icon('chevron-right')+'</button>'}
function time(){const f=fixtures[selected()[0]];return f?f.day.slice(0,3)+' '+f.date+' · '+f.time+' WAT':'Choose fixtures'}
function setup(){
 return '<div class="heading"><span class="label">'+esc(state.space)+' · Prediction</span><h1>'+esc(state.title)+'</h1><p>'+count(selected().length,'fixture')+' · '+count(qty(),'question')+'</p></div>'+
 '<section class="summary"><div class="bar"><span><span class="label">Host reward</span><strong>'+esc(state.reward)+'</strong></span>'+icon('trophy-outline')+'</div><div>'+count(state.winners,'winner')+'</div></section>'+
 group('Contest details','<div class="fields">'+setting('Contest title',state.title,'title')+setting('Space',state.space,'space')+setting('Who can play',state.rule,'rule')+setting('Prize & winners',state.reward,'reward')+'</div>')+
 group('Entry window','<div class="schedule"><div class="bar"><span>Opens</span><strong>When created</strong></div><div class="bar"><span>Closes</span><strong>'+time()+'</strong></div></div><p class="note" style="margin:7px 2px">Entries close at the earliest kickoff on this slip.</p>')
}
function render(){
 if(!Object.hasOwn(names,state.screen)){
  app.innerHTML='<div class="study"><h1>Fans Contest</h1><p>Mobile design study · Hosting a Prediction contest</p><div class="devices">'+Object.entries(names).map(([k,v])=>'<article><a href="?screen='+k+'">'+v+' ↗</a><iframe title="'+v+'" src="?screen='+k+'"></iframe></article>').join('')+'</div></div>';return
 }
 const k=state.screen
 const cta={host:['Build a prediction','events'],events:['Review slip · '+count(selected().length,'fixture'),'builder'],builder:['Use in contest','setup'],setup:['Review contest','review']}[k]
 app.innerHTML='<div class="app-shell"><div class="status">9:41 <span>'+icon('signal-cellular-3')+icon('wifi')+icon('battery-high')+'</span></div><header class="head"><button class="icon-btn" data-act="back" aria-label="Back">'+icon('arrow-left')+'</button><b>'+names[k]+'</b></header><div class="scroll"><div class="body">'+({host:hosting,events,builder,setup}[k]())+'</div></div><footer class="action">'+primary(cta[0],cta[1],k!=='host'&&!selected().length)+'</footer><div class="safe"></div></div><dialog class="sheet"></dialog>'
}
function modal(title,body){
 const d=app.querySelector('dialog');d.innerHTML='<header><h2>'+esc(title)+'</h2><button class="icon-btn" data-act="close" aria-label="Close">'+icon('close')+'</button></header>'+body;if(!d.open)d.showModal()
}
let editing=null
function selection(i){
 const current=state.selections[i];editing={i,items:[...(current?.items||[])],boost:current?.boost??null}
 selectionSheet()
}
function selectionSheet(){
 const {i,items,boost}=editing
 modal(vs(i),'<p>'+fixtures[i].date+' · '+fixtures[i].time+' WAT</p>'+questions(i).map((q,j)=>'<label class="opt"><input type="checkbox" data-question="'+j+'" '+(items.includes(j)?'checked':'')+'><span>'+q+'</span></label>').join('')+
 '<label class="fieldname" for="boost">Double up question</label><select class="forminput" id="boost"><option value="">None</option>'+items.map(j=>'<option value="'+j+'" '+(boost===j?'selected':'')+'>'+questions(i)[j]+'</option>').join('')+'</select>'+
 primary('Save '+count(items.length,'question'),'save-items',!items.length)+(state.selections[i]?txt('Remove fixture','remove'):''))
}
function review(){
 modal('Review contest','<p>'+esc(state.space)+'</p><h3>'+esc(state.title)+'</h3><div class="fields"><div class="bar">'+count(selected().length,'fixture')+' · '+count(qty(),'question')+'</div><div class="bar">'+esc(state.rule)+'</div><div class="bar">Closes '+time()+'</div><div class="bar">'+esc(state.reward)+' · '+count(state.winners,'winner')+'</div></div>'+primary('Create sample contest','create'))
}
function run(a){
 const [cmd,arg]=a.split('-')
 if(Object.hasOwn(names,a)){state.screen=a;render();return}
 if(cmd==='back'){if(state.screen==='host'){if(parent===window)location.href='index.html';else modal('Host preview','<p>You are at the start of the hosting flow.</p>'+primary('Choose fixtures','events'));return}state.screen={events:'host',builder:'events',setup:'builder'}[state.screen];render();return}
 if(cmd==='close'){app.querySelector('dialog').close();return}
 if(cmd==='filter'){state.filter=arg;render();return}
 if(cmd==='select'){selection(Number(arg));return}
 if(a==='save-items'||cmd==='remove'){
  if(cmd==='remove')delete state.selections[editing.i]
  else state.selections[editing.i]={items:[...editing.items].sort(),boost:editing.boost}
  render();return
 }
 if(cmd==='format'){const f=otherFormats[arg];modal(f[1],'<p>'+f[2]+'</p><p>This study follows Prediction hosting.</p>'+primary('Back to formats','close'));return}
 if(cmd==='space'||cmd==='rule'){
  const choices=cmd==='space'?spaces:rules
  modal(cmd==='space'?'Choose a Space':'Who can play',choices.map((v,i)=>'<button class="opt" data-act="set'+cmd+'-'+i+'"><span>'+v+'</span>'+(state[cmd]===v?icon('check'):'')+'</button>').join(''));return
 }
 if(cmd==='setspace'||cmd==='setrule'){const k=cmd.substring(3);state[k]=(k==='space'?spaces:rules)[arg];render();return}
 if(a==='title'||a==='reward'){
  modal(a==='title'?'Contest title':'Prize & winners','<form data-edit="'+a+'"><label class="fieldname" for="value">'+(a==='title'?'Title':'Reward per winner')+'</label><input class="forminput" id="value" required maxlength="65" value="'+esc(state[a])+'">'+(a==='reward'?'<label class="fieldname" for="winners">Number of winners</label><input id="winners" class="forminput" type="number" min="1" max="50" required value="'+state.winners+'">':'')+'<button class="primary" type="submit">Save changes</button></form>');return
 }
 if(cmd==='review'){review();return}
 if(cmd==='create'){modal('Sample contest created','<p>'+esc(state.title)+' is open for '+esc(state.space)+'. Entries close '+time()+'.</p>'+primary('Back to host','host'));return}
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)run(b.dataset.act)})
app.addEventListener('input',e=>{if(e.target.type==='search'){state.search=e.target.value;document.querySelector('#fixture-list').innerHTML=fixtureList()}})
app.addEventListener('change',e=>{
 if(e.target.matches('[data-question]')){const j=Number(e.target.dataset.question);if(e.target.checked)editing.items.push(j);else{editing.items=editing.items.filter(q=>q!==j);if(editing.boost===j)editing.boost=null}selectionSheet()}
 if(e.target.id==='boost')editing.boost=e.target.value===''?null:Number(e.target.value)
})
app.addEventListener('submit',e=>{e.preventDefault();const k=e.target.dataset.edit;const value=e.target.querySelector('#value');if(!value.value.trim()){value.setCustomValidity('Enter a value.');value.reportValidity();value.setCustomValidity('');return}state[k]=value.value.trim();if(k==='reward')state.winners=Number(e.target.querySelector('#winners').value);render()})
render()
