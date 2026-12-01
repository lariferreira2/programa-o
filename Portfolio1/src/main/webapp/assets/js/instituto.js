(function(){
var LV=window.LV||1,K='pi_noticias_v1',PP=6,pag=1,sel=null,ult=null;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function seed(){var d=[
{id:1,tipo:'Aviso',titulo:'Matr\u00edculas abertas para 2027',texto:'As matr\u00edculas j\u00e1 est\u00e3o abertas na secretaria, de segunda a sexta, das 8h \u00e0s 17h.',data:'2026-11-20',fav:true},
{id:2,tipo:'Not\u00edcia',titulo:'Feira de Ci\u00eancias do Pink Institute',texto:'Os alunos apresentaram 30 projetos na feira anual de ci\u00eancias da escola.',data:'2026-11-25',fav:false},
{id:3,tipo:'Aviso',titulo:'Reuni\u00e3o de pais e mestres',texto:'A reuni\u00e3o ser\u00e1 no audit\u00f3rio, s\u00e1bado \u00e0s 9h. Contamos com a presen\u00e7a de todos.',data:'2026-11-28',fav:false}];save(d);return d}
function load(){try{var d=JSON.parse(localStorage.getItem(K));if(d)return d}catch(e){}return seed()}
function save(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){toast('Sem espa\u00e7o para salvar')}}
function fdata(s){var p=String(s).split('-');return p.length==3?p[2]+'/'+p[1]+'/'+p[0]:s}
function toast(m,undo){if(LV<2){return}var t=$('#toast');if(!t)return;t.innerHTML=esc(m)+(undo?' <a href="#" id="undo" style="color:#fff;font-weight:bold">Desfazer</a>':'');t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display='none'},4000)}
function card(n,ac){var h='<div class="card'+(LV>=3&&n.fav?' star':'')+(LV>=3?' rev':'')+'">'+(LV>=4&&n.img?'<img class="foto" alt="" src="'+esc(n.img)+'">':'')+'<span class="tag '+esc(n.tipo)+'">'+esc(n.tipo)+'</span><small>'+fdata(esc(n.data))+(n.fav?' - Destaque':'')+'</small><h3>'+esc(n.titulo)+'</h3><p>'+esc(n.texto)+'</p>';
if(ac)h+='<button class="btn" data-a="e" data-id="'+n.id+'">Editar</button><button class="btn del" data-a="d" data-id="'+n.id+'">Excluir</button>';return h+'</div>'}
function reveal(){if(LV<3||!window.IntersectionObserver){document.querySelectorAll('.rev').forEach(function(e){e.classList.add('show')});return}
var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('show');o.unobserve(x.target)}})});document.querySelectorAll('.rev').forEach(function(e){o.observe(e)})}
function render(){var L=$('#lista');if(!L)return;var d=load().slice();
var q=($('#busca')||{}).value||'',f=($('#filtro')||{}).value||'',o=($('#ordem')||{}).value||'novo';
q=q.toLowerCase();d=d.filter(function(n){return(!f||n.tipo==f)&&(!q||(n.titulo+' '+n.texto).toLowerCase().indexOf(q)>-1)});
d.sort(function(a,b){if(o=='az')return a.titulo.localeCompare(b.titulo);var r=String(b.data).localeCompare(String(a.data))||b.id-a.id;return o=='antigo'?-r:r});
var tot=d.length;if(LV>=4){var np=Math.max(1,Math.ceil(tot/PP));if(pag>np)pag=np;d=d.slice((pag-1)*PP,pag*PP);var P=$('#pag'),h='';for(var i=1;i<=np;i++)h+='<button class="btn sec'+(i==pag?' on':'')+'" data-p="'+i+'">'+i+'</button>';if(P)P.innerHTML=np>1?h:''}
L.className=LV>=3?'grade':'';L.innerHTML=d.length?d.map(function(n){return card(n,true)}).join(''):'<p class="vazio">Nenhum item encontrado.</p>';reveal()}
function home(){var H=$('#ultimas');if(!H)return;var d=load().sort(function(a,b){return String(b.data).localeCompare(String(a.data))||b.id-a.id}).slice(0,3);
H.className=LV>=3?'grade':'';H.innerHTML=d.map(function(n){return card(n,false)}).join('');reveal();
var S=$('#stats');if(S){var all=load();var v=[all.length,all.filter(function(n){return n.tipo=='Aviso'}).length,all.filter(function(n){return n.fav}).length];S.querySelectorAll('b').forEach(function(b,i){var t=v[i],c=0,iv=setInterval(function(){c++;b.textContent=c;if(c>=t)clearInterval(iv)},60);if(!t)b.textContent=0})}}
function abrir(n){var F=$('#form');if(!F)return;F.reset();F.id.value=n?n.id:'';F.tipo.value=n?n.tipo:'Not\u00edcia';F.titulo.value=n?n.titulo:'';F.texto.value=n?n.texto:'';F.data.value=n?n.data:new Date().toISOString().slice(0,10);
if(F.fav)F.fav.checked=!!(n&&n.fav);sel=n&&n.img||null;if($('#prev'))$('#prev').src=sel||'';$('#formTitulo').textContent=n?'Editar item':'Novo item';$('#erro').textContent='';
var D=$('#dlg');if(D){D.showModal()}else{F.scrollIntoView()}}
function fechar(){var D=$('#dlg');if(D&&D.open)D.close()}
function salvar(e){e.preventDefault();var F=e.target,t=F.titulo.value.trim(),x=F.texto.value.trim();
if(t.length<3||x.length<5){$('#erro').textContent='Preencha o t\u00edtulo (m\u00edn. 3 letras) e o texto (m\u00edn. 5 letras).';return}
var d=load(),it={tipo:F.tipo.value,titulo:t,texto:x,data:F.data.value,fav:F.fav?F.fav.checked:false,img:sel};
if(F.id.value){d=d.map(function(n){return n.id==F.id.value?Object.assign(n,it):n});toast('Atualizado com sucesso!')}
else{it.id=Date.now();d.push(it);toast('Cadastrado com sucesso!')}
save(d);fechar();abrir(null);if($('#dlg'))fechar();render()}
function excluir(id){var d=load(),n=d.filter(function(x){return x.id==id})[0];if(LV<4&&!confirm('Deseja realmente excluir este item?'))return;
ult=n;save(d.filter(function(x){return x.id!=id}));render();toast('Item exclu\u00eddo.',LV>=4)}
function img(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){var c=document.createElement('canvas'),s=Math.min(1,480/i.width);c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);sel=c.toDataURL('image/jpeg',.7);$('#prev').src=sel};i.src=r.result};r.readAsDataURL(f)}
function exportar(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(load())],{type:'application/json'}));a.download='noticias.json';a.click()}
function importar(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!Array.isArray(d))throw 1;save(d);render();toast('Importado!')}catch(x){alert('Arquivo inv\u00e1lido')}};r.readAsText(f)}
document.addEventListener('DOMContentLoaded',function(){
var m=$('#menuBtn');if(m)m.onclick=function(){$('nav').classList.toggle('aberto')};
if(LV>=4){var t=localStorage.getItem('pi_tema');if(t)document.documentElement.dataset.tema=t;var tb=$('#temaBtn');if(tb)tb.onclick=function(){var n=document.documentElement.dataset.tema=='escuro'?'':'escuro';document.documentElement.dataset.tema=n;localStorage.setItem('pi_tema',n)}}
if(LV>=3){var u=$('#topBtn');if(u){window.addEventListener('scroll',function(){u.style.display=window.scrollY>300?'block':'none'});u.onclick=function(){window.scrollTo(0,0)}}}
var F=$('#form');if(F){F.onsubmit=salvar;$('#novo')&&($('#novo').onclick=function(){abrir(null)});$('#cancelar').onclick=function(){abrir(null);fechar()};if($('#arq'))$('#arq').onchange=img}
['busca','filtro','ordem'].forEach(function(i){var e=$('#'+i);if(e)e.oninput=function(){pag=1;render()}});
var L=$('#lista');if(L)L.onclick=function(e){var b=e.target.closest('button');if(!b)return;var id=b.dataset.id;if(b.dataset.a=='e')abrir(load().filter(function(n){return n.id==id})[0]);if(b.dataset.a=='d')excluir(id)};
var P=$('#pag');if(P)P.onclick=function(e){if(e.target.dataset.p){pag=+e.target.dataset.p;render()}};
document.addEventListener('click',function(e){if(e.target.id=='undo'){e.preventDefault();if(ult){var d=load();d.push(ult);save(d);ult=null;render();toast('Restaurado!')}}});
if($('#exp'))$('#exp').onclick=exportar;if($('#imp'))$('#imp').onchange=importar;
if(F&&!$('#dlg'))abrir(null);render();home();reveal()})})();
