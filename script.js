
(function(){
 var T=new Date("2026-12-20T09:00:00+02:00").getTime();
 function z(n){return n}
 function tick(){var l=T-Date.now();
  if(l<=0){document.getElementById("count").style.display="none";document.getElementById("done").style.display="block";return}
  var s=Math.floor(l/1000);document.getElementById("d").textContent=Math.floor(s/86400);
  document.getElementById("h").textContent=Math.floor(s%86400/3600);
  document.getElementById("m").textContent=Math.floor(s%3600/60);
  document.getElementById("s").textContent=s%60;
  var P={d:Math.min(100,Math.floor(s/86400)/30*100),h:Math.floor(s%86400/3600)/24*100,m:Math.floor(s%3600/60)/60*100,s:(s%60)/60*100};
  for(var k in P){document.getElementById(k).parentNode.style.setProperty("--p",P[k].toFixed(1))}}
 tick();setInterval(tick,1000);
 var msg="You are invited to the farewell of Majors Sydney & Pamela F. Barson, Sunday 20 Dec, 0900 hrs, Harare City Corps. "+location.href.split("#")[0];
 document.getElementById("wa").href="https://wa.me/?text="+encodeURIComponent(msg);
 var lb=document.getElementById("lb"),li=lb.querySelector("img");
 document.getElementById("gal").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;li.src=b.querySelector("img").src;lb.classList.add("on")});
 lb.addEventListener("click",function(){lb.classList.remove("on")});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.classList.remove("on")});
})();

(function(){
 var sl=[].slice.call(document.querySelectorAll(".sl")),i=0,play=true,tm,dots=document.getElementById("dots"),cnt=document.getElementById("cnt");
 sl.forEach(function(s,k){s.style.setProperty("--x","1");s.querySelector("img").addEventListener("load",function(){});
  s.setAttribute("aria-hidden",k?"true":"false");
  var b=document.createElement("button");b.setAttribute("aria-label","Go to photo "+(k+1));b.addEventListener("click",function(){go(k,true)});dots.appendChild(b);
  s.style.cssText+=";";s.style.setProperty("--bgimg","url("+s.querySelector("img").src+")");});
 var st=document.createElement("style");st.textContent=".sl::before{background-image:var(--bgimg)}";document.head.appendChild(st);
 function go(n,user){sl[i].classList.remove("on");dots.children[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on");dots.children[i].classList.add("on");cnt.textContent=(i+1)+" / "+sl.length;if(user)restart()}
 function restart(){clearInterval(tm);if(play)tm=setInterval(function(){go(i+1)},4500)}
 document.getElementById("nx").onclick=function(){go(i+1,true)};document.getElementById("pv").onclick=function(){go(i-1,true)};
 var sh=document.getElementById("show"),x0=null;
 sh.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
 sh.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(i+(d<0?1:-1),true);x0=null});
 document.addEventListener("keydown",function(e){if(e.target.closest&&e.target.closest("input,textarea"))return;if(e.key==="ArrowRight")go(i+1,true);if(e.key==="ArrowLeft")go(i-1,true)});
 go(0);restart();
 var g=document.getElementById("gal");
 sl.slice(1).forEach(function(s,k){var b=document.createElement("button");b.setAttribute("aria-label","Open photo "+(k+1));var im=s.querySelector("img").cloneNode();im.loading="lazy";b.appendChild(im);g.appendChild(b)});
 var up=document.getElementById("up");window.addEventListener("scroll",function(){up.classList.toggle("on",scrollY>700)});up.onclick=function(){scrollTo({top:0,behavior:"smooth"})};
})();


/* ---------- Background music: autoplays (song.mp3 if present, else a soft worship pad made in the browser) ---------- */
(function(){
 var au=document.getElementById("au"),mode="pad",started=false,ctx=null,master=null,verb=null,timer=null,nextT=0,step=0;
 var CH=[[48,52,55,60,64],[43,47,50,55,59],[45,48,52,57,60],[41,45,48,53,57]],ARP=[0,2,1,3,2,4,3,1];
 function hz(m){return 440*Math.pow(2,(m-69)/12)}
 function build(){
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  ctx=new AC();master=ctx.createGain();master.gain.value=0;
  var comp=ctx.createDynamicsCompressor();master.connect(comp);comp.connect(ctx.destination);
  var len=ctx.sampleRate*3.6,buf=ctx.createBuffer(2,len,ctx.sampleRate);
  for(var c=0;c<2;c++){var d=buf.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  verb=ctx.createConvolver();verb.buffer=buf;var wet=ctx.createGain();wet.gain.value=.55;verb.connect(wet);wet.connect(master);
  return true}
 function tone(f,t,dur,peak,type,att,det){
  var o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
  o.type=type;o.frequency.value=f;o.detune.value=det||0;lp.type="lowpass";lp.frequency.value=type==="sine"?3000:1500;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+dur-att);g.gain.linearRampToValueAtTime(0,t+dur+2.5);
  o.connect(lp);lp.connect(g);g.connect(master);g.connect(verb);o.start(t);o.stop(t+dur+2.6)}
 function pluck(f,t){
  var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();
  o.type="sine";o2.type="triangle";o.frequency.value=f;o2.frequency.value=f*2;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+2.4);
  o.connect(g);o2.connect(g);g.connect(master);g.connect(verb);o.start(t);o2.start(t);o.stop(t+2.5);o2.stop(t+2.5)}
 function schedule(){
  while(nextT<ctx.currentTime+4){
   var ch=CH[step%4],dur=8;
   ch.forEach(function(m,k){var f=hz(m);tone(f,nextT,dur,.05,"triangle",2.4,k%2?7:-7);tone(f,nextT,dur,.03,"sine",2.4,0)});
   for(var n=0;n<8;n++)pluck(hz(ch[ARP[n]%5]+12),nextT+n);
   nextT+=dur;step++}}
 function go(){
  if(started)return;
  if(mode==="file"){au.play().then(function(){started=true;done()}).catch(function(){});return}
  if(!ctx&&!build())return;
  ctx.resume().then(function(){
   if(ctx.state!=="running"||started)return;
   if(!timer){nextT=ctx.currentTime+.2;schedule();timer=setInterval(schedule,1000)}
   master.gain.setTargetAtTime(.9,ctx.currentTime,1.5);started=true;done()}).catch(function(){})}
 var EV=["pointerdown","touchstart","touchend","click","keydown","wheel","scroll"];
 function done(){EV.forEach(function(n){window.removeEventListener(n,go,true)})}
 EV.forEach(function(n){window.addEventListener(n,go,{capture:true,passive:true})});
 document.addEventListener("visibilitychange",function(){
  if(!started)return;
  if(document.hidden){if(mode==="file")au.pause();else if(ctx)ctx.suspend()}
  else{if(mode==="file")au.play().catch(function(){});else if(ctx)ctx.resume()}});
 au.src="music/song.mp3";
 au.loop=true;au.addEventListener("ended",function(){au.currentTime=0;au.play().catch(function(){})});
 au.addEventListener("canplay",function(){
  if(mode==="file")return;
  mode="file";
  if(started){ /* generated pad already running: hand over to the real song */
   try{if(master)master.gain.setTargetAtTime(0,ctx.currentTime,.4);if(timer){clearInterval(timer);timer=null}setTimeout(function(){try{ctx.suspend()}catch(e){}},1500)}catch(e){}
   au.play().catch(function(){started=false;EV.forEach(function(n){window.addEventListener(n,go,{capture:true,passive:true})})});
  }else go();
 },{once:true});
 /* safety net: if the song ever stops for any reason, start it again */
 au.addEventListener("pause",function(){if(mode==="file"&&started&&!document.hidden&&!au.ended)setTimeout(function(){if(au.paused&&!document.hidden)au.play().catch(function(){})},400)});
 au.load();
 go();
})();

/* Deter casual image saving (screenshots cannot be blocked by a website) */
["contextmenu","dragstart"].forEach(function(t){document.addEventListener(t,function(e){if(e.target.closest("img,.show,.gal,#lb,.portrait"))e.preventDefault()})});

/* More image protection (deterrent only) */
(function(){
 document.addEventListener("keydown",function(e){
  var k=(e.key||"").toLowerCase();
  if(e.key==="PrintScreen"){try{navigator.clipboard.writeText(" ")}catch(x){}document.body.classList.add("away");setTimeout(function(){document.body.classList.remove("away")},1500)}
  if((e.ctrlKey||e.metaKey)&&(k==="s"||k==="p"||k==="u"))e.preventDefault();
  if(e.key==="F12")e.preventDefault();
 });
 document.addEventListener("selectstart",function(e){if(e.target.closest&&e.target.closest(".show,.gal,#lb"))e.preventDefault()});
 if(window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches){
  window.addEventListener("blur",function(){document.body.classList.add("away")});
  window.addEventListener("focus",function(){document.body.classList.remove("away")});
 }
})();
