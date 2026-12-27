const Journal = (() => {
 const path = n => 'images/journal/'+n+'.webp';
 const notes = ['','Postcards and bookmarks from my travels','A slow afternoon on the canal','The last of the sun on a clock tower','A seat in the shade, Paris','Shakespeare and Company','On the other side of the camera, Paris','Flash on!','Shoes off, laptop out','Not in service, Toronto','Oeschinensee, Switzerland','Sharing Javanese script at the IDNSA booth','Headlamp on, Kawah Ijen','Looking over Kawah Ijen','Underwater in Karimunjawa','On the trail','Puncak Cendono','Just hanging around','Four frames from Mojokerto','At the foot of the falls','Canyoneering in Mojokerto','Snowboarding in Toronto','Ice canoeing in Québec City','Toronto Half Marathon, 2025','21.1 km later, Toronto'];
 const img = (n,load='lazy') => '<img loading="'+load+'" src="'+path(n)+'" alt="'+notes[n]+'">';
 const print = (ids,label,cls='') => `<button class="print ${cls}" data-album="${ids}">${img(ids[0],ids[0]===10?'eager':'lazy')}<span>${label} <small>${ids.length>1?ids.length+' photos · ':''}↗</small></span></button>`;
 const tracks = [['Million to One','Camila Cabello · Cinderella'],['You’re Gonna Go Far','Noah Kahan'],['Deslocado','NAPA']];
 const roll=[2,3,4,5,6,7,8,9];
 const link=(q,label)=>`<a href="https://open.spotify.com/search/${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
 const page = () => `<div class="journal">
 <section class="band opening"><div><div class="scribble">Beyond work &nbsp; / &nbsp; Vika’s scrapbook</div>
 <h1 tabindex="-1">A collector of experiences.</h1>
 <p>I’m happiest when I get to try something new. Sometimes that means signing up for a half marathon. Sometimes it means finding out you can take a canoe out in the middle of winter.</p>
 <nav aria-label="Scrapbook">${['Adventures','Digicam','Postcards','Music'].map((x,i)=>`<button data-jump="${i}">${x} ↓</button>`).join('')}</nav></div>
 ${print([10],notes[10],'taped')}</section>
 <section class="band outings chapter"><h2>Out and about</h2>
 <div class="prints">${print([20,19,18],'Canyoneering · Mojokerto')}${print([24,23],'21.1 km · Toronto, 2025')}${print([13,12],'Kawah Ijen')}${print([14],'Karimunjawa')}${print([16,15,17],'Puncak Cendono')}${print([21],'Snowboarding · Toronto')}</div>
 ${print([22],notes[22],'wideprint')}</section>
 <section class="band chapter split film"><div><div class="scribble">From my camera roll</div><h2>Through my little digicam</h2><p>A row of empty chairs, a pair of shoes in the grass, a bus that won’t take me anywhere. These are the kinds of things I stop to take pictures of.</p></div>
 <div><div class="camera"><button class="screen" data-album="2" aria-label="Enlarge photograph">${img(2)}</button><div class="controls"><b>VJ · 08</b><i></i><button data-step="-1" aria-label="Previous photo">◀</button><output aria-live="polite">01 / 08</output><button data-step="1" aria-label="Next photo">▶</button></div></div>
 <div class="frames">${roll.map((n,i)=>`<button data-frame="${i}" aria-pressed="${!i}">${img(n)}</button>`).join('')}</div><p id="note" class="scribble">${notes[2]}</p></div></section>
 <section class="band chapter split mail">${print([1],'A few from my collection','taped')}<div><div class="scribble">Postcards to myself</div><h2>Little things I bring home</h2><p>Whenever I travel, I pick out a postcard with a picture of the place and write myself a letter on the back. A few bookmarks have made their way into my collection, too.</p><p class="scribble">The postcards are here for you to see. The letters are for me to keep.</p></div></section>
 <section class="band chapter split music"><div><div class="scribble">On repeat</div><h2>The soundtrack of my life</h2><p>${['Harry Styles','LANY','Bruno Mars','Taylor Swift'].map(x=>link(x,x)).join(' &nbsp; ')}</p><h3>Songs that keep me going</h3>${tracks.map(([t,a],i)=>link(t+' '+a.split(' ·')[0],`<span>0${i+1}</span> <strong>${t}</strong> <small>${a}</small>`)).join('')}<small>Links open Spotify search.</small></div>
 <div class="deck"><button class="disc" aria-pressed="false" aria-label="Spin the record"><span>Vika<br>✤</span></button><div class="arm"></div><div class="scribble">Spin the record · visual only</div></div></section>
 <p class="signoff">Somewhere between trying new things and holding on to old memories.</p></div>`;
 let album=[],at=0;
 function show(i){
   at=(i+album.length)%album.length;
   const d=document.querySelector('#light'),n=album[at];
   if(!d.open){
    d.innerHTML='<button class="text close" data-do="close">Close</button><img alt=""><div class="pager">'+(album.length>1?'<button data-pageby="-1" aria-label="Previous image">←</button>':'')+'<p class="hand" aria-live="polite"></p>'+(album.length>1?'<button data-pageby="1" aria-label="Next image">→</button>':'')+'</div>';
    d.showModal();
   }
   d.querySelector('img').src=path(n);d.querySelector('img').alt=notes[n];
   d.querySelector('p').textContent=(album.length>1?(at+1)+' / '+album.length+' · ':'')+notes[n];
 }
 function frame(i){
   i=(i+8)%8;
   const screen=document.querySelector('.screen');
   screen.innerHTML=img(i+2,'eager');screen.dataset.album=i+2;
   document.querySelector('.controls output').textContent='0'+(i+1)+' / 08';
   document.querySelector('#note').textContent=notes[i+2];
   document.querySelectorAll('[data-frame]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.album){album=d.album.split(',').map(Number);show(0)}
  if(d.pageby)show(at+Number(d.pageby));
  if(d.jump)document.querySelectorAll('.chapter')[d.jump].scrollIntoView();
  if(d.frame)frame(+d.frame);
  if(d.step)frame(+document.querySelector('.screen').dataset.album-2+Number(d.step));
  if(b.matches('.disc'))b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 });
 document.addEventListener('keydown',e=>{
  const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;
  if(document.querySelector('#light[open] .pager'))show(at+k);
  else if(e.target.closest('.film'))frame(+document.querySelector('.screen').dataset.album-2+k);
 });
 return {page,print};
})();
