const $ = id => document.getElementById(id);
const fruits = '蘋果 香蕉 葡萄 草莓 西瓜 鳳梨 芒果 木瓜 芭樂 蓮霧 火龍果 百香果 橘子 柳丁 柚子 檸檬 金桔 楊桃 荔枝 龍眼 棗子 釋迦 柿子 梨子 水蜜桃 李子 葡萄柚 櫻桃 藍莓 奇異果 哈密瓜 枇杷 椰子 榴槤 山竹 酪梨'.split(' ');
const numbers = fruits.map((_,i)=>i+1);
const label = n => String(n).padStart(2,'0')+' '+fruits[n-1];
const fresh = () => ({introduced:[],drawn:[],selected:0,ready:false});
let previous=null, state=fresh(), busy=false, muted=false, rotation=0;
try {
 const saved=JSON.parse(localStorage.getItem('fruitWorkshop1'));
 const valid=a=>Array.isArray(a)&&a.every(n=>numbers.includes(n))&&new Set(a).size===a.length;
 if(saved&&valid(saved.drawn)&&valid(saved.introduced)&&saved.drawn.length===saved.introduced.length&&(!saved.selected||numbers.includes(saved.selected)&&!saved.introduced.includes(saved.selected))) previous=saved;
 muted=localStorage.getItem('fruitMute')==='yes';
} catch {}
function save(){previous=null;try{localStorage.setItem('fruitWorkshop1',JSON.stringify(state));localStorage.setItem('fruitMute',muted?'yes':'no')}catch{}}
const clips=Object.fromEntries(['decision12','electronic-roulette-wheel1','decision28','success1'].map(name=>[name,new Audio('sound/'+name+'.mp3')]));
function sound(name){const clip=clips[name];if(muted)return;clip.currentTime=0;clip.volume=.45;clip.play().catch(()=>{})}
const ctx=$('wheel').getContext('2d'), step=Math.PI/18;
function paint(angle){
 ctx.clearRect(0,0,800,800);ctx.save();ctx.translate(400,400);ctx.rotate(angle);
 const colors=['#fbd16d','#ffa987','#efa7cb','#c8b0f2','#96d5fb','#abdba2'];
 for(const n of numbers){
  const mid=-Math.PI/2+(n-1)*step;
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,377,mid-step/2,mid+step/2);ctx.closePath();
  ctx.fillStyle=state.drawn.includes(n)?'#4c4557':colors[Math.floor((n-1)/6)];ctx.fill();ctx.strokeStyle='#fff5df';ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.rotate(mid+Math.PI/2);ctx.fillStyle=state.drawn.includes(n)?'white':'#342139';ctx.textAlign='center';ctx.font='bold 32px sans-serif';ctx.fillText(String(n),0,-321);ctx.restore();
 }
 ctx.beginPath();ctx.arc(0,0,380,0,2*Math.PI);ctx.lineWidth=16;ctx.strokeStyle='#e5a231';ctx.stroke();ctx.restore();
 // This single star travels with sector 1 and makes rotation easy to follow from the back row.
 ctx.save();ctx.translate(400,400);ctx.rotate(angle);
 ctx.font='bold 68px sans-serif';ctx.fillStyle='#924719';ctx.textAlign='center';ctx.fillText('★',0,-180);
 ctx.restore();
 ctx.beginPath();ctx.arc(400,400,59,0,2*Math.PI);ctx.fillStyle='#fff0bf';ctx.fill();ctx.strokeStyle='#e79925';ctx.lineWidth=9;ctx.stroke();ctx.fillStyle='#823a27';ctx.textAlign='center';ctx.font='bold 38px sans-serif';ctx.fillText('果',400,414);
}
for(const n of numbers){
 const tile=document.createElement('button');tile.className='tile';tile.innerHTML='<img src="art/'+n+'.webp" alt="'+label(n)+'">';
 tile.onclick=()=>{if(busy||state.ready||state.introduced.includes(n))return;state.selected=n;save();sound('decision12');render()};$('grid').append(tile);
}
function render(){
 const {selected,drawn,introduced}=state,last=drawn.at(-1);
 [...$('grid').children].forEach((tile,i)=>{const n=i+1;tile.disabled=busy||!!state.ready||introduced.includes(n);tile.classList.toggle('selected',n===selected);tile.setAttribute('aria-pressed',String(n===selected));tile.classList.toggle('used',introduced.includes(n)||(!!state.ready&&selected===n))});
 $('resume').hidden=!(previous&&(previous.drawn.length||previous.selected));
 const ready=!!state.ready;
 $('finish').hidden=!selected||ready;
 $('questions').hidden=!selected||ready;
 $('details').hidden=busy||!(ready||(!selected&&introduced.length));
 $('spin').hidden=!ready;
 $('spin').disabled=busy||!ready;
 $('spin').textContent=busy?'轉盤轉動中…':'轉一次';
 $('turn').textContent=selected?'我要介紹的水果是'+fruits[selected-1]+'。':drawn.length===36?'36 種水果都介紹完成了！':'請選一種水果上台介紹';
 $('cue').hidden=!!selected&&!ready;
 $('cue').textContent=busy?'看看這次會抽到幾號！':ready?'可以先看水果圖鑑，再轉一次。':last?'請全班圈選「'+label(last)+'」。':'點選左側的一種水果，開始介紹。';
 const featured=selected||last;
 $('resultLabel').textContent=selected?'學生介紹的水果':'本次結果';
 $('number').textContent=featured?String(featured).padStart(2,'0'):'？';
 $('fruit').textContent=featured?fruits[featured-1]:'等待抽號';
 $('picture').hidden=!featured;
 if(featured)$('picture').src='art/f'+featured+'.webp';
 $('history').textContent=drawn.map(n=>String(n).padStart(2,'0')).join(' · ')||'尚未抽號';$('count').textContent='已抽 '+drawn.length+' ／ 剩餘 '+(36-drawn.length);
 $('mute').textContent=muted?'音效關':'音效開';$('reset').disabled=busy;$('bingo').disabled=busy||drawn.length<6;$('cards').disabled=busy;paint(rotation);
}
$('resume').onclick=()=>{
 if(!previous)return;
 state=previous;previous=null;
 rotation=state.drawn.length?-(state.drawn.at(-1)-1)*step:0;
 render();
};
$('finish').onclick=()=>{
 if(!state.selected||state.ready)return;
 state.ready=true;save();render();$('details').focus();
};
$('details').onclick=()=>{
 const n=state.ready?state.selected:state.introduced.at(-1);
 if(!n||busy)return;
 $('guideTitle').textContent=label(n)+'｜水果小圖鑑';
 $('guideImage').src='art/details/'+n+'.webp';
 $('guideImage').alt=fruits[n-1]+'的季節、產地與營養小重點';
 renderOrigins(n);
 renderSeason(n);
 $('guide').showModal();
};
$('spin').onclick=()=>{
 if(busy||!state.selected||!state.ready)return;
 const pool=numbers.filter(n=>!state.drawn.includes(n)),n=pool[Math.floor(Math.random()*pool.length)];
 busy=true;clips['electronic-roulette-wheel1'].loop=true;render();sound('electronic-roulette-wheel1');
 const tau=2*Math.PI,start=rotation,delta=3*tau+((-(n-1)*step-start)%tau+tau)%tau;
 const begin=performance.now(),duration=4800;
 function frame(now){
  const t=Math.min(1,(now-begin)/duration);rotation=start+delta*t*(2-t);
  paint(rotation);
  $('spin').textContent='轉盤抽號中　'+Math.ceil((1-t)*duration/1000)+' 秒';
  if(t<1){requestAnimationFrame(frame);return}
  state.drawn.push(n);state.introduced.push(state.selected);state.selected=0;state.ready=false;busy=false;save();clips['electronic-roulette-wheel1'].pause();sound('decision28');render();
 }
 requestAnimationFrame(frame);
};
$('mute').onclick=()=>{muted=!muted;Object.values(clips).forEach(c=>c.pause());try{localStorage.setItem('fruitMute',muted?'yes':'no')}catch{}render()};
$('reset').onclick=()=>{if(!busy&&confirm('清除本局的介紹和抽號紀錄，重新開始？')){state=fresh();rotation=0;save();render()}};
$('bingo').onclick=()=>{if(!confirm('請核對學生連線的 6 格都在已抽紀錄中。確認賓果？'))return;sound('success1');$('claimTitle').textContent='賓果！';$('claimText').textContent='依比為你歡呼！';$('claim').showModal()};
$('cards').onclick=()=>$('printOptions').showModal();$('cancel').onclick=()=>$('printOptions').close();
$('printForm').onsubmit=e=>{
 e.preventDefault();const cards=[],used=new Set();
 while(cards.length<Number($('qty').value)){
  const layout=numbers.slice();
  for(let i=35;i>0;i--){const j=Math.floor(Math.random()*(i+1));[layout[i],layout[j]]=[layout[j],layout[i]]}
  const key=layout.join(',');if(used.has(key))continue;used.add(key);
  cards.push('<section class="sheet"><h1>水果玩具工坊　水果賓果</h1><p>卡號 '+(cards.length+1)+'　　 班級 __________　姓名 __________</p><div class="sheetgrid">'+layout.map(n=>'<img alt="'+label(n)+'" src="art/'+n+'.webp">').join('')+'</div><p>聽到抽中的號碼就圈起來，橫、直或對角線連滿六格就喊「賓果」！</p></section>');
 }
 $('paper').innerHTML=cards.join('');$('printOptions').close();Promise.all([...$('paper').querySelectorAll('img')].map(im=>im.decode())).then(()=>window.print());
};
if(state.drawn.length)rotation=-(state.drawn.at(-1)-1)*step;
render();

function fitProjection(){
 const scale=Math.min(innerWidth/1280,innerHeight/740);
 document.documentElement.style.setProperty('--projection-scale',scale);
}
fitProjection();window.addEventListener('resize',fitProjection);

