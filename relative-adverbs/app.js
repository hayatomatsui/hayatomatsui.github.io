"use strict";
const courses = {all:["総合練習","全範囲","Σ"],base:["基本の使い分け","時・場所・理由・方法","Aa"],change:["書き換え","that と前置詞","⇄"],omit:["省略の判断","残す語と省ける語","( )"]};
// Each item has one answer among the displayed alternatives.
const items = [
["base","空所に入る関係副詞を選ぼう。","It happens in about half of the time ___ we are daydreaming.","空想している時間のうち、およそ半分の間に、それが起こる。",["where","when","why","how"],1,"主節は It happens。後ろの節は「どの時間か」を説明するので when が入ります。ここでは that に替えても、省いても同じ意味です。"],
["base","空所に入る関係副詞を選ぼう。","This is the room ___ we study English.","ここは私たちが英語を勉強する部屋です。",["why","how","where","when"],2,"We study English in the room. の in the room が場所を表します。where はここでは in which に相当します。"],
["base","空所に入る関係副詞を選ぼう。","That's the reason ___ I called.","それが私が電話した理由です。",["why","when","where","how"],0,"I called for that reason. と戻せます。reason に続いて理由を説明する関係副詞は why です。"],
["base","日本語に合う語を選ぼう。","This is ___ I teach English.","これが私の英語の教え方です。",["why","where","when","how"],3,"方法を表す how を使います。This is the way I teach English. も同じ意味です。"],
["base","太字部分に当たる「that」の役割を選ぼう。","the fact [that] we are daydreaming","私たちが空想しているという事実",["時間を示す","事実の内容を示す","場所を示す","目的語になる"],1,"「どんな事実か」に対し、we are daydreaming が事実の内容そのものを示します。これは同格の that です。"],
["change","when 一語を書き換えよう。","I remember the day ___ we met.","私たちが出会った日を覚えています。",["what","in","that","where"],2,"the day when we met の when は、この限定用法ではそのまま that に替えられます。"],
["change","why 一語を書き換えよう。","This is the reason ___ she left early.","これが彼女が早く帰った理由です。",["that","what","when","where"],0,"the reason why she left early の why は that に置き換えられます。後ろの節は帰った理由を説明します。"],
["change","where を使った表現と同じ意味にしよう。","the house where I live = the house that I live ___","私が住んでいる家",["to","on","何も入れない","in"],3,"I live in the house. から考えると、that は in の目的語に当たる関係代名詞です。where の意味を表すには in が必要です。"],
["change","how を使った表現と同じ意味にしよう。","how I teach English = ___ I teach English","私の英語の教え方",["the way how","the way that","that","which"],1,"how に対応するのは the way (that) 全体です。標準的な英語では the way と how を重ねません。"],
["change","where に対応する形を選ぼう。","the room where we study = the room ___ we study","私たちが勉強する部屋",["in which","in that","which in","that in"],0,"We study in the room. が元の関係なので in which が入ります。that を使う場合は the room that we study in とします。"],
["omit","角括弧の when を省くとどうなる？","the time [when] we are daydreaming","私たちが空想している時間",["意味が理由に変わる","必ず in が必要","同じ意味で通じる","主語がなくなる"],2,"the time we are daydreaming で自然です。「どの時間か」を限定する形では、when も、その代わりの that も省けます。"],
["omit","why を省いた形を選ぼう。","the reason why I called","私が電話した理由",["the reason I called","the why I called","the reason called","the I called"],0,"why を取り除くだけで the reason I called になります。I は called の主語なので残します。"],
["omit","that を省いた形を選ぼう。","the way that I teach","私の教え方",["the way how I teach","the that I teach","the way teach","the way I teach"],3,"the way が「方法」を表すので、後ろにはそのまま I teach を続けられます。"],
["omit","この文では when を省ける？","We moved in May, [when] school was still in session.","私たちは5月に引っ越しました。その頃、学校はまだ授業期間中でした。",["省ける","省けない"],1,"コンマの後ろで、すでに特定された5月について情報を付け足す非制限用法です。ここでは when の省略も that への置き換えもできません。"],
["omit","that を省いた後も残る語を選ぼう。","the house [that] I live in","私が住んでいる家",["where","that","in","which"],2,"the house I live in と言えます。関係代名詞 that は省略できますが、もとの I live in the house. にある前置詞 in は残します。"]
];
const notes=[
["when ｜ 時を限定する","the day when we met = the day (that) we met","「私たちが出会った日」。day や time の後で、どの時を指すかを説明します。今回の共通テストの the time we are daydreaming もこの形です。"],
["why ｜ 理由を説明する","the reason why I called = the reason (that) I called","「私が電話した理由」。why → that と一語で書き換えられ、the reason I called と省いても自然です。"],
["how ｜ 方法を示す","how I teach = the way (that) I teach","「私の教え方」。how と the way (that) が対応します。how だけを that に替えることはできません。"],
["where ｜ 場所と前置詞","the house where I live = the house (that) I live in","「私が住んでいる家」。where は in which に相当します。右の that は in の目的語に当たる関係代名詞です。the place (where) we met のように、place の後で where を省ける場合もあります。"],
["同格の that の見分け方","the fact that we are daydreaming","「空想しているという事実」。後ろの節は fact の内容そのものです。the time (that) we are daydreaming の節は、どの時間かを限定します。"],
["コンマの後の when","We moved in May, when school was still in session.","引っ越した時期は May で明らかです。後ろから情報を付け足す非制限用法では、when を省いたり that に替えたりできません。"]
];
const el=id=>document.getElementById(id);
const ids=items.map((_,i)=>i);
const key="omiiko-adverbs-v1";
const start=(course="all",queue=ids.filter(i=>course==="all"||items[i][0]===course))=>({course,queue,pos:0,answers:[]});
let session=start(), mistakes=[],view="practice";
try{
 const saved=JSON.parse(localStorage.getItem(key)||"null");
 if(saved){
  if(Array.isArray(saved.mistakes)) mistakes=[...new Set(saved.mistakes.filter(i=>ids.includes(i)))];
  const s=saved.session;
  if(s && (Object.hasOwn(courses,s.course)||s.course==="review") && Array.isArray(s.queue)&&s.queue.length&&s.queue.every(i=>ids.includes(i))&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<=s.queue.length&&Array.isArray(s.answers)&&s.answers.length>=s.pos&&s.answers.length<=Math.min(s.pos+1,s.queue.length)&&s.answers.every((a,k)=>Number.isInteger(a)&&a>=0&&a<items[s.queue[k]][4].length))session=s;
 }
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({session,mistakes}))}catch{}}
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(label,cls,fn){const b=node("button",cls,label);b.onclick=fn;return b}
function begin(course){if(course==="review"&&!mistakes.length)return;session=course==="review"?start(course,[...mistakes]):start(course);view="practice";save();draw();el("panel").scrollIntoView({block:"nearest"})}
function sidebar(){
 const wrap=el("courses");wrap.replaceChildren();
 for(const [id,[name,desc,symbol]] of Object.entries(courses)){
  const active=session.course===id&&view==="practice";const b=button("","menu"+(active?" on":""),()=>{if(!active||session.pos===session.queue.length)begin(id)});
  b.setAttribute("aria-pressed",String(active));const mark=node("span","symbol",symbol);mark.setAttribute("aria-hidden","true");const t=node("span");t.append(node("strong","",name),node("small","",desc+" · "+(id==="all"?ids.length:items.filter(x=>x[0]===id).length)+"問"));b.append(mark,t);wrap.append(b)
 }
 el("reviewDesc").textContent=mistakes.length?"解き直せる問題が "+mistakes.length+" 問あります。":"間違えた問題がここにたまります。";el("review").disabled=!mistakes.length;
}
function english(text){const p=node("p","sentence");p.lang="en";text.split(/(___|\[[^\]]+\])/).forEach(part=>{if(part==="___"){const gap=node("span","blank","　");gap.setAttribute("aria-label","空欄");p.append(gap)}else if(part.startsWith("[")){const b=node("strong","",part);p.append(b)}else p.append(document.createTextNode(part))});return p}
function answer(n){const {pos,queue,answers}=session;if(answers.length>pos)return;const id=queue[pos];answers.push(n);if(n===items[id][5])mistakes=mistakes.filter(i=>i!==id);else if(!mistakes.includes(id))mistakes.push(id);save();draw();document.querySelector(".feedback").focus({preventScroll:true})}
function next(){session.pos++;save();draw();const h=el("panel").querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}el("panel").scrollIntoView({block:"nearest"})}
function question(w){
 const {course,queue,pos,answers}=session,q=items[queue[pos]],picked=answers[pos];const bar=node("div","status");bar.append(node("span","kicker",course==="review"?"復習リスト":courses[course][0]));const count=node("span","count","問 "+(pos+1));count.append(node("small",""," / "+queue.length));bar.append(count);const rail=node("div","rail"),fill=node("i");fill.style.width=((pos+1)/queue.length*100)+"%";rail.append(fill);w.append(bar,rail,node("h2","prompt",q[1]));const sheet=node("div","sheet");sheet.append(english(q[2]),node("p","translation",q[3]));w.append(sheet);
 const opts=node("div","answers");q[4].forEach((a,i)=>{const b=button("","ans",()=>answer(i));b.append(node("span","letter","ABCD"[i]),node("span","",a));if(picked!==undefined){b.disabled=true;if(i===q[5])b.classList.add("right");else if(i===picked)b.classList.add("wrong")}opts.append(b)});w.append(opts);
 if(picked!==undefined){const ok=picked===q[5],f=node("div","feedback"+(ok?"":" bad"));f.tabIndex=-1;f.append(node("b","",ok?"正解！":"正解は「"+q[4][q[5]]+"」"),node("p","",q[6]),button(pos+1===queue.length?"結果を見る":"次の問題","cta",next));w.append(f)}
}
function results(w){w.classList.add("result");const {queue,answers,course}=session;const missed=queue.filter((id,i)=>items[id][5]!==answers[i]);w.append(node("h2","","練習結果"),node("div","score",(queue.length-missed.length)+" / "+queue.length),node("p","",missed.length?"もう一度、英文と解説を確認してみましょう。":"すべて正解です。"));if(missed.length){const list=node("ul");missed.forEach(i=>list.append(node("li","",items[i][2].replace("___","［空欄］"))));w.append(list)}w.append(button(course==="review"?"総合練習を始める":"もう一度解く","cta",()=>begin(course==="review"?"all":course)));if(mistakes.length)w.append(button("間違えた問題を解く","cta second",()=>begin("review")))}
function notebook(w){w.classList.add("guide");w.append(node("h2","","文法ノート"),node("p","","（　）内の語は省略できます。"));notes.forEach(([title,example,body],i)=>{const d=node("details");d.open=i===0;d.append(node("summary","",title),node("p","ex",example),node("p","",body));w.append(d)});w.append(button("問題に戻る","cta",()=>{view="practice";draw()}))}
function draw(){sidebar();for(const id of ["practice","guide"])el(id).setAttribute("aria-current",String(view===id));const w=node("div","inside");el("panel").replaceChildren(w);if(view==="guide")notebook(w);else if(session.pos===session.queue.length)results(w);else question(w)}
el("practice").onclick=()=>{view="practice";draw()};el("guide").onclick=()=>{view="guide";draw()};el("review").onclick=()=>begin("review");draw();
