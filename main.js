(function () {
  "use strict";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var reviews = [
    { name:"Camille", skin:"#E8B98E", hair:"#3A2A22", bg:"#DCE7DD", text:"What a great service! Having my prescription delivered to me in person was super convenient." },
    { name:"Rocio",   skin:"#D99A6C", hair:"#5B2A1E", bg:"#E5DCC2", text:"I always get the sweetest people calling to set up my refill. They're quick to set everything up at the most convenient time." },
    { name:"Mark",    skin:"#C98A52", hair:"#2B2320", bg:"#D7E2EC", text:"I get quite a few prescriptions delivered, and without question this is the best pharmacy delivery service I've ever encountered." },
    { name:"Kim",     skin:"#EFC9A6", hair:"#1F1B18", bg:"#EADBE2", text:"10/10 service. Delivered nice and early. Extremely pleasant, helpful, communicative staff who were happy to answer my questions." },
    { name:"Nicole",  skin:"#B97A45", hair:"#241A14", bg:"#E6DCC8", text:"Thank you for the delivery on time. The staff is friendly and very patient — when I moved they found the new address right away." },
    { name:"Olga",    skin:"#ECCDAE", hair:"#8A6A4A", bg:"#DDE3EC", text:"A very reliable service. I am elderly and they even bring it up to the door — I can set my refills with one phone call." }
  ];

  function avatar(r){
    return '<svg class="review-avatar" viewBox="0 0 48 48" role="img" aria-label="'+r.name+'">'+
      '<rect width="48" height="48" fill="'+r.bg+'"/>'+
      '<circle cx="24" cy="44" r="15" fill="'+r.skin+'"/>'+
      '<path d="M10 23a14 14 0 0128 0v5a14 14 0 01-28 0z" fill="'+r.hair+'"/>'+
      '<circle cx="24" cy="24" r="11" fill="'+r.skin+'"/>'+
      '<path d="M13 21a11 11 0 0122 0c0-7-5-11-11-11s-11 4-11 11z" fill="'+r.hair+'"/>'+
      '<circle cx="20" cy="24" r="1.4" fill="#14160F"/><circle cx="28" cy="24" r="1.4" fill="#14160F"/>'+
      '<path d="M21 29q3 2.2 6 0" stroke="#9c5d4e" stroke-width="1.4" fill="none" stroke-linecap="round"/>'+
      '</svg>';
  }
  document.querySelectorAll('.brand[href="#top"]').forEach(function (logo) {
    logo.addEventListener("click", function (e) {
      e.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      history.replaceState(null, "", window.location.pathname);
    });
   });

  function card(r,dup){
    return '<article class="review-card"'+(dup?' aria-hidden="true"':'')+'>'+
      '<div class="review-head">'+avatar(r)+
        '<div class="review-meta"><span class="review-name">'+r.name+'</span>'+
        '<div class="stars" aria-label="5 out of 5 stars"><span></span><span></span><span></span><span></span><span></span></div></div>'+
      '</div><p>'+r.text+'</p></article>';
  }
  var track=document.getElementById("review-track");
  if(track){
    var h="";
    reviews.forEach(function(r){ h+=card(r,false); });
    reviews.forEach(function(r){ h+=card(r,true); });
    track.innerHTML=h;
  }

  var els=document.querySelectorAll(".block, .hero-grid, .hero-stats, .about-grid");
  els.forEach(function(e){ e.classList.add("reveal"); });
  if(reducedMotion || !("IntersectionObserver" in window)){
    els.forEach(function(e){ e.classList.add("is-visible"); });
  } else {
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    },{threshold:0.06, rootMargin:"0px 0px -30px 0px"});
    els.forEach(function(e){ io.observe(e); });
  }

  var navToggle=document.querySelector(".nav-toggle");
  var overlay=document.getElementById("mobile-overlay");
  window.closeMobileMenu=function(){
    if(overlay){ overlay.classList.remove("is-open"); overlay.setAttribute("aria-hidden","true"); }
    if(navToggle) navToggle.setAttribute("aria-expanded","false");
    document.body.style.overflow="";
  };
  if(navToggle && overlay){
    navToggle.addEventListener("click",function(){
      overlay.classList.add("is-rendered");
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ overlay.classList.add("is-open"); }); });
      overlay.setAttribute("aria-hidden","false");
      navToggle.setAttribute("aria-expanded","true");
      document.body.style.overflow="hidden";
    });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") window.closeMobileMenu(); });
  }

  window.closeMobileMenu=function(){
    if(overlay){
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden","true");
      setTimeout(function(){ overlay.classList.remove("is-rendered"); }, 300);
    }
    if(navToggle) navToggle.setAttribute("aria-expanded","false");
    document.body.style.overflow="";
  };

  var messages={
    "refill-form":"Refill request received. We'll text or call when it's ready at the counter.",
    "transfer-form":"Transfer started. We'll contact your current pharmacy \u2014 most transfers finish within one business day.",
    "callback-form":"You're on the callback list. A pharmacist will call you back this business day.",
    "delivery-form":"Delivery request received. We'll call to confirm your order and delivery window."
  };
  Object.keys(messages).forEach(function(id){
    var form=document.getElementById(id);
    if(!form) return;
    form.addEventListener("submit",function(e){
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      var note=form.querySelector("[data-form-msg]");
      if(note){ note.textContent=messages[id]; note.hidden=false; }
      form.reset();
    });
  });
})();
