const titles=['Ужин вдвоём','SPA','Фотосессия','Мастер-класс','Поездка за город','Свидание-сюрприз'];
const captions=[['Ужин','вдвоём'],['SPA'],['Фотосессия'],['Мастер-','класс'],['Поездка','за город'],['Свидание-','сюрприз']];
const art=[
'M-12 -12v8q0 7 6 7t6 -7v-8M-6 -12v24M11 12v-24Q3 -7 5 1h6',
'M0 10Q-13 0 0 -12Q13 0 0 10ZM0 10Q-13 11 -15 -3L-6 0M0 10Q13 11 15 -3L6 0',
'M-14 -7h8l3 -4h6l3 4h8v17h-28ZM5 1a5 5 0 1 1 -10 0a5 5 0 1 1 10 0',
'M-11 11l4 -8 14 -14 5 5 -14 14ZM-7 3l5 5M3 -7l5 5',
'M-16 9l11 -20 11 20ZM2 2l6 -10 9 17H6M-10 -2l5 3 4 -4',
'M-12 0h24v12h-24ZM-14 -6h28v6h-28ZM0 12v-18C-17 -8 -6 -20 0 -6C17 -8 6 -20 0 -6'
];
const disk=document.querySelector('#disk'),spin=document.querySelector('#spin'),result=document.querySelector('#result'),popup=document.querySelector('dialog');
disk.innerHTML=captions.map((lines,i)=>{
 const fill=['#913b52','#ffe1c1','#bc5f72','#fff2dc','#a5435a','#f7c4c0'][i];
 const ink=i%2?'#733649':'#fff8e9';
 return '<g transform="rotate('+i*60+')" fill="'+ink+'"><path d="M0 0L-89 -154.15A178 178 0 0 1 89 -154.15Z" fill="'+fill+'" stroke="#f4cc98" stroke-width="1.5"/><path transform="translate(0 -138)" stroke="'+ink+'" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="'+art[i]+'"/>'+lines.map((l,j)=>'<text text-anchor="middle" y="'+(-96-(lines.length-1)*9+j*18)+'">'+l+'</text>').join('')+'</g>';
}).join('');
let spinning=false;
function display(n,animate){
 if(spinning||!Number.isInteger(n)||!titles[n])return;
 spinning=true;
 spin.hidden=true;
 document.querySelector('#advice').textContent=animate?'Посмотрим, что нам выпадет…':'Наше свидание определено';
 const angle=360*6-n*60;
 const finish=()=>{
  disk.style.transform='rotate('+angle+'deg)';
  document.querySelector('#advice').textContent='Наше свидание определено';
  result.querySelector('h2').textContent=titles[n];result.hidden=false;
  result.scrollIntoView({block:'nearest',behavior:'smooth'});
 };
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const turn=disk.animate([{transform:'rotate(0)'},{transform:'rotate('+angle+'deg)'}],{duration:4800,easing:'cubic-bezier(.15,.64,.12,1)'});
  turn.onfinish=turn.oncancel=finish;
 }else finish();
}
spin.onclick=()=>popup.showModal();
popup.querySelector('.cancel').onclick=()=>popup.close();
document.querySelector('#yes').onclick=()=>{popup.close();requestState('spin')};
function render(data){
 if(data.result!==null){popup.close();display(data.result,data.fresh)}
 else spin.disabled=false;
}
requestState('read');
