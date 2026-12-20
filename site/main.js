const id=n=>document.getElementById(n);
const search = new URLSearchParams(location.search);
const key = search.get('gift');
const positive = (n)=>Number.isInteger(n)&&n>=1&&n<=999;
const pick = s=>{if([...s.options].some(o=>o.value===key))s.value=key};
let gift=id('gift'), wish=id('wish');
if(gift){
 let last=wish.value;
 const update=()=>{id('ticketGreeting').textContent=wish.value.trim()||last;id('message').hidden=true;id('notice').textContent='保存或复制到本机，不会提交订单。'};
 const selectGift=()=>{
 const chosen=gift.selectedOptions[0];
 id('ticketName').textContent=chosen.textContent;
 if(!wish.value.trim()||wish.value===last)wish.value=chosen.dataset.wish;
 last=chosen.dataset.wish;update();
 };
 pick(gift);
 const qty=Number(search.get('qty'));
 if(positive(qty)) id('number').value=qty;
 id('number').oninput=update;
 id('inquiry').onclick=async()=>{
  const num=id('number').valueAsNumber;
  if(!positive(num)){id('number').reportValidity();return}
  const msg='呆胶布包子铺杭州九和路店 · 家宴选礼清单\n「'+gift.selectedOptions[0].textContent+'」'+num+' 笼。题签写“'+id('ticketGreeting').textContent+'”。用餐日期和时间：____。忌口：____。待核对：档期、费用和取送方式。';
  id('message').value=msg;id('message').hidden=false;
  try{await navigator.clipboard.writeText(msg);id('notice').textContent='已复制。可自行补充日期和忌口。'}catch{id('message').select();id('notice').textContent='请长按或手动复制上面的文字。'}
 };
 gift.onchange=selectGift;wish.oninput=update;selectGift();
id('save').onclick=()=>{
 const c=document.createElement('canvas');c.width=1350;c.height=900;const ctx=c.getContext('2d');
 const fill=ctx.createLinearGradient(0,0,c.width,c.height);fill.addColorStop(0,'#b93822');fill.addColorStop(1,'#801e14');ctx.fillStyle=fill;ctx.fillRect(0,0,c.width,c.height);
 ctx.fillStyle='#ffebbc';ctx.strokeStyle='#dfb87b';ctx.textAlign='center';ctx.lineWidth=3;
 for(let x of [34,46])ctx.strokeRect(x,x,1350-2*x,900-2*x);
 function txt(t,y,size){ctx.font='bold '+size+'px "Title","Songti SC","SimSun",serif';ctx.fillText(t,675,y,1100)}
 txt(id('ticketName').textContent,224,54);txt(id('ticketGreeting').textContent,490,94);txt('杭 州　 呆 胶 布 包 子 铺',735,38);
 const a=document.createElement('a');a.download='呆胶布包子铺-'+id('ticketName').textContent.substring(0,4)+'.png';a.href=c.toDataURL('image/png');a.click();id('notice').textContent='题签已生成，请查看浏览器下载。';
};
}
for (const b of document.querySelectorAll('#copy,[data-location]')) b.onclick=async()=>{try{await navigator.clipboard.writeText(id('addr').textContent);b.textContent='地址已复制'}catch{let s=window.getSelection();s.selectAllChildren(b.hasAttribute('data-location')?document.querySelector('dd'):id('addr'));b.textContent='已选中，请手动复制'}};
const kind=id('kind');
if(kind){
 pick(kind);
 function estimate(){
  const opt=kind.selectedOptions[0], n=id('people').valueAsNumber, unit=Number(opt.dataset.pieces), target=n*Number(id('per').value), qty=Math.ceil(target/unit);
  id('toItem').href='/daijiaobu-menu/site/products/'+opt.value+'/';
  const sharing=id('sharing');
  sharing.hidden=true;
  if(!positive(n)){
   id('result').textContent='请输入 1 至 999 之间的整数人数。';
   id('toPlan').hidden=true;return;
  }
  id('toPlan').hidden=false;
  id('result').textContent=qty+' 笼 · 共 '+(qty*unit)+' 只 · 合计 ¥'+(qty*Number(opt.dataset.price)).toLocaleString('zh-CN');
  id('extra').textContent='按同款整笼计算，需要 '+target+' 只，'+(qty*unit>target?'另余 '+(qty*unit-target)+' 只。':'刚好分完。')+'按包点个数估算，大小有差异。总价未计配送等额外费用。';
  if(n===10&&target===10&&opt.value==='fushou-mantang'){
   const rabbit=[...kind.options].find(o=>o.value==='suisui-huanxi');
   const cost=Number(opt.dataset.price)+Number(rabbit.dataset.price);
   sharing.textContent='十人寿宴也可以这样分：一笼桃枝春满，把大寿桃切成两份，加上八只小包，刚好十份。想每人拿一只完整的，可以搭配一笼月兔抱桂，两款共 '+(unit+Number(rabbit.dataset.pieces))+' 只，合计 ¥'+cost+'。';
   sharing.hidden=false;
  }
  id('toPlan').href='/daijiaobu-menu/site/custom/?gift='+opt.value+'&qty='+qty+'#card';
 }
 for(const el of [kind,id('people'),id('per')]) el.addEventListener('input',estimate);
 estimate();
}

// The printable jacket and note are composed locally, separate from the shop's paper message.
if(id('paperGift')){
 const picker=id('paperGift'),recipient=id('dear'),sender=id('signed'),salute=id('salute'),memory=id('memory');
 const note=id('paperNote'),seal=id('paperSeal'),status=id('printStatus');
 const examples=[
 ['外婆','小满','年年陪您看桂花','小时候您牵我去满觉陇，今年换我来接您。'],
 ['小月','姐姐','岁岁有趣，日日有光','小时候你总让我先挑，今天两只小兔子都归你。'],
 ['阿宁和阿川','老朋友们','两人一屋，三餐四季','从今天起，愿你们的饭桌上常有爱吃的菜，身边常有说不完的话。'],
 ['阿柿','邻居小林','新居有喜，事事如意','等窗台的第一盆花开了，记得喊我上楼一起喝茶。']
 ];
 for(const opt of gift.options)picker.add(opt.cloneNode(true));
 const fields=[recipient,sender,salute,memory];
 let edited=new Set();
 const palette=[['#922e28','#5f3c24'],['#56364a','#523344'],['#971f1a','#6b3124'],['#954521','#664329']];
 const serif='"Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';
 function textAt(ctx,str,x,y,size,color='#552b21',align='center',max=1540){
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.font='600 '+size+'px '+serif;ctx.fillText(str,x,y,max);
 }
 function sprig(ctx,px,py,scale,angle,ink,petal){
  ctx.save();ctx.translate(px,py);ctx.rotate(angle);ctx.scale(scale,scale);ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.lineCap='round';
  const draw=(path,col)=>{ctx.fillStyle=col;ctx.fill(new Path2D(path))};
  ctx.stroke(new Path2D('M0 303 Q56 235 135 203 T327 23 M82 229 Q93 201 93 126 M184 177 Q224 173 299 133 M257 109 Q247 77 264 32'));
  for(const [x,y,rot] of [[57,249,-.5],[86,226,1.8],[141,198,-.35],[227,164,1.7],[93,162,-1.3],[281,83,1.45]]){
   ctx.save();ctx.translate(x,y);ctx.rotate(rot);draw('M0 0 Q-39 -45 8 -101 Q37 -28 0 0Z',ink);ctx.restore();
  }
  for(const [x,y,s] of [[101,130,.62],[191,164,1],[272,45,.45],[296,129,.65],[326,21,.34],[153,207,.45]]){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(s);
   for(let j=0;j<5;j++){ctx.rotate(Math.PI*2/5);draw('M0 3 C-53 -41 -14 -74 0 -59 C25 -75 47 -31 0 3Z',petal)}
   for(let j=0;j<10;j++){ctx.rotate(Math.PI/5);ctx.beginPath();ctx.arc(0,-15,3,0,Math.PI*2);ctx.fillStyle='#d1a04f';ctx.fill()}
   ctx.restore();
  }
  ctx.restore();
 }
 function frame(ctx,h,bg,ink){
  ctx.fillStyle=bg;ctx.fillRect(0,0,1800,h);ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.strokeRect(24,24,1752,h-48);
  ctx.lineWidth=1.5;ctx.strokeRect(34,34,1732,h-68);
 }
 function render(){
  id('keepImage').hidden=true;
  if(status.textContent.includes('自动下载'))status.textContent='预览已更新。';
  const i=picker.selectedIndex,[red,ink]=palette[i],g=picker.selectedOptions[0].textContent;
  const c=seal.getContext('2d'),d=note.getContext('2d');
  const title=salute.value.trim()||g.split(' · ')[0];
  frame(c,400,red,'#ddb97c');
  sprig(c,46,54,.95,.03,'#dbab68','#ffe0ba');sprig(c,1754,346,.95,Math.PI+.03,'#dbab68','#ffe0ba');
  textAt(c,g,900,102,43,'#ffdfab');textAt(c,title,900,235,92,'#fff5d9','center',1030);
  frame(d,1200,'#fff6e4','#c3a067');sprig(d,1725,42,.96,Math.PI/2,'#aaa173','#d97f71');sprig(d,58,865,.9,0,'#aaa173','#dc8b7a');
  textAt(d,g,150,136,46,red,'left',960);
  textAt(d,recipient.value.trim()?recipient.value.trim()+'：':'',150,295,67,ink,'left',1050);
  let line='',lines=[];
  const body=memory.value.trim().replace(/\s+/gu,' ');
  d.font='600 58px '+serif;
  for(const ch of body){
   if((d.measureText(line+ch).width>1400&&!/[。，！？、；”）]/u.test(ch))||d.measureText(line+ch).width>1470){lines.push(line);line=''}
   line+=ch;
  }
  lines.push(line);
  for(let j=0;j<3;j++){
   d.strokeStyle='#dfc8a2';d.lineWidth=1.6;d.beginPath();d.moveTo(150,495+132*j);d.lineTo(1645,495+132*j);d.stroke();
   textAt(d,lines[j]||'',150,442+132*j,58,ink,'left',1490);
  }
  textAt(d,sender.value.trim(),1640,910,60,ink,'right',1150);
  textAt(d,'杭 州   ·   呆 胶 布 包 子 铺',900,1086,37,red);
  note.setAttribute('aria-label','家书卡：'+[g,recipient.value,body,sender.value].join(' '));
  seal.setAttribute('aria-label','外盒封签：'+g+' '+title);
 }
 function choose(){
  const example=examples[picker.selectedIndex];
  fields.forEach((field,i)=>{if(!edited.has(i))field.value=example[i]});
  if(picker.value===gift.value&&!edited.has(2)&&wish.value.trim()&&wish.value!==gift.selectedOptions[0].dataset.wish)salute.value=wish.value.trim();
  render();
 }
 picker.value=gift.value;choose();
 picker.onchange=choose;
 gift.addEventListener('change',()=>{picker.value=gift.value;choose()});
 wish.addEventListener('input',()=>{if(picker.value===gift.value&&!edited.has(2)){salute.value=wish.value;render()}});
 fields.forEach((field,i)=>field.addEventListener('input',()=>{edited.add(i);render();status.textContent='预览已更新。内容只保存在当前页面。'}));
 id('writeAgain').onclick=()=>{for(const field of fields)field.value='';edited=new Set([0,1,2,3]);render();recipient.focus();status.textContent='已清空。可以从称呼开始写。'};
 function download(canvas,name){
  render();const a=document.createElement('a');a.download=picker.selectedOptions[0].textContent.split(' · ')[0]+'-'+name+'.png';canvas.toBlob(blob=>{
   if(!blob){status.textContent='请使用下方预览保存图片。';return}
   const url=URL.createObjectURL(blob);
   a.href=url;document.body.append(a);a.click();a.remove();
   window.setTimeout(()=>URL.revokeObjectURL(url),60000);
   const image=document.createElement('img');image.src=canvas.toDataURL('image/png');image.alt=name+'高清图';
   const preview=id('keepImage');preview.replaceChildren(image);preview.hidden=false;
   status.textContent=name+'已生成。若没有自动下载，可长按或右键保存下方图片。';
  },'image/png');
 }
 id('downloadNote').onclick=()=>download(note,'家书卡');
 id('downloadSeal').onclick=()=>download(seal,'外盒封签');
 id('printSet').onclick=()=>{render();document.body.classList.add('paperPrint');window.print()};
 window.addEventListener('afterprint',()=>document.body.classList.remove('paperPrint'));
}
