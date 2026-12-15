(function(){
  function removeLegacyInquiry(){
    var section=document.getElementById('international-inquiry');
    if(section) section.remove();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',removeLegacyInquiry,{once:true});
  else removeLegacyInquiry();
  var observer=new MutationObserver(removeLegacyInquiry);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(function(){observer.disconnect();},10000);
})();
