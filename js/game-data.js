// 本地存档以账户隔离；每类奖励按日期和挑战键去重。
const GameData=(()=>{
  const user=DemoAuth.requireUser();if(!user)return null;
  const key='solar.demo.progress.v1.'+encodeURIComponent(user);
  const empty=()=>({score:0,unlocked:[],awards:{},days:[],records:{}});
  function read(){try{let v=JSON.parse(localStorage.getItem(key));return v&&typeof v==='object'?{...empty(),...v}:empty()}catch{return empty()}}
  function save(d){localStorage.setItem(key,JSON.stringify(d))}
  function day(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
  function award(game,challenge,points,term){let d=read(),token=day()+':'+game+':'+challenge;if(Object.hasOwn(d.awards,token))return {added:0,data:d};d.awards[token]=points;d.score+=points;if(Number.isInteger(term)&&term>=0&&term<24&&!d.unlocked.includes(term))d.unlocked.push(term);if(!d.days.includes(day()))d.days.push(day());d.records[game]=(d.records[game]||0)+1;save(d);return {added:points,data:d}}
  function unlock(indices){let d=read();indices.forEach(i=>{if(Number.isInteger(i)&&i>=0&&i<24&&!d.unlocked.includes(i))d.unlocked.push(i)});save(d)}
  function streak(){let days=new Set(read().days),d=new Date(),n=0;d.setHours(12,0,0,0);if(!days.has(day()))d.setDate(d.getDate()-1);while(days.has([d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'))){n++;d.setDate(d.getDate()-1)}return n}
  function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function options(answer){return shuffle([answer,...shuffle(terms.map(t=>t.i).filter(i=>i!==answer)).slice(0,3)])}
  function image(i){return `images/solar-terms/${['lichun','yushui','jingzhe','chunfen','qingming','guyu','lixia','xiaoman','mangzhong','xiazhi','xiaoshu','dashu','liqiu','chushu','bailu','qiufen','hanlu','shuangjiang','lidong','xiaoxue','daxue','dongzhi','xiaohan','dahan'][i]}.jpg`}
  return {user,read,save,award,unlock,streak,shuffle,options,image,day};
})();
