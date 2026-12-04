/* Contact details are kept out of the page HTML and only filled in after the customer logs in. */
(function(){
  var D={p:"NzkwNjYzMDE4MQ==",e:"YWpheXNpbmdoYWw2MTBAZ21haWwuY29t"};
  var dec=function(x){try{return atob(x)}catch(e){return ""}};
  function read(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
  var user=read("blushix_user");
  /* unlocked ONLY when a customer is logged in (account must be created first, then login) */
  var unlocked=!!(user&&user.phone);
  window.BLX_UNLOCKED=unlocked;
  window.BLX_WA=function(text){return unlocked?"https://wa.me/91"+dec(D.p)+"?text="+(text||""):null};
  window.BLX_LOGOUT=function(){try{localStorage.removeItem("blushix_user")}catch(e){} location.href="index.html"};
  function run(){
    var ph=dec(D.p), em=dec(D.e), q=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
    q("[data-c=phone]").forEach(function(el){el.textContent=unlocked?"+91 "+ph:"Login to view"});
    q("[data-c=email]").forEach(function(el){el.textContent=unlocked?em:"Login to view"});
    var next=encodeURIComponent((location.pathname.split("/").pop()||"index.html")+location.hash);
    if(unlocked){
      q("[data-tel]").forEach(function(a){a.href="tel:+91"+ph});
      q("[data-mail]").forEach(function(a){a.href="mailto:"+em});
      q("[data-wa]").forEach(function(a){a.href="https://wa.me/91"+ph+"?text="+a.getAttribute("data-wa");a.target="_blank";a.rel="noreferrer"});
    } else {
      q("[data-tel],[data-mail],[data-wa]").forEach(function(a){a.href="login.html?next="+next});
    }
    q("[data-login]").forEach(function(a){
      if(user&&user.name){a.textContent="Hi, "+user.name.split(" ")[0];a.href="login.html";a.title="Your account"}
    });
  }
  window.BLX_REFRESH=run;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
