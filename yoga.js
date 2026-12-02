/* Yoga engine — definitions follow KJ's course notes (基礎班第7講 + 中階班第1講), paraphrased.
   ctx = { lon:[12 arc-minutes: Su Mo Ma Me Ju Ve Sa Ra Ke Ur Ne Pl], R:[bool], asc: arc-minutes, night: bool|null, gender:'m'|'f'|null }
   Each yoga: evaluate(ctx) -> { st:'yes'|'near'|'no', refs:['上升'|'月亮'|'太陽'], tags:[...], why:[lines] }            */
(function(){
const PZ=['太陽','月亮','火星','水星','木星','金星','土星','羅喉','計都'];
const SZ=['牡羊','金牛','雙子','巨蟹','獅子','處女','天秤','天蠍','射手','摩羯','水瓶','雙魚'];
const LORD=[2,5,3,1,0,3,5,2,4,6,6,4];                 // Scorpio→Mars, Aquarius→Saturn (Parashari lordship)
const EX={0:0,1:1,2:9,3:5,4:3,5:11,6:6}, DB={0:6,1:7,2:3,3:11,4:9,5:5,6:0};
const OWN={0:[4],1:[3],2:[0,7],3:[2,5],4:[8,11],5:[1,6],6:[9,10]};
const MT={0:4,1:1,2:0,3:5,4:8,5:6,6:10};
const FRIEND={0:[1,2,4],1:[0,3],2:[0,1,4],3:[0,5],4:[0,1,2],5:[3,6],6:[3,5]};
const ENEMY={0:[5,6],1:[],2:[3],3:[1],4:[3,5],5:[0,1],6:[0,1,2]};
const SEVEN=[0,1,2,3,4,5,6], BEN=[3,4,5], MAL=[0,2,6];
const KENDRA=[1,4,7,10], TRIKONA=[1,5,9], DUSTHANA=[6,8,12];

function mk(ctx){
  const s=ctx.lon.map(l=>Math.floor(l/1800)%12), As=Math.floor(ctx.asc/1800)%12;
  const H=(ref,i)=>(s[i]-ref+12)%12+1;                 // house of planet i counted from sign ref
  const hL=i=>H(As,i), hM=i=>H(s[1],i), hS=i=>H(s[0],i);
  const lordH=h=>LORD[(As+h-1)%12];                    // lord of house h from Lagna
  const deg=i=>(ctx.lon[i]%1800)/60;
  function dig(i){const g=s[i];if(EX[i]===g)return'ex';if(DB[i]===g)return'db';if(MT[i]===g)return'mt';if(OWN[i]&&OWN[i].includes(g))return'own';
    const L=LORD[g];if(L===i)return'own';if(FRIEND[i]&&FRIEND[i].includes(L))return'fr';if(ENEMY[i]&&ENEMY[i].includes(L))return'en';return'ne'}
  const DIGZ={ex:'入旺',db:'入弱',mt:'三方旺',own:'入廟',fr:'友誼星座',ne:'中性星座',en:'敵人星座'};
  const strong=i=>['ex','mt','own'].includes(dig(i));               // 廟/旺/三方旺
  const strongF=i=>['ex','mt','own','fr'].includes(dig(i));         // 廟/旺/友誼
  function aspects(i,j){if(i>6)return false;const d=(s[j]-s[i]+12)%12;
    if(d===6)return true;if(i===2&&(d===3||d===7))return true;if(i===4&&(d===4||d===8))return true;if(i===6&&(d===2||d===9))return true;return false}
  function link(a,b){                                  // association between two planets
    if(a===b)return null;
    if(s[a]===s[b])return{k:'conj',t:`${PZ[a]}與${PZ[b]}合相於${SZ[s[a]]}`};
    if(LORD[s[a]]===b&&LORD[s[b]]===a)return{k:'exch',t:`${PZ[a]}與${PZ[b]}互換星座（交換）`};
    const ab=aspects(a,b),ba=aspects(b,a);
    if(ab&&ba)return{k:'mutual',t:`${PZ[a]}與${PZ[b]}互相映射`};
    if(ab)return{k:'one',t:`${PZ[a]}映射${PZ[b]}（單向）`};if(ba)return{k:'one',t:`${PZ[b]}映射${PZ[a]}（單向）`};
    return null}
  const P=i=>`${PZ[i]}（${SZ[s[i]]}・第${hL(i)}宮）`;
  return{ctx,s,As,H,hL,hM,hS,lordH,deg,dig,DIGZ,strong,strongF,aspects,link,P};
}
const R=(st,why,extra)=>Object.assign({st,why:why||[],refs:[],tags:[]},extra||{});
const REFS=[['上升',c=>c.As],['月亮',c=>c.s[1]],['太陽',c=>c.s[0]]];

// ---------- Nabhasa helpers (7 planets, houses from Lagna) ----------
function allIn(c,set,label,planets=SEVEN){const out=planets.filter(i=>!set.includes(c.hL(i)));
  if(!out.length)return R('yes',[`${planets.length} 顆行星全部在${label}。`]);
  if(out.length===1)return R('near',[`只差${c.P(out[0])}不在${label}。`]);
  return R('no',[`有 ${out.length} 顆行星不在${label}（${out.map(i=>PZ[i]).join('、')}）。`])}
function allSignType(c,mod,label){const out=SEVEN.filter(i=>c.s[i]%3!==mod);
  if(!out.length)return R('yes',[`7 顆行星都在${label}。`]);
  if(out.length===1)return R('near',[`只差${c.P(out[0])}不在${label}。講義：只有一顆不在，仍帶有這個瑜珈的味道。`]);
  return R('no',[`${out.length} 顆行星不在${label}。`])}
const range=(a,n)=>Array.from({length:n},(_,k)=>(a-1+k)%12+1);

const Y=[];
const add=(o)=>Y.push(o);

// ===== 星空瑜珈：辟災 Ashraya =====
add({id:'rajju',cat:'星空瑜珈・辟災',zh:'開創瑜珈',en:'Rajju',def:'7 顆行星（不含羅計）全部位在啟動星座（牡羊、巨蟹、天秤、摩羯）。對應 Rajas，好動、喜歡遠行、在外地幸運。',
  ev:c=>allSignType(c,0,'啟動星座')});
add({id:'musala',cat:'星空瑜珈・辟災',zh:'固定瑜珈',en:'Musala',def:'7 顆行星全部位在固定星座（金牛、獅子、天蠍、水瓶）。對應 Tamas，穩定、受認可、有名聲與財富。',
  ev:c=>allSignType(c,1,'固定星座')});
add({id:'nala',cat:'星空瑜珈・辟災',zh:'雙向瑜珈',en:'Nala',def:'7 顆行星全部位在變動星座（雙子、處女、射手、雙魚）。對應 Sattva，技巧好、樂於幫助親戚、重視累積金錢。',
  ev:c=>allSignType(c,2,'變動星座')});
// ===== 結環 Dala =====
add({id:'maala',cat:'星空瑜珈・結環',zh:'花環瑜珈',en:'Maala',def:'木星、金星、水星三顆吉星都在角宮，且太陽、火星、土星都不在角宮（月亮不列入）。吉祥，生活豐富愉快。',
  ev:c=>{const b=BEN.filter(i=>!KENDRA.includes(c.hL(i))),m=MAL.filter(i=>KENDRA.includes(c.hL(i)));
    const why=[`吉星在角宮：${BEN.filter(i=>KENDRA.includes(c.hL(i))).map(i=>PZ[i]).join('、')||'無'}；凶星在角宮：${MAL.filter(i=>KENDRA.includes(c.hL(i))).map(i=>PZ[i]).join('、')||'無'}。`];
    const miss=b.length+m.length;return R(miss===0?'yes':miss===1?'near':'no',why)}});
add({id:'bhujanga',cat:'星空瑜珈・結環',zh:'蛇環瑜珈',en:'Bhujanga / Sarpa',def:'太陽、火星、土星三顆凶星都在角宮，且木、金、水都不在角宮。只要一顆吉星在角宮就破壞。凶性強，易好鬥多疑。',
  ev:c=>{const m=MAL.filter(i=>!KENDRA.includes(c.hL(i))),b=BEN.filter(i=>KENDRA.includes(c.hL(i)));
    const why=[`凶星在角宮：${MAL.filter(i=>KENDRA.includes(c.hL(i))).map(i=>PZ[i]).join('、')||'無'}；吉星在角宮：${BEN.filter(i=>KENDRA.includes(c.hL(i))).map(i=>PZ[i]).join('、')||'無'}。`];
    const miss=m.length+b.length;return R(miss===0?'yes':miss===1?'near':'no',why)}});
// ===== 形式 Akriti =====
add({id:'gada',cat:'星空瑜珈・形式',zh:'武器瑜珈（含海螺、萬能、旗幟）',en:'Gada / Shankha / Vibhuka / Dhwaja',def:'7 顆行星全部在兩個相鄰的角宮：1+4 宮為 Gada、4+7 為 Shankha、7+10 為 Vibhuka、10+1 為 Dhwaja。靠自己的努力和能力賺取財富。',
  ev:c=>{const subs=[[[1,4],'Gada'],[[4,7],'Shankha'],[[7,10],'Vibhuka'],[[10,1],'Dhwaja']];let best=null;
    for(const[set,n]of subs){const r=allIn(c,set,`第 ${set[0]}、${set[1]} 宮`);if(r.st==='yes')return Object.assign(r,{tags:[n]});if(r.st==='near'&&!best)best=Object.assign(r,{tags:[n]})}
    return best||R('no',['行星沒有集中在任兩個相鄰的角宮。'])}});
add({id:'shakata',cat:'星空瑜珈・形式',zh:'車輪瑜珈',en:'Shakata',def:'7 顆行星全部在第 1、7 宮。生命如車輪起伏，衝突與對立多。',ev:c=>allIn(c,[1,7],'第 1、7 宮')});
add({id:'vihaga',cat:'星空瑜珈・形式',zh:'飛鳥瑜珈',en:'Vihaga',def:'7 顆行星全部在第 4、10 宮。渴望自由、容易四處移動。',ev:c=>allIn(c,[4,10],'第 4、10 宮')});
add({id:'vajra',cat:'星空瑜珈・形式',zh:'金剛瑜珈',en:'Vajra',def:'凶星（日、火、土）全在第 4、10 宮，吉星（水、木、金）全在第 1、7 宮。衝突與和諧並存。',
  ev:c=>{const a=MAL.filter(i=>![4,10].includes(c.hL(i))),b=BEN.filter(i=>![1,7].includes(c.hL(i)));const miss=a.length+b.length;
    return R(miss===0?'yes':miss===1?'near':'no',[`不符合的行星：${[...a,...b].map(i=>c.P(i)).join('、')||'無'}。`])}});
add({id:'yava',cat:'星空瑜珈・形式',zh:'大麥瑜珈',en:'Yava',def:'凶星（日、火、土）全在第 1、7 宮，吉星（水、木、金）全在第 4、10 宮（與金剛瑜珈相反）。中年生活豐盛。',
  ev:c=>{const a=MAL.filter(i=>![1,7].includes(c.hL(i))),b=BEN.filter(i=>![4,10].includes(c.hL(i)));const miss=a.length+b.length;
    return R(miss===0?'yes':miss===1?'near':'no',[`不符合的行星：${[...a,...b].map(i=>c.P(i)).join('、')||'無'}。`])}});
add({id:'shringataka',cat:'星空瑜珈・形式',zh:'頂巔瑜珈',en:'Shringataka',def:'7 顆行星全部在三方宮（1、5、9 宮）。帶來幸福與成功。',ev:c=>allIn(c,[1,5,9],'三方宮（1、5、9）')});
add({id:'hala',cat:'星空瑜珈・形式',zh:'犁田瑜珈',en:'Hala',def:'7 顆行星全在同一組三分宮：1-5-9、2-6-10、3-7-11 或 4-8-12（講義列出四組）。務實耐心，像農夫看天吃飯。',
  ev:c=>{let best=null;for(const g of[[1,5,9],[2,6,10],[3,7,11],[4,8,12]]){const r=allIn(c,g,`第 ${g.join('、')} 宮`);if(r.st==='yes')return r;if(r.st==='near'&&!best)best=r}return best||R('no',['行星不在同一組三分宮。'])}});
add({id:'kamala',cat:'星空瑜珈・形式',zh:'蓮花瑜珈',en:'Kamala',def:'7 顆行星全部在角宮（1、4、7、10）。成功、名聲、事業達到頂峰。',ev:c=>allIn(c,KENDRA,'角宮')});
add({id:'vapi',cat:'星空瑜珈・形式',zh:'水井瑜珈',en:'Vapi',def:'7 顆行星全部在角宮以外的宮位（講義定義）。擅長累積並守住財富，適合需要隱私的工作。',ev:c=>allIn(c,[2,3,5,6,8,9,11,12],'角宮以外')});
for(const[id,zh,en,a,n,def]of[['yupa','欄杆瑜珈','Yupa',1,4,'有靈性、婚姻好、遵守宗教實踐。'],['shara','銳器瑜珈','Shara / Ishu',4,4,'野心勃勃、口齒犀利，需注意不要傷人。'],
  ['shakti','源能瑜珈','Shakti',7,4,'第 7、10 宮與職業相關，力量大；行星弱或受剋則易濫權。'],['danda','荊棘瑜珈','Danda',10,4,'嚴格禁慾、想控制別人，容易出國、與外國人工作。'],
  ['nauka','船舶瑜珈','Nauka',1,7,'所有行星在地平線下方的半邊，重隱私，也可能投入冥想靈修或與水相關的事業。'],['koota','幻覺瑜珈','Koota',4,7,'受人敬重，但可能有不為人知的祕密生活。'],
  ['chhatra','傘蓋瑜珈','Chhatra',7,7,'所有行星在地平線上方的半邊（與船舶瑜珈相對），善良受尊敬、照顧家人。'],['dhanushi','弓箭瑜珈','Dhanushi',10,7,'行星橫跨明暗兩半並含第 12 宮，可大成功，也可能有祕密交易。']])
  add({id,cat:'星空瑜珈・形式',zh,en,def:`7 顆行星全部在第 ${a} 宮到第 ${(a+n-2)%12+1} 宮之間（連續 ${n} 個宮）。${def}`,ev:c=>allIn(c,range(a,n),`第 ${a}～${(a+n-2)%12+1} 宮`)});
add({id:'ardha',cat:'星空瑜珈・形式',zh:'半月瑜珈',en:'Ardha Chandra',def:'7 顆行星落在連續 7 個宮，且起點是角宮以外的宮（2、3、5、6、8、9、11、12 宮起算，共八型）。給予權力、受寵、富有。',
  ev:c=>{let best=null;for(const h of[2,3,5,6,8,9,11,12]){const r=allIn(c,range(h,7),`第 ${h} 宮起連續 7 宮`);if(r.st==='yes')return Object.assign(r,{tags:[`第${h}宮起`]});if(r.st==='near'&&!best)best=r}return best||R('no',['行星不在任何角宮以外起算的連續 7 宮內。'])}});
add({id:'chakra',cat:'星空瑜珈・形式',zh:'輪幅瑜珈',en:'Chakra',def:'7 顆行星全部在奇數宮（1、3、5、7、9、11）。極大的權力，受人敬仰。',ev:c=>allIn(c,[1,3,5,7,9,11],'奇數宮')});
add({id:'samudra',cat:'星空瑜珈・形式',zh:'海洋瑜珈',en:'Samudra',def:'7 顆行星全部在偶數宮（2、4、6、8、10、12）。財富多、性情好、受人善待。',ev:c=>allIn(c,[2,4,6,8,10,12],'偶數宮')});
// ===== 數字 Sankhya =====
const SANK=[['gola','團圓瑜珈','Gola',1],['yuga','成雙瑜珈','Yuga',2],['shula','三叉戟瑜珈','Shula',3],['kedar','山丘瑜珈','Kedar',4],['pasha','豐盛瑜珈','Pasha',5],['dama','自制瑜珈','Dama',6],['veena','弁天瑜珈','Veena / Vallaki',7]];
for(const[id,zh,en,n]of SANK)add({id,cat:'星空瑜珈・數字',zh,en,def:`7 顆行星（不含羅計）一共分佈在 ${n} 個星座。重要規則：只要盤中有其他星空瑜珈成立，數字瑜珈就不起作用。`,
  ev:(c,all)=>{const k=new Set(SEVEN.map(i=>c.s[i])).size;if(k!==n)return R('no',[`行星分佈在 ${k} 個星座。`]);
    const other=all.filter(x=>x.cat.startsWith('星空瑜珈')&&!x.cat.endsWith('數字')&&x.res&&x.res.st==='yes');
    return R('yes',[`7 顆行星分佈在 ${n} 個星座：${[...new Set(SEVEN.map(i=>c.s[i]))].map(g=>SZ[g]).join('、')}。`].concat(other.length?[`但盤中已有其他星空瑜珈（${other.map(x=>x.zh).join('、')}），依講義此數字瑜珈不起作用。`]:[]),{tags:other.length?['被取代']:[]})}});

// ===== 月亮瑜珈 =====
const MOON5=[2,3,4,5,6];   // 計都、羅喉、太陽除外
function sideOf(c,off){return MOON5.filter(i=>(c.s[i]-c.s[1]+12)%12===off)}
add({id:'sunapha',cat:'月亮瑜珈',zh:'蘇納帕瑜珈',en:'Sunapha',def:'月亮起算第 2 宮有行星（太陽、羅計除外）。吉星形成最好，凶星也成立但較弱。物質成功、名聲與滿足。',
  ev:c=>{const a=sideOf(c,1),b=sideOf(c,11);if(!a.length)return R('no',['月亮第 2 宮沒有行星（太陽、羅計不算）。']);
    const weak=a.every(i=>!BEN.includes(i));const r=R('yes',[`月亮第 2 宮有：${a.map(i=>PZ[i]).join('、')}。`].concat(b.length?['兩側都有行星，合起來是 Durudhara。']:[]),{tags:weak?['凶星形成・較弱']:['吉星']});return r}});
add({id:'anapha',cat:'月亮瑜珈',zh:'阿納帕瑜珈',en:'Anapha',def:'月亮起算第 12 宮有行星（太陽、羅計除外）。吉星形成最好，凶星也成立但較弱。外表高貴、個性堅強、善於演說。',
  ev:c=>{const a=sideOf(c,11),b=sideOf(c,1);if(!a.length)return R('no',['月亮第 12 宮沒有行星（太陽、羅計不算）。']);
    const weak=a.every(i=>!BEN.includes(i));return R('yes',[`月亮第 12 宮有：${a.map(i=>PZ[i]).join('、')}。`].concat(b.length?['兩側都有行星，合起來是 Durudhara。']:[]),{tags:weak?['凶星形成・較弱']:['吉星']})}});
add({id:'durudhara',cat:'月亮瑜珈',zh:'杜魯杜拉瑜珈',en:'Durudhara',def:'月亮起算第 2 宮和第 12 宮都有行星（包夾月亮，太陽、羅計除外）。成功、顯赫、財富與聲望。',
  ev:c=>{const a=sideOf(c,1),b=sideOf(c,11);if(a.length&&b.length){const ben=[...a,...b].filter(i=>BEN.includes(i)).length;
      return R('yes',[`第 2 宮：${a.map(i=>PZ[i]).join('、')}；第 12 宮：${b.map(i=>PZ[i]).join('、')}。`],{tags:ben>=2?['吉星']:['含凶星・較弱']})}
    if(a.length||b.length)return R('near',[`只有一側有行星（第 ${a.length?2:12} 宮）。`]);return R('no',['月亮兩側都沒有行星。'])}});
add({id:'kemadruma',cat:'月亮瑜珈',zh:'孤月瑜珈',en:'Kemadruma',def:'月亮起算第 2、12 宮都沒有行星（太陽、羅計不算）。心靈缺乏支持、容易孤獨。若有行星位在月亮的角宮，則取消。',
  ev:c=>{const a=sideOf(c,1),b=sideOf(c,11);if(a.length||b.length)return R('no',['月亮兩側有行星，不成立。']);
    const k=MOON5.filter(i=>KENDRA.includes(c.hM(i)));
    if(k.length)return R('near',[`月亮兩側沒有行星，但${k.map(i=>`${PZ[i]}在月亮第 ${c.hM(i)} 宮`).join('、')}（角宮），孤月瑜珈被取消。`],{tags:['已取消']});
    return R('yes',['月亮第 2、12 宮都沒有行星，月亮的角宮也沒有行星可取消。'])}});
add({id:'gajakesari',cat:'月亮瑜珈',zh:'象獅瑜珈',en:'Gaja Kesari',def:'木星與月亮互在彼此的 1、4、7、10 宮（角宮）。很常見（約四分之一的人有），要再看所在宮位、星座與月宿的品質。',
  ev:c=>{const h=c.hM(4);if(KENDRA.includes(h))return R('yes',[`木星在月亮起算第 ${h} 宮。木星${c.DIGZ[c.dig(4)]}、月亮${c.DIGZ[c.dig(1)]}。`]);return R('no',[`木星在月亮起算第 ${h} 宮，不是角宮。`])}});
add({id:'adhi',cat:'月亮瑜珈',zh:'無二瑜珈',en:'Adhi',def:'吉星（水、木、金）位在月亮或上升起算的第 6、7、8 宮。月亮起算（Chandra Adhi）比上升起算（Lagna Adhi）更吉祥。',
  ev:c=>{const res=[];let st='no',refs=[];for(const[n,f]of[['月亮',i=>c.hM(i)],['上升',i=>c.hL(i)]]){const inn=BEN.filter(i=>[6,7,8].includes(f(i)));
      res.push(`${n}起算：${inn.length?inn.map(i=>`${PZ[i]}在第 ${f(i)} 宮`).join('、'):'沒有吉星在 6、7、8 宮'}。`);
      if(inn.length===3){st='yes';refs.push(n)}else if(inn.length===2&&st==='no')st='near'}
    return R(st,res.concat(st==='near'?['三顆吉星中有兩顆在 6、7、8 宮。']:[]),{refs})}});
add({id:'sakata',cat:'月亮瑜珈',zh:'困難瑜珈',en:'Sakata',def:'月亮與木星互在彼此的 6、8、12 宮（木星在月亮的 6、8、12 宮）。財富與幸運的流動受阻，人生常需重新開始。',
  ev:c=>{const h=c.hM(4);return[6,8,12].includes(h)?R('yes',[`木星在月亮起算第 ${h} 宮。`]):R('no',[`木星在月亮起算第 ${h} 宮。`])}});
// ===== 太陽瑜珈 =====
const SUNP=[2,3,4,5,6];
function sunSide(c,off){return SUNP.filter(i=>(c.s[i]-c.s[0]+12)%12===off)}
add({id:'vesi',cat:'太陽瑜珈',zh:'維西瑜珈',en:'Vesi',def:'吉星（不含月亮）位在太陽起算第 2 宮。誠實、善良、公平、雄辯、富有。',
  ev:c=>{const a=sunSide(c,1),b=a.filter(i=>BEN.includes(i));if(b.length)return R('yes',[`太陽第 2 宮有吉星：${b.map(i=>PZ[i]).join('、')}。`]);
    if(a.length)return R('near',[`太陽第 2 宮只有凶星（${a.map(i=>PZ[i]).join('、')}），講義定義需要吉星。`]);return R('no',['太陽第 2 宮沒有行星。'])}});
add({id:'vasi',cat:'太陽瑜珈',zh:'瓦西瑜珈',en:'Vasi',def:'吉星（不含月亮）位在太陽起算第 12 宮。口若懸河、力量強大、慈善。',
  ev:c=>{const a=sunSide(c,11),b=a.filter(i=>BEN.includes(i));if(b.length)return R('yes',[`太陽第 12 宮有吉星：${b.map(i=>PZ[i]).join('、')}。`]);
    if(a.length)return R('near',[`太陽第 12 宮只有凶星（${a.map(i=>PZ[i]).join('、')}），講義定義需要吉星。`]);return R('no',['太陽第 12 宮沒有行星。'])}});
add({id:'ubhaya',cat:'太陽瑜珈',zh:'神僕瑜珈',en:'Ubhayachari',def:'太陽起算第 2 宮和第 12 宮同時有吉星（不含月亮）。受歡迎、能承擔重責並成功。',
  ev:c=>{const a=sunSide(c,1).filter(i=>BEN.includes(i)),b=sunSide(c,11).filter(i=>BEN.includes(i));
    if(a.length&&b.length)return R('yes',[`第 2 宮：${a.map(i=>PZ[i]).join('、')}；第 12 宮：${b.map(i=>PZ[i]).join('、')}。`]);
    if(a.length||b.length)return R('near',[`只有第 ${a.length?2:12} 宮有吉星。`]);return R('no',['太陽兩側沒有吉星。'])}});
add({id:'budhaditya',cat:'太陽瑜珈',zh:'水日瑜珈',en:'Budha Aditya',def:'太陽與水星合相。很常見，要看品質：在第 1、5、9 宮或與上升主同宮則格外強；水星焦傷（入廟旺除外）會降低品質。',
  ev:c=>{if(c.s[0]!==c.s[3])return R('no',['太陽與水星不同宮（講義：代表能獨立思考）。']);
    const h=c.hL(0),lagL=c.lordH(1),why=[`太陽與水星合相於${SZ[c.s[0]]}，第 ${h} 宮。`],tags=[];
    const gap=Math.abs(((c.ctx.lon[0]-c.ctx.lon[3])/60+540)%360-180);
    if([1,5,9].includes(h)||(lagL!==0&&lagL!==3&&c.s[lagL]===c.s[0])){tags.push('格外強');why.push(TRIKONA.includes(h)?`位在第 ${h} 宮。`:'與上升主同宮。')}
    if(gap<14&&!['ex','own','mt'].includes(c.dig(3))){tags.push('水星焦傷');why.push(`水星與太陽相距 ${gap.toFixed(1)}°，焦傷（14° 內）。`)}
    return R('yes',why,{tags})}});

// ===== 五偉人 =====
for(const[id,zh,en,i,el]of[['ruchaka','閃耀瑜珈','Ruchaka',2,'火'],['bhadra','美妙瑜珈','Bhadra',3,'地'],['hamsa','梵騎瑜珈','Hamsa',4,'乙太'],['malavya','烏托邦瑜珈','Malavya',5,'水'],['sasa','統治瑜珈','Sasa',6,'風']])
  add({id,cat:'五偉人瑜珈',zh,en,def:`${PZ[i]}入廟或入旺，且在角宮（1、4、7、10）。對應「${el}」元素的天賦與掌握。可從上升、月亮、太陽三個起點看，三個都成立會非常強。若與 3、6、8、12 宮主同宮或被映射則變弱；與羅計合相則力量因業力增強但難預測。`,
    ev:c=>{const d=c.dig(i);const ok=['ex','mt','own'].includes(d);
      if(!ok)return R('no',[`${c.P(i)}，${c.DIGZ[d]}，不是入廟旺。`]);
      const refs=REFS.filter(([n,f])=>KENDRA.includes(((c.s[i]-f(c)+12)%12)+1)).map(x=>x[0]);
      const why=[`${c.P(i)}，${c.DIGZ[d]}。`].concat(REFS.map(([n,f])=>`從${n}看在第 ${((c.s[i]-f(c)+12)%12)+1} 宮${refs.includes(n)?'（角宮）':''}。`));
      const bad=[3,6,8,12].map(h=>c.lordH(h)).filter((p,k,a)=>p!==i&&a.indexOf(p)===k&&(c.s[p]===c.s[i]||c.aspects(p,i)));
      if(bad.length)why.push(`受 ${bad.map(p=>PZ[p]).join('、')}（3/6/8/12 宮主）合相或映射，力量減弱。`);
      if(c.s[7]===c.s[i]||c.s[8]===c.s[i])why.push('與羅喉／計都合相，力量變強但難預測。');
      if(!refs.length)return R('near',why.concat(['入廟旺但從三個起點都不在角宮。']));
      return R('yes',why,{refs,tags:refs.length===3?['非常強']:bad.length?['減弱']:[]})}});

// ===== 王者瑜珈 =====
add({id:'raja',cat:'王者瑜珈',zh:'王者瑜珈',en:'Raja Yoga',def:'角宮主（1、4、7、10）與三方宮主（1、5、9）透過合相、互相映射或交換結合，且結合發生在角宮或三方宮。需要大運、次運啟動；行星在廟旺友誼則強，在弱或敵人星座則弱。',
  ev:c=>{const K=[1,4,7,10].map(h=>[h,c.lordH(h)]),T=[1,5,9].map(h=>[h,c.lordH(h)]);const why=[],nearW=[],seen=new Set();
    for(const[kh,k]of K)for(const[th,t]of T){if(k===t)continue;const key=[k,t].sort().join('-');if(seen.has(key))continue;seen.add(key);
      const l=c.link(k,t);if(!l)continue;const where=[c.hL(k),c.hL(t)].every(h=>KENDRA.includes(h)||TRIKONA.includes(h));
      const txt=`${kh} 宮主${PZ[k]} × ${th} 宮主${PZ[t]}：${l.t}（${PZ[k]}第 ${c.hL(k)} 宮、${PZ[t]}第 ${c.hL(t)} 宮）`;
      if(l.k!=='one'&&where)why.push(txt);else nearW.push(txt+(l.k==='one'?'，僅單向映射':'，但不在角宮或三方宮'))}
    if(why.length)return R('yes',why);if(nearW.length)return R('near',nearW);return R('no',['角宮主與三方宮主之間沒有合相、互映或交換。'])}});
add({id:'dkadhipati',cat:'王者瑜珈',zh:'善業主瑜珈',en:'Dharma Karma Adhipati',def:'第 9 宮主與第 10 宮主結合：(1) 十宮主在九宮且九宮主在十宮（交換），或 (2) 九宮主和十宮主一起位在第 9 或第 10 宮。',
  ev:c=>{const a=c.lordH(9),b=c.lordH(10);if(a===b)return R('no',[`第 9、10 宮主都是${PZ[a]}（見王者瑜珈徵象星）。`]);
    if(c.hL(b)===9&&c.hL(a)===10)return R('yes',[`十宮主${PZ[b]}在第 9 宮，九宮主${PZ[a]}在第 10 宮，互換。`]);
    if(c.s[a]===c.s[b]&&[9,10].includes(c.hL(a)))return R('yes',[`九宮主${PZ[a]}與十宮主${PZ[b]}一起在第 ${c.hL(a)} 宮。`]);
    const l=c.link(a,b);return l?R('near',[`九宮主${PZ[a]}與十宮主${PZ[b]}有結合（${l.t}），但不符合講義的兩種位置。`]):R('no',[`九宮主${c.P(a)}，十宮主${c.P(b)}，沒有結合。`])}});
add({id:'yogakaraka',cat:'王者瑜珈',zh:'王者瑜珈徵象星',en:'Rajayogakaraka',def:'同時掌管角宮與三方宮的行星，自己就能創造王者瑜珈：上升巨蟹、獅子的火星；上升金牛、天秤的土星；上升摩羯、水瓶的金星。',
  ev:c=>{const m={3:2,4:2,1:6,6:6,9:5,10:5};const p=m[c.As];if(p===undefined)return R('no',[`上升${SZ[c.As]}沒有王者瑜珈徵象星。`]);
    const hs=[1,2,3,4,5,6,7,8,9,10,11,12].filter(h=>c.lordH(h)===p);return R('yes',[`上升${SZ[c.As]}，${PZ[p]}掌管第 ${hs.join('、')} 宮。目前${c.P(p)}，${c.DIGZ[c.dig(p)]}。`])}});
add({id:'nbry',cat:'王者瑜珈',zh:'弱除王者瑜珈',en:'Neecha Bhanga Raja',def:'入弱的行星因特定條件被取消入弱，反而如王者瑜珈般強大（但入弱行星仍會有健康方面的課題）。講義列出七條：1. 所在星座主星入旺；2. 所在星座主星在上升、太陽或月亮的角宮；3. D1 入弱而 D9 入旺；4. 與所在星座主星合相；5. 所在星座主星映射它；6. 逆行且在上升、太陽或月亮的角宮；7. Vargottama（D1 與 D9 同星座）。',
  ev:c=>{const deb=[0,1,2,3,4,5,6].filter(i=>c.dig(i)==='db');if(!deb.length)return R('no',['盤中沒有入弱的行星。']);
    const why=[];let any=false;
    for(const i of deb){const L=LORD[c.s[i]],rules=[];const d9=d9sign(c.ctx.lon[i]);
      if(c.dig(L)==='ex')rules.push(`1. 星座主${PZ[L]}入旺`);
      const kref=REFS.filter(([n,f])=>KENDRA.includes(((c.s[L]-f(c)+12)%12)+1)).map(x=>x[0]);if(kref.length)rules.push(`2. 星座主${PZ[L]}在${kref.join('、')}的角宮`);
      if(EX[i]===d9)rules.push(`3. D9 入旺（${SZ[d9]}）`);
      if(c.s[L]===c.s[i]&&L!==i)rules.push(`4. 與星座主${PZ[L]}合相`);
      if(c.aspects(L,i))rules.push(`5. 星座主${PZ[L]}映射它`);
      if(c.ctx.R[i]){const kr=REFS.filter(([n,f])=>KENDRA.includes(((c.s[i]-f(c)+12)%12)+1)).map(x=>x[0]);if(kr.length)rules.push(`6. 逆行且在${kr.join('、')}的角宮`)}
      if(d9===c.s[i])rules.push('7. Vargottama');
      if(rules.length)any=true;
      why.push(`${c.P(i)} 入弱：${rules.length?'符合 '+rules.join('；'):'七條都不符合'}。`)}
    return R(any?'yes':'no',why)}});
// ===== 財富 =====
add({id:'dhana',cat:'財富瑜珈',zh:'財富瑜珈',en:'Dhana',def:'第 2、11、9 宮的宮主之間互相映射或合相。9+11 宮主：靠努力獲大收益；9+2 宮主：繼承財富；2+11 宮主也算但較弱。在第 6、8、12 宮形成則不強。',
  ev:c=>{const L={2:c.lordH(2),11:c.lordH(11),9:c.lordH(9)},why=[],near=[];
    for(const[a,b]of[[9,11],[9,2],[2,11]]){const x=L[a],y=L[b];
      if(x===y){why.push(`第 ${a}、${b} 宮主同為${PZ[x]}（${c.P(x)}）`);continue}
      const l=c.link(x,y);if(!l)continue;const txt=`${a} 宮主${PZ[x]} × ${b} 宮主${PZ[y]}：${l.t}`;
      if(l.k==='conj'||l.k==='mutual'){const bad=[c.hL(x),c.hL(y)].some(h=>DUSTHANA.includes(h));why.push(txt+(bad?'（在 6/8/12 宮，不強）':''))}else near.push(txt)}
    if(why.length)return R('yes',why);if(near.length)return R('near',near);return R('no',['2、9、11 宮主之間沒有合相或互相映射。'])}});
add({id:'laxmi',cat:'財富瑜珈',zh:'吉祥天女瑜珈',en:'Laxmi',def:'巨富的組合，講義列出三種定義：(1) 九宮主和金星都入廟旺，且都在角宮或三方宮；(2) 九宮主在第 5 宮且入廟旺，上升主也入廟旺；(3) 九宮主入廟旺且在角宮。上升主必須強才算真正形成；可從上升、月亮、太陽三個起點看。',
  ev:c=>{const n=c.lordH(9),lg=c.lordH(1),why=[],refs=new Set();const st=i=>c.strong(i);
    for(const[rn,f]of REFS){const hh=i=>((c.s[i]-f(c)+12)%12)+1,KT=h=>KENDRA.includes(h)||TRIKONA.includes(h);
      if(st(n)&&st(5)&&KT(hh(n))&&KT(hh(5))){why.push(`定義 1（從${rn}）：九宮主${PZ[n]}與金星都入廟旺，且在角宮或三方宮。`);refs.add(rn)}}
    if(st(n)&&c.hL(n)===5&&st(lg)){why.push(`定義 2：九宮主${PZ[n]}在第 5 宮入廟旺，上升主${PZ[lg]}也入廟旺。`);refs.add('上升')}
    if(st(n)&&KENDRA.includes(c.hL(n))){why.push(`定義 3：九宮主${PZ[n]}入廟旺且在第 ${c.hL(n)} 宮（角宮）。`);refs.add('上升')}
    if(why.length){why.push(`上升主${c.P(lg)}，${c.DIGZ[c.dig(lg)]}${st(lg)?'，夠強。':'，不夠強，瑜珈力量打折。'}`);return R('yes',why,{refs:[...refs]})}
    return R(st(n)?'near':'no',[`九宮主${c.P(n)}，${c.DIGZ[c.dig(n)]}；金星${c.DIGZ[c.dig(5)]}。`])}});
// ===== 女神 =====
add({id:'gauri',cat:'女神瑜珈',zh:'帕爾瓦蒂瑜珈',en:'Gauri',def:'月亮入廟或入旺，位在角宮或三方宮，且被木星映射。美麗、受掌權者賞識、出身顯赫。',
  ev:c=>{const ok1=c.strong(1),h=c.hL(1),ok2=KENDRA.includes(h)||TRIKONA.includes(h),ok3=c.aspects(4,1);
    const why=[`月亮${c.DIGZ[c.dig(1)]}${ok1?'✓':'✗'}；在第 ${h} 宮${ok2?'✓':'✗'}；木星${ok3?'有':'沒有'}映射月亮${ok3?'✓':'✗'}。`];
    const n=[ok1,ok2,ok3].filter(Boolean).length;return R(n===3?'yes':n===2?'near':'no',why)}});
add({id:'saraswati',cat:'女神瑜珈',zh:'辨才天女瑜珈',en:'Saraswati',def:'木星、金星、水星都位在角宮、三方宮或第 2 宮，且木星在廟、旺或友誼星座。智慧、寫作、音樂與數學才華。可從上升或月亮看。',
  ev:c=>{const ok=['ex','mt','own','fr'].includes(c.dig(4)),refs=[],why=[`木星${c.DIGZ[c.dig(4)]}${ok?'✓':'✗'}。`];let best=0;
    for(const[rn,f]of REFS.slice(0,2)){const hh=i=>((c.s[i]-f(c)+12)%12)+1,good=[4,5,3].filter(i=>[1,2,4,5,7,9,10].includes(hh(i)));best=Math.max(best,good.length);
      why.push(`從${rn}：${[4,5,3].map(i=>`${PZ[i]}第 ${hh(i)} 宮`).join('、')}${good.length===3?' ✓':''}`);if(good.length===3)refs.push(rn)}
    if(ok&&refs.length)return R('yes',why,{refs});return R((best===3||(ok&&best===2))?'near':'no',why)}});
add({id:'mahabhagya',cat:'女神瑜珈',zh:'摩訶幸運瑜珈',en:'Maha Bhagya',def:'男命：白天出生，太陽和月亮在奇數星座。女命：晚上出生，太陽和月亮在偶數星座。第二種定義再加上上升也要符合。上升主必須強才會顯現。',
  ev:c=>{const n=c.ctx.night;if(n==null)return R('no',['無法判定日夜（極區或資料不足）。']);
    const odd=g=>g%2===0;const why=[`${n?'晚上':'白天'}出生；太陽${SZ[c.s[0]]}、月亮${SZ[c.s[1]]}、上升${SZ[c.As]}。`];
    const test=(g)=>{const want=g==='m'?odd:x=>!odd(x),dayOK=g==='m'?!n:n;if(!dayOK)return 0;if(!(want(c.s[0])&&want(c.s[1])))return 0;return want(c.As)?2:1};
    const gs=c.ctx.gender?[c.ctx.gender]:['m','f'];let best=0,tags=[];
    for(const g of gs){const t=test(g);if(t){best=Math.max(best,t);tags.push((g==='m'?'男命':'女命')+(t===2?'・含上升':''))}}
    if(!c.ctx.gender)why.push('性別未填，男女兩種條件都檢查。');
    return best?R('yes',why,{tags}):R('no',why)}});
// ===== 交換 =====
add({id:'parivartana',cat:'交換瑜珈',zh:'交換瑜珈',en:'Parivartana',def:'兩顆行星位在彼此主管的星座。依交換的宮位分三種：摩訶交換（1、2、4、5、7、9、10、11 宮主之間，吉）、貧乏交換（牽涉 6、8、12 宮主，凶）、搗穀交換（吉宮主與 3 宮主交換，好壞交替）。在相關行星的大運、次運時發生。',
  ev:c=>{const out=[],tags=new Set();
    for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){if(LORD[c.s[a]]===b&&LORD[c.s[b]]===a){const ha=c.hL(a),hb=c.hL(b),hs=[ha,hb];
      const kind=hs.some(h=>DUSTHANA.includes(h))?'貧乏交換 Dainya':hs.includes(3)?'搗穀交換 Khala':'摩訶交換 Maha';tags.add(kind.split(' ')[0]);
      out.push(`${PZ[a]}在${SZ[c.s[a]]}（第 ${ha} 宮）⇄ ${PZ[b]}在${SZ[c.s[b]]}（第 ${hb} 宮）→ ${kind}`)}}
    return out.length?R('yes',out,{tags:[...tags]}):R('no',['沒有行星互換星座。'])}});
// ===== 三相神 =====
for(const[id,zh,en,god,fn,txt]of[['srikantha','濕婆瑜珈','Sri Kantha',"濕婆",c=>[c.lordH(1),0,1],'上升主、太陽和月亮'],['srinatha','毗濕奴瑜珈','Sri Natha','毗濕奴',c=>[c.lordH(9),5,3],'第 9 宮主、金星和水星'],['virinchi','梵天瑜珈','Virinchi','梵天',c=>[c.lordH(5),4,6],'第 5 宮主、木星和土星']])
  add({id,cat:'三相神瑜珈',zh,en,def:`${txt}都在廟、旺或友誼星座，且都在三方宮或角宮。代表${god}的祝福。`,
    ev:c=>{const ps=[...new Set(fn(c))],good=ps.filter(i=>c.strongF(i)&&(KENDRA.includes(c.hL(i))||TRIKONA.includes(c.hL(i))));
      const why=ps.map(i=>`${c.P(i)}，${c.DIGZ[c.dig(i)]}${good.includes(i)?' ✓':' ✗'}`);
      return R(good.length===ps.length?'yes':good.length===ps.length-1?'near':'no',why)}});
// ===== 剪刀 =====
add({id:'papakartari',cat:'剪刀瑜珈',zh:'凶剪刀瑜珈',en:'Papa Kartari',def:'天然凶星（太陽、火星、土星、羅喉、計都）包夾上升：上升的第 2 宮和第 12 宮都有凶星。對上升主造成壓力。',
  ev:c=>{const m=[0,2,6,7,8],a=m.filter(i=>c.hL(i)===2),b=m.filter(i=>c.hL(i)===12);
    return a.length&&b.length?R('yes',[`第 2 宮：${a.map(i=>PZ[i]).join('、')}；第 12 宮：${b.map(i=>PZ[i]).join('、')}。`]):R(a.length||b.length?'near':'no',[`第 2 宮凶星：${a.map(i=>PZ[i]).join('、')||'無'}；第 12 宮凶星：${b.map(i=>PZ[i]).join('、')||'無'}。`])}});
add({id:'shubhakartari',cat:'剪刀瑜珈',zh:'吉剪刀瑜珈',en:'Shubha Kartari',def:'天然吉星（講義：木星、金星）包夾上升：上升的第 2 宮和第 12 宮都有吉星。提升命主的格局。',
  ev:c=>{const m=[4,5],a=m.filter(i=>c.hL(i)===2),b=m.filter(i=>c.hL(i)===12);
    return a.length&&b.length?R('yes',[`第 2 宮：${a.map(i=>PZ[i]).join('、')}；第 12 宮：${b.map(i=>PZ[i]).join('、')}。`]):R(a.length||b.length?'near':'no',[`第 2 宮吉星：${a.map(i=>PZ[i]).join('、')||'無'}；第 12 宮吉星：${b.map(i=>PZ[i]).join('、')||'無'}。`])}});
// ===== 羅計 =====
function arcSide(c){const ra=c.ctx.lon[7];let a=0,b=0,out=[];   // a: Rahu→Ketu side, b: Ketu→Rahu side
  for(const i of SEVEN){const d=(c.ctx.lon[i]-ra+21600)%21600;if(d>0&&d<10800)a++;else b++}return{a,b}}
add({id:'kalsarpa',cat:'羅計瑜珈',zh:'時蛇瑜珈',en:'Kal Sarpa',def:'7 顆行星全部被夾在計都到羅喉之間（羅喉逆行時會先碰到所有行星）。被業力之蛇纏繞，主要是心理層面的限制。強的太陽、月亮、上升主可以取消。',
  ev:c=>{const{a,b}=arcSide(c);if(b===7)return R('yes',['7 顆行星都在計都→羅喉這一側。']);if(b===6)return R('near',['只差一顆行星不在計都→羅喉這一側（部分時蛇）。']);return R('no',[`計都→羅喉這一側有 ${b} 顆行星。`])}});
add({id:'kalamrita',cat:'羅計瑜珈',zh:'時甘露瑜珈',en:'Kal Amrita',def:'7 顆行星全部被夾在羅喉到計都之間（計都逆行時會先碰到所有行星）。比時蛇吉祥，較能避免痛苦而成功。',
  ev:c=>{const{a,b}=arcSide(c);if(a===7)return R('yes',['7 顆行星都在羅喉→計都這一側。']);if(a===6)return R('near',['只差一顆行星不在羅喉→計都這一側。']);return R('no',[`羅喉→計都這一側有 ${a} 顆行星。`])}});
add({id:'guruchandala',cat:'羅計瑜珈',zh:'上師遺子瑜珈',en:'Guru Chandala',def:'木星與羅喉合相。對外來宗教或思想有興趣；凶的一面是可能遇到假大師或誤用知識。',
  ev:c=>c.s[4]===c.s[7]?R('yes',[`木星與羅喉合相於${SZ[c.s[4]]}（第 ${c.hL(4)} 宮）。`]):R('no',['木星與羅喉不同宮。'])});
add({id:'ganesh',cat:'羅計瑜珈',zh:'象神瑜珈',en:'Ganesh',def:'木星與計都合相。木星的靈性、形而上品質加重，世俗利益較少；與前世知識有關，出現在 D9、D60 時尤其明顯。',
  ev:c=>c.s[4]===c.s[8]?R('yes',[`木星與計都合相於${SZ[c.s[4]]}（第 ${c.hL(4)} 宮）。`]):R('no',['木星與計都不同宮。'])});
// ===== 修行者 =====
const PRAV={0:'苦行者 Tapasvi',1:'嘎巴哩 Kapali',2:'紅衣 Rakta Vastra',3:'持棍者 Eka Dandi',4:'奉愛 Yati',5:'神輪 Chakradhari',6:'裸體 Nirgranthi'};
const RANK={ex:5,mt:4,own:3,fr:2,ne:1,en:0,db:-1};
add({id:'pravrajya',cat:'修行者瑜珈',zh:'修行者瑜珈',en:'Pravrajya',def:'同一宮有 4 顆以上的行星（講義原文要求「強大」且彼此接近；此處以 4 顆以上不含羅計為判定，強弱另外提示）。依最強的行星分七種：太陽苦行者、月亮嘎巴哩、火星紅衣、水星持棍者、木星奉愛、金星神輪、土星裸體。孤月瑜珈會加強此瑜珈。',
  ev:c=>{const by={};SEVEN.forEach(i=>(by[c.s[i]]=by[c.s[i]]||[]).push(i));const g=Object.entries(by).find(([,v])=>v.length>=4);
    if(!g){const mx=Math.max(...Object.values(by).map(v=>v.length));return R(mx===3?'near':'no',[`同一宮最多 ${mx} 顆行星。`])}
    const ps=g[1],top=ps.slice().sort((a,b)=>RANK[c.dig(b)]-RANK[c.dig(a)])[0];
    return R('yes',[`${SZ[+g[0]]}（第 ${c.hL(ps[0])} 宮）有：${ps.map(i=>`${PZ[i]}（${c.DIGZ[c.dig(i)]}）`).join('、')}。`,`以尊貴度看最強的是${PZ[top]} → ${PRAV[top]}。`],{tags:[PRAV[top].split(' ')[0]]})}});

function d9sign(arcmin){const s=Math.floor(arcmin/1800)%12,d=(arcmin%1800)/60,n=Math.floor(d/(10/3));const start=s%3===0?s:s%3===1?(s+8)%12:(s+4)%12;return(start+n)%12}

function evaluate(ctx){const c=mk(ctx);const list=Y.map(y=>Object.assign({},y));
  for(const y of list)if(!y.cat.endsWith('數字'))y.res=y.ev(c,list);
  for(const y of list)if(y.cat.endsWith('數字'))y.res=y.ev(c,list);
  return list}
window.YOGA={evaluate,count:Y.length,d9sign};
})();
