/* RAHEEM PIN GATE — owner order 21 Dec 2026 19:27 PKT
   Privacy: PIN value/method NEVER shown on screen.
   Customer: name+WhatsApp request -> owner accepts -> owner tells PIN himself -> PIN laga kar dakhal.
   Owner: official Gmail + name + mobile, NO PIN. Panel inside RAHEEM 488. */
(function(){
const API="https://raheem488-api.chandiohamza73.workers.dev";
let token=localStorage.getItem("r488token")||"";
const css=document.createElement("style");css.textContent=`
#pinGate{position:fixed;inset:0;z-index:99999;background:radial-gradient(900px 500px at 50% -10%,#092D69,#06132D 65%);color:#D9E8FF;overflow:auto;font-family:system-ui;direction:rtl;text-align:center;padding:18px 14px 40px}
#pinGate .box{max-width:460px;margin:0 auto}
#pinGate img.ph{width:76px;height:76px;border-radius:50%;object-fit:cover;object-position:top;border:3px solid #F5B800}
#pinGate h2{font-size:34px;color:#FFD45A;margin:8px 0 2px;line-height:1.7}
#pinGate .steps{background:rgba(255,255,255,.06);border:1px solid rgba(245,184,0,.6);border-radius:20px;padding:14px;text-align:right;font-size:19px;line-height:2}
#pinGate .steps b{color:#00CFFF}
#pinGate input{width:100%;margin:8px 0;padding:15px;border-radius:14px;border:1px solid #F5B866;background:#0a1e44;color:#fff;font-size:18px;text-align:center;box-sizing:border-box}
#pinGate button{width:100%;margin:7px 0;padding:16px;border:0;border-radius:999px;background:linear-gradient(90deg,#F5B800,#FFD45A);color:#06132D;font-size:20px;font-weight:900;cursor:pointer}
#pinGate button.alt{background:transparent;color:#00CFFF;border:2px solid #00CFFF}
#pinGate .tabs{display:flex;gap:8px;margin:12px 0 4px}
#pinGate .tabs button{flex:1;padding:12px 4px;font-size:17px;background:transparent;color:#D9E8FF;border:2px solid rgba(245,184,0,.6)}
#pinGate .tabs button.on{background:linear-gradient(90deg,#F5B800,#FFD45A);color:#06132D}
#pinGate .err{color:#ff9a9a;font-weight:700;min-height:26px;font-size:17px}
#pinBar{position:fixed;bottom:64px;left:8px;z-index:9998;background:rgba(6,19,45,.92);border:1px solid #F5B800;border-radius:999px;padding:6px 12px;color:#FFD45A;font-size:13px;font-family:system-ui}
#pinBar a{color:#00CFFF} #pinBar button{background:none;border:0;color:#ff9a9a;cursor:pointer;font-size:13px}/*heartbeat-pulse*/
@keyframes raheemHeartbeat{0%,100%{transform:scale(1)}12%{transform:scale(1.15)}24%{transform:scale(1)}36%{transform:scale(1.1)}52%{transform:scale(1)}}
@keyframes raheemLyric{0%,100%{transform:scale(1);text-shadow:0 0 6px rgba(245,184,0,.45)}12%{transform:scale(1.07);text-shadow:0 0 20px rgba(255,105,180,.95),0 0 34px rgba(245,184,0,.8)}24%{transform:scale(1)}36%{transform:scale(1.05);text-shadow:0 0 16px rgba(255,105,180,.85)}52%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.photo,#pinGate img.ph,.owner img{animation:none!important}}
#pinGate img.ph{animation:raheemHeartbeat 1.15s ease-in-out infinite;box-shadow:0 0 0 4px rgba(245,184,0,.35),0 0 26px rgba(255,105,180,.65)}
#pinGate h2{animation:raheemLyric 1.15s ease-in-out infinite;transform-origin:center}
`;
document.head.appendChild(css);
const g=document.createElement("div");g.id="pinGate";g.innerHTML=`<div class="box">
<img class="ph" src="raheem-logo.png?v=3" alt="محمد رحیم چانڈیو">
<h2>🌸RAHEEM AI COMMAND CENTER🌸</h2>
<div class="tabs">
<button id="pgTabCust" class="on">👤 کسٹمر داخلہ</button>
<button id="pgTabOwner">👑 مالک داخلہ</button>
</div>
<div id="pgCust">
<div class="steps">🔐 <b>داخلے کا طریقہ</b><br>
1️⃣ اپنا <b>نام</b> اور <b>واٹس ایپ نمبر</b> لکھیں<br>
2️⃣ <b>درخواست بھیجیں</b><br>
3️⃣ مالک قبول کر کے خود <b>پن</b> بتائیں گے<br>
4️⃣ وہ پن لگا کر <b>داخل ہوں</b></div>
<input id="pgName" placeholder="👤 نام">
<input id="pgWa" placeholder="📱 واٹس ایپ نمبر *" inputmode="tel" dir="ltr">
<input id="pgPin" placeholder="🔑 پن کوڈ (مالک بتائیں گے)" type="password" inputmode="numeric">
<button id="pgLogin">▶ داخل ہوں</button>
<button id="pgReq" class="alt">📩 داخلے کی درخواست بھیجیں</button>
</div>
<div id="pgOwner" style="display:none">
<div class="steps">👑 <b>مالک داخلہ</b><br>
اپنا <b>آفیشل Gmail</b>، <b>نام</b> اور <b>موبائل نمبر</b> لکھیں<br>
مالک کے لیے پن نہیں ہے</div>
<input id="pgEmail" placeholder="📧 آفیشل Gmail" type="email" dir="ltr">
<input id="pgOName" placeholder="👤 نام">
<input id="pgOWa" placeholder="📱 موبائل نمبر *" inputmode="tel" dir="ltr">
<button id="pgOLogin">👑 مالک داخل ہوں</button>
</div>
<div class="err" id="pgErr"></div>
</div>`;
document.body.appendChild(g);
const $=id=>document.getElementById(id);
async function api(p,b){const r=await fetch(API+p,{method:b?"POST":"GET",headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},body:b?JSON.stringify(b):undefined});return{s:r.status,d:await r.json().catch(()=>({}))}}
function openGate(msg){if(!g.isConnected)document.body.appendChild(g);g.style.display="block";if(msg)$("pgErr").textContent=msg}
function closeGate(u){g.remove();document.body.style.visibility="visible";document.body.style.overflow="";document.documentElement.style.overflow="";window.scrollTo(0,0);window.dispatchEvent(new Event("resize"));
 let bar=document.getElementById("pinBar");if(!bar){bar=document.createElement("div");bar.id="pinBar";document.body.appendChild(bar)}
 const exp=u&&u.expiresAt?(" · ⏱ "+new Date(u.expiresAt).toLocaleString()):" · ♾ لائف ٹائم";
 bar.innerHTML="👤 "+(u?u.name:"")+exp+(u&&u.role==="owner"?' · <a href="https://raheem488.pages.dev" target="_blank">👑 مالک پینل</a>':"")+' <button id="pgOut">باہر</button>';
 document.getElementById("pgOut").onclick=()=>{localStorage.removeItem("r488token");token="";bar.remove();openGate("")};
 if(u&&u.expiresAt){const ms=u.expiresAt-Date.now();if(ms>0)setTimeout(()=>{localStorage.removeItem("r488token");openGate("⏱ وقت ختم ہو گیا — دوبارہ درخواست بھیجیں")},Math.min(ms,2147483647))}}
async function check(){if(!token){openGate("");return}try{const{s,d}=await api("/api/me");if(s===200&&d.ok)closeGate(d.user);else openGate("")}catch(e){openGate("انٹرنیٹ جانچیں")}}
function tab(owner){$("pgCust").style.display=owner?"none":"block";$("pgOwner").style.display=owner?"block":"none";
 $("pgTabCust").classList.toggle("on",!owner);$("pgTabOwner").classList.toggle("on",owner);$("pgErr").textContent=""}
$("pgTabCust").onclick=()=>tab(false);
$("pgTabOwner").onclick=()=>tab(true);
$("pgLogin").onclick=async()=>{const name=$("pgName").value.trim(),wa=$("pgWa").value.trim(),pin=$("pgPin").value.trim();
 if(!name||!wa){$("pgErr").style.color="#ff9a9a";$("pgErr").textContent="نام اور واٹس ایپ لکھیں";return}
 if(!pin){$("pgErr").style.color="#ff9a9a";$("pgErr").textContent="پن مالک بتائیں گے — پہلے درخواست بھیجیں";return}
 try{const{d}=await api("/api/login",{name,whatsapp:wa,pin});
  if(d.ok){token=d.token;localStorage.setItem("r488token",token);closeGate(d.user)}
  else{$("pgErr").style.color="#ff9a9a";$("pgErr").textContent=d.error==="expired"?"⏱ وقت ختم — دوبارہ درخواست بھیجیں":d.error==="too-many"?"زیادہ کوششیں — کچھ دیر بعد":d.error==="not-approved"?"درخواست ابھی قبول نہیں ہوئی — مالک کے بتائے پن سے داخل ہوں":"❌ پن درست نہیں — مالک سے پوچھیں"}}catch(e){$("pgErr").textContent="انٹرنیٹ جانچیں"}};
$("pgReq").onclick=async()=>{const name=$("pgName").value.trim(),wa=$("pgWa").value.trim();
 if(!name||!wa){$("pgErr").style.color="#ff9a9a";$("pgErr").textContent="نام اور واٹس ایپ لازمی ہیں";return}
 try{const{d}=await api("/api/access/request",{name,whatsapp:wa,site:location.hostname});
  $("pgErr").style.color=d.ok?"#7CFC9A":"#ff9a9a";
  $("pgErr").textContent=d.ok?(d.already?"✅ آپ پہلے سے قبول ہیں — مالک کے بتائے پن سے داخل ہوں":"✅ درخواست مالک کو مل گئی — مالک پن بتائیں گے، وہ لگا کر داخل ہوں"):"❌ درخواست نہیں گئی، دوبارہ کوشش کریں"}catch(e){$("pgErr").textContent="انٹرنیٹ جانچیں"}};
$("pgOLogin").onclick=async()=>{const email=$("pgEmail").value.trim(),name=$("pgOName").value.trim(),wa=$("pgOWa").value.trim();
 if(!email||!name||!wa){$("pgErr").style.color="#ff9a9a";$("pgErr").textContent="Gmail، نام اور موبائل — تینوں لکھیں";return}
 try{const{d}=await api("/api/owner/login",{email,name,whatsapp:wa});
  if(d.ok){token=d.token;localStorage.setItem("r488token",token);closeGate(d.user)}
  else{$("pgErr").style.color="#ff9a9a";$("pgErr").textContent=d.error==="too-many"?"زیادہ کوششیں — کچھ دیر بعد":"❌ مالک کی تفصیل درست نہیں"}}catch(e){$("pgErr").textContent="انٹرنیٹ جانچیں"}};
check();
})();
