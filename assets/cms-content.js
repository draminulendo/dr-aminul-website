
/* Content edited through Pages CMS. Existing HTML remains as a fallback. */
(() => {
  const enbn = (node, value) => {
    if (!node || !value) return;
    for (const lang of ['en','bn']) {
      const target=node.querySelector('.'+lang);
      if(target && typeof value[lang]==='string') target.textContent=value[lang];
    }
  };
  const setText=(node,value)=>{if(node && typeof value==='string')node.textContent=value};
  const fetchContent=async name=>{
    const response=await fetch('content/'+name+'.json',{cache:'no-cache'});
    if(!response.ok)throw Error('Cannot load '+name);
    return (await response.json())[name];
  };
  const bilingual=(en,bn)=>{
    const box=document.createElement('span');
    for(const [lang,text] of [['en',en],['bn',bn]]){const el=document.createElement('span');el.className=lang;el.lang=lang;el.textContent=text||'';box.append(el)}
    return box;
  };
  const chIcon=(symbol)=>{const el=document.createElement('span');el.className='ch-icon';el.setAttribute('aria-hidden','true');el.textContent=symbol;return el};
  const makeLink=(href,label,symbol,bn)=>{const a=document.createElement('a');a.className='call';a.href=href;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'};a.append(chIcon(symbol));if(bn)a.append(bilingual(label,bn));else{const t=document.createElement('span');t.textContent=label;a.append(t)}return a};
  async function updateChambers(){
    const entries=await fetchContent('chambers');
    if(!Array.isArray(entries))return;
    const grid=document.querySelector('#book > .grid');
    if(!grid)return;
    const frag=document.createDocumentFragment();
    for(const item of entries){
      const c=document.createElement('article');c.className='card ch';
      const head=document.createElement('div');head.className='chamber-head';
      if(/^assets\/brands\/[a-z0-9_.-]+\.(svg|png|webp|jpe?g)$/i.test(item.logo||'')){const img=document.createElement('img');img.className='chamber-logo';img.src=item.logo;img.alt=item.name+' logo';img.width=220;img.height=70;head.append(img)}else{const label=document.createElement('div');label.className='chamber-nameplate';label.textContent=item.name;head.append(label)}
      const tag=document.createElement('span');tag.className='tag';tag.append(bilingual(item.area?.en,item.area?.bn));head.append(tag);
      const h=document.createElement('h3');
      if(/^https:\/\//i.test(item.profileUrl||'')){const a=document.createElement('a');a.className='ch-profile';a.href=item.profileUrl;a.target='_blank';a.rel='noopener noreferrer';a.textContent=item.name;const arrow=document.createElement('span');arrow.className='ch-external';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';a.append(arrow);h.append(a)}else h.textContent=item.name;
      const p=document.createElement('p');p.className='ch-address';const addr=document.createElement('span');addr.textContent=item.address||'';p.append(chIcon('📍'),addr);
      const hours=document.createElement('div');hours.className='ch-hours';const details=document.createElement('div');const ht=document.createElement('div');ht.className='ch-detail-label';ht.append(bilingual('Visiting hours','রোগী দেখার সময়'));const hp=document.createElement('p');hp.append(bilingual(item.hours?.en,item.hours?.bn));details.append(ht,hp);hours.append(chIcon('◷'),details);
      const appointment=document.createElement('div');appointment.className='ch-appointment';const at=document.createElement('div');at.className='ch-detail-label';at.append(bilingual('Appointment','অ্যাপয়েন্টমেন্ট'));
      const phones=document.createElement('div');phones.className='calls ch-phones';
      const actions=document.createElement('div');actions.className='calls ch-actions';
      const links=Array.isArray(item.links)?item.links:[];
      for(const link of links){
        const href=String(link.url||'').trim();
        if(/^tel:[+0-9() -]+$/i.test(href)){const a=makeLink(href,String(link.label||href.slice(4)).replace(/^📞\s*/,''),'☎');a.classList.add('ch-phone');phones.append(a)}
        else if(/^https:\/\/(?:www\.)?wa\.me\//i.test(href)){actions.append(makeLink(href,'WhatsApp','💬'))}
        else if(/^https:\/\/(?:maps\.app\.goo\.gl|(?:www\.)?google\.[a-z.]+\/maps)(?:\/|\?|$)/i.test(href)){actions.append(makeLink(href,'Directions','↗','দিকনির্দেশ'))}
      }
      appointment.append(at,phones);c.append(head,h,p,hours,appointment,actions);frag.append(c);
    }
    grid.replaceChildren(frag);
  }
  async function updateExpertise(){
    const entries=await fetchContent('expertise');
    if(!Array.isArray(entries))return;
    for(const item of entries){
      if(!/^[a-z0-9-]+$/.test(item.id||''))continue;
      const c=document.getElementById(item.id);
      if(!c || !c.classList.contains('expertise-card'))continue;
      enbn(c.querySelector('h3'),item.title);enbn(c.querySelector('p'),item.description);
      const image=c.querySelector('img');
      if(image && /^assets\/[a-z0-9/_-]+\.(svg|png|jpe?g|webp)$/i.test(item.image||''))image.src=item.image;
      const link=c.querySelector('.expertise-link');
      if(link && /^[a-z0-9-]+\.html$/.test(item.page||''))link.href=item.page;
    }
  }
  async function updateTrust(){
    const entries=await fetchContent('trust');
    if(!Array.isArray(entries))return;
    const grid=document.querySelector('#trust .trust-grid-new');
    if(!grid)return;
    grid.replaceChildren();
    entries.slice(0,6).forEach((item,i)=>{
      const c=document.createElement('article');c.className='trust-card trust-card-new trust-tone-'+(i+1);
      const icon=document.createElement('div');icon.className='trust-icon-new';icon.setAttribute('aria-hidden','true');setText(icon,item.icon);
      const num=document.createElement('span');num.className='trust-count-new';num.textContent=String(i+1).padStart(2,'0');
      const h=document.createElement('h3');h.innerHTML='<span class="en"></span><span class="bn"></span>';enbn(h,item.title);
      const p=document.createElement('p');p.innerHTML='<span class="en"></span><span class="bn"></span>';enbn(p,item.description);
      c.append(icon,num,h,p);grid.appendChild(c);
    });
  }
  async function updateFaq(){
    const entries=await fetchContent('faq');
    if(!Array.isArray(entries))return;
    const list=document.querySelector('#faq .faq-list');if(!list)return;
    list.replaceChildren();
    entries.forEach((item,i)=>{
      const details=document.createElement('details');details.className='faq-item';
      const summary=document.createElement('summary');
      const number=document.createElement('span');number.className='faq-index';number.textContent=String(i+1).padStart(2,'0');
      const question=document.createElement('span');question.className='faq-question';question.innerHTML='<span class="en"></span><span class="bn"></span>';enbn(question,item.question);
      const chevron=document.createElement('span');chevron.className='faq-chevron';chevron.setAttribute('aria-hidden','true');chevron.textContent='⌄';
      summary.append(question,chevron);
      const answer=document.createElement('div');answer.className='faq-answer';
      const p=document.createElement('p');p.innerHTML='<span class="en"></span><span class="bn"></span>';enbn(p,item.answer);
      answer.appendChild(p);details.append(summary,answer);list.appendChild(details);
    });
    document.dispatchEvent(new Event('faq-updated'));
  }
  Promise.allSettled([updateChambers(),updateExpertise(),updateTrust(),updateFaq()])
    .then(results=>results.forEach((result,i)=>{if(result.status==='rejected')console.warn('CMS content unavailable:',i,result.reason)}));
})();
