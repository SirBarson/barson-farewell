/* Opening scene: curtains + ribbon. Tap to cut the ribbon, curtains part, site is revealed (and music starts). */
(function(){
 var root=document.documentElement;
 var css=`
#intro{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Arial,Helvetica,sans-serif;color:#fff;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none}
html.introLock,html.introLock body{overflow:hidden!important;height:100%}
#intro .cur{position:absolute;top:0;bottom:0;width:50.4%;z-index:1;transition:transform 1.9s cubic-bezier(.65,.02,.25,1);will-change:transform;
 background:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0,rgba(255,255,255,0) 2.2%,rgba(0,0,0,.18) 4.4%),radial-gradient(900px 520px at 85% 15%,rgba(60,110,200,.55),transparent 62%),radial-gradient(700px 460px at 0% 100%,rgba(208,40,58,.4),transparent 60%),linear-gradient(160deg,#0B1F3F,#06122a);
 background-size:100% 100%,200% 100%,200% 100%,200% 100%;box-shadow:0 0 60px rgba(0,0,0,.6)}
#intro .cl{left:0;background-position:0 0,0 0,0 0,0 0;border-right:3px solid #38BDF8;box-shadow:0 0 60px rgba(0,0,0,.6),6px 0 26px rgba(56,189,248,.45)}
#intro .cr{right:0;background-position:0 0,100% 0,100% 0,100% 0;border-left:3px solid #38BDF8;box-shadow:0 0 60px rgba(0,0,0,.6),-6px 0 26px rgba(56,189,248,.45)}
#intro .rod{position:absolute;left:0;right:0;top:0;z-index:3;background:linear-gradient(90deg,#F43F5E,#38BDF8 50%,#6366F1);height:6px;box-shadow:0 0 20px rgba(56,189,248,.6);transition:opacity .6s 1.6s}
#intro .glow{position:absolute;inset:0;z-index:1;background:radial-gradient(60% 50% at 50% 45%,rgba(56,189,248,.18),transparent 70%);pointer-events:none}
#intro .box{position:relative;z-index:4;text-align:center;padding:0 18px;transition:opacity .7s,transform .9s}
#intro .box img{display:block!important;margin:0 auto!important;width:auto!important;max-width:none!important;height:clamp(52px,9vh,82px)!important;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5))}
#intro .org{margin:8px 0 0;font-size:clamp(12px,1.7vh,15px);letter-spacing:.22em;text-transform:uppercase;color:#cdd8ee;font-weight:700}
#intro .inv{margin:clamp(10px,2.4vh,24px) 0 0;font-size:clamp(13px,2vh,17px);letter-spacing:.34em;text-transform:uppercase;color:#38BDF8;font-weight:700}
#intro h2{margin:4px 0 0!important;font-size:clamp(44px,min(13vh,19vw),128px)!important;line-height:1!important;color:#fff!important;font-weight:800!important;letter-spacing:0!important;text-shadow:0 4px 26px rgba(0,0,0,.6),0 0 40px rgba(56,189,248,.4)}
#intro .nm{display:inline-block;margin:clamp(8px,1.8vh,16px) 0 0;padding:8px 18px;border-left:5px solid #38BDF8;border-radius:0 12px 12px 0;font-size:clamp(17px,2.9vh,26px);font-weight:700;background:linear-gradient(90deg,rgba(255,255,255,.14),rgba(255,255,255,.03))}
#intro .rib{position:relative;z-index:5;width:100%;height:clamp(46px,8vh,68px);margin:clamp(70px,17vh,150px) 0 clamp(12px,2vh,20px)}
#intro .rh{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(180deg,#fb7185 0,#F43F5E 22%,#D0283A 60%,#a81e2d 100%);box-shadow:0 8px 18px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.55),inset 0 -2px 0 rgba(0,0,0,.25);transition:transform 1.3s cubic-bezier(.5,0,.9,.4),opacity 1.3s;will-change:transform}
#intro .rh::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.28) 48%,transparent 62%) 0 0/250% 100%;animation:ishine 3.4s linear infinite}
#intro .rl{left:0;transform-origin:0 0}#intro .rr{right:0;transform-origin:100% 0}
#intro .bow{position:absolute;left:50%;top:50%;width:clamp(90px,16vh,140px);margin:calc(clamp(90px,16vh,140px)*-.38) 0 0 calc(clamp(90px,16vh,140px)*-.5);z-index:2;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5));transition:transform 1.2s cubic-bezier(.5,0,.9,.4),opacity 1.2s;animation:ibob 2.4s ease-in-out infinite}
#intro .sc{position:absolute;left:50%;top:0;width:clamp(84px,14vh,120px);margin-left:calc(clamp(84px,14vh,120px)*-.5);z-index:6;transform:translateY(calc(-100% - 8px));transition:transform .5s cubic-bezier(.3,1.4,.5,1);animation:isc 1.6s ease-in-out infinite;filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))}
#intro .sc svg{display:block;width:100%;transform:rotate(180deg)}
#intro .sc .b1,#intro .sc .b2{transform-box:view-box;transform-origin:24px 24px;transition:transform .12s}
#intro .sc .b1{transform:rotate(-17deg)}#intro .sc .b2{transform:rotate(17deg)}
#intro .hint{position:relative;z-index:5;margin-top:clamp(10px,2.4vh,26px);font-size:clamp(15px,2.3vh,20px);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,#F43F5E,#D0283A);color:#fff;border:0;border-radius:999px;padding:12px 26px;box-shadow:0 10px 26px rgba(0,0,0,.45);animation:ipulse 1.8s ease-in-out infinite;cursor:pointer;font-family:inherit;transition:opacity .4s}
#intro .conf{position:absolute;top:-20px;z-index:7;width:10px;height:16px;border-radius:2px;animation:ifall linear forwards;pointer-events:none}
/* states */
#intro.snip .sc{transform:translateY(calc(-100% + 22px))}
#intro.snip .sc .b1{animation:isn1 .26s 3}#intro.snip .sc .b2{animation:isn2 .26s 3}
#intro.snip .hint{opacity:0;animation:none}
#intro.cut .rl{transform:translate(-14vw,60vh) rotate(-28deg);opacity:0}
#intro.cut .rr{transform:translate(14vw,60vh) rotate(28deg);opacity:0}
#intro.cut .bow{transform:translateY(60vh) rotate(24deg);opacity:0;animation:none}
#intro.cut .sc{animation:none;transform:translateY(-140vh);transition:transform 1.4s .2s ease-in}
#intro.cut .box{opacity:0;transform:translateY(-26px) scale(.96)}
#intro.open .cl{transform:translateX(-102%)}#intro.open .cr{transform:translateX(102%)}
#intro.open .rod{opacity:0}#intro.open .glow{opacity:0;transition:opacity 1s}
#intro.gone{display:none}
@keyframes ishine{to{background-position:-150% 0}}
@keyframes ibob{50%{transform:translateY(-3px) rotate(-2deg)}}
@keyframes isc{50%{transform:translateY(calc(-100% - 20px))}}
@keyframes ipulse{50%{transform:scale(1.06);box-shadow:0 14px 34px rgba(244,63,94,.55)}}
@keyframes isn1{50%{transform:rotate(-2deg)}}@keyframes isn2{50%{transform:rotate(2deg)}}
@media (max-width:480px){#intro .inv{letter-spacing:.16em}#intro .nm{font-size:18px}}
@keyframes ifall{to{transform:translateY(112vh) rotate(720deg)}}
@media (prefers-reduced-motion:reduce){#intro .rh::after,#intro .bow,#intro .hint{animation:none}#intro .cur{transition-duration:.5s}}
`;
 var st=document.createElement("style");st.textContent=css;root.appendChild(st);
 root.classList.add("introLock");
 var el=document.createElement("div");el.id="intro";el.setAttribute("role","dialog");el.setAttribute("aria-label","Cut the ribbon to open the farewell website");
 el.innerHTML=
 '<div class="cur cl"></div><div class="cur cr"></div><div class="rod"></div><div class="glow"></div>'+
 '<div class="box"><img src="images/logo.png" alt=""><p class="org">The Salvation Army</p><p class="inv">You are warmly invited to the</p><h2>Farewell</h2><div class="nm">Majors Sydney &amp; Pamela Barson</div></div>'+
 '<div class="rib"><div class="rh rl"></div><div class="rh rr"></div>'+
 '<svg class="bow" viewBox="0 0 120 96" aria-hidden="true"><defs><linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fb7185"/><stop offset=".5" stop-color="#F43F5E"/><stop offset="1" stop-color="#a81e2d"/></linearGradient></defs>'+
 '<path d="M56 44C40 6 6 4 6 34c0 26 34 22 50 12z" fill="url(#ig)" stroke="#ffffff" stroke-width="2.5"/><path d="M64 44c16-38 50-40 50-10 0 26-34 22-50 12z" fill="url(#ig)" stroke="#ffffff" stroke-width="2.5"/>'+
 '<path d="M54 50 36 92l16-9 8 10 4-44z" fill="url(#ig)" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/><path d="M66 50l18 42-16-9-8 10-4-44z" fill="url(#ig)" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>'+
 '<rect x="48" y="30" width="24" height="26" rx="9" fill="#C8102E" stroke="#ffffff" stroke-width="3"/></svg>'+
 '<div class="sc"><svg viewBox="0 0 48 48" aria-hidden="true"><g class="b1"><path d="M24 24 20 1l8 0z" fill="#e9eef7" stroke="#8a97ad" stroke-width="1"/><path d="M24 24 24 38" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="42" r="5.2" fill="none" stroke="#ffffff" stroke-width="3.5"/></g><g class="b2"><path d="M24 24 20 1l8 0z" fill="#cfd8e6" stroke="#8a97ad" stroke-width="1"/><path d="M24 24 24 38" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="42" r="5.2" fill="none" stroke="#ffffff" stroke-width="3.5"/></g><circle cx="24" cy="24" r="2.6" fill="#555"/></svg></div></div>'+
 '<button class="hint" type="button">&#9986; Cut to open</button>';
 root.appendChild(el);
 var busy=false;
 function confetti(){
  var cols=["#E8B84A","#C8102E","#ffffff","#38BDF8","#ff6b81"];
  for(var i=0;i<56;i++){var c=document.createElement("i");c.className="conf";
   c.style.left=Math.random()*100+"%";c.style.background=cols[i%cols.length];
   c.style.animationDuration=(2.2+Math.random()*2)+"s";c.style.animationDelay=(Math.random()*.7)+"s";
   c.style.width=(6+Math.random()*8)+"px";c.style.height=(10+Math.random()*10)+"px";el.appendChild(c)}}
 function start(){
  if(busy)return;busy=true;
  el.classList.add("snip");
  setTimeout(function(){el.classList.add("cut");confetti()},850);
  setTimeout(function(){el.classList.add("open")},1500);
  setTimeout(function(){el.classList.add("gone");root.classList.remove("introLock");window.scrollTo(0,0)},3700);
 }
 el.addEventListener("click",start);
 el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();start()}});
 document.addEventListener("DOMContentLoaded",function(){var b=el.querySelector(".hint");if(b&&b.focus)try{b.focus({preventScroll:true})}catch(x){}});
})();
