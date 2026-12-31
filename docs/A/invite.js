'use strict';
const settings={whatsApp:''},weekdays=['Friday','Saturday'];
const edition={"names":["Saksham","Himanshi"],"date":"5 & 6 February 2027"};
const functions=[{"source":0,"i":0,"art":"tikka","name":"Godh Tika","day":5,"dress":"","line":"An evening of blessings, love and togetherness.","tab":"Godh Tika","slug":"godh-tika","time":"6:30 PM","start":1801832400000,"venue":"Treehouse Velis","lawn":"Queen’s Lawn"},{"source":1,"i":1,"art":"clink","name":"Cocktail & Sangeet","day":5,"dress":"Shine and bling","line":"A night of music, mischief and memories.","tab":"Cocktail","slug":"cocktail","time":"8:00 PM","start":1801837800000,"venue":"Treehouse Velis","lawn":"Queen’s Lawn"},{"source":2,"i":2,"art":"palm","name":"Haldi","day":6,"dress":"Colourful","line":"Where flowers bloom and blessings flow.","tab":"Haldi","slug":"haldi","time":"10:00 AM","start":1801888200000,"venue":"Treehouse Velis","lawn":"Queen’s Lawn"},{"source":3,"i":3,"art":"dhol","name":"Ghurchari","day":6,"dress":"","line":"Dhol, dance and the man of the moment.","tab":"Ghurchari","slug":"ghurchari","time":"5:30 PM onwards","start":1801915200000,"venue":"Treehouse Velis","lawn":"King’s Lawn"},{"source":4,"i":4,"art":"arrival","name":"Reception of Baraat","day":6,"dress":"","line":"A warm welcome for the baraat.","tab":"Reception","slug":"reception","time":"7:00 PM onwards","start":1801920600000,"venue":"Treehouse Velis","lawn":"King’s Lawn"},{"source":5,"i":5,"art":"saat-phere","name":"Pheras","day":6,"dress":"","line":"Two souls, one promise, seven lifetimes.","tab":"Pheras","slug":"pheras","time":"Taron ki chaaon mein","start":null,"venue":"Treehouse Velis","lawn":"King’s Lawn"}];
const memories=[{"art":"friends","album":"hills","title":"Where It All Began!","text":"For years, they were just two familiar faces in the same school. Then came their senior years, a growing friendship and a bond that became truly special. Little did they know, this was where their love story would begin."},{"art":"distance","album":"graduation","title":"The Long Distance Years","text":"From 10 PM calls and surprise visits to flights, food dates and finding little ways to beat the long distance, they grew up through different cities and phases of life, making nearly a decade of togetherness their own kind of adventure."},{"art":"proposal","album":"proposal","title":"The Proposal❤️","text":"Almost nine years of growing together, making memories and building a life side by side led to one unforgettable moment. Saksham flew all the way to Bangalore, got down on one knee and asked the question that made their forever official."}];
const albumEntries=[["hills","Our First Trip Together"],["dinner","Table for Two"],["tiramisu","Our Dates Always End with Tiramisu"],["puppy","Our Perfect Little Family Picture"],["roka","When we got Rokafied"],["graduation","Our Biggest Milestones, Celebrated Together"],["proposal","Our Very Own Bollywood Moment"],["pose","Our Constant Pose"],["scooty","#SaHiForever"]];
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const choice = (el, label) => { el.textContent = label; return el; };
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const placeLine=e=>[e.lawn,e.venue].filter(Boolean).join(' · ');
function calendar(entries){
const icalDate=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
const escapeText=s=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n');
const fold=line=>{
let bytes=0, out='';
for (const ch of line){
const len=new TextEncoder().encode(ch).length;
if(bytes+len>75){out+='\r\n ';bytes=1}
bytes+=len;out+=ch
}
return out;
};
const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SaHiForever//Wedding 2027//EN','CALSCALE:GREGORIAN'];
entries.forEach(e=>{
lines.push('BEGIN:VEVENT','UID:sahi-feb2027-'+e.slug+'@sahiforever.invite','DTSTAMP:'+icalDate(Date.now()),'SEQUENCE:1',
e.start?'DTSTART:'+icalDate(e.start):'DTSTART;VALUE=DATE:2027020'+e.day,
'SUMMARY:'+escapeText(e.name+' · '+edition.names.join(' & ')),
'LOCATION:'+escapeText([e.lawn,e.venue,e.venue?$('#address').textContent:''].filter(Boolean).join(', ')),
'DESCRIPTION:'+escapeText(e.line+'\n'+(e.start?e.time.replace(/ (AM|PM)/,' $1 IST'):e.time)+(e.dress?'\nDress · '+e.dress:'')+'\n'+$('#map').href),
...(e.venue?['URL:'+$('#map').href]:[]),'END:VEVENT');
});
lines.push('END:VCALENDAR');
return lines.map(fold).join('\r\n')+'\r\n';
}
const downloadURL=entries=>URL.createObjectURL(new Blob([calendar(entries)],{type:'text/calendar;charset=utf-8'}));
const allEvents=downloadURL(functions);
const popup=$('#popup'), inside=$('#inside');
function openPanel(name,entry){
pauseStory();
const template=document.getElementById(name);
inside.replaceChildren(template.content.cloneNode(true));
popup.dataset.kind=name;
if(name==='menu'){
const current=$('#inside [data-page="'+active+'"]')||(active>=3&&active<3+functions.length?$('#inside [data-page="3"]'):null);
if(current)current.setAttribute('aria-current','page');
}
if(name==='album'){
const items=albumEntries;
let i=Math.max(0,items.findIndex(row=>row[0]===entry));
const show=index=>{
i=(index+items.length)%items.length;
const [art,tag]=items[i];
$('#drawing').src='/props/'+art+'.webp?v=hs104';
$('#drawing').alt=tag;
choice($('#tag'),tag);
thumbnails.forEach((button,n)=>button.setAttribute('aria-pressed',String(i===n)));
};
const thumbnails=items.map(([art,tag],n)=>{
const b=document.createElement('button'),img=new Image();
img.src='/props/preview/'+art+'.webp?v=hs104';img.alt=tag;img.decoding='async';
b.append(img);b.onclick=()=>show(n);$('#thumbnails').append(b);return b
});
$('#prev-pic').onclick=()=>show(i-1);
$('#next-pic').onclick=()=>show(i+1);
show(i);
popup.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){show(i+(e.key==='ArrowRight'?1:-1));thumbnails[i].focus();e.preventDefault()}};
let x;
$('#drawing').ontouchstart=e=>x=e.touches[0].clientX;
$('#drawing').ontouchend=e=>{const delta=e.changedTouches[0].clientX-x;if(Math.abs(delta)>40)show(i+(delta<0?1:-1))};
}else popup.onkeydown=null;
if(name==='schedule'){
$('#inside [data-save]').href=allEvents;
functions.forEach(e=>{
const b=document.createElement('button');
b.innerHTML='<span>'+e.day+' Feb</span><span><b></b><small></small></span><time></time>';
choice(b.querySelector('b'),e.name);
choice(b.querySelector('small'),placeLine(e));
choice(b.querySelector('time'),e.time);
b.onclick=()=>{
popup.close();travel(firstEvent+e.i);
};
$('#rows').append(b);
})
}
if(name==='reply'){
const form=$('#response');
form.onchange=()=>{
$('#guests').hidden=form.elements.party.disabled=form.elements.coming.value==='no';
};
form.onsubmit=event=>{
event.preventDefault();
const fields=new FormData(form),yes=fields.get('coming')==='yes';
const msg='Hi '+edition.names.join(' & ')+'! This is '+fields.get('guest').trim()+'. '+(yes
?'Count me in for your wedding in Sonipat on '+edition.date+'! Total attending, including me: '+fields.get('party')+'.'
:'I won’t be able to make it to Sonipat. Sending you both lots of love!')+' #SaHiForever';
window.open('https://wa.me/'+settings.whatsApp+'?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
}
}
inside.scrollTop=0;
if(!popup.open) popup.showModal();
$('#close').focus({preventScroll:true});
}
async function copy(){
const str='Treehouse Velis, '+$('#address').textContent;
try{await navigator.clipboard.writeText(str)}catch{
const el=document.createElement('textarea');el.value=str;el.style='position:fixed;inset:10px;z-index:20';document.body.append(el);el.select();
let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();
if(!ok){window.prompt('Copy the venue address',str);return}
}
choice($('#copy'),'Address copied');
clearTimeout(copy.timer);
copy.timer=setTimeout(()=>choice($('#copy'),'Copy address'),2300)
}
const routeNames=['cover','how-we-met','invitation',...functions.map(f=>f.slug),'venue','blessings','rsvp'];
const storyEnd=memories.length,invitationShot=storyEnd+1,firstEvent=invitationShot+1;
const lastEvent=firstEvent+functions.length-1,venueShot=lastEvent+1,blessingsShot=venueShot+1,lastShot=blessingsShot+1;
const pages=[0,1,invitationShot,...functions.map((_,i)=>firstEvent+i),venueShot,blessingsShot,lastShot];
const accumulate=xs=>{const result=[0];for(const x of xs)result.push(result[result.length-1]+x);return result};
const stops=accumulate([1.1,.8,.8,1.08,1.06,...Array(functions.length-1).fill(.73),1.07,1.12,1.09]);
$('#travel').style.height=(100+93*stops[lastShot])+(CSS.supports('height:1svh')?'svh':'vh');
const sections=all('.chapter'), stage=$('#window'), road=$('#travel'), bar=$('header');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p;
const soft=x=>x*x*(3-2*x),ramp=(x,a,b)=>soft(clamp((x-a)/(b-a)));
const sample=(array,x)=>mix(array[Math.floor(x)],array[Math.min(array.length-1,Math.ceil(x))],x%1);
function inverse(array,p){
const i=array.findIndex(v=>v>p);
if(i<0)return array.length-1;
return i===0?0:i-1+(p-array[i-1])/(array[i]-array[i-1]);
}
const compact=matchMedia('(max-aspect-ratio:1/1)');
const cloudGroup=$('#clouds'),sky=$('#day'),sun=$('#sun'),moon=$('#moon'),hills=$('#hills'),city=$('#city'),garden=$('#garden'),fields=$('#fields'),asphalt=$('#asphalt'),lane=$('#lane'),rider=$('.rider'),couple=$('#couple');
const flock=$('#flock'),stars=$('#starfield'),lights=$('#lights'),west=$('.west'),east=$('.east'),near=$('#glide'),petals=$('#petals');
const petalCount=15;
for(let i=0;i<petalCount;i++){
const f=document.createElement('i');
f.style.cssText='left:'+((i*31.33)%117-28)+'%;top:'+((i*53)%48-40)+'%;animation-delay:-'+(i*3.86)+'s;animation-duration:'+(12+i%5*1.7)+'s;scale:'+(0.45+(i%4)*.24)+';opacity:'+(i%2?.82:.64)+';background:'+['#f52758','#fb6a39','#d62056','#f8618b'][i%4];
petals.append(f)
}
function makeStars(){
if(stars.childElementCount)return;
const count=compact.matches?88:158;
for(let i=0;i<count;i++){
let el=document.createElement('i');
el.style.cssText='left:'+(i*69.684)%100+'%;top:'+(i*i*6.732)%85+'%;animation-delay:-'+i*.721+'s;scale:'+(.48+(i*0.7)%1.13);
stars.append(el)
}
}
const cloudPath='M0 65Q46 59 64 60C80 42 91 50 111 46Q130 23 165 29C203 -9 265 -7 292 16C311 12 331 19 348 35C379 30 389 41 406 46Q456 42 475 56L582 64L330 62L282 67Z M40 78L164 73L250 75Z M390 73L515 69L538 75Z';
const clouds=[[-11,21,31],[38,30,18],[82,23,34],[23,57,30],[66,55,21],[108,41,21],[3,45,20]].map(([x,y,w],i)=>{
$('#clouds').insertAdjacentHTML('beforeend','<svg viewBox="0 0 600 83" style="width:'+w+'%;opacity:'+(i%2?.49:.78)+'"><path d="'+cloudPath+'"/></svg>');
return [$('#clouds').lastChild,x,y,w]
});
function festoons(){
const W=stage.clientWidth,H=stage.clientHeight;
const phone=compact.matches;
const logoBounds=$('.logo .wordmark').getBoundingClientRect();
const left=phone?0:logoBounds.right+Math.max(10,W*.01);
const right=phone?W:Math.min(W*.63,sound.getBoundingClientRect().left-95);
const strands=phone||right-left<320?1:2;
const length=(right-left)/(strands===1?1:1.74);
const n=phone?16:clamp(Math.round(length/Math.max(16,W*.015)),8,24);
const phoneY=Math.max(.09*H,$('.logo').getBoundingClientRect().bottom+7);
const y=(t,j)=>phone?phoneY+.023*H*Math.sin(Math.PI*t):H*(-.032+(j?.103:.116)*Math.sin(Math.PI*t));
let svg='';
for(let j=0;j<strands;j++){
let d='M',bulbs='';
for(let k=0;k<=n;k++){
const X=left+length*(j*.74+k/n),Y=y(k/n,j);
d+=X+' '+Y+' L';
const r=clamp(W/330,2.4,8);
bulbs+='<path d="M'+X+' '+Y+'v'+r*1.85+'" stroke="#373626" stroke-width="'+r*.62+'"/><circle cx="'+X+'" cy="'+(Y+r*2.48)+'" r="'+r+'" fill="#fffaaf" stroke="#ee9841" stroke-width=".9"/>';
}
svg+='<path d="'+d.slice(0,-1)+'" stroke="#3e4140" stroke-width="1.5" fill="none"/>'+bulbs;
}
lights.innerHTML='<svg viewBox="0 0 '+W+' '+H+'">'+svg+'</svg>';
const pegY=H*(phone?(H<=620?.13:H<=740?.126:.118):(H<681?.18:.14));
const px=compact.matches?W*.5:W*.28;
const rise=H*(phone?.009:.023);
$('#line').innerHTML='<svg viewBox="0 0 '+W+' '+H+'"><path d="M0 '+(pegY-rise)+' Q'+(px*.45)+' '+(pegY+5)+' '+px+' '+pegY+' Q'+(px+(W-px)*.5)+' '+(pegY+3)+' '+W+' '+(pegY-rise*.75)+'" fill="none" stroke="#373933" stroke-width="1.6"/></svg>';
}
const music=$('#music'),sound=$('#sound');
let muted=false,active=0,memory=-1,selected=-1,shot=0,raf=0,previous=-1,span=1;
let playing=false,autoTime=0,lastTime=0,move=null,parallax=0,targetPan=0,touch=null,ignore=false;
$('#copy').onclick=copy;
for(const step of all('[data-step]'))step.onclick=()=>travel((move?.to??Math.round(shot))+Number(step.dataset.step));
$('#close').onclick=()=>popup.close();
document.addEventListener('click',e=>{
if(e.target===popup){popup.close();return}
const button=e.target.closest('[data-open],[data-page],a[href^="#"]');if(!button)return;
if(button.dataset.open)openPanel(button.dataset.open);
else{e.preventDefault();go(button.dataset.page===undefined?routeNames.indexOf(button.hash.slice(1)):+button.dataset.page)}
});
music.volume=.48;
function playMusic(){
if(muted||!music.paused)return;
music.dataset.started='yes';
if(music.error)music.load();
const attempt=music.play();
if(attempt)attempt.catch(syncSound);
}
function syncSound(){
const on=!music.paused && !music.muted && !music.error;
sound.setAttribute('aria-pressed',String(on));
sound.setAttribute('aria-label',on?'Mute music':'Turn music on');
}
sound.onclick=()=>{
muted=!music.paused && !music.muted;
music.muted=muted;
if(!muted)playMusic();
syncSound();
};
music.onplay=music.onpause=music.onvolumechange=music.onerror=syncSound;
function startSound(e){
if(sound.contains(e.target)||e.metaKey||e.ctrlKey||e.altKey||e.key==='Tab'||e.key==='Escape')return;
playMusic();
}
for(const type of ['click','keydown','touchend']){
document.addEventListener(type,startSound,{capture:true,passive:true});
}
const prints=[],seek=[],stamps=[],tabs=[];
memories.forEach((m,i)=>{
const b=document.createElement('button');b.className='snapshot';
b.innerHTML='<img decoding="async" data-src="/props/'+m.art+'.webp?v=hs104" alt="">';
b.setAttribute('aria-label','Open the illustrated album — '+m.title);
b.onclick=()=>{if(!ignore)openPanel('album',m.album)};
$('#prints').append(b);prints.push(b);
const a=document.createElement('button');a.innerHTML='<i></i>';a.setAttribute('aria-label',m.title);
a.onclick=()=>travel(i+1);$('.timeline').append(a);seek.push(a);
});
let trim='M0 0';
for(let edge=0;edge<4;edge++){
const count=edge%2?19:25;
const xy=(x,y)=>[[x,y],[1-y,x],[1-x,1-y],[y,1-x]][edge].map(v=>v.toFixed(5)).join(' ');
for(let i=0;i<count;i++){
const middle=(i+.5)/count,dx=.23/count,dy=.32/(edge%2?25:19);
trim+='L'+xy(middle-dx,0)+'C'+xy(middle-dx,dy)+' '+xy(middle+dx,dy)+' '+xy(middle+dx,0);
}
trim+='L'+xy(1,0);
}
$('.defs').insertAdjacentHTML('beforeend','<clipPath id="trim" clipPathUnits="objectBoundingBox"><path d="'+trim+'Z"/></clipPath>');
functions.forEach((f,i)=>{
const stamp=document.createElement('div');stamp.className='stamp';
stamp.innerHTML='<div class="paper"><img decoding="async" alt="" data-src="/props/'+f.art+'.webp"></div>'+
'<svg viewBox="0 0 288 160" fill="none"><g stroke="#153047" stroke-width="2.3">'+
[0,16,32].map(d=>'<path d="M0 '+(64+d)+'q35 -15 70 0t70 0"/>').join('')+
'<circle cx="208" cy="80" r="71" fill="#fffbec"/><circle cx="208" cy="80" r="66" stroke-width="1"/><path id="arc'+i+'" d="M153 81a55 55 0 0 1 110 0" stroke="none"/><path id="base'+i+'" d="M153 76a55 55 0 0 0 110 0" stroke="none"/></g>'+
'<text text-anchor="middle"><textPath href="#arc'+i+'" startOffset="50%">SONIPAT</textPath></text><text text-anchor="middle" x="208" y="91" class="day">0'+f.day+' Feb</text><text text-anchor="middle"><textPath href="#base'+i+'" startOffset="50%">2027</textPath></text></svg>';
$('.stamps').append(stamp);stamps.push(stamp);
const tab=choice(document.createElement('button'),f.tab);tab.setAttribute('aria-label',f.name);
tab.onclick=()=>travel(firstEvent+i);$('#lineup').append(tab);tabs.push(tab)
});
const artwork = new Map([
...prints.map((el,i)=>[1+i,el.querySelector('img')]),
...stamps.map((el,i)=>[firstEvent+i,el.querySelector('img')]),
[venueShot,garden.querySelector('img')],[blessingsShot,couple.querySelector('img')]
]);
const savingData=navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType || '');
function loadScene(n,urgent=false){
const img=artwork.get(n);
if(!img)return;
if(urgent)img.fetchPriority='high';
if(img.hasAttribute('src'))return;
if(!urgent)img.fetchPriority='low';
img.src=img.dataset.mobile&&matchMedia('(max-width:640px)').matches?img.dataset.mobile:img.dataset.src;
}
function prepare(n){
if(n===0)return;
const frame=Math.min(n,blessingsShot);
loadScene(frame,true);
if(n>=storyEnd && n<=venueShot)stage.classList.add('country');
if(n>=venueShot){makeStars();loadScene(venueShot,n===venueShot)}
loadScene(frame+1);
if(!savingData){loadScene(frame+2);if(n>1)loadScene(frame-1)}
}
function retryImage(img){
if(!img.isConnected||img.naturalWidth||!img.complete||!img.hasAttribute('src'))return;
const src=img.getAttribute('src');
img.removeAttribute('src');
img.setAttribute('src',src);
}
document.addEventListener('error',e=>{
const img=e.target;
if(!(img instanceof HTMLImageElement)||img.dataset.retried)return;
img.dataset.retried='true';
if(navigator.onLine)setTimeout(()=>retryImage(img),850);
},true);
window.addEventListener('online',()=>{
for(const img of document.images)retryImage(img);
if(!muted&&music.error&&music.dataset.started)playMusic()
});
window.addEventListener('load',()=>{
if(!savingData&&shot<.5){const warm=()=>{if(shot<.5&&!document.hidden)loadScene(1)};if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:1300});else setTimeout(warm,350)}
},{once:true});
function caption(i){
if(memory===i)return;
memory=i;
choice($('#memory h2'),memories[i].title);choice($('#memory p'),memories[i].text);
$('#back').setAttribute('aria-label',i===0?'Back to cover':'Previous memory');
$('#forward').setAttribute('aria-label',i===memories.length-1?'Open invitation':'Next memory');
seek.forEach((b,n)=>{b.setAttribute('aria-current',String(n===i));prints[n].classList.toggle('on',n===i);prints[n].inert=n!==i});
}
function celebration(i){
if(i===selected)return;
selected=i;const f=functions[i];
tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
choice($('#track h2'),f.name).classList.toggle('long',f.name.length>12);
$('#track h2').classList.toggle('combined',f.slug==='baraat');
choice($('.timing'),weekdays[f.day-5]+', '+f.day+' Feb · '+f.time);
choice($('.lawn'),placeLine(f));
const dress=choice($('.dress'),f.dress?'Dress code · '+f.dress:'');
dress.hidden=!f.dress;
choice($('.hand'),f.line);
const next=functions[i+1]?.name??'Venue';
choice($('.events .ahead span'),i+1===functions.length?'Venue':'Next');
$('.events .ahead').setAttribute('aria-label','Next, '+next);
$('.events .back').setAttribute('aria-label','Back to '+(functions[i-1]?.name??'invitation'));
}
const cameraY=p=>span*sample(stops,p)/stops[lastShot];
const cameraAt=y=>inverse(stops,clamp(y/span)*stops[lastShot]);
function pauseStory(){playing=false;move=null}
function route(p){
let i=pages.length-1;while(i>0&&pages[i]>p)i--;return i;
}
function travel(p,instant=false){
pauseStory();clearTimeout(settleTimer);departedFrom=null;
p=clamp(p,0,lastShot);
prepare(Math.round(p));
if(popup.open)popup.close();
const distance=Math.abs(p-shot);
if(instant||motion.matches||distance<.04||distance>2.25){
window.scrollTo(0,cameraY(p));shot=p;render(p);
}else{
move={from:shot,to:p,start:performance.now(),duration:clamp(distance*820,500,1050)};
}
request();
}
function go(i,instant=false){travel(pages[clamp(i,0,pages.length-1)],instant)}
function hash(){
const h=location.hash.slice(1),a={school:1,story:1,'five-cities':2,tiramisu:2,'long-distance':2,proposal:storyEnd,celebrations:firstEvent};
if(Object.prototype.hasOwnProperty.call(a,h))travel(a[h],true);
else if(routeNames.includes(h))go(routeNames.indexOf(h),true)
}
const beats=accumulate([1.75,12,13,13,6,...Array(functions.length-1).fill(5),5.5,6.4,8]);
$('#begin').onclick=()=>{
prepare(1);
if(motion.matches){travel(1);return}
clearTimeout(settleTimer);departedFrom=null;
autoTime=0;lastTime=performance.now();playing=true;move=null;request()
};
$('#back').onclick=()=>travel(memory);$('#forward').onclick=()=>travel(memory+2);
window.addEventListener('wheel',()=>{clearTimeout(settleTimer);pauseStory()},{passive:true});
window.addEventListener('touchstart',e=>{touch=e.touches[0];ignore=false},{passive:true});
window.addEventListener('touchmove',pauseStory,{passive:true});
window.addEventListener('touchend',e=>{
if(!touch||popup.open)return;
const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){travel(Math.round(shot)+(dx<0?1:-1));ignore=true;setTimeout(()=>ignore=false,300)}
touch=null;
},{passive:true});
window.addEventListener('keydown',e=>{
if(popup.open||e.metaKey||e.ctrlKey||e.altKey)return;
if(e.key==='Escape'&&playing){pauseStory();settle();return}
const dir=['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:0;
if(dir){e.preventDefault();travel((move?.to??Math.round(shot))+dir)}
if(['Home','End',' '].includes(e.key))pauseStory()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseStory()});
window.addEventListener('hashchange',hash);
const storyBox=$('.story-copy'),trackBox=$('.track-detail'),string=$('#line'),bill=$('.bill'),hint=$('.scroll-hint');
const inOrder=xs=>[...xs.slice(0,firstEvent),...functions.map(f=>xs[firstEvent+f.source]),...xs.slice(-3)];
const trip=inOrder([0,.94,1.26,1.58,2.65,3.31,3.69,4.15,4.58,5.02,5.43,6.29,6.39,6.45]);
const tones=inOrder([
 ['72d7f1','cdf2f2','fff3c6'],['ffe0b1','ffebc6','ffd195'],['ff9f9c','ffdfc6','ffdda6'],['ffba8f','ffdfc2','ffd17e'],
 ['89dbe6','c8f1e9','ffefb3'],['ffa4ae','ffd1bf','ffde97'],['a6aff4','d2ccfb','ffbcbb'],['ffcf47','ffe68c','fff1a9'],
 ['72d7ce','b1ede0','fedfa0'],['ffacbd','ffd0bf','ffd798'],['dbaded','ffd4cc','ffb365'],['ff9a87','ffdfae','ffbf5a'],
 ['aa73ca','ffc0ae','ffb49f'],['aa73ca','ffc0ae','ffb49f']
]).map(t=>t.map(h=>h.match(/../g).map(c=>parseInt(c,16))));
function tint(p){
const a=tones[Math.floor(p)],b=tones[Math.ceil(p)];
return a.map((ch,i)=>'rgb('+ch.map((v,k)=>Math.round(mix(v,b[i][k],soft(p%1)))).join(',')+')');
}
const transform=(el,t)=>{if(el._transform!==t){el._transform=t;el.style.transform=t}};
const fade=(el,f)=>{
const shown=f>.001;
const value=clamp(f).toFixed(3);
if(el._opacity!==value){el.style.opacity=value;el._opacity=value}
if(el._shown!==shown){
el.style.visibility=shown?'visible':'hidden';el._shown=shown;
if(el===stars||el===rider||el===petals)el.classList.toggle('sleep',!shown);
}
};
const xy=(a,b)=>'translate3d('+a.toFixed(2)+'px,'+b.toFixed(2)+'px,0)';
const anchor=(start,end,x)=>ramp(x,start-.54,start-.08)*(1-ramp(x,end+.13,end+.52));
let W=0,H=0,mobile=false,small=false,base=0,roadHeight=0,screenH=0;
const endingBlocks=[$('.bless-copy'),$('.signoff')];
const pairLimit=[0,0];
function fitEnding(){
const gap=clamp(H*.032,16,44);
endingBlocks.forEach((block,i)=>{
pairLimit[i]=Math.max(0,H-block.offsetTop-block.offsetHeight/2-gap);
});
}
function size(){
W=stage.clientWidth;H=stage.clientHeight;mobile=compact.matches;small=H<556&&!mobile;
fitEnding();
rider.style.removeProperty('width');
base=Math.max(1,rider.offsetWidth);
rider._width=0;
screenH=innerHeight;
const height=road.offsetHeight;
span=Math.max(1,document.documentElement.scrollHeight-innerHeight);
if(roadHeight&&roadHeight!==height){
clearTimeout(settleTimer);departedFrom=null;
window.scrollTo(0,cameraY(shot));
}
roadHeight=height;
festoons();
}
const wipes=[.56,1.48,2.48,storyEnd+.55,invitationShot+.49,...functions.slice(1,-1).map((_,i)=>firstEvent+i+.52),lastEvent-.49,lastEvent+.54,venueShot+.49];
function render(pos){
const p=motion.matches?Math.round(pos):pos;
const m=mobile,n=Math.round(p),index=route(n),q=sample(trip,p),dx=parallax;
const start=1-ramp(p,.04,1),mem=anchor(1,storyEnd,p),invite=anchor(invitationShot,invitationShot,p);
const event=anchor(firstEvent,lastEvent,p),venue=anchor(venueShot,venueShot,p);
const dusk=ramp(p,venueShot+.04,venueShot+.92),arrive=ramp(p,lastEvent+.02,venueShot+.07),final=ramp(p,blessingsShot+.05,lastShot);
const roadEnd=ramp(p,venueShot+.03,venueShot+.68);
const storyP=clamp(n-1,0,memories.length-1),eventP=clamp(n-firstEvent,0,functions.length-1);
if(previous===0 && n===0 && p>.025 && !artwork.get(1).hasAttribute('src'))loadScene(1,true);
if(n!==previous){
active=index;previous=n;prepare(n);
sections.forEach((el,i)=>{el.inert=i!==(index<3?index:index<3+functions.length?3:index-functions.length+1)});
if(history.replaceState)try{
const tag=n===2?'long-distance':n===storyEnd?'proposal':routeNames[index];
if(location.hash!=='#'+tag&&(location.hash||index!==0))history.replaceState(null,'','#'+tag);
}catch{}
bar.classList.toggle('light',n>=blessingsShot)
bar.classList.toggle('finale',n===lastShot)
}
const sceneOpacity=[1-ramp(p,.07,.53),mem,invite,event,venue,anchor(blessingsShot,blessingsShot,p),ramp(p,blessingsShot+.47,blessingsShot+.91)];
sections.forEach((el,i)=>{
fade(el,sceneOpacity[i]);
if(i===2||i>=4){
const a=[0,1,invitationShot,firstEvent,venueShot,blessingsShot,lastShot][i],z=clamp((a-p)*1.6,-1,1);
const slide=i===4?Math.max(0,z):i>=5?Math.min(0,z):z;
transform(el,xy(0,slide*H*.23*(1-sceneOpacity[i])));
}
});
transform(bill,xy(-dx*1.1, -ramp(p,0,.8)*H*.23)+' scale('+(1-ramp(p,0,1)*.27)+')');
fade(hint,1-ramp(p,0,.25));
if(mem>.001){
caption(storyP);
const d=p-(1+storyP);
transform(string,xy(0,-(1-mem)*H*.26));
prints.forEach((pic,i)=>{
const dist=clamp(p-1-i,-1,1),delta=Math.sign(dist)*ramp(Math.abs(dist),.12,.91);
const tilt=(i%2?5:-6)-delta*14-dx*.3;
transform(pic,'translateX(-50%) '+xy(delta*W*(m?.8:delta<0?.45:.115)+dx*.75,-Math.abs(delta)*H*(m?.13:delta<0?.12:.34))+' rotate('+tilt+'deg)');
fade(pic,1-ramp(Math.abs(dist),.31,.62))
});
copyMotion(storyBox,d);
}
if(event>.001){
celebration(eventP);
const d=p-firstEvent-eventP;
stamps.forEach((pic,i)=>{
const dist=clamp(p-firstEvent-i,-1,1),w=Math.sign(dist)*ramp(Math.abs(dist),.10,.89);
transform(pic,'translate(-50%,-50%) '+xy(w*W*(m?.87:w<0?.11:.4)-dx*.95,-Math.abs(Math.sin(w*2))*H*(!m&&w<0?.24:.065))+' rotate('+(6+(i%2?-12:0)+w*24+dx*.22)+'deg) scale('+(1-.32*Math.abs(w))+')');
fade(pic,1-ramp(Math.abs(dist),.32,.63))
});
copyMotion(trackBox,d)
}
const colorStep=Math.round(p*100);
if(sky._step!==colorStep){
sky._step=colorStep;
const [blue,cream,apricot]=tint(colorStep/100);
sky.style.background='linear-gradient('+blue+' 0%,'+cream+' 48%,'+apricot+' 75%)';
}
fade(sky,1-dusk);fade(stars,dusk);fade(moon,dusk);
transform(stars,xy(0,(1-dusk)*-H*.39-final*.08*H));
transform(moon,xy(-final*.05*W,(1-dusk)*-H*.43));
const azimuth=m?.75+Math.sin(q*1.24)*.15:.732+.125*Math.sin(q*1.8);
const disc=m?Math.min(W*.77,H*.42):Math.min(W*.42,H*.78);
sun.style.width=disc+'px';
transform(sun,xy(azimuth*W-disc/2+dx*.28,H*((m?.65:.495)-.13*(1-start)*Math.sin(q*.6)+dusk*.48)-disc/2));
fade(sun,(1-dusk)*(.94*start+.58*(1-start)));
clouds.forEach(([el,x,y,w],i)=>{
const X=((x+q*(i%2?14:22)+40)%151)-40;
transform(el,xy(X*W*.01+dx*.4,y*.01*H+dusk*.43*H))
});
fade(cloudGroup,1-dusk);fade(flock,(1-dusk)*(.18+.82*start));
transform(flock,xy((m?.77:.533)*W+Math.sin(q*1.91)*.23*W+dx*1.8,(m?.135:.16)*H+q*.012*H)+' rotate('+(q*3-8)+'deg)');
const roadTop=H*((m?.123:.158)+event*(m?Math.max(.056,103/H-.123):.008)+(small?.03:0));
const street=roadTop*(1-roadEnd)-roadEnd*H*.3;
transform(asphalt,xy(0,H*.21-street));
fade(lane,(1-event)*(m?.52:.64)*(m?1-start:1));
transform(lane,xy((q*W*2.52)%198,0));
const settle=1-ramp(p,storyEnd-.13,storyEnd+.83);
if(settle>.001){
const urban=H*(m?.23+.103*start-.105*mem:small?.25:.252+.104*start);
city.style.height=urban+'px';
city.style.backgroundSize=Math.max(urban*3,Math.min(urban*4.2,W*.93))+'px 100%';
city.style.backgroundPositionX=(-.014*W+q*W*.53+dx*.96)+'px';
transform(city,xy(0,-street+2));
}
fade(city,settle);
const fieldH=H*((m?.258:.394)-event*(m?.068:.03)-.085*arrive);
const fieldAlpha=ramp(p,storyEnd-.18,storyEnd+.81)*(1-dusk)*(1-arrive*.84);
for(const [layer,d,s] of [[hills,.22,.49],[fields,.60,1]]){
fade(layer,fieldAlpha*(layer===hills?.43:1));
if(fieldAlpha<.001)continue;
layer.style.height=fieldH*s+'px';layer.style.backgroundPositionX=(q*W*d+dx*.63)+'px';
transform(layer,xy(0,-street+1));
}
const gardenWidth=m?Math.min(W*2.66,H*(H<670?.87:1.025)):Math.min(W*1.24,H*1.95);
garden.style.width=gardenWidth+'px';
const gx=m?.63:.775;
transform(garden,xy(gx*W-gardenWidth*.70+dx*1.14-(1-arrive)*W*.92+final*W*.057,-roadTop*(1-roadEnd)+roadEnd*gardenWidth*.19+final*H*.064));
fade(garden,ramp(p,lastEvent+.1,lastEvent+.88)*(1-dusk*.48));
fade(lights,ramp(p,storyEnd+.32,storyEnd+.96)*(1-ramp(p,lastEvent+.1,lastEvent+.94))*(small||H<680?0:.86));
transform(lights,xy(0,-H*(.17*(1-invite-event)+.12*roadEnd)));
fade(couple,dusk);
const maxPair=mix(pairLimit[0],pairLimit[1],final);
couple.style.width=Math.min(maxPair,W*(m?.87:.46),H*((m?.37:small?.312:.396)+.057*final))+'px';
transform(couple,'translateX(-50%) '+xy(dx*-1.8,(1-dusk)*.51*H+8));
const drift=ramp(p,0,.88),toward=ramp(p,storyEnd,invitationShot),down=ramp(p,invitationShot,firstEvent),pullIn=ramp(p,lastEvent,venueShot);
let rx=m?.50:.722,rw=base;
rx=mix(rx,m?.44:.214,drift);
rw=mix(rw,Math.min(W*(m?.43:.23),H*(m?(H<620?.14:.166):small?.198:.276)),drift);
rx+=Math.sin(q*2.2)*.062*(drift-toward);
rx=mix(rx,m?.5:small?.734:.51,toward);
rw=mix(rw,Math.min(W*(m?.79:.34),H*(m?.403:small?.25:.356)),toward);
rx=mix(rx,(m?.71:.78)-clamp((p-firstEvent)/(lastEvent-firstEvent))*(m?.48:.515),down);
rw=mix(rw,Math.min(W*(m?.35:.17),H*(m?(H<620?.14:.158):.211)),down);
rx=mix(rx,m?.29:.53,pullIn);
rw=mix(rw,Math.min(W*(m?.44:.24),H*(m?.235:.32)),pullIn);
const groundY=roadTop*(m?.64:.60)+event*(m?.041*H:.031*H);
rw=Math.round(rw);
if(rider._width!==rw){
rider.style.width=rw+'px';
rider._width=rw;
}
const cx=Math.min(rx*W+dx*2.4,W*.992-rw*.476);
transform(rider,xy(cx-rw/2,-groundY+roadEnd*H*.61));
rider.style.setProperty('--turn',(-q*1152)+'deg');
fade(rider,1-roadEnd);
const bloom=ramp(p,0,.86)-ramp(p,lastEvent+.2,venueShot+.02)+roadEnd;
transform(west,'translate3d('+(-16-bloom*102)+'%,'+(20+18*bloom)+'%,0) '+xy(-dx*3,0));
transform(east,'translate3d('+(-20-bloom*109)+'%,'+(34+bloom*20)+'%,0) '+xy(-dx*3,0));
const t=wipes.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a);
const wipe=(p-t)*1.54+.5;
fade(near,wipe>=0&&wipe<=1&& !motion.matches?1:0);
const height=t===.56||t===storyEnd+.55||t>lastEvent?.47:.29;
transform(near,xy((W+H*.55)*wipe-H*.52, H*(.45-height))+' scale('+(m?.71:1)+')');
fade(petals,(1-dusk)*(.24+.68*Math.max(start,venue,invite)));
const ignite=!!ctx && p>blessingsShot+.18;
if(ignite!==lit){lit=ignite;if(lit)burst(performance.now());else{cancelAnimationFrame(burstID);burstID=0;ctx.clearRect(0,0,W,H)}}
}
function copyMotion(el,d){
const v=ramp(Math.abs(d),.25,.57);
const lift=el===trackBox&&!mobile&&d>0?.013:.033;
transform(el,xy(0,-Math.sign(d)*v*H*lift));el.style.opacity=1-v*.42;
}
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');
let lit=false,burstID=0,lastBurst=-100;
const sparks=[];
function sparkPattern(j){
if(sparks[j])return sparks[j];
const random=i=>{const a=Math.sin(i*129.27+j*91.511)*8265.82;return a-Math.floor(a)};
return sparks[j]=Array.from({length:122},(_,i)=>{
const theta=i*2.399963+random(i)*.058,d=.3+.7*random(2*i+357)**.6;
return {x:d*Math.cos(theta),y:d*Math.sin(theta),energy:.53+random(i)*.42,duration:.07+.23*random(i+98)};
});
}
function burst(ms){
if(!lit||document.hidden){burstID=0;return}
if(ms>lastBurst&&ms-lastBurst<31&&!motion.matches){burstID=requestAnimationFrame(burst);return}
lastBurst=ms;
const q=Math.min(mobile?1.6:2,Math.sqrt(3400000/(W*H)),window.devicePixelRatio||1);
if(canvas.width!==Math.round(W*q)||canvas.height!==Math.round(H*q)){
canvas.width=Math.round(W*q);canvas.height=Math.round(H*q);ctx.setTransform(q,0,0,q,0,0)
}
ctx.clearRect(0,0,W,H);
ctx.globalCompositeOperation='lighter';
const places=mobile?[[.16,.63,.95],[.18,.148,.48],[.87,.62,.94],[.6,.099,.46]]:[[.14,.58,1.03],[.218,.145,.6],[.87,.56,.96],[.7,.12,.57],[.43,.094,.38]];
places.forEach(([x,y,z],j)=>{
const t=(ms*.00027+.259*j+.08)%1;
if(t>.85)return;
const r=Math.min(W,H)*.236*z;
const color=['#ffc266','#ff99b5','#ffdf76','#ff9981','#ffdc88'][j];
const phase=t*1.383;
const x0=x*W,y0=y*H,wind=r*phase*phase*.13;
const pattern=sparkPattern(j),limit=mobile?82:pattern.length;
for(let i=0;i<limit;i++){
const particle=pattern[i],dx=r*particle.x,dy=r*particle.y;
const step=particle.duration/3,energy=clamp((1.16-phase)*particle.energy);
let a=phase,spread=1-Math.exp(-a*4.2),u=x0+dx*spread+wind,v=y0+dy*spread+r*.42*a*a;
if(Math.sin((i+t*2)*129.27+j*91.511)>.15){
ctx.fillStyle='#fff5da';ctx.globalAlpha=clamp(energy*1.5);ctx.fillRect(u,v,1.66,1.66);
}
ctx.strokeStyle=i%5?color:'#fff5d4';
for(let k=0;k<3&&a>0;k++){
ctx.beginPath();ctx.moveTo(u,v);
a=Math.max(0,a-step);spread=1-Math.exp(-a*4.2);
u=x0+dx*spread+wind;v=y0+dy*spread+r*.42*a*a;
ctx.lineTo(u,v);
ctx.globalAlpha=energy*(1-k*.39);ctx.lineWidth=(mobile?.97:1.36)*(1-.19*k);ctx.stroke();
}
}
});
if(!motion.matches)burstID=requestAnimationFrame(burst)
}
function draw(now){
raf=0;
if(resizePending||screenH!==innerHeight){resizePending=false;size()}
let next=cameraAt(scrollY);
if(playing){
autoTime+=clamp(now-lastTime,0,180)/1000;lastTime=now;
const index=clamp(Math.floor(inverse(beats,autoTime)),0,lastShot-1);
const duration=index===0?1.75:1.47;
const coast=clamp((autoTime-beats[index])/(beats[index+1]-beats[index]));
next=index+.125*coast+.875*ramp(autoTime,beats[index+1]-duration,beats[index+1]);
if(autoTime>=beats[lastShot]){next=lastShot;playing=false}
window.scrollTo(0,cameraY(next));shot=next;
}else if(move){
const passed=clamp((now-move.start)/move.duration);
next=mix(move.from,move.to,soft(passed));shot=next;window.scrollTo(0,cameraY(next));
if(passed===1)move=null;
}else{
const distance=next-shot;
shot=motion.matches||Math.abs(distance)<.001||Math.abs(distance)>2.4?next:mix(shot,next,.23);
}
parallax=mix(parallax,targetPan,.105);
render(clamp(shot,0,lastShot));
if(playing||move||Math.abs(next-shot)>.0005||Math.abs(targetPan-parallax)>.06)request()
}
function request(){if(!raf)raf=requestAnimationFrame(draw)}
let settleTimer=0,dragging=false,departedFrom=null,resizePending=false;
function settle(){
clearTimeout(settleTimer);
if(playing||move||popup.open||dragging||motion.matches){departedFrom=null;return;}
settleTimer=setTimeout(()=>{
if(playing||move||popup.open||dragging||document.hidden)return;
const pos=cameraAt(scrollY),center=Math.round(pos),offset=Math.abs(pos-center);
const step=departedFrom===null?0:pos-departedFrom;departedFrom=null;
if(offset>.115){
move={from:shot,to:clamp(Math.abs(step)>.203&&Math.abs(step)<.53?Math.round(pos-step)+Math.sign(step):center,0,lastShot),start:performance.now(),duration:320+offset*435};
request()
}
},200)
}
window.addEventListener('scroll',()=>{if(!playing&&!move&&departedFrom===null)departedFrom=shot;request();settle()},{passive:true});
window.addEventListener('pointerdown',()=>{dragging=true;clearTimeout(settleTimer)},{passive:true});
for(const type of ['pointerup','pointercancel','touchend'])window.addEventListener(type,()=>{dragging=false;settle()},{passive:true});
window.addEventListener('resize',()=>{
resizePending=true;request();
});
window.addEventListener('pageshow',request);
motion.addEventListener('change',()=>{targetPan=parallax=0;pauseStory();request()});
window.addEventListener('pointermove',e=>{
if(motion.matches||e.pointerType!=='mouse'||mobile||popup.open)return;
targetPan=(e.clientX/W-.5)*Math.min(W*.024,26);request()
},{passive:true});
document.addEventListener('pointerleave',()=>{targetPan=0;request()});
document.addEventListener('visibilitychange',()=>{if(lit&&!document.hidden&&!burstID)burst(0)});
size();caption(0);celebration(0);hash();render(shot);stage.classList.add('ready');
if('ResizeObserver' in window){
const typeObserver=new ResizeObserver(()=>{fitEnding();request()});
endingBlocks.forEach(block=>typeObserver.observe(block));
}
document.fonts?.ready.then(()=>{size();request()});
