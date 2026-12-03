'use strict';
(()=>{
 const refSheet=$('refSheet'), aiSheet=$('aiSheet');
 const open=(sheet)=>{if($('review').open)return;window.dispatchEvent(new Event('pose-settings-open'));if(!sheet.open)sheet.showModal()};
 $('openRef').onclick=()=>open(refSheet); $('openAI').onclick=()=>open(aiSheet);
 for(const el of document.querySelectorAll('[data-close]'))el.onclick=()=>$(el.dataset.close).close();
 for(const sheet of [refSheet,aiSheet])sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)sheet.close()});
 const refresh=()=>{const on=$('timerToggle').getAttribute('aria-pressed')==='true';$('quickTimer').setAttribute('aria-pressed',String(on));$('quickTimerLabel').textContent=on?$('timer').value+'s':'Tắt';$('openAI').classList.toggle('selected',$('aiToggle').getAttribute('aria-pressed')==='true');$('openRef').classList.toggle('selected',!!refURL)};
 $('quickTimer').onclick=()=>{$('timerToggle').click();refresh()}; $('timer').addEventListener('change',refresh);
 const mo=new MutationObserver(refresh);for(const id of ['timerToggle','aiToggle'])mo.observe($(id),{attributes:true,attributeFilter:['aria-pressed']});
 window.addEventListener('pose-reference',()=>{refresh();if(refURL&&refSheet.open)refSheet.close()});refresh();
})();
