"use client";
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

function AudioAssault() {
  useEffect(() => {
    const ctx = new window.AudioContext();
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

function CursorTrail() {
  useEffect(() => {
    const emojis = ['💀','🤡','🔥','💩','👁️','☢️','❌','🐛'];
    const fn = (e: MouseEvent) => {
      const el = document.createElement('div');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px; font-size:${20+Math.random()*40}px;pointer-events:none;z-index:999999;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    };
    window.addEventListener('mousemove', fn);
    return () => window.removeEventListener('mousemove', fn);
  }, []);
  return null;
}

function PopupHell() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const msgs = [
      '🎉 You won a lifetime supply of pixels! 🎉',
      '🦄 Unicorns have visited your browser. Say hi!',
      '🍕 Free pizza! (Just kidding, but wouldn\'t that be nice?)',
      '🦖 This popup is certified 100% dinosaur-free.',
      '💡 Fun fact: You are awesome!',
      '🚀 Your computer is now 0.0001% faster!',
      '🐸 Ribbit! This is a frog-friendly popup.',
      '🎈 Surprise! This is a popup about nothing.',
      '🧀 Cheese detected. Please smile.',
      '🌈 Double rainbow! What does it mean?!',
    ];
    const id = setInterval(() => { alert(msgs[i % msgs.length]); setI(x => x+1); }, 8000);
    return () => clearInterval(id);
  }, [i]);
  return null;
}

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

function Marquee({ children, direction = "left", scrollamount = 6, style = {}, behavior = "scroll" }: any) {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame: number;
    let running = true;
    const animate = () => {
      if (!ref.current) return;
      setOffset(o => {
        let next = o + Number(scrollamount) * (direction === "right" ? 1 : direction === "up" ? 0 : -1);
        if (direction === "up") return o + Number(scrollamount);
        if (next < -ref.current!.offsetWidth) return window.innerWidth;
        if (next > window.innerWidth) return -ref.current!.offsetWidth;
        return next;
      });
      if (running) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => { running = false; cancelAnimationFrame(frame); };
  }, [direction, scrollamount]);
  let marqueeStyle: React.CSSProperties = { position: 'relative', whiteSpace: 'nowrap', ...style };
  if (direction === "up") marqueeStyle = { ...marqueeStyle, position: 'absolute', top: offset, left: 0 };
  else marqueeStyle = { ...marqueeStyle, left: offset };
  return (
    <div style={{ overflow: 'hidden', width: '100%', height: style.height || 40, position: 'relative', background: style.background }}>
      <div ref={ref} style={marqueeStyle}>{children}</div>
    </div>
  );
}

export default function WorstWebsite() {
  const [size, setSize] = useState(12);
  const [tvMode, setTvMode] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setSize(8 + Math.random() * 64), 1500);
    return () => clearInterval(id);
  }, []);

  // Extra popups (move to useEffect to avoid hydration warning)
  useEffect(() => {
    const t1 = setTimeout(() => alert('🔊 WARNING: Your speakers are too quiet!'), 12000);
    const t2 = setTimeout(() => alert('😱 ERROR: Too much awesomeness detected!'), 18000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Fake loading overlay
  useEffect(() => {
    const t = setTimeout(() => setShowLoader(false), 5000 + Math.random()*5000);
    return () => clearTimeout(t);
  }, []);

  // Add/remove TV effect class on body
  useEffect(() => {
    if (tvMode) document.body.classList.add('tv90s');
    else document.body.classList.remove('tv90s');
    return () => document.body.classList.remove('tv90s');
  }, [tvMode]);

  return (
    <>
      <AudioAssault /><CursorTrail /><PopupHell /><PageShaker />

      {/* Extra Annoying Popups (handled in useEffect above) */}

      {/* Blinking background overlay */}
      <div style={{position:'fixed',zIndex:999998,top:0,left:0,width:'100vw',height:'100vh',pointerEvents:'none',animation:'bgblink 0.3s infinite',mixBlendMode:'difference'}}></div>

      {/* Fake Loading Overlay */}
      {showLoader && (
        <div style={{position:'fixed',zIndex:9999999,top:0,left:0,width:'100vw',height:'100vh',background:'rgba(0,0,0,0.95)',color:'lime',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',fontSize:48,fontFamily:'Papyrus',textAlign:'center'}}>
          <div className="spin" style={{fontSize:120}}>⏳</div>
          <div style={{marginTop:40}}>LOADING...<br/>Please wait...<br/>Optimizing pixels...</div>
        </div>
      )}

      {/* Pixel Crash Button for Demo */}
      <button
        onClick={() => setTvMode(true)}
        style={{
          position: 'fixed',
          top: 20,
          right: 30,
          zIndex: 10000,
          fontSize: 36,
          background: '#fff',
          color: '#000',
          border: '5px solid #000',
          borderRadius: 16,
          fontWeight: 'bold',
          padding: '18px 40px',
          boxShadow: '0 0 24px #fff, 0 0 12px #f00',
          letterSpacing: 3,
          textShadow: 'none',
          fontFamily: 'Arial Black, Arial, sans-serif',
          cursor: 'pointer',
          textAlign: 'center',
        }}
        aria-label="Toggle 90s TV Black and White Mode"
      >
        <span style={{ color: '#000', fontWeight: 'bold', fontFamily: 'Arial, Helvetica, sans-serif' }}>Dark mode</span>
      </button>

      <Marquee behavior="alternate" scrollamount={20} style={{background:'red',color:'yellow',fontSize:32}}>
        🔥 WELCOME TO MY WEBSITE 🔥 BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 🔥
      </Marquee>
      <Marquee direction="left" scrollamount={12} style={{background:'yellow',color:'magenta',fontSize:28}}>
        🚨 WARNING: BLINKING BACKGROUND ENABLED 🚨
      </Marquee>
      <Marquee direction="right" scrollamount={5} style={{background:'blue',color:'lime',fontSize:20}}>
        ⚠️ UNDER CONSTRUCTION ⚠️ PLEASE COME BACK NEVER ⚠️
      </Marquee>
      <Marquee direction="up" scrollamount={3} style={{background:'purple',color:'orange',height:60}}>
        LOADING... PLEASE WAIT... STILL LOADING...
      </Marquee>

      <div style={{textAlign:'center', background:'#00FF00', minWidth:2000}}>

        <div style={{position:'fixed',bottom:0,right:0,zIndex:999999,background:'red',color:'yellow',padding:10,fontSize:32,animation:'blink 0.3s infinite'}}>🔥 HOT DEALS! 🔥</div>

        <h1 className="blink shake rainbow">WELCOME 2 MY WEBPAGE!!!!!!!!!!!1111</h1>

        <h2 style={{fontSize:40,background:'lime',color:'red',fontFamily:'Papyrus',animation:'spin 1s linear infinite'}}>NOW WITH EVEN MORE BLINK!</h2>

        <p style={{fontSize:10,color:'#999',fontFamily:'Courier New'}}>
          You are visitor: <strong style={{fontSize:48,color:'red'}}>9,999,847</strong>
        </p>
        <p style={{fontSize:8,color:'#ccc'}}>(Best viewed at 800x600 in Internet Explorer 6)</p>

        <nav style={{background:'navy',padding:20}}>
          <p style={{color:'white',fontFamily:'Papyrus',fontSize:32}}>NAVIGATE:</p>
          <a href="#" style={{color:'#000080',background:'#000080',margin:10}}>Click Here</a>
          <a href="/asdfghjkl" style={{margin:10}}>Enter</a>
          <a href="#" style={{margin:10}}>???</a>
          <a href="#" onClick={()=>alert('This does nothing')} style={{margin:10}}>GO</a>
          <a href="mailto:webmaster@geocities.com" style={{margin:10}}>E-MAIL ME!!!!</a>
          <a href="#" style={{fontSize:4,margin:10}}>Privacy Policy</a>
          <a href="#" style={{margin:10}}>CLICK HERE TO WIN</a>
        </nav>

        <h2 className="zoom-pulse">TRY TO CLICK THESE BUTTONS!!!</h2>
        <EvadingButton label="SUBMIT" />
        <EvadingButton label="DOWNLOAD" />
        <EvadingButton label="FREE PRIZE" />

        <div style={{background:'white',textAlign:'left',padding:10}}>
          <p style={{fontSize:6,lineHeight:0.7,color:'#ddd',fontFamily:'Courier New'}}>
            By visiting this site you agree to all terms. We harvest your soul and sell your data to everyone.
            This site uses cookies, tracking pixels, and possibly demons. Your IP has been logged.
            For support fill out our 47-page form in triplicate and mail to PO BOX 404, Internet, 00000.
            {Array(40).fill('READ THIS DISCLAIMER. ').join('')}
          </p>
        </div>

        <p style={{fontSize:size,fontFamily:'Comic Sans MS',color:'purple'}}>
          This text changes size every 1.5 seconds!! VERY IMPORTANT!! You MUST read it all!!!!!
        </p>


        {/* MAC MINI PROMO */}
        <div style={{margin:'40px auto',textAlign:'center',background:'#fffbe7',border:'5px dotted #ff00ff',padding:30,maxWidth:500,boxShadow:'0 0 20px magenta'}}>
          <Image src="/machome.jpg" alt="Mac mini" width={300} height={200} style={{boxShadow:'0 0 20px #0ff',borderRadius:20,marginBottom:20}} />
          <div style={{fontFamily:'Comic Sans MS, Papyrus, cursive',fontSize:36,color:'#ff00ff',textShadow:'2px 2px 0 #0ff, 4px 4px 0 #ff0'}}>
            Wanna win this?<br/>
            <span style={{fontSize:44,background:'#0ff',color:'#ff00ff',padding:'0 10px',borderRadius:10,boxShadow:'0 0 10px #ff0'}}>Try Kilo Code!</span>
          </div>
        </div>

        <div style={{display:'flex',justifyContent:'center',gap:20}}>
          {['☢️','💀','🚧','🔥','🤡'].map((e,i) => (
            <div key={i} className={i%2===0?'spin':'blink'} style={{fontSize:80}}>{e}</div>
          ))}
        </div>

        <div style={{background:'purple',padding:20,margin:20}}>
          <h2 style={{color:'lime',fontFamily:'Creepster',fontSize:48}}>SIGN MY GUESTBOOK!!!</h2>
          <input type="text" placeholder="Your name"
            style={{background:'black',color:'black',border:'3px dashed red'}} />
          <textarea placeholder="Message" style={{background:'#111',color:'#000',width:50,height:200}} />
          <br/><EvadingButton label="SUBMIT GUESTBOOK" />
        </div>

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
        <audio autoPlay loop src="https://www.soundjay.com/buttons/sounds/beep-07.mp3" style={{display:'none'}} />
      </div>
    </>
  );
}
