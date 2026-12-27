// Visitor number and GitHub stars. Each browser is counted once; the only thing kept is its own number, in that browser.
{
const $=i=>document.getElementById(i),REPO='Iamreyansh/iamreyansh.github.io',API='https://abacus.jasoncameron.dev/',KEY='iamreyansh.github.io/visits';
const fmt=n=>n.toLocaleString('en-IN'),json=u=>fetch(u,{signal:AbortSignal.timeout?.(8000)}).then(r=>r.ok?r.json():Promise.reject(r.status));
let mine=0;try{mine=+localStorage.getItem('visitor')||0}catch{}
const real=location.hostname==='iamreyansh.github.io'&&!navigator.webdriver; // previews and test robots look, but don't count
const LINE=n=>n%100===0?'A round number. There is no prize. I checked the budget.':n===69?'Nice.':n===404?'Visitor not found. Awkward.':n<10?'Practically a founding member. There are no benefits.':n<50?'So early it is almost embarrassing for both of us.':n<200?'We are nearly a crowd. Please form a queue.':n<1000?'At least a few of these are my own phone.':'I have run out of chairs.';
const show=(h,p)=>{$('vn').textContent=h;$('vl').textContent=p};
(async()=>{try{
 if(mine||!real){const n=(await json(API+'get/'+KEY)).value;show(mine?`You again, number ${fmt(mine)}`:`${fmt(n)} ${n===1?'person has':'people have'} been here`,mine?n>mine?`${fmt(n-mine)} ${n-mine===1?'person has':'people have'} shown up since. You are not special, but you are loyal.`:'Nobody has come since you left. It has been quiet.':LINE(n))}
 else{const n=(await json(API+'hit/'+KEY)).value;try{localStorage.setItem('visitor',n)}catch{}show(`You are visitor number ${fmt(n)}`,LINE(n))}
}catch{show('You are visitor number something','The counter is having a day off. Let us both say millions.')}})();
json('https://api.github.com/repos/'+REPO).then(r=>{const n=r.stargazers_count;$('sc').textContent=fmt(n);$('sl').textContent=n===0?'Zero stars. A clean, minimalist number. Ruin it.':n===1?'One star. I know who you are and I love you.':n<10?`${n} stars. That is basically a constellation.`:`${fmt(n)} stars. I am being very normal about it.`}).catch(()=>{});
$('starit').onclick=()=>{$('sl').textContent='GitHub makes you press Star yourself on that page. I will know if you did not. I will not, but still.'};
}
