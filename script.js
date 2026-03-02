/* ════════════════════════════════════════
   BillNexx AI — script.js
   ════════════════════════════════════════ */

/* CURSOR */
const cur=document.getElementById('cursor'),curR=document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function ar(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;curR.style.left=rx+'px';curR.style.top=ry+'px';requestAnimationFrame(ar);})();

/* BLUEPRINT GRID */
const bgC=document.getElementById('hero-canvas'),bgCtx=bgC.getContext('2d');
function resizeBg(){bgC.width=window.innerWidth;bgC.height=window.innerHeight;drawGrid();}
function drawGrid(){
  bgCtx.clearRect(0,0,bgC.width,bgC.height);
  bgCtx.strokeStyle='rgba(0,100,255,0.05)';bgCtx.lineWidth=1;
  for(let x=0;x<bgC.width;x+=60){bgCtx.beginPath();bgCtx.moveTo(x,0);bgCtx.lineTo(x,bgC.height);bgCtx.stroke();}
  for(let y=0;y<bgC.height;y+=60){bgCtx.beginPath();bgCtx.moveTo(0,y);bgCtx.lineTo(bgC.width,y);bgCtx.stroke();}
  bgCtx.strokeStyle='rgba(0,229,255,0.02)';
  for(let i=-bgC.height;i<bgC.width+bgC.height;i+=200){bgCtx.beginPath();bgCtx.moveTo(i,0);bgCtx.lineTo(i+bgC.height,bgC.height);bgCtx.stroke();}
}
resizeBg();window.addEventListener('resize',resizeBg);

/* THREE.JS 3D GLOBE */
(function init3D(){
  const canvas=document.getElementById('three-canvas');
  if(!canvas||typeof THREE==='undefined')return;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setSize(canvas.clientWidth||500,canvas.clientHeight||500);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,1,0.1,100);
  camera.position.z=3.2;
  const geo=new THREE.SphereGeometry(1,40,40),wire=new THREE.WireframeGeometry(geo);
  const mat=new THREE.LineBasicMaterial({color:0x0066ff,transparent:true,opacity:.25});
  const globe=new THREE.LineSegments(wire,mat);scene.add(globe);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(.95,32,32),new THREE.MeshBasicMaterial({color:0x000820,transparent:true,opacity:.9})));
  const pGeo=new THREE.BufferGeometry(),N=300,pos=new Float32Array(N*3);
  for(let i=0;i<N;i++){const ph=Math.acos(-1+(2*i)/N),th=Math.sqrt(N*Math.PI)*ph;pos[i*3]=Math.cos(th)*Math.sin(ph);pos[i*3+1]=Math.sin(th)*Math.sin(ph);pos[i*3+2]=Math.cos(ph);}
  pGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0x00e5ff,size:.025,transparent:true,opacity:.8})));
  const r1=new THREE.Mesh(new THREE.TorusGeometry(1.3,.005,8,120),new THREE.MeshBasicMaterial({color:0x0a2fff,transparent:true,opacity:.5}));r1.rotation.x=Math.PI/3;scene.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(1.5,.003,8,120),new THREE.MeshBasicMaterial({color:0x00aaff,transparent:true,opacity:.3}));r2.rotation.x=Math.PI/5;r2.rotation.y=Math.PI/4;scene.add(r2);
  [[.8,.8,.6],[-.7,.9,.5],[.9,-.6,.4],[-.8,-.7,.5]].forEach(p=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.06),new THREE.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.8}));b.position.set(...p);scene.add(b);});
  scene.add(new THREE.AmbientLight(0x0033ff,2));
  let MX=0,MY=0;document.addEventListener('mousemove',e=>{MX=(e.clientX/window.innerWidth-.5)*2;MY=(e.clientY/window.innerHeight-.5)*2;});
  let t=0;(function render(){t+=.005;globe.rotation.y+=.003+MX*.002;globe.rotation.x+=.001+MY*.001;r1.rotation.z+=.008;r2.rotation.z-=.005;mat.opacity=.2+Math.sin(t)*.05;renderer.render(scene,camera);requestAnimationFrame(render);})();
})();

/* COUNTDOWN */
const launchDate=new Date(Date.now()+7*864e5+14*36e5+32*6e4);
function tick(){const d=launchDate-Date.now();if(d<=0)return;document.getElementById('c-d').textContent=String(Math.floor(d/864e5)).padStart(2,'0');document.getElementById('c-h').textContent=String(Math.floor(d%864e5/36e5)).padStart(2,'0');document.getElementById('c-m').textContent=String(Math.floor(d%36e5/6e4)).padStart(2,'0');document.getElementById('c-s').textContent=String(Math.floor(d%6e4/1e3)).padStart(2,'0');}
tick();setInterval(tick,1000);

/* SCROLL REVEAL */
const revObs=new IntersectionObserver(entries=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('vis'),i*80);revObs.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('.feat-card,.stat-box,.step').forEach(el=>revObs.observe(el));

/* COUNT UP */
document.querySelectorAll('[data-target]').forEach(el=>{
  const obs=new IntersectionObserver(entries=>{
    if(!entries[0].isIntersecting)return;
    const target=parseInt(el.dataset.target);
    let c=0;const step=target/60;
    const timer=setInterval(()=>{c=Math.min(c+step,target);el.textContent=Math.floor(c)+(c>=target?'+':'');if(c>=target)clearInterval(timer);},24);
    el.closest('.stat-box')?.classList.add('vis');obs.disconnect();
  },{threshold:.5});
  obs.observe(el);
});

/* ════════════════════════════════════════
   WAITLIST FORM
   Sends email directly to ravikasaudhan01@gmail.com
   via Web3Forms (free, no setup needed).
   
   To change delivery email:
   1. Go to https://web3forms.com
   2. Enter your email → get access_key
   3. Replace the access_key below
   ════════════════════════════════════════ */
document.getElementById('wl-form').addEventListener('submit',async function(e){
  e.preventDefault();
  const name=document.getElementById('f-name').value.trim();
  const email=document.getElementById('f-email').value.trim();
  const phone=document.getElementById('f-phone').value.trim();
  const shop=document.getElementById('f-shop').value;
  if(!name||!email||!phone||!shop){showErr('Please fill in all fields before submitting.');return;}
  if(!/^\S+@\S+\.\S+$/.test(email)){showErr('Please enter a valid email address.');return;}
  const btn=document.getElementById('submit-btn');
  btn.disabled=true;btn.classList.add('loading');
  document.getElementById('f-error').style.display='none';
  try{
    const res=await fetch('https://api.web3forms.com/submit',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        access_key:'c9e72ff4-80e4-4b4c-84d7-fdb2c0aa8e26',
        subject:'🚀 BillNexx Waitlist — '+name,
        from_name:'BillNexx Waitlist',
        replyto:email,
        name,email,phone,
        business_type:shop,
        message:[
          '━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '  NEW BILLNEXX WAITLIST SIGNUP',
          '━━━━━━━━━━━━━━━━━━━━━━━━━━',
          '',
          'Name:    '+name,
          'Email:   '+email,
          'Phone:   '+phone,
          'Shop:    '+shop,
          '',
          'Date: '+new Date().toLocaleString('en-IN'),
          '━━━━━━━━━━━━━━━━━━━━━━━━━━',
        ].join('\n'),
      })
    });
    const data=await res.json();
    if(data.success){document.getElementById('form-state').style.display='none';document.getElementById('success-state').style.display='block';}
    else throw new Error(data.message);
  }catch(err){
    btn.disabled=false;btn.classList.remove('loading');
    showErr('Could not submit. Please contact: contact@billnexx.com or WhatsApp +91 78923 93232');
  }
});

function showErr(msg){const el=document.getElementById('f-error');el.textContent=msg;el.style.display='block';}

/* CONTACT FORM */
async function sendContact(){
  const name=document.getElementById('c-name').value.trim();
  const email=document.getElementById('c-email').value.trim();
  const msg=document.getElementById('c-msg').value.trim();
  if(!name||!email||!msg){alert('Please fill all fields.');return;}
  try{
    const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access_key:'c9e72ff4-80e4-4b4c-84d7-fdb2c0aa8e26',subject:'BillNexx Contact: '+name,from_name:name,replyto:email,name,email,message:msg})});
    const data=await res.json();
    if(data.success){alert('✅ Message sent! We\'ll reply within 2 hours.');document.getElementById('c-name').value='';document.getElementById('c-email').value='';document.getElementById('c-msg').value='';}
    else throw new Error();
  }catch{alert('Please email us: contact@billnexx.com');}
}

/* CHAT */
let chatOpen=false;
const botReplies=[
  "BillNexx supports voice billing, camera scan, WhatsApp automation, 100+ templates, BillNexx Pay & Udhaar. 🚀",
  "First 50 waitlist members get 1 month FREE on Pro — no card needed. Grab your spot!",
  "Works on mobile, tablet, iPad & laptop. One account, every device, no install needed.",
  "WhatsApp auto-sends bills, Udhaar reminders and payment confirmations to customers automatically.",
  "Reach us: contact@billnexx.com or WhatsApp +91 78923 93232. We reply within 2 hours!",
  "100+ GST-ready templates — fully customizable with your logo, colors and brand.",
  "BillNexx Pay: UPI, cards, wallets — all reconciled automatically. One clear money view.",
];
let botIdx=0;
function toggleChat(){chatOpen=!chatOpen;document.getElementById('chat-box').classList.toggle('open',chatOpen);}
function sendChat(){
  const inp=document.getElementById('chat-inp'),msg=inp.value.trim();if(!msg)return;
  const msgs=document.getElementById('chat-msgs');
  msgs.innerHTML+=`<div class="msg user">${msg}</div>`;inp.value='';msgs.scrollTop=msgs.scrollHeight;
  setTimeout(()=>{msgs.innerHTML+=`<div class="msg bot">${botReplies[botIdx++%botReplies.length]}</div>`;msgs.scrollTop=msgs.scrollHeight;},700);
}

/* WHATSAPP */
let waOpen=false;
function toggleWA(){waOpen=!waOpen;document.getElementById('wa-box').classList.toggle('open',waOpen);}
