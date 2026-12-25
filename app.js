var $=function(i){return document.getElementById(i)};
var link='';
function build(){
 var v=$('vpa').value.trim(),n=$('pn').value.trim(),a=$('am').value.trim(),t=$('tn').value.trim(),err=Core.check(v,a);
 var L=Core.LANG[$('lang').value];$('pTitle').textContent=L.title;$('pFoot').textContent=L.foot;
 $('err').textContent=err;
 if(!v||err){$('qr').innerHTML='<div style="width:220px;height:220px;display:flex;align-items:center;justify-content:center;color:#888">Enter a UPI ID</div>';link='';$('pVpa').textContent='';$('pAm').textContent='';$('pName').textContent=n;return}
 var u=Core.link({vpa:v,name:n,amount:a,note:t});
 link=u;var q=qrcode(0,'M');q.addData(u);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:6,margin:0,scalable:true});
 var s=$('qr').querySelector('svg');s.style.width='240px';s.style.height='240px';s.style.maxWidth='100%';
 $('pName').textContent=n;$('pVpa').textContent=v;$('pAm').textContent=a?'Rs '+parseFloat(a).toLocaleString('en-IN',{minimumFractionDigits:2}):'';
}
function save(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)}
['vpa','pn','am','tn'].forEach(function(i){$(i).addEventListener('input',build)});
$('lang').addEventListener('change',build);
try{var sv=JSON.parse(localStorage.getItem('upishop')||'null');if(sv){$('vpa').value=sv.v||'';$('pn').value=sv.n||'';if(Core.LANG[sv.l])$('lang').value=sv.l}}catch(e){}
$('keep').onclick=function(){try{localStorage.setItem('upishop',JSON.stringify({v:$('vpa').value,n:$('pn').value,l:$('lang').value}));$('keep').textContent='Saved on this device'}catch(e){$('keep').textContent='Could not save'}};
$('forget').onclick=function(){try{localStorage.removeItem('upishop')}catch(e){}$('keep').textContent='Remember my shop'};
$('svg').onclick=function(){if(link)save('upi-qr.svg',new XMLSerializer().serializeToString($('qr').querySelector('svg')),'image/svg+xml')};
$('dl').onclick=function(){if(!link){return}var s=$('qr').querySelector('svg'),x=new XMLSerializer().serializeToString(s),img=new Image();
 img.onload=function(){var c=document.createElement('canvas');c.width=c.height=800;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,800,800);g.drawImage(img,40,40,720,720);var a=document.createElement('a');a.download='upi-qr.png';a.href=c.toDataURL('image/png');a.click()};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)};
$('pr').onclick=function(){window.print()};
$('cp').onclick=function(){if(!link)return;if(navigator.clipboard)navigator.clipboard.writeText(link).then(function(){$('cp').textContent='Copied'},function(){});setTimeout(function(){$('cp').textContent='Copy UPI link'},1500)};
build();
