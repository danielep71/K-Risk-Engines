const el=id=>document.getElementById(id);
const regions=[
['Counterparty credit risk',[887,378,449,491],'Derivatives and securities financing transactions. Explore the exposure calculation for each product type.','credit-risk',['K-SACCR','K-SFTs']],
['Market risk (FRTB)',[471,378,405,604],'Compare the alternative and simplified standardised approaches. The internal model approach is shown for context.','market-risk',['K-FRTB-ASA','K-FRTB-SSA']],
['CVA risk',[887,879,449,337],'Explore the CVA capital project and check its current methodological scope.','market-risk',['K-CVA']],
['Credit risk',[18,378,442,838],'Standardised and internal ratings-based approaches are planned. See the credit risk roadmap.','credit-risk',[]],
['Operational risk',[1348,378,434,269],'The standardised approach is part of the planned operational risk work.','operational-risk',[]]];
function choose(i){
 const [title,box,desc,page,engines]=regions[i];
 document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.region===i)));
 el('scope').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p>'+engines.map(e=>'<a href="'+page+'.html#'+e.toLowerCase()+'">'+e+' →</a>').join('')+'<a href="'+page+'.html">'+(engines.length?'Explore risk area':'View planned scope')+' →</a>';
}
regions.forEach(([title,[x,y,w,h],desc,page,projects],i)=>{
 for(const id of ['poster','areas']){
 const b=document.createElement('button');b.dataset.region=i;b.className=projects.length?'':'planned';b.setAttribute('aria-label',title+(projects.length?' · linked projects':' · planned'));
 const icon=projects.length?'↗':'◇';
 if(id==='poster'){b.classList.add('hot');b.style.cssText='left:'+x/18+'%;top:'+y/12.72+'%;width:'+w/18+'%;height:'+h/12.72+'%';b.innerHTML='<span>'+icon+'</span>';b.title=title}
 else b.innerHTML=title+'<span>'+icon+'</span>';
 b.onclick=()=>{choose(i);if(innerWidth<951)el('scope').scrollIntoView({block:'nearest'})};el(id).append(b)
 }});
choose(0);
const pane=el('pane'),photo=pane.querySelector('img');let scale=1;
function zoom(n){const x=(pane.scrollLeft+pane.clientWidth/2)/photo.clientWidth,y=(pane.scrollTop+pane.clientHeight/2)/photo.clientHeight;scale=Math.min(12,Math.max(1,n));photo.style.width=Math.min(pane.clientWidth,pane.clientHeight*1.415)*scale+'px';pane.scrollTo(scale===1?0:x*photo.clientWidth-pane.clientWidth/2,scale===1?0:y*photo.clientHeight-pane.clientHeight/2)}
el('enlarge').onclick=()=>{el('reader').showModal();zoom(1)};el('closemap').onclick=()=>el('reader').close();el('fit').onclick=()=>zoom(1);el('more').onclick=()=>zoom(scale*1.6);el('less').onclick=()=>zoom(scale/1.6);window.addEventListener('resize',()=>{if(el('reader').open)zoom(scale)});
