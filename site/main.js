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
  const msg='呆胶布包子铺杭州九和路店 · 礼笼设计清单（暂未发售）\n「'+gift.selectedOptions[0].textContent+'」'+num+' 笼。题签写“'+id('ticketGreeting').textContent+'”。用餐日期和时间：____。忌口：____。待核对：档期、费用和取送方式。';
  id('message').value=msg;id('message').hidden=false;
  try{await navigator.clipboard.writeText(msg);id('notice').textContent='已复制。可自行补充日期和忌口。'}catch{id('message').select();id('notice').textContent='请长按或手动复制上面的文字，尚未下单。'}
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
  if(!positive(n)){
   id('result').textContent='请输入 1 至 999 之间的整数人数。';
   id('toPlan').hidden=true;return;
  }
  id('toPlan').hidden=false;
  id('result').textContent=qty+' 笼 · 共 '+(qty*unit)+' 只 · 参考价 ¥'+(qty*Number(opt.dataset.price)).toLocaleString('zh-CN');
  id('extra').textContent='按整笼计算，需要 '+target+' 只，'+(qty*unit>target?'另余 '+(qty*unit-target)+' 只。':'刚好分完。')+'按包点个数估算，大小有差异。总价未计配送等额外费用。';
  id('toPlan').href='/daijiaobu-menu/site/custom/?gift='+opt.value+'&qty='+qty+'#card';
 }
 for(const el of [kind,id('people'),id('per')]) el.addEventListener('input',estimate);
 estimate();
}
