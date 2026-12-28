// Dr. Mohammad Aminul Islam — shared site script (language toggle)
(function(){
  var b = document.getElementById('lt');
  function setLang(l){
    document.documentElement.lang = l;
    if(b) b.textContent = (l === 'bn') ? 'English' : 'বাংলা';
    try { localStorage.setItem('dr-aminul-lang', l); } catch(e){}
  }
  if (b) {
    b.onclick = function(){ setLang(document.documentElement.lang === 'bn' ? 'en' : 'bn'); };
  }
  try {
    var saved = localStorage.getItem('dr-aminul-lang');
    if (saved === 'bn' || saved === 'en') setLang(saved);
  } catch(e){}
})();

document.querySelectorAll(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>a.closest("details").removeAttribute("open")));

// Add the existing WhatsApp shortcut on pages that do not have one yet.
(function(){
  function addWhatsApp(){
    if (document.querySelector('.wa-float')) return;
    var contact = document.querySelector('.mobile-appointment-bar a[href*="wa.me/"]');
    if (!contact) return;
    var holder = document.createElement('div');
    holder.innerHTML = "<a aria-label=\"Chat on WhatsApp\" class=\"wa-float\" href=\"https://wa.me/8801871550536\"><svg fill=\"#fff\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z\"></path><path d=\"M12.05 22c-1.66 0-3.29-.416-4.73-1.204L2 22l1.23-5.212A9.94 9.94 0 0 1 2.1 12.05C2.1 6.5 6.6 2 12.15 2 17.7 2 22.2 6.5 22.2 12.05 22.2 17.6 17.7 22 12.05 22zm0-18.15c-4.5 0-8.15 3.65-8.15 8.15 0 1.84.62 3.55 1.67 4.92l-.99 3.4 3.5-.99a8.1 8.1 0 0 0 3.97 1.02c4.5 0 8.15-3.65 8.15-8.15 0-4.5-3.65-8.15-8.15-8.15z\"></path></svg></a>";
    var button = holder.firstElementChild;
    button.href = contact.href;
    document.body.appendChild(button);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',addWhatsApp,{once:true});
  else addWhatsApp();
})();
