💀 WORST NEXT.JS WEBSITE GUIDE
🔥 1. Install Cursed Dependencies
bashnpm install react-snowfall react-confetti typewriter-effect

🎨 2. app/globals.css — Visual War Crimes
css@import url('https://fonts.googleapis.com/css2?family=Creepster&family=Permanent+Marker&display=swap');

* { cursor: crosshair !important; }

body {
  background: repeating-linear-gradient(45deg, #ff00ff, #ff00ff 10px, #00ffff 10px, #00ffff 20px) !important;
  font-family: 'Comic Sans MS', 'Papyrus', fantasy !important;
  overflow-x: scroll !important;
  min-width: 2000px; /* forces horizontal scroll */
}

@keyframes blink   { 0%,100%{visibility:visible} 50%{visibility:hidden} }
@keyframes spin    { to{transform:rotate(360deg)} }
@keyframes rainbow { 0%{color:red} 33%{color:lime} 66%{color:blue} 100%{color:red} }
@keyframes shake   { 25%{transform:translateX(-10px)} 75%{transform:translateX(10px)} }
@keyframes zoom    { 50%{transform:scale(1.5)} }

.blink      { animation: blink 0.5s infinite !important; }
.spin       { animation: spin 1s linear infinite !important; }
.rainbow    { animation: rainbow 0.3s infinite !important; }
.shake      { animation: shake 0.2s infinite !important; }
.zoom-pulse { animation: zoom 0.8s infinite !important; }

h1 { font-family: 'Creepster', cursive !important; font-size: 96px !important; color: red !important;
     text-shadow: 3px 3px 0 lime, -3px -3px 0 blue, 6px 6px 0 yellow !important; transform: rotate(-5deg) !important; }
h2 { font-family: 'Papyrus', fantasy !important; color: yellow !important; background: navy !important;
     font-size: 48px !important; letter-spacing: -5px !important; }
p  { font-size: 9px !important; color: #ccc !important; line-height: 0.8 !important; word-spacing: -5px !important; }

a         { color: #0000ff !important; background: #0000ee !important; } /* invisible */
a:visited { font-size: 4px !important; }                                 /* shrinks after visit */
a:hover   { font-size: 72px !important; transform: rotate(180deg) !important; } /* explodes on hover */

button { background: red !important; color: red !important;    /* invisible text */
         border: 5px dashed lime !important; cursor: not-allowed !important; font-family: 'Wingdings' !important; }

img { filter: hue-rotate(90deg) contrast(200%) !important; }  /* destroys all images */

::-webkit-scrollbar       { width: 30px; }
::-webkit-scrollbar-track { background: #ff00ff; }
::-webkit-scrollbar-thumb { background: lime; border: 5px dotted red; }

::selection { background: black !important; color: black !important; } /* invisible selection */

💣 3. app/page.tsx — The Page of Doom
tsx'use client';
import { useEffect, useState } from 'react';

// Beep on every mouse movement
function AudioAssault() {
  useEffect(() => {
    const ctx = new AudioContext();
    const beep = () => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 800 + Math.random() * 400;
      o.type = 'square'; g.gain.value = 0.3;
      o.start(); o.stop(ctx.currentTime + 0.1);
    };
    const id = setInterval(beep, 2000);
    document.addEventListener('mousemove', beep);
    return () => { clearInterval(id); document.removeEventListener('mousemove', beep); };
  }, []);
  return null;
}

// Emoji trail follows cursor
function CursorTrail() {
  useEffect(() => {
    const emojis = ['💀','🤡','🔥','💩','👁️','☢️','❌','🐛'];
    const fn = (e: MouseEvent) => {
      const el = document.createElement('div');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;
        font-size:${20+Math.random()*40}px;pointer-events:none;z-index:999999;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    };
    window.addEventListener('mousemove', fn);
    return () => window.removeEventListener('mousemove', fn);
  }, []);
  return null;
}

// Alert popups every 8 seconds
function PopupHell() {
  const [i, setI] = useState(0);
  const msgs = [
    'YOU ARE THE 1,000,000TH VISITOR!!! CLAIM YOUR PRIZE!!!',
    'WARNING: 47 viruses detected! Click OK to fix!',
    'DO NOT CLOSE THIS OR YOUR PC WILL EXPLODE',
    'Your IP has been LOGGED. Press OK to continue.',
    'FREE iPod! Answer ONE question!',
  ];
  useEffect(() => {
    const id = setInterval(() => { alert(msgs[i % msgs.length]); setI(x => x+1); }, 8000);
    return () => clearInterval(id);
  }, [i]);
  return null;
}

// Page shakes randomly
function PageShaker() {
  useEffect(() => {
    const id = setInterval(() => {
      document.body.style.marginLeft = `${Math.random()*20-10}px`;
      document.body.style.marginTop  = `${Math.random()*10-5}px`;
    }, 3000);
    return () => clearInterval(id);
  }, []);
  return null;
}

// Button that runs away on hover
function EvadingButton({ label }: { label: string }) {
  const [p, setP] = useState({ top: 0, left: 0 });
  return (
    <button onMouseEnter={() => setP({ top: Math.random()*300-150, left: Math.random()*300-150 })}
      style={{ position:'relative', top:p.top, left:p.left, transition:'0.1s',
               padding:20, margin:60, background:'red', color:'red',
               border:'5px dashed lime', fontSize:24, fontFamily:'Wingdings' }}>
      {label}
    </button>
  );
}

export default function WorstWebsite() {
  const [size, setSize] = useState(12);
  useEffect(() => {
    const id = setInterval(() => setSize(8 + Math.random() * 64), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <AudioAssault /><CursorTrail /><PopupHell /><PageShaker />

      {/* MARQUEES IN ALL DIRECTIONS */}
      <marquee behavior="alternate" scrollamount="20" style={{background:'red',color:'yellow',fontSize:32}}>
        🔥 WELCOME TO MY WEBSITE 🔥 BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 🔥
      </marquee>
      <marquee direction="right" scrollamount="5" style={{background:'blue',color:'lime',fontSize:20}}>
        ⚠️ UNDER CONSTRUCTION ⚠️ PLEASE COME BACK NEVER ⚠️
      </marquee>
      <marquee direction="up" scrollamount="3" style={{background:'purple',color:'orange',height:60}}>
        LOADING... PLEASE WAIT... STILL LOADING...
      </marquee>

      <div style={{textAlign:'center', background:'#00FF00', minWidth:2000}}>

        <h1 className="blink shake rainbow">WELCOME 2 MY WEBPAGE!!!!!!!!!!!1111</h1>

        {/* HIT COUNTER */}
        <p style={{fontSize:10,color:'#999',fontFamily:'Courier New'}}>
          You are visitor: <strong style={{fontSize:48,color:'red'}}>9,999,847</strong>
        </p>
        <p style={{fontSize:8,color:'#ccc'}}>(Best viewed at 800x600 in Internet Explorer 6)</p>

        {/* MYSTERY MEAT NAVIGATION */}
        <nav style={{background:'navy',padding:20}}>
          <p style={{color:'white',fontFamily:'Papyrus',fontSize:32}}>NAVIGATE:</p>
          <a href="#" style={{color:'#000080',background:'#000080',margin:10}}>Click Here</a> {/* invisible */}
          <a href="/asdfghjkl" style={{margin:10}}>Enter</a>  {/* 404 */}
          <a href="#" style={{margin:10}}>???</a>
          <a href="#" onClick={()=>alert('This does nothing')} style={{margin:10}}>GO</a>
          <a href="mailto:webmaster@geocities.com" style={{margin:10}}>E-MAIL ME!!!!</a>
          <a href="#" style={{fontSize:4,margin:10}}>Privacy Policy</a>  {/* 4px — unreadable */}
          <a href="#" style={{margin:10}}>CLICK HERE TO WIN</a>
        </nav>

        {/* EVADING BUTTONS */}
        <h2 className="zoom-pulse">TRY TO CLICK THESE BUTTONS!!!</h2>
        <EvadingButton label="SUBMIT" />
        <EvadingButton label="DOWNLOAD" />
        <EvadingButton label="FREE PRIZE" />

        {/* UNREADABLE WALL OF TEXT */}
        <div style={{background:'white',textAlign:'left',padding:10}}>
          <p style={{fontSize:6,lineHeight:0.7,color:'#ddd',fontFamily:'Courier New'}}>
            By visiting this site you agree to all terms. We harvest your soul and sell your data to everyone.
            This site uses cookies, tracking pixels, and possibly demons. Your IP has been logged.
            For support fill out our 47-page form in triplicate and mail to PO BOX 404, Internet, 00000.
            {Array(40).fill('READ THIS DISCLAIMER. ').join('')}
          </p>
        </div>

        {/* RANDOMLY RESIZING TEXT */}
        <p style={{fontSize:size,fontFamily:'Comic Sans MS',color:'purple'}}>
          This text changes size every 1.5 seconds!! VERY IMPORTANT!! You MUST read it all!!!!!
        </p>

        {/* SPINNING EMOJI ROW */}
        <div style={{display:'flex',justifyContent:'center',gap:20}}>
          {['☢️','💀','🚧','🔥','🤡'].map((e,i) => (
            <div key={i} className={i%2===0?'spin':'blink'} style={{fontSize:80}}>{e}</div>
          ))}
        </div>

        {/* BROKEN GUESTBOOK */}
        <div style={{background:'purple',padding:20,margin:20}}>
          <h2 style={{color:'lime',fontFamily:'Creepster',fontSize:48}}>SIGN MY GUESTBOOK!!!</h2>
          <input type="text" placeholder="Your name"
            style={{background:'black',color:'black',border:'3px dashed red'}} /> {/* invisible */}
          <textarea placeholder="Message" style={{background:'#111',color:'#000',width:50,height:200}} />
          <br/><EvadingButton label="SUBMIT GUESTBOOK" />
        </div>

        {/* WEBRING */}
        <div style={{background:'#C0C0C0',padding:10}}>
          <p style={{fontFamily:'Times New Roman',fontSize:10}}>
            ← PREV | <a href="#">GeoCities WebRing</a> | NEXT →
          </p>
          <p style={{fontSize:8}}>Member since 1997 | PageRank: ★★★★★ (self-rated)</p>
        </div>

        <footer style={{background:'black',color:'lime',fontFamily:'Courier New',fontSize:9}}>
          <p>© 1997-{new Date().getFullYear()} ALL RIGHTS RESERVED DO NOT STEAL MY HTML</p>
          <p>Last Updated: Never | Webmaster: me@geocities.com</p>
          <p className="blink">🚧🚧🚧 UNDER CONSTRUCTION 🚧🚧🚧</p>
        </footer>
      </div>
    </>
  );
}

🧨 4. app/layout.tsx — Wrapper Crimes
tsximport './globals.css';

export const metadata = {
  title: 'WELCOME 2 MY WEBPAGE!!!! BEST SITE EVER!!!!',
  openGraph: { title: 'CLICK HERE FREE IPAD!!!', description: 'You are the 1000000th visitor!!!' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ background: '#FF00FF' }}>
      <head>
        <meta httpEquiv="refresh" content="120" /> {/* auto-refresh every 2 min */}
        <meta name="author" content="CoolDude2000xX" />
        <link href="https://fonts.googleapis.com/css2?family=Creepster&family=Permanent+Marker&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* nested tables — original layout crime */}
        <table width="100%" border={5} cellPadding={0} cellSpacing={10} style={{borderColor:'red',background:'lime'}}>
          <tbody><tr><td>
            <table border={3} style={{background:'blue'}}>
              <tbody><tr><td style={{background:'yellow'}}>{children}</td></tr></tbody>
            </table>
          </td></tr></tbody>
        </table>
      </body>
    </html>
  );
}

✅ Full Crimes Checklist
CrimeStatusClashing repeating gradient backgroundAdd to globals.css<marquee> in 3 directionsAdd to page.tsxBeep on every mouse moveAudioAssault componentButtons that run awayEvadingButton componentAlert popup every 8 secondsPopupHell componentPage randomly shakesPageShaker componentEmoji cursor trailCursorTrail componentHit counter at 9,999,847In page.tsxMystery meat navigationNav sectionInvisible links (same bg/fg color)In navText randomly resizes every 1.5sState + interval6px disclaimer nobody can readWall of text blockGuestbook you can't useBroken formNested table layoutIn layout.tsxAuto page refresh every 2 mins<meta httpEquiv="refresh">Visited links shrink to 4pxIn globals.cssLinks explode to 72px on hoverIn globals.cssWebring footerBottom of page© 1997 copyrightFooter"Best viewed at 800x600"Under hit counter

The golden rule: Every single decision should be the wrong one. 🏅
