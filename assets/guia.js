(function(){
  var key="guia:"+document.body.getAttribute("data-slug"), steps=[].slice.call(document.querySelectorAll(".step")), N=steps.length;
  var state; try{state=JSON.parse(localStorage.getItem(key))||[]}catch(e){state=[]}
  var tfill=document.getElementById("tfill"), pfill=document.getElementById("pfill"),
      pc=document.getElementById("pcount"), pb=document.getElementById("pbar"), done=document.getElementById("done");
  function render(){
    var n=0,last=-1;
    steps.forEach(function(s,i){var d=!!state[i]; s.classList.toggle("done",d); s.querySelector(".check").setAttribute("aria-pressed",d); if(d){n++;last=i}});
    var track=document.querySelector(".track"), tr=track.getBoundingClientRect(), h=0;
    if(last>=0){var nd=steps[last].querySelector(".node").getBoundingClientRect(); h=nd.top+nd.height/2-tr.top}
    tfill.style.height=Math.max(0,h)+"px";
    pfill.style.width=(n/N*100)+"%"; pc.textContent=n+" de "+N+" pasos"; pb.setAttribute("aria-valuenow",n);
    done.classList.toggle("show",n===N);
    document.getElementById("sticky").classList.toggle("show",n>=2);
  }
  steps.forEach(function(s,i){s.querySelector(".check").addEventListener("click",function(){
    state[i]=!state[i]; try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}
    render();
    if(state[i]&&steps[i+1]) steps[i+1].scrollIntoView({behavior:"smooth",block:"start"});
  })});
  var inCta=false; if("IntersectionObserver" in window){new IntersectionObserver(function(e){inCta=e[0].isIntersecting;document.getElementById("sticky").style.visibility=inCta?"hidden":"visible"},{threshold:.35}).observe(document.getElementById("tienda"))}
  window.addEventListener("resize",render); render();
})();
