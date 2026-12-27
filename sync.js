const statusLine=document.querySelector('#status');
const page=document.body.className;
const demo=location.protocol==='file:'||location.hash==='#preview';
const log=[];
let busy=false;
function draw(action){
 const storage='date-2027';
 const old=!demo&&localStorage.getItem(storage)==='done';
 if(!old&&action!=='spin')return {result:null};
 if(!old&&!demo)localStorage.setItem(storage,'done');
 return {result:demo?Math.floor(Math.random()*6):3,fresh:!old};
}
async function balances(action,id,version){
 if(demo&&action==='use'&&version===log.length){
  const n=1+log.filter(x=>x.id===id).length;
  if(n<=offers.find(o=>o[0]===id)[2])log.push({id,time:Date.now(),code:id+'-'+n});
 }
 let entries=log;
 if(!demo){
  const res=await fetch('https://api.github.com/repos/skittttt/site-for-you/contents/redeemed.json?ref=main',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
  if(!res.ok)throw Error();
  entries=JSON.parse(atob((await res.json()).content));
 }
 const used={};
 for(const entry of entries){
  const {id,code}=entry;
  const offer=offers.find(o=>o[0]===id);
  const n=(used[id]||0)+1;
  if(!offer||n>offer[2]||code!==id+'-'+n)throw Error();
  used[id]=n;
 }
 return {used,log:entries,version:entries.length};
}
async function requestState(action,id,version){
 if(busy)return;
 busy=true;
 document.querySelectorAll('#spin,.ticket').forEach(b=>b.disabled=true);
 statusLine.textContent='Загружаю…';
 try{
  const data=page==='date'?draw(action):await balances(action,id,version);
  statusLine.textContent=demo?'Предпросмотр · без сохранения':'';
  render(data);
 }catch{
  statusLine.textContent=page==='date'?'Разреши сохранение данных в браузере, чтобы запустить колесо.':'Остаток не обновился. Проверь подключение и повтори позже.';
  const retry=document.createElement('button');retry.textContent='Проверить ещё раз';
  retry.onclick=()=>requestState('read');statusLine.append(retry);
 }finally{busy=false}
}
addEventListener('pageshow',e=>{if(e.persisted&&!demo)requestState('read')});
document.addEventListener('visibilitychange',()=>{
 if(!demo&&!document.hidden)requestState('read');
});
addEventListener('storage',e=>{if(page==='date'&&e.key==='date-2027')requestState('read')});
