const $=(s,e=document)=>e.querySelector(s);
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch(e){}};
const sh=a=>[...a].sort(()=>Math.random()-.5);
const norm=s=>s.toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
const pick=a=>a[Math.random()*a.length|0];
let stars=0;try{stars=+localStorage.getItem('stars')||0}catch(e){}
const star=()=>{stars++;try{localStorage.setItem('stars',stars)}catch(e){}$('#stars').textContent=stars};
$('#stars').textContent=stars;
const TABS=[['vocab','📚 Từ vựng','#2bb673'],['reading','📖 Đọc','#e63e75'],['listening','🎧 Nghe','#1a8fbd'],['writing','✏️ Viết','#8b5cf6'],['speaking','🎤 Nói','#c46f00']];
function mascot(c){const g='g'+c.slice(1);return `<svg viewBox="0 0 120 120" width="84" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${c}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs><ellipse cx="60" cy="112" rx="34" ry="6" fill="#0003"/><circle cx="26" cy="30" r="12" fill="${c}"/><circle cx="94" cy="30" r="12" fill="${c}"/><ellipse cx="60" cy="64" rx="48" ry="46" fill="url(#${g})" stroke="#2b2d42" stroke-width="3"/><circle cx="42" cy="58" r="11" fill="#fff" stroke="#2b2d42" stroke-width="2.5"/><circle cx="78" cy="58" r="11" fill="#fff" stroke="#2b2d42" stroke-width="2.5"/><circle cx="44" cy="60" r="5" fill="#2b2d42"/><circle cx="80" cy="60" r="5" fill="#2b2d42"/><path d="M44 82q16 18 32 0z" fill="#8c1c3b" stroke="#2b2d42" stroke-width="2.5"/></svg>`}
function opts(box,list,ans,msg,done){box.innerHTML='';sh(list).forEach(w=>{const b=document.createElement('button');b.className='opt';b.textContent=w;b.onclick=()=>{if(w===ans){b.classList.add('good');msg.textContent='🎉 Giỏi lắm!';star();done&&done()}else{b.classList.add('bad');msg.textContent='Thử lại nhé!'}};box.append(b)})}

function home(){
  $('#app').innerHTML=`<h1>Tiếng Anh 6 – Global Success</h1><p>Chọn một Unit để học Từ vựng, Đọc, Nghe, Viết, Nói. Trả lời đúng để nhận ⭐!</p><div class="grid">`+
  UNITS.map((u,i)=>`<button class="card" style="--c:${u.c}" data-i="${i+1}"><b>Unit ${i+1}</b><span>${u.t}</span><small>${u.vi}</small></button>`).join('')+`</div>`;
  $('#app').onclick=e=>{const b=e.target.closest('.card');if(b)location.hash='u'+b.dataset.i};
}
function unit(n){
  const u=UNITS[n-1];if(!u)return home();
  const app=$('#app');
  app.innerHTML=`<button class="btn back" id="bk">← Các Unit</button><div class="head" style="--c:${u.c}">${mascot(u.c)}<div><h1 style="font-size:2rem">Unit ${n}: ${u.t}</h1><div>${u.vi}</div></div></div><div class="tabs" id="tabs"></div><div class="pane" id="pane"></div>`;
  $('#bk').onclick=()=>location.hash='';
  const show=k=>{const t=TABS.find(x=>x[0]===k);app.style.setProperty('--c',t[2]);$('#pane').style.setProperty('--c',t[2]);$('#tabs').style.setProperty('--c',t[2]);
    $('#tabs').innerHTML=TABS.map(x=>`<button class="tab ${x[0]===k?'on':''}" data-k="${x[0]}" style="--c:${x[2]}">${x[1]}</button>`).join('');
    $('#pane').innerHTML=`<div class="head">${mascot(t[2])}<h2>${t[1]}</h2></div><div id="in"></div>`;V[k](u,$('#in'))};
  $('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(b)show(b.dataset.k)};
  show('vocab');
}
const V={
vocab(u,p){p.innerHTML='<p>Bấm vào thẻ để nghe phát âm.</p><div class="vgrid">'+u.v.map(x=>`<button class="vcard" data-w="${x[0]}"><b>${x[0]}</b>${x[1]}</button>`).join('')+'</div>';
  p.onclick=e=>{const b=e.target.closest('.vcard');if(b)say(b.dataset.w)}},
reading(u,p){p.innerHTML=`<p>Bấm vào từ bất kỳ để nghe.</p><p class="story">${u.r.x.split(' ').map(w=>`<span>${w}</span>`).join(' ')}</p><p><b>Question:</b> ${u.r.q}</p><div class="opts"></div><div class="msg"></div><button class="btn" id="ra">🔊 Nghe cả bài</button>`;
  p.onclick=e=>{if(e.target.tagName==='SPAN')say(e.target.textContent)};$('#ra',p).onclick=()=>say(u.r.x);
  opts($('.opts',p),u.r.o,u.r.o[u.r.a],$('.msg',p))},
listening(u,p){p.innerHTML=`<h3>1. Nghe và chọn từ đúng</h3><button class="btn" id="lp">🔊 Phát</button><div class="opts" id="lo"></div><div class="msg" id="lm"></div>
  <h3>2. Nghe và chép lại câu</h3><button class="btn" id="dp">🔊 Nghe câu</button><br><input id="di" autocomplete="off" spellcheck="false" aria-label="Câu em nghe được"><button class="btn" id="dc">Kiểm tra</button><div class="msg" id="dm"></div>`;
  let cur=null;const next=()=>{cur=pick(u.v)[0];const o=sh(u.v.map(x=>x[0]).filter(x=>x!==cur)).slice(0,3).concat(cur);$('#lm',p).textContent='';opts($('#lo',p),o,cur,$('#lm',p),()=>setTimeout(()=>{next();say(cur)},1300));say(cur)};
  $('#lp',p).onclick=()=>cur?say(cur):next();$('#lo',p).textContent='Bấm “Phát” để bắt đầu.';
  let d=pick(u.w);$('#dp',p).onclick=()=>say(d);
  $('#dc',p).onclick=()=>{if(norm($('#di',p).value)===norm(d)){$('#dm',p).textContent='✅ Chính xác!';star();d=pick(u.w);$('#di',p).value=''}else $('#dm',p).textContent='Nghe lại và kiểm tra từng từ nhé.'}},
writing(u,p){p.innerHTML=`<h3>1. Sắp xếp từ thành câu</h3><div class="tiles" id="wa"></div><div class="tiles" id="wp" style="border-style:solid"></div><button class="btn" id="wc">Kiểm tra</button><button class="btn" id="wn">Câu khác</button><div class="msg" id="wm"></div>
  <h3>2. Viết từ tiếng Anh</h3><div class="say" id="sv"></div><input id="si" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ tiếng Anh"><button class="btn" id="sc">Kiểm tra</button><div class="msg" id="sm"></div>`;
  let i=0,v=pick(u.v);
  const load=()=>{$('#wa',p).innerHTML='';$('#wm',p).textContent='';$('#wp',p).innerHTML='';sh(u.w[i].split(' ')).forEach(w=>{const b=document.createElement('button');b.className='tile';b.textContent=w;b.onclick=()=>(b.parentElement.id==='wa'?$('#wp',p):$('#wa',p)).append(b);$('#wp',p).append(b)})};
  $('#wc',p).onclick=()=>{const s=[...$('#wa',p).children].map(b=>b.textContent).join(' ');if(s===u.w[i]){$('#wm',p).textContent='🌟 Chính xác!';star();say(s)}else $('#wm',p).textContent='Chưa đúng, thử lại nhé!'};
  $('#wn',p).onclick=()=>{i=(i+1)%u.w.length;load()};load();
  const nv=()=>{v=pick(u.v);$('#sv',p).textContent='Nghĩa: '+v[1]};nv();
  $('#sc',p).onclick=()=>{if(norm($('#si',p).value)===norm(v[0])){$('#sm',p).textContent='✅ Đúng rồi!';star();$('#si',p).value='';nv()}else $('#sm',p).textContent='Chưa đúng. Gợi ý: '+v[0][0]+'… ('+v[0].length+' chữ cái)'}},
speaking(u,p){let i=0;p.innerHTML=`<p>Nghe mẫu, sau đó đọc to câu bên dưới.</p><div class="say" id="st"></div><button class="btn" id="sl">🔊 Nghe mẫu</button><button class="btn" id="sm">🎤 Em đọc</button><button class="btn" id="sn">Câu tiếp</button><div class="msg" id="mm"></div><small>Nút micro hoạt động tốt nhất trên Chrome hoặc Edge. Nếu không có micro, em hãy đọc to rồi bấm “Câu tiếp”.</small>`;
  const show=()=>{$('#st',p).textContent=u.s[i];$('#mm',p).textContent=''};show();
  $('#sl',p).onclick=()=>say(u.s[i]);$('#sn',p).onclick=()=>{i=(i+1)%u.s.length;show()};
  $('#sm',p).onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){$('#mm',p).textContent='Trình duyệt chưa hỗ trợ micro. Em hãy đọc to nhé!';return}
    const r=new SR();r.lang='en-US';$('#mm',p).textContent='🎤 Đang nghe…';
    r.onresult=e=>{const h=norm(e.results[0][0].transcript),w=norm(u.s[i]).split(' ');const ok=w.filter(x=>h.includes(x)).length/w.length;
      if(ok>=.7){$('#mm',p).textContent='🌟 Tuyệt vời! Em đọc: '+h;star()}else $('#mm',p).textContent='Cố lên! Máy nghe được: "'+h+'". Nghe mẫu và đọc lại nhé.'};
    r.onerror=()=>$('#mm',p).textContent='Không nghe được. Hãy kiểm tra micro.';r.start()}}
};
function route(){const n=+location.hash.slice(2);n?unit(n):home()}
addEventListener('hashchange',route);route();
