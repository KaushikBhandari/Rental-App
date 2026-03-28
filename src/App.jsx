import { useState, useEffect, useRef, useCallback } from "react";

/* ─── LOGO PATH ─── */
const LOGO_URL = "/src/assets/logo-s.png";
/* If using Vite, place logo-s.png in src/assets/ and it will be served correctly.
   Alternatively the file is also at: /mnt/user-data/uploads/logo-s.png during dev */

const GF = `@import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Syne:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');`;

const CSS = `
${GF}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  /* Sitara Green — premium tropical luxury */
  --g:#1A6B45;          /* forest green primary */
  --g2:#22A36C;         /* bright green */
  --g3:#5DBF96;         /* soft mint */
  --g-pale:#E6F4EE;     /* very pale green */
  --g-dark:#0F4A2E;     /* deep forest */
  --gold:#C8983A;       /* warm gold */
  --gold-l:#E8C06A;     /* light gold */
  --gold-pale:#FBF6E6;
  --navy:#071C12;       /* deep forest dark */
  --navy2:#0D2B1C;
  --navy3:#122D1F;
  --cream:#F6FBF7;      /* cool green-white */
  --sand:#EAF4EE;
  --sand2:#D4EAD9;
  --ink:#071510;
  --ink2:#122318;
  --ink3:#2A4A35;
  --muted:#5A7A65;
  --border:#C8DFD0;
  --white:#FFFFFF;
}
html{scroll-behavior:smooth;overflow-x:hidden;}
body{font-family:'DM Sans',sans-serif;background:var(--cream);color:var(--ink);overflow-x:hidden;cursor:none;}
@media(max-width:900px){body{cursor:auto;}}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:var(--sand);}
::-webkit-scrollbar-thumb{background:linear-gradient(to bottom,var(--g),var(--gold));border-radius:4px;}
button,input,select,textarea{font-family:'DM Sans',sans-serif;}
img{display:block;max-width:100%;}
a{text-decoration:none;color:inherit;}

/* ── CURSOR (desktop only) ── */
.cur{width:8px;height:8px;background:var(--g);border-radius:50%;position:fixed;pointer-events:none;z-index:99999;top:0;left:0;will-change:transform;}
.cur-ring{width:38px;height:38px;border:1.5px solid rgba(26,107,69,.4);border-radius:50%;position:fixed;pointer-events:none;z-index:99998;top:0;left:0;transition:width .28s,height .28s,border-color .28s;will-change:transform;}
.cur.hov{width:0;height:0;}
.cur-ring.hov{width:60px;height:60px;border-color:rgba(26,107,69,.18);}

/* ── LOADER ── */
.ldr{position:fixed;inset:0;background:var(--navy);z-index:99990;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:28px;transition:opacity .9s ease,visibility .9s ease;}
.ldr.out{opacity:0;visibility:hidden;}
.ldr-logo-wrap{display:flex;flex-direction:column;align-items:center;gap:16px;}
.ldr-logo-img{width:90px;height:90px;object-fit:contain;animation:spin 3s ease infinite;filter:drop-shadow(0 0 24px rgba(26,107,69,.6));}
@keyframes spin{0%,100%{transform:scale(1) rotate(0deg);}50%{transform:scale(1.06) rotate(3deg);}}
.ldr-name{font-family:'Syne',sans-serif;color:white;font-size:1.6rem;font-weight:700;letter-spacing:.08em;text-align:center;}
.ldr-name em{color:var(--gold-l);font-style:normal;}
.ldr-bar{width:200px;height:2px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden;}
.ldr-fill{height:100%;background:linear-gradient(90deg,var(--g),var(--g2),var(--gold));animation:lf 2s cubic-bezier(.4,0,.2,1) forwards;}
@keyframes lf{from{width:0}to{width:100%}}
.ldr-txt{font-size:.65rem;letter-spacing:.35em;text-transform:uppercase;color:rgba(255,255,255,.3);}

/* ── NAV ── */
.nav{
  position:fixed;top:0;left:0;right:0;z-index:1000;
  padding:14px 4vw;
  display:flex;align-items:center;justify-content:space-between;
  transition:all .4s cubic-bezier(.4,0,.2,1);
}
.nav.on{
  background:rgba(246,251,247,.97);backdrop-filter:blur(28px);
  box-shadow:0 1px 0 var(--border),0 6px 32px rgba(7,21,16,.07);
  padding:10px 4vw;
}
/* Logo brand */
.nav-brand{display:flex;align-items:center;gap:10px;cursor:pointer;flex-shrink:0;}
.nav-logo-img{
  height:48px;width:auto;object-fit:contain;
  filter:drop-shadow(0 2px 8px rgba(0,0,0,.35));
  transition:transform .35s,filter .35s;
}
.nav.on .nav-logo-img{filter:none;}
.nav-brand:hover .nav-logo-img{transform:scale(1.06);}
.nav-brand-txt{display:flex;flex-direction:column;line-height:1;}
.nav-brand-txt strong{font-family:'Syne',sans-serif;font-size:.92rem;font-weight:700;letter-spacing:.08em;color:white;transition:color .4s;}
.nav-brand-txt span{font-family:'Syne',sans-serif;font-size:.65rem;font-weight:400;letter-spacing:.18em;color:rgba(255,255,255,.6);transition:color .4s;}
.nav.on .nav-brand-txt strong{color:var(--ink);}
.nav.on .nav-brand-txt span{color:var(--muted);}
/* Desktop links */
.nav-links{display:flex;align-items:center;gap:30px;}
.nl{background:none;border:none;font-size:.78rem;font-weight:400;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.75);cursor:pointer;transition:color .25s;position:relative;padding:4px 0;}
.nl::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--gold-l);transition:width .3s;}
.nl:hover{color:var(--gold-l);}
.nl:hover::after{width:100%;}
.nav.on .nl{color:var(--muted);}
.nav.on .nl:hover{color:var(--g);}
.nav.on .nl::after{background:var(--g);}
/* Nav right */
.nav-right{display:flex;align-items:center;gap:8px;}
.nb-ghost{background:rgba(255,255,255,.1);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);color:white;padding:8px 18px;border-radius:50px;font-size:.76rem;cursor:pointer;transition:all .3s;white-space:nowrap;}
.nb-ghost:hover{background:rgba(255,255,255,.18);}
.nav.on .nb-ghost{background:var(--sand);border-color:var(--border);color:var(--ink3);}
.nav.on .nb-ghost:hover{border-color:var(--g);color:var(--g);}
.nb-cta{background:linear-gradient(135deg,var(--g),var(--g2));color:white;padding:9px 20px;border-radius:50px;font-size:.76rem;font-weight:500;border:none;cursor:pointer;transition:all .35s;box-shadow:0 4px 16px rgba(26,107,69,.35);white-space:nowrap;}
.nb-cta:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(26,107,69,.45);}
/* Hamburger */
.ham{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:6px;z-index:2;}
.hl{width:22px;height:1.5px;background:white;border-radius:2px;transition:all .32s;display:block;}
.nav.on .hl{background:var(--ink);}
.ham.x .hl:nth-child(1){transform:translateY(6.5px) rotate(45deg);}
.ham.x .hl:nth-child(2){opacity:0;width:0;}
.ham.x .hl:nth-child(3){transform:translateY(-6.5px) rotate(-45deg);}

/* ── MOBILE DRAWER ── */
.drawer{
  position:fixed;inset:0;background:var(--cream);z-index:900;
  transform:translateX(105%);transition:transform .45s cubic-bezier(.4,0,.2,1);
  display:flex;flex-direction:column;padding:0;overflow:hidden;
}
.drawer.open{transform:none;}
.drawer-inner{display:flex;flex-direction:column;height:100%;padding:80px 7vw 40px;overflow-y:auto;}
.dlink{
  font-family:'Cormorant',serif;font-size:2rem;font-weight:400;color:var(--ink);
  padding:16px 0;border-bottom:1px solid var(--border);
  background:none;border-top:none;border-left:none;border-right:none;
  cursor:pointer;text-align:left;letter-spacing:-.01em;
  display:flex;align-items:center;justify-content:space-between;
  transition:color .25s,padding-left .25s;
}
.dlink:hover{color:var(--g);padding-left:10px;}
.dlink-arr{font-size:1.2rem;opacity:.3;transition:opacity .25s,transform .25s;}
.dlink:hover .dlink-arr{opacity:.8;transform:translateX(4px);}
.d-bottom{margin-top:auto;padding-top:24px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:12px;}
.d-actions{display:flex;gap:10px;flex-wrap:wrap;}
.d-tel{display:flex;align-items:center;gap:8px;}
.d-tel p{font-size:.76rem;color:var(--muted);}
.d-tel a{font-size:.98rem;color:var(--g);font-weight:500;}

/* ── HERO — MOBILE FIRST ── */
.hero{position:relative;height:100svh;min-height:600px;overflow:hidden;display:flex;align-items:flex-end;}
.hero-media{position:absolute;inset:0;}
.hero-media video,.hfb{width:100%;height:100%;object-fit:cover;}
.hero-g1{position:absolute;inset:0;background:linear-gradient(160deg,rgba(5,20,12,.1) 0%,rgba(5,20,12,.55) 55%,rgba(5,20,12,.9) 100%);}
.hero-g2{position:absolute;inset:0;background:linear-gradient(to right,rgba(5,20,12,.65) 0%,transparent 60%);}
.hero-body{position:relative;z-index:2;padding:0 5vw 44px;width:100%;  transform: translateY(-120px);}
.h-guests{color:white;}
/* Hero chip */
.hero-chip{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.15);padding:7px 16px;border-radius:50px;margin-bottom:16px;animation:fup .9s ease both;}
.hdot{width:6px;height:6px;background:var(--gold-l);border-radius:50%;animation:blink 2s ease infinite;flex-shrink:0;}
@keyframes blink{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.7);}}
.hero-chip span{font-size:.64rem;letter-spacing:.24em;text-transform:uppercase;color:rgba(255,255,255,.85);}

/* Hero H1 — clamp for all screens */
.hero-h1{
  font-family:'Cormorant',serif;
  font-size:clamp(2.6rem,10vw,7.5rem);
  font-weight:300;line-height:.95;color:white;letter-spacing:-.025em;
  margin-bottom:16px;animation:fup .9s ease .1s both;
}
.hero-h1 strong{font-weight:500;display:block;}
.hero-h1 em{font-style:italic;color:rgba(255,255,255,.72);}

/* Hero sub */
.hero-sub{
  font-size:clamp(.82rem,2.2vw,.98rem);color:rgba(255,255,255,.62);
  line-height:1.85;max-width:420px;font-weight:300;
  animation:fup .9s ease .2s both;
}

/* Hero buttons — stack on mobile */
.hero-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;animation:fup .9s ease .3s both;}
.btn-ap{
  background:linear-gradient(135deg,var(--g),var(--g2));color:white;
  padding:13px 28px;border-radius:50px;font-size:.84rem;font-weight:500;
  border:none;cursor:pointer;transition:all .35s;
  display:inline-flex;align-items:center;gap:9px;
  box-shadow:0 8px 28px rgba(26,107,69,.45);letter-spacing:.03em;
}
.btn-ap:hover{transform:translateY(-3px);box-shadow:0 18px 44px rgba(26,107,69,.55);}
.btn-ap svg{transition:transform .3s;flex-shrink:0;}
.btn-ap:hover svg{transform:translateX(5px);}
.btn-ag{
  background:rgba(255,255,255,.08);backdrop-filter:blur(10px);color:white;
  padding:12px 24px;border-radius:50px;font-size:.84rem;
  border:1.5px solid rgba(255,255,255,.28);cursor:pointer;transition:all .3s;
}
.btn-ag:hover{border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.14);}

/* Hero trust badge — hidden on small mobile */
.hero-trust-wrap{animation:fup .9s ease .38s both;}
.hero-trust{
  display:flex;align-items:center;gap:12px;
  background:rgba(255,255,255,.08);backdrop-filter:blur(18px);
  border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:14px 18px;
}
.t-avs{display:flex;}
.t-av{
  width:32px;height:32px;border-radius:50%;border:2px solid rgba(255,255,255,.5);
  background:linear-gradient(135deg,var(--g),var(--gold));
  display:flex;align-items:center;justify-content:center;
  font-family:'Cormorant',serif;font-size:.9rem;color:white;
  margin-left:-9px;flex-shrink:0;
}
.t-av:first-child{margin-left:0;}
.t-stars{color:var(--gold-l);font-size:.78rem;letter-spacing:2px;margin-bottom:3px;}
.t-info p:first-child{font-size:.8rem;font-weight:500;color:white;margin-bottom:1px;}
.t-info p:last-child{font-size:.68rem;color:rgba(255,255,255,.5);}

/* Hero row — stack on mobile */
.hero-row{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap;}

/* Scroll indicator */
.hero-scroll{position:absolute;bottom:24px;right:5vw;z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;animation:fup .9s ease .5s both;}
.hs-line{width:1px;height:44px;overflow:hidden;position:relative;}
.hs-line::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,var(--gold-l),transparent);animation:sc 2s ease infinite;}
@keyframes sc{0%{transform:translateY(-100%);}100%{transform:translateY(200%);}}
.hs-txt{font-size:.58rem;letter-spacing:.28em;text-transform:uppercase;color:rgba(255,255,255,.38);writing-mode:vertical-rl;}
@keyframes fup{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}

/* ── SEARCH — MOBILE FIRST ── */
.srch-wrap{padding:0 4vw;margin-top:-48px;position:relative;z-index:10;}
.srch-box{background:white;border-radius:20px;box-shadow:0 28px 72px rgba(5,20,12,.14),0 0 0 1px var(--border);overflow:hidden;}
.stabs{display:flex;padding:0 4px;border-bottom:1px solid var(--border);overflow-x:auto;scrollbar-width:none;}
.stabs::-webkit-scrollbar{display:none;}
.stab{background:none;border:none;padding:13px 18px;font-size:.73rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);cursor:pointer;border-bottom:2.5px solid transparent;transition:all .25s;font-weight:500;white-space:nowrap;flex-shrink:0;}
.stab.on{color:var(--g);border-bottom-color:var(--g);}
.srch-fields{display:flex;align-items:stretch;}
.sf{flex:1;padding:13px 16px;border-right:1px solid var(--border);min-width:0;}
.sf:last-of-type{border-right:none;}
.sf-lbl{font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;color:var(--g);font-weight:600;margin-bottom:5px;}
.sf input,.sf select{width:100%;background:none;border:none;color:var(--ink);font-size:.88rem;outline:none;cursor:pointer;min-width:0;}
.sf input::placeholder{color:var(--muted);}
.sf select option{background:white;}
.s-go{background:linear-gradient(135deg,var(--g),var(--g2));color:white;border:none;padding:18px 24px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;font-size:.82rem;font-weight:500;transition:all .3s;letter-spacing:.04em;white-space:nowrap;flex-shrink:0;}
.s-go:hover{background:linear-gradient(135deg,var(--g-dark),var(--g));}
/* Mobile search stacking */
@media(max-width:680px){
  .srch-fields{flex-direction:column;}
  .sf{border-right:none;border-bottom:1px solid var(--border);}
  .sf:last-of-type{border-bottom:none;}
  .s-go{border-radius:0 0 20px 20px;padding:15px;}
}

/* ── MARQUEE ── */
.mq-wrap{background:linear-gradient(135deg,#071C12,#0D2B1C);padding:14px 0;overflow:hidden;margin-top:56px;border-top:1px solid rgba(26,107,69,.2);border-bottom:1px solid rgba(26,107,69,.2);}
.mq-track{display:flex;gap:0;animation:mq 32s linear infinite;width:max-content;}
.mq-track:hover{animation-play-state:paused;}
.mi{display:flex;align-items:center;gap:10px;padding:0 32px;color:rgba(255,255,255,.42);font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;}
.mi-dot{width:5px;height:5px;background:var(--gold-l);border-radius:50%;flex-shrink:0;box-shadow:0 0 6px rgba(232,192,106,.4);}
@keyframes mq{from{transform:translateX(0);}to{transform:translateX(-50%);}}

/* ── STATS — mobile 2-col ── */
.stats-sec{padding:64px 4vw;}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--border);border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(5,20,12,.07);}
@media(max-width:640px){.stats-grid{grid-template-columns:1fr 1fr;}}
.scard{background:white;padding:34px 16px;text-align:center;transition:background .3s;position:relative;overflow:hidden;}
.scard::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--g),var(--g2),var(--gold));transform:scaleX(0);transform-origin:left;transition:transform .42s ease;}
.scard:hover{background:var(--sand);}
.scard:hover::after{transform:scaleX(1);}
.sn{font-family:'Cormorant',serif;font-size:3.2rem;font-weight:300;color:var(--g);line-height:1;}
.ss{font-size:2rem;color:var(--gold);}
.sl{font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-top:8px;font-weight:500;}
.si{font-size:1rem;margin-bottom:6px;opacity:.55;}

/* ── SECTION COMMONS ── */
.sec{padding:80px 4vw;}
@media(max-width:680px){.sec{padding:60px 4vw;}}
.ey{display:flex;align-items:center;gap:12px;margin-bottom:12px;}
.ey-bar{width:26px;height:2px;background:var(--g);border-radius:2px;}
.ey-txt{font-size:.64rem;letter-spacing:.32em;text-transform:uppercase;color:var(--g);font-weight:600;}
.sh2{font-family:'Cormorant',serif;font-size:clamp(1.9rem,4.5vw,3.2rem);font-weight:300;line-height:1.1;color:var(--ink);letter-spacing:-.02em;}
.sh2 em{font-style:italic;color:var(--g);}
.sh2 strong{font-weight:500;}
.sp{color:var(--muted);font-size:.92rem;line-height:1.9;max-width:500px;margin-top:12px;font-weight:300;}
.shdr{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:44px;flex-wrap:wrap;gap:16px;}
.btn-ol{background:transparent;color:var(--g);border:1.5px solid var(--g);padding:10px 24px;border-radius:50px;font-size:.78rem;font-weight:500;cursor:pointer;transition:all .3s;letter-spacing:.03em;}
.btn-ol:hover{background:var(--g);color:white;}
.btn-sl{background:linear-gradient(135deg,var(--g),var(--g2));color:white;border:none;padding:12px 28px;border-radius:50px;font-size:.82rem;font-weight:500;cursor:pointer;transition:all .35s;box-shadow:0 4px 18px rgba(26,107,69,.28);letter-spacing:.03em;}
.btn-sl:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(26,107,69,.4);}

/* ── REVEAL ── */
.rv{opacity:0;transform:translateY(36px);transition:opacity .75s cubic-bezier(.4,0,.2,1),transform .75s cubic-bezier(.4,0,.2,1);}
.rv.in{opacity:1;transform:none;}
.rv-l{opacity:0;transform:translateX(-40px);transition:opacity .75s ease,transform .75s ease;}
.rv-l.in{opacity:1;transform:none;}
.rv-r{opacity:0;transform:translateX(40px);transition:opacity .75s ease,transform .75s ease;}
.rv-r.in{opacity:1;transform:none;}
[data-d="1"]{transition-delay:.08s;}[data-d="2"]{transition-delay:.16s;}[data-d="3"]{transition-delay:.24s;}[data-d="4"]{transition-delay:.32s;}

/* ── VILLA CARDS ── */
.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px;}
@media(max-width:580px){.vgrid{grid-template-columns:1fr;gap:18px;}}
.vc{background:white;border-radius:20px;overflow:hidden;border:1px solid var(--border);transition:all .45s cubic-bezier(.4,0,.2,1);cursor:pointer;position:relative;}
.vc:hover{transform:translateY(-10px);box-shadow:0 36px 72px rgba(5,20,12,.14),0 0 0 1px rgba(26,107,69,.1);}
.vc-img{height:240px;overflow:hidden;position:relative;}
@media(max-width:580px){.vc-img{height:220px;}}
.vc-img img{width:100%;height:100%;object-fit:cover;transition:transform .65s cubic-bezier(.4,0,.2,1);}
.vc:hover .vc-img img{transform:scale(1.09);}
.vc-over{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,20,12,.6) 0%,transparent 55%);opacity:0;transition:opacity .4s;}
.vc:hover .vc-over{opacity:1;}
.vc-badge{position:absolute;top:14px;left:14px;padding:4px 13px;border-radius:50px;font-size:.63rem;letter-spacing:.14em;text-transform:uppercase;font-weight:600;}
.vc-badge.rent{background:var(--g);color:white;}
.vc-badge.new{background:linear-gradient(135deg,#E85D26,#F09254);color:white;}
.vc-pf{position:absolute;bottom:14px;left:14px;background:white;border-radius:50px;padding:5px 14px;font-family:'Cormorant',serif;font-size:.98rem;color:var(--g);font-weight:500;opacity:0;transform:translateY(6px);transition:all .35s;box-shadow:0 4px 14px rgba(0,0,0,.18);}
.vc:hover .vc-pf{opacity:1;transform:none;}
.vc-fav{position:absolute;top:12px;right:12px;width:34px;height:34px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border:none;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.88rem;transition:all .3s;}
.vc-fav:hover,.vc-fav.on{background:#ff4560;color:white;}
.vc-body{padding:20px 20px 22px;}
.vc-loc{font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--g);margin-bottom:6px;display:flex;align-items:center;gap:4px;font-weight:500;}
.vc-name{font-family:'Cormorant',serif;font-size:1.38rem;font-weight:400;color:var(--ink);margin-bottom:12px;line-height:1.2;letter-spacing:-.01em;}
.vc-feats{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:14px;}
.vc-feat{font-size:.76rem;color:var(--muted);display:flex;align-items:center;gap:4px;}
.vc-sep{height:1px;background:var(--border);margin-bottom:14px;}
.vc-foot{display:flex;align-items:center;justify-content:space-between;}
.vc-price{font-family:'Cormorant',serif;font-size:1.25rem;color:var(--ink);font-weight:400;}
.vc-price small{font-family:'DM Sans';font-size:.68rem;color:var(--muted);font-weight:300;}
.vc-cta{background:var(--g-pale);color:var(--g);padding:8px 17px;border-radius:50px;border:none;font-size:.75rem;font-weight:500;cursor:pointer;transition:all .3s;}
.vc:hover .vc-cta{background:var(--g);color:white;}

/* ── FILTER CHIPS ── */
.fchips{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:34px;}
.fchip{background:white;border:1.5px solid var(--border);color:var(--muted);padding:8px 18px;border-radius:50px;font-size:.76rem;cursor:pointer;transition:all .28s;}
.fchip.on,.fchip:hover{background:var(--g);color:white;border-color:var(--g);}

/* ── VIDEO SECTION — FULLY RESPONSIVE ── */
.vid-sec{position:relative;overflow:hidden;}
@media(min-width:769px){
  .vid-sec{margin:0 4vw 80px;border-radius:26px;height:560px;}
  .vid-inner{position:absolute;inset:0;}
  .vid-media-wrap{position:absolute;inset:0;}
  .vid-media-wrap video,.vpost{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .vid-overlay-desktop{position:absolute;inset:0;background:linear-gradient(135deg,rgba(5,20,12,.76) 0%,rgba(26,107,69,.38) 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:48px;transition:opacity .55s;}
  .vid-overlay-desktop.hide{opacity:0;pointer-events:none;}
  .vid-text-mob{display:none;}
  .play-wrap-mob{display:none;}
}
@media(max-width:768px){
  .vid-sec{margin:0 0 60px;border-radius:0;}
  .vid-inner{position:relative;}
  .vid-media-wrap{position:relative;height:56vw;min-height:240px;max-height:380px;overflow:hidden;}
  .vid-media-wrap video,.vpost{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .vid-overlay-desktop{display:none;}
  .vid-text-mob{background:linear-gradient(135deg,#071C12,#0D2B1C);padding:32px 5vw 40px;text-align:left;}
  .vid-text-mob .vid-h2{font-size:clamp(1.7rem,6vw,2.5rem);text-align:left;}
  .vid-text-mob .vid-p{text-align:left;max-width:100%;}
  .vid-chips{justify-content:flex-start !important;}
  .play-wrap-mob{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(5,20,12,.35);}
}
.play-ring-outer{position:relative;display:inline-flex;align-items:center;justify-content:center;margin-bottom:28px;}
@media(max-width:768px){.play-ring-outer{margin-bottom:0;}}
.pr-pulse{position:absolute;inset:-16px;border:1px solid rgba(255,255,255,.2);border-radius:50%;animation:pp 2.3s ease infinite;}
.pr-pulse2{position:absolute;inset:-28px;border:1px solid rgba(255,255,255,.1);border-radius:50%;animation:pp 2.3s ease .65s infinite;}
@keyframes pp{0%{transform:scale(.85);opacity:.8;}100%{transform:scale(1.2);opacity:0;}}
.play-btn{width:76px;height:76px;background:rgba(255,255,255,.95);border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.4rem;transition:all .35s;box-shadow:0 16px 48px rgba(0,0,0,.28);position:relative;}
.play-btn:hover{transform:scale(1.1);background:white;}
@media(max-width:768px){.play-btn{width:60px;height:60px;font-size:1.2rem;}}
.vid-h2{font-family:'Cormorant',serif;font-size:clamp(2rem,4.5vw,3.6rem);color:white;font-weight:300;letter-spacing:-.02em;margin-bottom:12px;}
.vid-h2 em{font-style:italic;}
.vid-p{color:rgba(255,255,255,.68);font-size:.92rem;line-height:1.85;max-width:520px;font-weight:300;}
.vid-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px;justify-content:center;}
.vid-chip{background:rgba(255,255,255,.1);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);color:rgba(255,255,255,.82);font-size:.7rem;padding:6px 14px;border-radius:50px;letter-spacing:.06em;}
.vid-pause-btn{position:absolute;top:16px;right:16px;background:rgba(255,255,255,.9);backdrop-filter:blur(8px);border:none;border-radius:50%;width:40px;height:40px;font-size:.9rem;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:5;transition:all .25s;}
.vid-pause-btn:hover{background:white;transform:scale(1.08);}

/* ── WHY US ── */
.why-grid{display:grid;grid-template-columns:1fr 1fr;border-radius:22px;overflow:hidden;box-shadow:0 16px 56px rgba(5,20,12,.1);}
@media(max-width:900px){.why-grid{grid-template-columns:1fr;}}
.why-img{position:relative;overflow:hidden;}
.why-img img{width:100%;height:100%;object-fit:cover;min-height:560px;transition:transform .8s ease;}
@media(max-width:900px){.why-img img{min-height:300px;}}
.why-grid:hover .why-img img{transform:scale(1.04);}
.why-img-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,20,12,.72),transparent 52%);}
.why-floats{position:absolute;bottom:22px;left:22px;right:22px;display:flex;gap:10px;}
.wfc{background:white;border-radius:12px;padding:14px 16px;flex:1;box-shadow:0 8px 28px rgba(0,0,0,.14);}
.wfn{font-family:'Cormorant',serif;font-size:1.8rem;color:var(--g);line-height:1;}
.wfl{font-size:.68rem;color:var(--muted);margin-top:2px;}
.why-content{background:var(--sand);padding:56px 44px;display:flex;flex-direction:column;justify-content:center;}
@media(max-width:680px){.why-content{padding:36px 24px;}}
.why-pts{margin-top:28px;}
.wpt{display:flex;gap:16px;padding:20px 0;border-bottom:1px solid var(--border);transition:padding-left .3s;}
.wpt:last-child{border-bottom:none;}
.wpt:hover{padding-left:8px;}
.wpt-ic{width:42px;height:42px;background:white;border-radius:11px;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1.05rem;flex-shrink:0;transition:all .3s;}
.wpt:hover .wpt-ic{background:var(--g-pale);border-color:rgba(26,107,69,.25);}
.wpt-t h4{font-size:.88rem;font-weight:500;color:var(--ink);margin-bottom:2px;}
.wpt-t p{font-size:.8rem;color:var(--muted);line-height:1.75;}

/* ── AMENITIES ── */
.amen-dark{background:linear-gradient(160deg,#060E08,#0A1A0E 60%,#07140A 100%);position:relative;overflow:hidden;}
.amen-dark::before{content:'';position:absolute;top:-15%;right:-5%;width:450px;height:450px;background:radial-gradient(circle,rgba(26,107,69,.22),transparent 65%);}
.amen-dark::after{content:'';position:absolute;bottom:-15%;left:8%;width:380px;height:380px;background:radial-gradient(circle,rgba(200,152,58,.1),transparent 65%);}
.amen-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:12px;margin-top:44px;}
@media(max-width:480px){.amen-grid{grid-template-columns:1fr 1fr;}}
.amc{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:26px 12px;text-align:center;transition:all .38s;position:relative;overflow:hidden;}
.amc::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(26,107,69,.18),rgba(200,152,58,.08));opacity:0;transition:opacity .35s;}
.amc:hover{border-color:rgba(26,107,69,.3);transform:translateY(-4px);}
.amc:hover::before{opacity:1;}
.am-ico{font-size:1.8rem;margin-bottom:12px;display:block;}
.am-nm{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.48);transition:color .3s;font-weight:400;}
.amc:hover .am-nm{color:rgba(255,255,255,.85);}

/* ── GALLERY ── */
.gal-grid{display:grid;grid-template-columns:2.1fr 1fr 1fr;grid-template-rows:260px 260px;gap:12px;border-radius:22px;overflow:hidden;}
@media(max-width:900px){
  .gal-grid{grid-template-columns:1fr 1fr;grid-template-rows:auto;}
  .gi:first-child{grid-column:span 2;height:240px;grid-row:span 1;}
  .gi:nth-child(4){grid-column:span 2;height:190px;}
  .gi{height:170px;}
}
@media(max-width:480px){
  .gal-grid{grid-template-columns:1fr 1fr;gap:8px;}
  .gi:first-child{height:200px;}
  .gi{height:150px;}
}
.gi{overflow:hidden;position:relative;cursor:zoom-in;}
.gi:first-child{grid-row:span 2;}
.gi:nth-child(4){grid-column:span 2;}
.gi img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.4,0,.2,1);}
.gi:hover img{transform:scale(1.09);}
.gi::after{content:'';position:absolute;inset:0;background:rgba(5,20,12,0);transition:background .35s;}
.gi:hover::after{background:rgba(5,20,12,.14);}
.gi-plus{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s;}
.gi:hover .gi-plus{opacity:1;}
.gi-plus-btn{width:46px;height:46px;background:rgba(255,255,255,.92);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;backdrop-filter:blur(8px);}

/* ── TESTIMONIALS ── */
.test-dark{background:linear-gradient(160deg,#050C07,#091428,#0C1810);}
.test-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:44px;}
@media(max-width:900px){.test-grid{grid-template-columns:1fr;gap:14px;}}
.tc{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:28px;transition:all .38s;position:relative;overflow:hidden;}
.tc::before{content:'';position:absolute;top:0;left:0;right:0;height:2.5px;background:linear-gradient(90deg,var(--g2),var(--g),var(--gold-l));transform:scaleX(0);transform-origin:left;transition:transform .42s ease;}
.tc:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12);transform:translateY(-4px);}
.tc:hover::before{transform:scaleX(1);}
.tc-q{font-size:3.2rem;color:var(--g2);line-height:.7;font-family:'Cormorant',serif;margin-bottom:6px;opacity:.5;}
.tc-stars{color:var(--gold-l);font-size:.84rem;letter-spacing:3px;margin-bottom:10px;}
.tc-txt{font-family:'Cormorant',serif;font-size:1.02rem;font-style:italic;color:rgba(255,255,255,.75);line-height:1.9;margin-bottom:18px;}
.tc-auth{display:flex;align-items:center;gap:11px;}
.tc-av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));display:flex;align-items:center;justify-content:center;font-family:'Cormorant',serif;font-size:1.05rem;color:white;flex-shrink:0;}
.tc-name{font-size:.86rem;font-weight:500;color:white;}
.tc-loc{font-size:.7rem;color:rgba(255,255,255,.36);}

/* ── CTA ── */
.cta-sec{padding:80px 4vw;}
.cta-card{background:linear-gradient(135deg,#060E08 0%,#0D2218 50%,#0A3020 100%);border-radius:26px;padding:72px 56px;display:flex;align-items:center;justify-content:space-between;gap:40px;flex-wrap:wrap;position:relative;overflow:hidden;}
.cta-card::before{content:'';position:absolute;top:-80px;right:-60px;width:420px;height:420px;background:radial-gradient(circle,rgba(26,107,69,.3),transparent 65%);}
.cta-card::after{content:'';position:absolute;bottom:-60px;left:25%;width:320px;height:320px;background:radial-gradient(circle,rgba(200,152,58,.12),transparent 65%);}
@media(max-width:768px){.cta-card{padding:40px 28px;flex-direction:column;}}
.cta-l{position:relative;z-index:1;}
.cta-l h2{font-family:'Cormorant',serif;font-size:clamp(1.9rem,4vw,3.2rem);color:white;font-weight:300;letter-spacing:-.02em;line-height:1.12;margin-bottom:12px;}
.cta-l h2 em{font-style:italic;color:rgba(255,255,255,.65);}
.cta-l p{color:rgba(255,255,255,.5);font-size:.9rem;line-height:1.85;max-width:460px;font-weight:300;}
.cta-r{display:flex;gap:12px;flex-wrap:wrap;position:relative;z-index:1;}
.btn-ctaw{background:white;color:var(--g);padding:13px 28px;border-radius:50px;font-size:.85rem;font-weight:600;border:none;cursor:pointer;transition:all .35s;}
.btn-ctaw:hover{background:var(--gold-pale);transform:translateY(-2px);}
.btn-ctag{background:rgba(255,255,255,.07);color:white;padding:12px 26px;border-radius:50px;border:1.5px solid rgba(255,255,255,.22);font-size:.85rem;cursor:pointer;transition:all .3s;}
.btn-ctag:hover{border-color:white;background:rgba(255,255,255,.12);}

/* ── CONTACT ── */
.contact-bg{background:var(--sand);}
.contact-layout{display:grid;grid-template-columns:1fr 1.4fr;gap:52px;align-items:start;}
@media(max-width:900px){.contact-layout{grid-template-columns:1fr;gap:32px;}}
.cinfo-row{display:flex;gap:14px;padding:18px 0;border-bottom:1px solid var(--border);}
.cinfo-row:first-child{padding-top:0;}
.cinfo-ico{width:44px;height:44px;background:var(--g-pale);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.05rem;flex-shrink:0;border:1px solid rgba(26,107,69,.12);}
.ci-lbl{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--g);font-weight:600;margin-bottom:3px;}
.ci-val{font-size:.85rem;color:var(--muted);line-height:1.65;}
.ci-val a{color:var(--muted);transition:color .25s;}
.ci-val a:hover{color:var(--g);}
.cinfo-img{margin-top:20px;border-radius:16px;overflow:hidden;height:190px;}
.cinfo-img img{width:100%;height:100%;object-fit:cover;transition:transform .5s;}
.cinfo-img:hover img{transform:scale(1.05);}
.cform{background:white;border-radius:22px;padding:36px;box-shadow:0 14px 50px rgba(5,20,12,.08);border:1px solid var(--border);}
@media(max-width:480px){.cform{padding:24px 18px;}}
.cf-hd{font-family:'Cormorant',serif;font-size:1.7rem;color:var(--ink);font-weight:400;margin-bottom:4px;}
.cf-sub{font-size:.82rem;color:var(--muted);margin-bottom:24px;font-weight:300;}
.fg{margin-bottom:14px;}
.fg label{display:block;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--g);font-weight:600;margin-bottom:6px;}
.fg input,.fg textarea,.fg select{width:100%;background:var(--sand);border:1.5px solid transparent;color:var(--ink);padding:12px 14px;border-radius:11px;font-size:.88rem;outline:none;transition:all .25s;resize:none;}
.fg input:focus,.fg textarea:focus,.fg select:focus{border-color:var(--g);background:white;box-shadow:0 0 0 3px rgba(26,107,69,.09);}
.fg input::placeholder{color:var(--muted);}
.fg-r{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
@media(max-width:480px){.fg-r{grid-template-columns:1fr;}}

/* ── FOOTER ── */
footer{background:linear-gradient(160deg,#060E08,#0A1A0E);color:white;padding:68px 4vw 28px;border-top:1px solid rgba(26,107,69,.18);}
.ft{display:grid;grid-template-columns:1.8fr 1fr 1fr 1fr;gap:48px;margin-bottom:52px;}
@media(max-width:900px){.ft{grid-template-columns:1fr 1fr;gap:32px;}}
@media(max-width:480px){.ft{grid-template-columns:1fr;gap:28px;}}
.fb-lg{display:flex;align-items:center;gap:10px;margin-bottom:14px;}
.fb-logo-img{height:44px;width:auto;object-fit:contain;filter:brightness(0) invert(1);opacity:.85;}
.fb-brand-txt strong{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;color:white;letter-spacing:.06em;display:block;}
.fb-brand-txt span{font-size:.65rem;letter-spacing:.15em;color:rgba(255,255,255,.4);font-weight:300;}
.fb-desc{font-size:.82rem;color:rgba(255,255,255,.38);line-height:1.88;max-width:260px;font-weight:300;}
.fb-soc{display:flex;gap:9px;margin-top:18px;}
.fsoc{width:34px;height:34px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:50%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.45);font-size:.78rem;transition:all .28s;cursor:pointer;}
.fsoc:hover{background:var(--g);border-color:var(--g);color:white;}
.fc h4{font-size:.62rem;letter-spacing:.26em;text-transform:uppercase;color:rgba(255,255,255,.28);margin-bottom:18px;font-weight:500;}
.fc ul{list-style:none;display:flex;flex-direction:column;gap:10px;}
.fc a{color:rgba(255,255,255,.48);font-size:.82rem;transition:color .25s;display:flex;align-items:center;gap:7px;}
.fc a:hover{color:var(--gold-l);}
.fc a::before{content:'';width:12px;height:1px;background:rgba(255,255,255,.18);transition:all .28s;flex-shrink:0;}
.fc a:hover::before{width:18px;background:var(--gold);}
.fb{border-top:1px solid rgba(255,255,255,.07);padding-top:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;}
.fb p{font-size:.74rem;color:rgba(255,255,255,.24);}
.fb em{color:var(--gold-l);font-style:normal;}

/* ── MODALS ── */
.mov{position:fixed;inset:0;background:rgba(4,12,8,.85);backdrop-filter:blur(12px);z-index:8000;display:flex;align-items:center;justify-content:center;padding:16px;animation:fin .28s ease;}
@keyframes fin{from{opacity:0}to{opacity:1}}
.modal{background:white;border-radius:24px;width:100%;overflow:hidden;animation:mup .32s cubic-bezier(.4,0,.2,1);max-height:95vh;overflow-y:auto;}
@keyframes mup{from{transform:translateY(44px) scale(.97);opacity:0}to{transform:none;opacity:1}}
.mclose{position:absolute;top:14px;right:14px;width:32px;height:32px;background:var(--sand);border:1px solid var(--border);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.9rem;transition:all .25s;color:var(--muted);}
.mclose:hover{background:var(--g);border-color:var(--g);color:white;}
.auth-mod{max-width:420px;}
.auth-hd{padding:26px 30px 18px;border-bottom:1px solid var(--border);position:relative;}
.auth-hd h2{font-family:'Cormorant',serif;font-size:1.7rem;font-weight:400;color:var(--ink);margin-bottom:3px;}
.auth-hd p{font-size:.78rem;color:var(--muted);}
.auth-bd{padding:22px 30px;}
@media(max-width:480px){.auth-hd{padding:20px 20px 16px;}.auth-bd{padding:18px 20px;}}
.atabs{display:flex;background:var(--sand);border-radius:50px;padding:3px;margin-bottom:20px;}
.atab{flex:1;padding:9px;border-radius:50px;border:none;font-size:.77rem;cursor:pointer;transition:all .28s;background:transparent;color:var(--muted);font-weight:400;}
.atab.on{background:var(--g);color:white;font-weight:500;}
.hint{font-size:.73rem;color:var(--muted);text-align:center;margin-top:12px;}

/* ── VILLA DETAIL MODAL ── */
.vd-mod{max-width:860px;}
.vd-top{height:300px;position:relative;overflow:hidden;}
@media(max-width:580px){.vd-top{height:210px;}}
.vd-top img{width:100%;height:100%;object-fit:cover;}
.vd-top-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,20,12,.78),rgba(5,20,12,.15) 55%,transparent);}
.vd-ti{position:absolute;bottom:18px;left:22px;right:22px;}
.vd-ti h2{font-family:'Cormorant',serif;font-size:1.9rem;font-weight:300;color:white;line-height:1.1;letter-spacing:-.02em;}
@media(max-width:480px){.vd-ti h2{font-size:1.4rem;}}
.vd-body{display:grid;grid-template-columns:1.3fr 1fr;}
@media(max-width:680px){.vd-body{grid-template-columns:1fr;}}
.vd-left{padding:24px 22px;}
.vd-right{padding:22px;background:var(--sand);border-left:1px solid var(--border);}
@media(max-width:680px){.vd-right{border-left:none;border-top:1px solid var(--border);}}
.vd-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;}
.vdt{background:var(--g-pale);border:1px solid rgba(26,107,69,.15);color:var(--g);font-size:.7rem;padding:4px 11px;border-radius:50px;}
.pbox{background:white;border-radius:14px;border:1px solid var(--border);padding:20px;box-shadow:0 4px 16px rgba(5,20,12,.05);}

/* ── ADMIN ── */
.adm{position:fixed;inset:0;background:var(--sand);z-index:7000;overflow-y:auto;animation:fin .3s ease;}
.adm-nav{background:white;border-bottom:1px solid var(--border);padding:14px 24px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:5;flex-wrap:wrap;gap:10px;}
.adm-nav h1{font-family:'Cormorant',serif;font-size:1.45rem;color:var(--g);font-weight:400;}
.adm-body{padding:24px;max-width:1240px;margin:0 auto;}
@media(max-width:580px){.adm-body{padding:14px;}}
.adm-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:28px;}
@media(max-width:680px){.adm-kpis{grid-template-columns:1fr 1fr;}}
.akpi{background:white;border:1px solid var(--border);border-radius:14px;padding:20px;text-align:center;transition:all .32s;border-bottom:3px solid transparent;}
.akpi:hover{border-bottom-color:var(--g);transform:translateY(-2px);box-shadow:0 8px 28px rgba(5,20,12,.08);}
.akn{font-family:'Cormorant',serif;font-size:2.5rem;color:var(--g);line-height:1;}
.akl{font-size:.64rem;color:var(--muted);text-transform:uppercase;letter-spacing:.16em;margin-top:4px;}
.adm-pan{background:white;border:1px solid var(--border);border-radius:16px;padding:26px;margin-bottom:22px;}
.adm-pt{font-family:'Cormorant',serif;font-size:1.3rem;color:var(--ink);font-weight:400;margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--border);}
.adm-r{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
@media(max-width:580px){.adm-r{grid-template-columns:1fr;}}
.ai{width:100%;background:var(--sand);border:1.5px solid transparent;color:var(--ink);padding:11px 14px;border-radius:10px;font-size:.86rem;outline:none;transition:all .25s;resize:none;}
.ai:focus{border-color:var(--g);background:white;box-shadow:0 0 0 3px rgba(26,107,69,.08);}
table{width:100%;border-collapse:collapse;background:white;border-radius:14px;overflow:hidden;border:1px solid var(--border);}
thead tr{background:var(--sand);}
th{padding:11px 14px;text-align:left;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--g);font-weight:600;}
td{padding:12px 14px;border-bottom:1px solid var(--border);font-size:.82rem;color:var(--ink3);vertical-align:middle;}
tr:last-child td{border-bottom:none;}
tr:hover td{background:var(--sand);}
.timg{width:56px;height:40px;object-fit:cover;border-radius:8px;display:block;}
.abt{padding:5px 12px;border-radius:7px;font-size:.7rem;cursor:pointer;border:none;transition:all .22s;margin-right:4px;}
.ab-e{background:rgba(26,107,69,.1);color:var(--g);border:1px solid rgba(26,107,69,.2);}
.ab-e:hover{background:var(--g);color:white;}
.ab-d{background:rgba(220,50,50,.08);color:#dc3545;border:1px solid rgba(220,50,50,.18);}
.ab-d:hover{background:#dc3545;color:white;}
.npill{background:rgba(232,93,38,.12);color:#E85D26;border:1px solid rgba(232,93,38,.25);font-size:.62rem;padding:2px 8px;border-radius:50px;}

/* ── FLOAT BUTTONS ── */
.floats{position:fixed;bottom:24px;right:24px;z-index:500;display:flex;flex-direction:column;gap:10px;align-items:flex-end;}
.fw{width:52px;height:52px;background:#25D366;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.45rem;box-shadow:0 8px 24px rgba(37,211,102,.4);transition:transform .28s;border:2px solid rgba(255,255,255,.2);}
.fw:hover{transform:scale(1.12);}
.fp{width:46px;height:46px;background:var(--g);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.05rem;box-shadow:0 8px 22px rgba(26,107,69,.38);transition:transform .28s;}
.fp:hover{transform:scale(1.12);}

/* ── TOAST ── */
.toast{position:fixed;bottom:88px;right:24px;background:var(--navy);color:white;padding:11px 20px;border-radius:50px;font-size:.8rem;z-index:9999;transform:translateY(70px) scale(.94);opacity:0;transition:all .4s cubic-bezier(.4,0,.2,1);border-left:3px solid var(--g);box-shadow:0 12px 36px rgba(0,0,0,.25);pointer-events:none;max-width:260px;}
.toast.on{transform:none;opacity:1;}

/* ── RESPONSIVE HELPERS ── */
@media(max-width:900px){
  .nav-links,.nav-right{display:none!important;}
  .ham{display:flex!important;}
  .hero-trust-wrap{display:none;}
  .hero-scroll{display:none;}
}
@media(min-width:901px){
  .ham{display:none!important;}
  .drawer{display:none!important;}
}
`;

/* ─── VILLA DATA ─── */
const VILLAS = [
  {id:1,name:"Villa Aarvi",location:"Anjuna",beds:"5 BHK",baths:5,guests:10,price:"₹35,000",img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",desc:"A breathtaking 5BHK retreat in Anjuna with an infinity pool, lush tropical garden, and contemporary Goan architecture. Perfect for large celebrations and family getaways.",amenities:["Private Pool","Garden","WiFi","Chef","Parking","Security","AC","BBQ"],status:"For Rent",isNew:false,date:"2026-01-15"},
  {id:2,name:"Villa Lah-sa",location:"Vagator",beds:"5 BHK",baths:5,guests:10,price:"₹38,000",img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",desc:"Elevated above Vagator with sweeping valley views, Villa Lah-sa blends Portuguese heritage with modern luxury in a spectacular coastal setting.",amenities:["Pool","Sea View","WiFi","Garden","Chef","Security","Terrace"],status:"For Rent",isNew:false,date:"2026-01-18"},
  {id:3,name:"Villa Swan",location:"Calangute",beds:"5 BHK",baths:5,guests:10,price:"₹32,000",img:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",desc:"Elegant and spacious, Villa Swan offers prime beach proximity, polished interiors, and a stunning private pool just minutes from Calangute Beach.",amenities:["Pool","Beach Nearby","WiFi","Terrace","Chef","AC","Open Living"],status:"For Rent",isNew:false,date:"2026-01-20"},
  {id:4,name:"Villa Ria",location:"Siolim",beds:"5 BHK",baths:5,guests:10,price:"₹30,000",img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",desc:"Surrounded by verdant Goan foliage, Villa Ria is a serene luxury estate offering absolute privacy, premium comfort, and stunning garden landscapes.",amenities:["Pool","Garden","WiFi","Open Living","Security","Parking","AC"],status:"For Rent",isNew:false,date:"2026-02-01"},
  {id:5,name:"Villa Swarg",location:"Candolim",beds:"4 BHK",baths:4,guests:8,price:"₹22,000",img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",desc:"Sanskrit for 'paradise', Villa Swarg in Candolim is a boutique haven with immaculate interiors, a gorgeous pool, and warm personalised service.",amenities:["Pool","WiFi","Chef","AC","Garden","BBQ","Parking"],status:"For Rent",isNew:false,date:"2026-02-10"},
  {id:6,name:"Villa Sangreela",location:"Pilerne",beds:"4 BHK",baths:4,guests:8,price:"₹20,000",img:"https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",desc:"Villa Sangreela is an architectural gem in Pilerne featuring a dramatic pool courtyard, bespoke décor, and exceptional year-round privacy.",amenities:["Pool","WiFi","Security","AC","Terrace","Garden"],status:"For Rent",isNew:false,date:"2026-02-15"},
  {id:7,name:"Villa Ananya-B",location:"Saligao",beds:"4 BHK",baths:4,guests:8,price:"₹21,000",img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",desc:"Portuguese-inspired architecture meets contemporary luxury in charming Saligao — lush gardens, beautiful pool, and tranquil village ambience.",amenities:["Pool","Garden","WiFi","Chef","AC","Parking"],status:"For Rent",isNew:false,date:"2026-02-20"},
  {id:8,name:"Villa Rovia",location:"Mandrem",beds:"3 BHK",baths:3,guests:6,price:"₹15,000",img:"https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800&q=80",desc:"A serene 3BHK retreat in Mandrem, minutes from Goa's most pristine northern beach. Perfect for couples and small groups seeking total relaxation.",amenities:["Pool","Beach Access","WiFi","AC","Garden","Parking"],status:"For Rent",isNew:true,date:"2026-03-10"},
  {id:9,name:"Villa TwoSix",location:"Anjuna",beds:"3 BHK",baths:3,guests:6,price:"₹14,000",img:"https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",desc:"A chic 3BHK near Anjuna's famous Saturday market and beaches — a private luxury sanctuary vibrating with North Goa energy.",amenities:["Pool","WiFi","Parking","AC","Garden","Security"],status:"For Rent",isNew:true,date:"2026-03-15"},
  {id:10,name:"Villa Viva",location:"Anjuna",beds:"3 BHK",baths:3,guests:6,price:"₹13,500",img:"https://images.unsplash.com/photo-1589965716319-4a041b58fa8a?w=800&q=80",desc:"Villa Viva channels Anjuna's vibrant energy into a private, lush sanctuary with a beautiful garden pool and airy tropical interiors.",amenities:["Pool","Garden","WiFi","Open Kitchen","BBQ","AC"],status:"For Rent",isNew:true,date:"2026-03-20"},
  {id:11,name:"Villa Loraa",location:"Saipem",beds:"2 BHK",baths:2,guests:4,price:"₹10,000",img:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",desc:"Designed for romance — this intimate 2BHK features a plunge pool, jacuzzi, and garden terrace that make every evening unforgettable.",amenities:["Plunge Pool","Jacuzzi","WiFi","AC","Garden","Terrace","Chef"],status:"For Rent",isNew:true,date:"2026-03-22"},
  {id:12,name:"Villa Palm Grove",location:"Siolim",beds:"3 BHK",baths:3,guests:6,price:"₹16,000",img:"https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80",desc:"Shaded by towering palms in Siolim, this tropical haven features an inviting pool and expansive outdoor dining terrace.",amenities:["Pool","Palm Garden","WiFi","Chef","Parking","AC","BBQ"],status:"For Rent",isNew:false,date:"2026-02-28"},
];
const USERS = [{email:"admin@sitara.com",pass:"admin123",role:"admin",name:"Admin"}];

/* ─── LOGO COMPONENT ─── */
/* Uses the uploaded logo — in production put logo-s.png in public/ folder and use "/logo-s.png" */
const LOGO_SRC = "https://sitaravillasgoa.com/wp-content/uploads/2026/01/logo-s.png";

function Logo({ height = 48, className = "" }) {
  return (
    <img
      src={LOGO_SRC}
      alt="Sitara Villas Goa"
      height={height}
      style={{ height, width: "auto", objectFit: "contain" }}
      className={className}
      onError={e => { e.target.style.display = "none"; }}
    />
  );
}

/* ─── HOOKS ─── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } }),
      { threshold: 0.07 }
    );
    document.querySelectorAll(".rv,.rv-l,.rv-r").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}
function useCounter(target, inView) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let cur = 0; const step = target / 65;
    const t = setInterval(() => { cur += step; if (cur >= target) { setV(target); clearInterval(t); } else setV(Math.floor(cur)); }, 16);
    return () => clearInterval(t);
  }, [inView, target]);
  return v;
}
function useToast() {
  const [msg, setMsg] = useState(""); const [on, setOn] = useState(false);
  const fire = useCallback(m => { setMsg(m); setOn(true); setTimeout(() => setOn(false), 2900); }, []);
  return { msg, on, fire };
}

/* ─── CURSOR ─── */
function Cursor() {
  const dot = useRef(null); const ring = useRef(null);
  useEffect(() => {
    if (window.innerWidth < 900) return;
    const m = e => {
      const x = e.clientX, y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x-4}px,${y-4}px)`;
      if (ring.current) ring.current.style.transform = `translate(${x-19}px,${y-19}px)`;
    };
    const over = () => { dot.current?.classList.add("hov"); ring.current?.classList.add("hov"); };
    const out = () => { dot.current?.classList.remove("hov"); ring.current?.classList.remove("hov"); };
    document.addEventListener("mousemove", m);
    document.querySelectorAll("a,button,.vc,.gi").forEach(el => { el.addEventListener("mouseenter", over); el.addEventListener("mouseleave", out); });
    return () => document.removeEventListener("mousemove", m);
  }, []);
  return (<><div className="cur" ref={dot}/><div className="cur-ring" ref={ring}/></>);
}

/* ─── LOADER ─── */
function Loader({ done }) {
  return (
    <div className={`ldr${done ? " out" : ""}`}>
      <div className="ldr-logo-wrap">
        <Logo height={88} className="ldr-logo-img" />
        <div className="ldr-name">SITARA <em>VILLAS</em></div>
      </div>
      <div className="ldr-bar"><div className="ldr-fill" /></div>
      <div className="ldr-txt">Curating Your Perfect Stay…</div>
    </div>
  );
}

/* ─── NAV — MOBILE FIRST ─── */
function Nav({ user, onLogin, onAdmin }) {
  const [sticky, setSticky] = useState(false);
  const [mob, setMob] = useState(false);
  useEffect(() => {
    const h = () => setSticky(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = id => { setMob(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <>
      <nav className={`nav${sticky ? " on" : ""}`}>
        {/* BRAND with real logo */}
        <div className="nav-brand" onClick={() => go("hero")}>
          <Logo height={44} className="nav-logo-img" />
          <div className="nav-brand-txt">
            <strong>SITARA VILLAS</strong>
            <span>Luxury · Goa</span>
          </div>
        </div>

        {/* Desktop links */}
        <div className="nav-links">
          {[["villas","Villas"],["about","About"],["gallery","Gallery"],["contact","Contact"]].map(([id, l]) => (
            <button key={id} className="nl" onClick={() => go(id)}>{l}</button>
          ))}
        </div>

        {/* Desktop right */}
        <div className="nav-right">
          <button className="nb-ghost" onClick={user ? (user.role === "admin" ? onAdmin : () => {}) : onLogin}>
            {user ? (user.role === "admin" ? "⚙ Admin" : `👤 ${user.name}`) : "Login"}
          </button>
          <button className="nb-cta" onClick={() => go("contact")}>Book a Stay</button>
        </div>

        {/* Hamburger — mobile only */}
        <button className={`ham${mob ? " x" : ""}`} onClick={() => setMob(v => !v)} aria-label="Menu">
          <span className="hl" /><span className="hl" /><span className="hl" />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`drawer${mob ? " open" : ""}`}>
        <div className="drawer-inner">
          {/* Logo in drawer */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
            <Logo height={52} />
            <div>
              <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--ink)" }}>SITARA VILLAS</div>
              <div style={{ fontSize: ".65rem", color: "var(--muted)", letterSpacing: ".12em" }}>Luxury Villas · Goa</div>
            </div>
          </div>

          {[["hero","Home"],["villas","Villas"],["about","About Us"],["gallery","Gallery"],["contact","Contact"]].map(([id, l]) => (
            <button key={id} className="dlink" onClick={() => go(id)}>
              {l}<span className="dlink-arr">→</span>
            </button>
          ))}

          <div className="d-bottom">
            <div className="d-actions">
              <button className="btn-sl" onClick={() => { setMob(false); user ? (user.role === "admin" ? onAdmin() : null) : onLogin(); }}>
                {user ? "Dashboard" : "Login / Register"}
              </button>
              <button className="btn-ol" onClick={() => go("contact")}>Book a Stay</button>
            </div>
            <div className="d-tel">
              <p>📞 Call us:</p>
              <a href="tel:+917700995554">+91 77009 95554</a>
            </div>
            <div className="d-tel">
              <p>💬 WhatsApp:</p>
              <a href="https://wa.me/917700995554">+91 77009 95554</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── HERO — MOBILE FIRST ─── */
function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="hero" id="hero">
      <div className="hero-media">
        <video autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80">
          <source src="https://sitaravillasgoa.com/wp-content/uploads/2025/03/hero-video.mp4" type="video/mp4" />
          <img className="hfb" src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=80" alt="Sitara Villas Goa" />
        </video>
        <div className="hero-g1" /><div className="hero-g2" />
      </div>

      {/* Particles */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {[...Array(10)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%",
            width: `${5 + Math.random() * 8}px`, height: `${5 + Math.random() * 8}px`,
            left: `${10 + Math.random() * 80}%`, bottom: `${5 + Math.random() * 30}%`,
            background: i % 3 === 0 ? "rgba(232,192,106,.55)" : "rgba(255,255,255,.18)",
            animation: `fup ${10 + Math.random() * 12}s linear ${Math.random() * 8}s infinite`,
            opacity: 0
          }} />
        ))}
      </div>

      <div className="hero-body">
        <div className="hero-chip">
          <div className="hdot" /><span>Luxury Villa Rentals · Goa, India</span>
        </div>
        <h1 className="hero-h1">
          <em>Discover</em>
          <strong>Private Paradise</strong>
          <em>in Goa</em>
        </h1>

        <div className="hero-row">
          <div style={{ flex: 1 }}>
            <p className="hero-sub">
              Curated luxury villas across Goa's most beautiful locations — private pools, lush gardens, and truly unforgettable stays.
            </p>
            <div className="hero-btns">
              <button className="btn-ap" onClick={() => go("villas")}>
                Explore Villas
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
              <button className="btn-ag" onClick={() => go("contact")}>Book a Stay</button>
            </div>
          </div>

          {/* Trust badge — hidden on small mobile via CSS */}
          <div className="hero-trust-wrap">
            <div className="hero-trust">
              <div className="t-avs">
                {["R", "A", "P", "K"].map(l => <div key={l} className="t-av">{l}</div>)}
              </div>
              <div className="t-info">
                <div className="t-stars">★★★★★</div>
                <p className="h-guests">500+ Happy Guests</p>
                <p>5-star rated experiences</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={() => go("srch-wrap")}>
        <div className="hs-line" /><span className="hs-txt">Scroll</span>
      </div>
    </section>
  );
}

/* ─── SEARCH ─── */
function Search({ villas, onResult }) {
  const [loc, setLoc] = useState(""); const [beds, setBeds] = useState("");
  const [cin, setCin] = useState(""); const [cout, setCout] = useState(""); const [g, setG] = useState("");
  const today = new Date().toISOString().split("T")[0];
  const go = () => {
    let r = villas;
    if (loc) r = r.filter(v => v.location.toLowerCase().includes(loc.toLowerCase()));
    if (beds) r = r.filter(v => v.beds.startsWith(beds));
    if (g) r = r.filter(v => v.guests >= parseInt(g));
    onResult(r);
    document.getElementById("villas")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="srch-wrap" id="srch-wrap">
      <div className="srch-box rv">
        <div className="stabs">
          <button className="stab on">🏠 Villas for Rent</button>
          <button className="stab">🏖 Beachfront</button>
          <button className="stab">🎉 Party Villas</button>
        </div>
        <div className="srch-fields">
          <div className="sf">
            <div className="sf-lbl">📍 Location</div>
            <select value={loc} onChange={e => setLoc(e.target.value)}>
              <option value="">All of Goa</option>
              {["Anjuna","Vagator","Calangute","Siolim","Candolim","Pilerne","Saligao","Mandrem","Assagao","Nerul","Saipem"].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div className="sf">
            <div className="sf-lbl">🛏 Bedrooms</div>
            <select value={beds} onChange={e => setBeds(e.target.value)}>
              <option value="">Any Size</option>
              {["2","3","4","5","6"].map(n => <option key={n} value={n}>{n} BHK</option>)}
            </select>
          </div>
          <div className="sf">
            <div className="sf-lbl">📅 Check-In</div>
            <input type="date" min={today} value={cin} onChange={e => setCin(e.target.value)} />
          </div>
          <div className="sf">
            <div className="sf-lbl">📅 Check-Out</div>
            <input type="date" min={cin || today} value={cout} onChange={e => setCout(e.target.value)} />
          </div>
          <div className="sf">
            <div className="sf-lbl">👥 Guests</div>
            <select value={g} onChange={e => setG(e.target.value)}>
              <option value="">Any</option>
              {[2,4,6,8,10,12].map(n => <option key={n} value={n}>{n}+</option>)}
            </select>
          </div>
          <button className="s-go" onClick={go}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── MARQUEE ─── */
function Marquee() {
  const items = ["Private Pools","Beachfront Villas","5-Star Experiences","Anjuna","Vagator","Calangute","Party Villas","Romantic Escapes","Family Stays","Chef on Request","24/7 Support","Siolim","Candolim"];
  const d2 = [...items, ...items];
  return (
    <div className="mq-wrap rv">
      <div className="mq-track">
        {d2.map((t, i) => <div className="mi" key={i}><div className="mi-dot" />{t}</div>)}
      </div>
    </div>
  );
}

/* ─── STATS ─── */
function StatCard({ target, suffix, icon, label }) {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: .4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const v = useCounter(target, seen);
  return (
    <div className="scard" ref={ref}>
      <div className="si">{icon}</div>
      <div className="sn">{v}<span className="ss">{suffix}</span></div>
      <div className="sl">{label}</div>
    </div>
  );
}
function Stats() {
  return (
    <section className="stats-sec">
      <div className="stats-grid rv">
        {[[20,"+","🌴","Luxury Villas"],[500,"+","😊","Happy Guests"],[10,"+","📍","Locations"],[98,"%","⭐","Satisfaction"]].map(([n,s,i,l]) => (
          <StatCard key={l} target={n} suffix={s} icon={i} label={l} />
        ))}
      </div>
    </section>
  );
}

/* ─── VILLA CARD ─── */
function VCard({ v, onOpen }) {
  const [fav, setFav] = useState(false);
  return (
    <div className="vc rv" onClick={() => onOpen(v)}>
      <div className="vc-img">
        <img src={v.img} alt={v.name} loading="lazy" onError={e => { e.target.src = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"; }} />
        <div className="vc-over" />
        <span className={`vc-badge ${v.isNew ? "new" : "rent"}`}>{v.isNew ? "✨ New" : v.status}</span>
        <div className="vc-pf">{v.price}<span style={{ fontFamily: "DM Sans", fontSize: ".68rem", opacity: .6 }}>/night</span></div>
        <button className={`vc-fav${fav ? " on" : ""}`} onClick={e => { e.stopPropagation(); setFav(f => !f); }} aria-label="Save">
          {fav ? "♥" : "♡"}
        </button>
      </div>
      <div className="vc-body">
        <div className="vc-loc">
          <svg width="10" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" /></svg>
          {v.location}, Goa
        </div>
        <h3 className="vc-name">{v.name} ({v.beds})</h3>
        <div className="vc-feats">
          <span className="vc-feat">🏠 {v.guests} Guests</span>
          <span className="vc-feat">🚿 {v.baths} Baths</span>
          <span className="vc-feat">🏊 Pool</span>
          <span className="vc-feat">🔒 Security</span>
        </div>
        <div className="vc-sep" />
        <div className="vc-foot">
          <div className="vc-price">{v.price} <small>/night</small></div>
          <button className="vc-cta">View Details →</button>
        </div>
      </div>
    </div>
  );
}

/* ─── VILLAS SECTION ─── */
function Villas({ villas, onOpen }) {
  const [f, setF] = useState("all");
  const sorted = arr => [...arr].sort((a, b) => new Date(b.date) - new Date(a.date));
  const list = f === "all" ? sorted(villas) : f === "new" ? sorted(villas.filter(v => v.isNew)) : sorted(villas.filter(v => v.beds.startsWith(f)));
  return (
    <section className="sec" id="villas" style={{ background: "var(--sand)", borderTop: "1px solid var(--border)" }}>
      <div className="shdr rv">
        <div>
          <div className="ey"><div className="ey-bar" /><span className="ey-txt">Featured Properties</span></div>
          <h2 className="sh2">Discover Our <em>Finest</em> Villas</h2>
          <p className="sp">Handpicked luxury properties across Goa's most sought-after destinations. Newest listings always appear first.</p>
        </div>
        <button className="btn-ol" onClick={() => setF("all")}>All ({villas.length})</button>
      </div>
      <div className="fchips rv">
        {[["all","All Villas"],["5","5 BHK"],["4","4 BHK"],["3","3 BHK"],["2","2 BHK"],["new","✨ New"]].map(([k, l]) => (
          <button key={k} className={`fchip${f === k ? " on" : ""}`} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      {!list.length
        ? <p style={{ textAlign: "center", padding: "48px", color: "var(--muted)" }}>No villas match. Try a different filter.</p>
        : <div className="vgrid">{list.map(v => <VCard key={v.id} v={v} onOpen={onOpen} />)}</div>
      }
    </section>
  );
}

/* ─── VIDEO SECTION ─── */
function Video() {
  const vref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [isMob, setIsMob] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const h = () => setIsMob(window.innerWidth <= 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  const toggle = () => {
    if (!vref.current) return;
    if (playing) { vref.current.pause(); setPlaying(false); }
    else { vref.current.play().catch(() => {}); setPlaying(true); }
  };
  const PlayBtn = () => (
    <div className="play-ring-outer">
      <div className="pr-pulse" /><div className="pr-pulse2" />
      <button className="play-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
        {playing ? "⏸" : "▶"}
      </button>
    </div>
  );
  const TextBlock = () => (
    <>
      <h2 className="vid-h2">Experience <em>Sitara Villas</em></h2>
      <p className="vid-p">Immerse yourself in the beauty of our luxury Goa villas — private pools, lush gardens, and curated comfort at every turn.</p>
      <div className="vid-chips">
        {["Private Pools","Beachside Stays","Family Celebrations","Romantic Escapes","Chef Experiences"].map(t => (
          <span className="vid-chip" key={t}>{t}</span>
        ))}
      </div>
    </>
  );
  return (
    <div className="vid-sec rv">
      {!isMob && (
        <div className="vid-inner">
          <div className="vid-media-wrap">
            <img className="vpost" src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1800&q=80" alt="Villa" />
            <video ref={vref} loop playsInline><source src="https://sitaravillasgoa.com/wp-content/uploads/2025/03/hero-video.mp4" type="video/mp4" /></video>
          </div>
          <div className={`vid-overlay-desktop${playing ? " hide" : ""}`}>
            <PlayBtn />
            <TextBlock />
          </div>
          {playing && <button className="vid-pause-btn" onClick={toggle}>⏸</button>}
        </div>
      )}
      {isMob && (
        <div className="vid-inner">
          <div className="vid-media-wrap">
            <img className="vpost" src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80" alt="Villa" />
            <video ref={vref} loop playsInline><source src="https://sitaravillasgoa.com/wp-content/uploads/2025/03/hero-video.mp4" type="video/mp4" /></video>
            <div className="play-wrap-mob"><PlayBtn /></div>
            {playing && <button className="vid-pause-btn" onClick={toggle}>⏸</button>}
          </div>
          <div className="vid-text-mob"><TextBlock /></div>
        </div>
      )}
    </div>
  );
}

/* ─── WHY US ─── */
function WhyUs() {
  return (
    <section className="sec" id="about">
      <div className="shdr rv">
        <div>
          <div className="ey"><div className="ey-bar" /><span className="ey-txt">Why Choose Us</span></div>
          <h2 className="sh2">The Sitara <em>Promise</em></h2>
        </div>
      </div>
      <div className="why-grid">
        <div className="why-img rv-l">
          <img src="https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=900&q=80" alt="Luxury Villa Pool" />
          <div className="why-img-ov" />
          <div className="why-floats">
            <div className="wfc"><div className="wfn">20+</div><div className="wfl">Curated Villas</div></div>
            <div className="wfc"><div className="wfn">500+</div><div className="wfl">Happy Guests</div></div>
          </div>
        </div>
        <div className="why-content rv-r">
          <div className="ey"><div className="ey-bar" /><span className="ey-txt">Our Commitment</span></div>
          <h3 className="sh2" style={{ fontSize: "clamp(1.6rem,3.2vw,2.3rem)" }}>More Than<br /><em>a Villa Rental</em></h3>
          <div className="why-pts">
            {[
              ["🌴","Curated Premium Properties","Every villa handpicked for design, comfort, and authentic Goan character."],
              ["📍","Prime Goa Locations","Anjuna, Vagator, Siolim, Calangute — beachside and serene retreats."],
              ["🎉","Fully Personalised Stays","Chef, transport, party décor — we handle every detail."],
              ["💎","Transparent Pricing","No hidden charges. Best value luxury, guaranteed."],
              ["🔒","Private & Secure","Fully private villas with pools, gardens, and 24/7 security."],
            ].map(([ic, t, d]) => (
              <div className="wpt" key={t}>
                <div className="wpt-ic">{ic}</div>
                <div className="wpt-t"><h4>{t}</h4><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── AMENITIES ─── */
function Amenities() {
  return (
    <section className="sec amen-dark">
      <div className="rv">
        <div className="ey"><div className="ey-bar" style={{ background: "var(--g2)" }} /><span className="ey-txt" style={{ color: "var(--g2)" }}>What We Offer</span></div>
        <h2 className="sh2" style={{ color: "white" }}>World-Class <em style={{ color: "var(--gold-l)" }}>Amenities</em></h2>
        <p className="sp" style={{ color: "rgba(255,255,255,.42)" }}>Every villa equipped with premium amenities for an extraordinary stay.</p>
      </div>
      <div className="amen-grid">
        {[["🏊","Private Pool"],["🌿","Manicured Garden"],["🍽️","Chef on Request"],["🚗","Valet Parking"],["🔒","24/7 Security"],["📡","High-Speed WiFi"],["❄️","AC in All Rooms"],["🎉","Party Setup"],["🔥","BBQ Area"],["🛁","Luxury Bathrooms"],["🌅","Scenic Views"],["🧹","Housekeeping"]].map(([ic, nm], i) => (
          <div className="amc rv" data-d={`${(i % 4) + 1}`} key={nm}>
            <div className="am-ico">{ic}</div>
            <div className="am-nm">{nm}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── GALLERY ─── */
function Gallery() {
  const imgs = [
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=80",
    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=700&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=80",
  ];
  return (
    <section className="sec" id="gallery" style={{ background: "var(--sand)", borderTop: "1px solid var(--border)" }}>
      <div className="shdr rv">
        <div>
          <div className="ey"><div className="ey-bar" /><span className="ey-txt">Gallery</span></div>
          <h2 className="sh2">A <em>Glimpse</em> of Paradise</h2>
        </div>
        <button className="btn-sl" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Book Your Stay</button>
      </div>
      <div className="gal-grid rv">
        {imgs.map((src, i) => (
          <div className="gi" key={i}>
            <img src={src} alt={`Sitara Villa ${i + 1}`} loading="lazy" onError={e => { e.target.src = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"; }} />
            <div className="gi-plus"><div className="gi-plus-btn">⊕</div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  const revs = [
    { n: "Riya Sharma", l: "Mumbai", i: "R", t: "Absolutely breathtaking stay at Villa Aarvi. The pool, the service, the entire ambience felt like a 7-star resort. Will definitely return every year!" },
    { n: "Arjun Mehta", l: "Delhi", i: "A", t: "Perfect family vacation at Villa Swan. Spotlessly clean, incredibly spacious, impeccable staff. Sitara Villas exceeded every single expectation." },
    { n: "Priya & Kabir", l: "Bengaluru", i: "P", t: "Booked Villa Ria for our anniversary — the views, the privacy, the sheer luxury. Nothing short of absolutely magical. Thank you Sitara Villas!" },
  ];
  return (
    <section className="sec test-dark">
      <div className="rv">
        <div className="ey"><div className="ey-bar" style={{ background: "var(--g2)" }} /><span className="ey-txt" style={{ color: "var(--g2)" }}>Guest Reviews</span></div>
        <h2 className="sh2" style={{ color: "white" }}>What Our <em style={{ color: "var(--gold-l)" }}>Guests</em> Say</h2>
      </div>
      <div className="test-grid">
        {revs.map(r => (
          <div className="tc rv" key={r.n}>
            <div className="tc-q">"</div>
            <div className="tc-stars">★★★★★</div>
            <p className="tc-txt">{r.t}</p>
            <div className="tc-auth">
              <div className="tc-av">{r.i}</div>
              <div><div className="tc-name">{r.n}</div><div className="tc-loc">{r.l}, India</div></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA ─── */
function CTA() {
  return (
    <section className="cta-sec">
      <div className="cta-card rv">
        <div className="cta-l">
          <h2>Ready to Book Your<br /><em>Dream Villa in Goa?</em></h2>
          <p>Contact us today and our team will find the perfect villa for you. Available 24/7 on WhatsApp and phone.</p>
        </div>
        <div className="cta-r">
          <a href="https://wa.me/917700995554" target="_blank" rel="noreferrer" className="btn-ctaw">💬 WhatsApp Us</a>
          <a href="tel:+917700995554" className="btn-ctag">📞 Call Now</a>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─── */
function Contact({ villas, toast }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", villa: "", msg: "" });
  const set = k => e => setF(p => ({ ...p, [k]: e.target.value }));
  const submit = () => {
    if (!f.name || !f.phone) { toast("Name and phone are required!"); return; }
    const wa = `https://wa.me/917700995554?text=Hi! I'm ${encodeURIComponent(f.name)} (${encodeURIComponent(f.phone)}).${f.villa ? " Interested in " + encodeURIComponent(f.villa) + "." : ""} ${encodeURIComponent(f.msg)}`;
    window.open(wa, "_blank");
    toast("Opening WhatsApp… ✅");
    setF({ name: "", phone: "", email: "", villa: "", msg: "" });
  };
  const selStyle = { width: "100%", background: "var(--sand)", border: "1.5px solid transparent", color: "var(--ink)", padding: "12px 14px", borderRadius: 11, fontFamily: "DM Sans", fontSize: ".88rem", outline: "none", transition: "all .25s" };
  return (
    <section className="sec contact-bg" id="contact">
      <div className="shdr rv">
        <div>
          <div className="ey"><div className="ey-bar" /><span className="ey-txt">Get in Touch</span></div>
          <h2 className="sh2">Plan Your <em>Perfect Stay</em></h2>
        </div>
      </div>
      <div className="contact-layout">
        <div className="rv-l">
          {[["📍","Location","Goa, India"],["📞","Phone","+91 77009 95554\n+91 96658 32081"],["📧","Email","pureluxuryvillagoa@gmail.com\nsitaravillas@gmail.com"]].map(([ic, lb, val]) => (
            <div className="cinfo-row" key={lb}>
              <div className="cinfo-ico">{ic}</div>
              <div><div className="ci-lbl">{lb}</div><div className="ci-val" style={{ whiteSpace: "pre-line" }}>{val}</div></div>
            </div>
          ))}
          <div className="cinfo-row">
            <div className="cinfo-ico">💬</div>
            <div><div className="ci-lbl">WhatsApp</div><div className="ci-val"><a href="https://wa.me/917700995554" target="_blank" rel="noreferrer">+91 77009 95554</a></div></div>
          </div>
          <div className="cinfo-img"><img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80" alt="Goa Villa" /></div>
        </div>
        <div className="cform rv-r">
          <div className="cf-hd">Send an Enquiry</div>
          <p className="cf-sub">Fill the form and we'll connect via WhatsApp instantly.</p>
          <div className="fg-r">
            <div className="fg"><label>Name *</label><input placeholder="Your full name" value={f.name} onChange={set("name")} /></div>
            <div className="fg"><label>Phone *</label><input placeholder="+91 XXXXX XXXXX" value={f.phone} onChange={set("phone")} /></div>
          </div>
          <div className="fg"><label>Email</label><input placeholder="your@email.com" value={f.email} onChange={set("email")} /></div>
          <div className="fg">
            <label>Interested Villa</label>
            <select value={f.villa} onChange={set("villa")} style={selStyle}>
              <option value="">Select a villa…</option>
              {villas.map(v => <option key={v.id}>{v.name} ({v.beds}) – {v.location}</option>)}
            </select>
          </div>
          <div className="fg"><label>Message</label><textarea rows={4} placeholder="Dates, group size, special requirements…" value={f.msg} onChange={set("msg")} /></div>
          <button className="btn-sl" style={{ width: "100%", padding: "14px", fontSize: ".88rem", borderRadius: 13 }} onClick={submit}>
            Send Enquiry via WhatsApp →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer({ villas }) {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer>
      <div className="ft">
        <div>
          <div className="fb-lg">
            <Logo height={40} className="fb-logo-img" />
            <div className="fb-brand-txt">
              <strong>SITARA VILLAS</strong>
              <span>Luxury · Goa, India</span>
            </div>
          </div>
          <p className="fb-desc">Luxury villa rentals across Goa's finest locations. Experience privacy, elegance, and unforgettable stays curated just for you.</p>
          <div className="fb-soc">
            {["f", "in", "📸", "▶"].map(s => <div key={s} className="fsoc">{s}</div>)}
          </div>
        </div>
        <div className="fc">
          <h4>Navigation</h4>
          <ul>{[["hero","Home"],["villas","Villas"],["about","About Us"],["gallery","Gallery"],["contact","Contact"]].map(([id, l]) => <li key={id}><a href="#" onClick={() => go(id)}>{l}</a></li>)}</ul>
        </div>
        <div className="fc">
          <h4>Our Villas</h4>
          <ul>{villas.slice(0, 5).map(v => <li key={v.id}><a href="#">{v.name} — {v.location}</a></li>)}</ul>
        </div>
        <div className="fc">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">📍 Goa, India</a></li>
            <li><a href="tel:+917700995554">📞 +91 77009 95554</a></li>
            <li><a href="mailto:sitaravillas@gmail.com">📧 sitaravillas@gmail.com</a></li>
            <li><a href="https://wa.me/917700995554" target="_blank" rel="noreferrer">💬 WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="fb">
        <p>© 2025 <em>Sitara Villas Stay Goa</em> — All Rights Reserved</p>
        <p>Crafted with <em>♥</em> for extraordinary stays</p>
      </div>
    </footer>
  );
}

/* ─── VILLA DETAIL MODAL ─── */
function VillaModal({ villa, onClose }) {
  if (!villa) return null;
  const wa = `https://wa.me/917700995554?text=Hi! Interested in ${encodeURIComponent(villa.name)} (${villa.beds}) at ${villa.location}. Please share availability.`;
  return (
    <div className="mov" onClick={onClose}>
      <div className="modal vd-mod" onClick={e => e.stopPropagation()}>
        <div className="vd-top" style={{ position: "relative" }}>
          <img src={villa.img} alt={villa.name} onError={e => { e.target.src = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"; }} />
          <div className="vd-top-ov" />
          <div className="vd-ti">
            {villa.isNew && <span className="npill" style={{ display: "inline-block", marginBottom: 7 }}>✨ New</span>}
            <div style={{ fontSize: ".62rem", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(255,255,255,.65)", marginBottom: 4 }}>📍 {villa.location}, Goa</div>
            <h2>{villa.name}</h2>
            <div style={{ display: "flex", gap: 14, marginTop: 7, flexWrap: "wrap" }}>
              {[`🛏 ${villa.beds}`, `🚿 ${villa.baths} Baths`, `👥 ${villa.guests} Guests`].map(t => (
                <span key={t} style={{ fontSize: ".76rem", color: "rgba(255,255,255,.7)" }}>{t}</span>
              ))}
            </div>
          </div>
          <button className="mclose" onClick={onClose}>✕</button>
        </div>
        <div className="vd-body">
          <div className="vd-left">
            <p style={{ fontSize: ".86rem", color: "var(--muted)", lineHeight: 1.85, fontWeight: 300 }}>{villa.desc}</p>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: ".62rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--g)", fontWeight: 600, marginBottom: 9 }}>Amenities</div>
              <div className="vd-tags">{villa.amenities.map(a => <span className="vdt" key={a}>{a}</span>)}</div>
            </div>
          </div>
          <div className="vd-right">
            <div className="pbox">
              <div style={{ fontSize: ".62rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 5 }}>Starting From</div>
              <div style={{ fontFamily: "Cormorant,serif", fontSize: "2.6rem", color: "var(--g)", lineHeight: 1, fontWeight: 300 }}>{villa.price}</div>
              <div style={{ fontSize: ".76rem", color: "var(--muted)", marginBottom: 20 }}>per night</div>
              <a href={wa} target="_blank" rel="noreferrer" className="btn-sl" style={{ display: "block", textAlign: "center", marginBottom: 10, textDecoration: "none", borderRadius: 50, padding: "12px" }}>💬 Book via WhatsApp</a>
              <a href="tel:+917700995554" style={{ display: "block", textAlign: "center", textDecoration: "none", borderRadius: 50, padding: "11px", border: "1.5px solid var(--g)", color: "var(--g)", fontSize: ".83rem" }}>📞 Call to Book</a>
            </div>
            <div style={{ marginTop: 11, background: "var(--g-pale)", borderRadius: 13, padding: 14, border: "1px solid rgba(26,107,69,.12)" }}>
              <div style={{ fontSize: ".62rem", letterSpacing: ".18em", textTransform: "uppercase", color: "var(--g)", marginBottom: 5, fontWeight: 600 }}>✅ Includes</div>
              <p style={{ fontSize: ".8rem", color: "var(--muted)", lineHeight: 1.7 }}>Airport transfers · Chef available · 24/7 support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── AUTH MODAL ─── */
function AuthModal({ onClose, onLogin }) {
  const [tab, setTab] = useState("login");
  const [le, setLe] = useState(""); const [lp, setLp] = useState("");
  const [rf, setRf] = useState(""); const [re, setRe] = useState(""); const [rp, setRp] = useState("");
  const doLogin = () => {
    const u = USERS.find(x => x.email === le && x.pass === lp);
    if (!u) { alert("Invalid credentials.\nAdmin: admin@sitara.com / admin123"); return; }
    onLogin(u); onClose();
  };
  const doReg = () => {
    if (!rf || !re || !rp) { alert("Please fill all fields."); return; }
    if (USERS.find(u => u.email === re)) { alert("Email already registered!"); return; }
    const nu = { email: re, pass: rp, role: "user", name: rf };
    USERS.push(nu); onLogin(nu); onClose();
  };
  return (
    <div className="mov" onClick={onClose}>
      <div className="modal auth-mod" onClick={e => e.stopPropagation()}>
        <div className="auth-hd" style={{ position: "relative" }}>
          {/* Logo in modal header */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <Logo height={36} />
            <h2 style={{ fontFamily: "Cormorant,serif", fontSize: "1.6rem", fontWeight: 400, color: "var(--ink)" }}>Welcome Back</h2>
          </div>
          <p style={{ fontSize: ".78rem", color: "var(--muted)" }}>Login or create an account to save your favourites</p>
          <button className="mclose" onClick={onClose}>✕</button>
        </div>
        <div className="auth-bd">
          <div className="atabs">
            <button className={`atab${tab === "login" ? " on" : ""}`} onClick={() => setTab("login")}>Login</button>
            <button className={`atab${tab === "register" ? " on" : ""}`} onClick={() => setTab("register")}>Register</button>
          </div>
          {tab === "login" ? (
            <>
              <div className="fg"><label>Email</label><input placeholder="your@email.com" value={le} onChange={e => setLe(e.target.value)} /></div>
              <div className="fg"><label>Password</label><input type="password" placeholder="••••••••" value={lp} onChange={e => setLp(e.target.value)} /></div>
              <button className="btn-sl" style={{ width: "100%", padding: "13px", borderRadius: 12 }} onClick={doLogin}>Login →</button>
              <p className="hint">Admin: admin@sitara.com / admin123</p>
            </>
          ) : (
            <>
              <div className="fg-r">
                <div className="fg"><label>Full Name *</label><input placeholder="Your name" value={rf} onChange={e => setRf(e.target.value)} /></div>
                <div className="fg"><label>Email *</label><input placeholder="your@email.com" value={re} onChange={e => setRe(e.target.value)} /></div>
              </div>
              <div className="fg"><label>Password *</label><input type="password" placeholder="Create a password" value={rp} onChange={e => setRp(e.target.value)} /></div>
              <button className="btn-sl" style={{ width: "100%", padding: "13px", borderRadius: 12 }} onClick={doReg}>Create Account →</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── ADMIN PANEL ─── */
function Admin({ villas, setVillas, onClose, toast }) {
  const blank = { name: "", location: "", beds: "3 BHK", baths: "", guests: "", price: "", img: "", desc: "", amenities: "", status: "For Rent" };
  const [form, setForm] = useState(blank); const [editId, setEditId] = useState(null);
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));
  const sorted = [...villas].sort((a, b) => new Date(b.date) - new Date(a.date));
  const save = () => {
    if (!form.name || !form.location) { toast("Name and Location required!"); return; }
    const today = new Date().toISOString().split("T")[0];
    const ams = form.amenities ? form.amenities.split(",").map(a => a.trim()).filter(Boolean) : ["Pool", "WiFi"];
    if (editId) {
      setVillas(p => p.map(v => v.id === editId ? { ...v, ...form, baths: +form.baths || 3, guests: +form.guests || 6, amenities: ams } : v));
      toast("Villa updated ✅"); setEditId(null);
    } else {
      setVillas(p => [{ id: Date.now(), ...form, baths: +form.baths || 3, guests: +form.guests || 6, amenities: ams, isNew: true, date: today }, ...p]);
      toast("New villa added ✨");
    }
    setForm(blank);
  };
  const edit = v => {
    setEditId(v.id);
    setForm({ name: v.name, location: v.location, beds: v.beds, baths: v.baths, guests: v.guests, price: v.price, img: v.img, desc: v.desc, amenities: v.amenities.join(", "), status: v.status });
    document.getElementById("aform")?.scrollIntoView({ behavior: "smooth" });
    toast("Editing: " + v.name);
  };
  const del = id => { if (!window.confirm("Delete this villa?")) return; setVillas(p => p.filter(v => v.id !== id)); toast("Villa deleted."); };
  const inp = (ph, k, t = "text") => <input className="ai" type={t} placeholder={ph} value={form[k]} onChange={set(k)} />;
  const sel = (k, opts) => <select className="ai" value={form[k]} onChange={set(k)}>{opts.map(o => <option key={o}>{o}</option>)}</select>;
  return (
    <div className="adm">
      <div className="adm-nav">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Logo height={36} />
          <h1>Admin Panel</h1>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="abt ab-e" onClick={onClose}>← Back to Site</button>
          <button className="abt ab-d" onClick={onClose}>Logout</button>
        </div>
      </div>
      <div className="adm-body">
        <div className="adm-kpis">
          {[[villas.length,"Total Villas"],[villas.filter(v=>v.isNew).length,"New Listings"],[villas.filter(v=>v.status==="For Rent").length,"For Rent"],[USERS.filter(u=>u.role!=="admin").length,"Users"]].map(([n, l]) => (
            <div className="akpi" key={l}><div className="akn">{n}</div><div className="akl">{l}</div></div>
          ))}
        </div>
        <div className="adm-pan" id="aform">
          <div className="adm-pt">{editId ? "✏️ Edit Villa" : "➕ Add New Villa"}</div>
          <div className="adm-r">
            <div className="fg"><label>Villa Name *</label>{inp("e.g. Villa Aarvi", "name")}</div>
            <div className="fg"><label>Location *</label>{inp("e.g. Anjuna", "location")}</div>
          </div>
          <div className="adm-r">
            <div className="fg"><label>Bedrooms</label>{sel("beds", ["2 BHK","3 BHK","4 BHK","5 BHK","6 BHK","7 BHK"])}</div>
            <div className="fg"><label>Bathrooms</label>{inp("e.g. 4", "baths", "number")}</div>
          </div>
          <div className="adm-r">
            <div className="fg"><label>Max Guests</label>{inp("e.g. 10", "guests", "number")}</div>
            <div className="fg"><label>Price / Night</label>{inp("₹25,000", "price")}</div>
          </div>
          <div className="fg" style={{ marginBottom: 14 }}><label>Image URL</label>{inp("https://...image.jpg", "img")}</div>
          <div className="fg" style={{ marginBottom: 14 }}><label>Description</label><textarea className="ai" rows={3} placeholder="Villa description..." value={form.desc} onChange={set("desc")} /></div>
          <div className="adm-r">
            <div className="fg"><label>Amenities (comma separated)</label>{inp("Pool, WiFi, Chef, Garden", "amenities")}</div>
            <div className="fg"><label>Status</label>{sel("status", ["For Rent","For Sale"])}</div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            <button className="btn-sl" style={{ padding: "10px 24px" }} onClick={save}>{editId ? "Update Villa ✓" : "Add Villa +"}</button>
            {editId && <button className="btn-ol" onClick={() => { setEditId(null); setForm(blank); }}>Cancel</button>}
            <button className="btn-ol" onClick={() => setForm(blank)}>Clear</button>
          </div>
        </div>
        <div className="adm-pan">
          <div className="adm-pt">🏡 Manage Villas ({villas.length} total)</div>
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Photo</th><th>Villa</th><th>Location</th><th>Size</th><th>Guests</th><th>Price</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {sorted.map(v => (
                  <tr key={v.id}>
                    <td><img className="timg" src={v.img} alt={v.name} onError={e => { e.target.src = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=60"; }} /></td>
                    <td><strong>{v.name}</strong>{v.isNew && <> <span className="npill">New</span></>}</td>
                    <td>{v.location}</td><td>{v.beds}</td><td>{v.guests}</td>
                    <td style={{ fontFamily: "Cormorant,serif", fontSize: "1.02rem", color: "var(--g)" }}>{v.price}</td>
                    <td><span style={{ color: "var(--g)", fontSize: ".78rem" }}>{v.status}</span></td>
                    <td style={{ fontSize: ".72rem", color: "var(--muted)" }}>{v.date}</td>
                    <td>
                      <button className="abt ab-e" onClick={() => edit(v)}>Edit</button>
                      <button className="abt ab-d" onClick={() => del(v.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ROOT APP ─── */
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [villas, setVillas] = useState(VILLAS);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [selVilla, setSelVilla] = useState(null);
  const { msg, on, fire } = useToast();
  useReveal();
  useEffect(() => { setTimeout(() => setLoaded(true), 2200); }, []);

  return (
    <>
      <style>{CSS}</style>
      <Loader done={loaded} />
      <Cursor />
      <Nav
        user={user}
        onLogin={() => user?.role === "admin" ? setShowAdmin(true) : setShowLogin(true)}
        onAdmin={() => setShowAdmin(true)}
      />
      <Hero />
      <Search villas={villas} onResult={r => fire(`Found ${r.length} villa${r.length !== 1 ? "s" : ""}! ✨`)} />
      <Marquee />
      <Stats />
      <Villas villas={villas} onOpen={setSelVilla} />
      <Video />
      <WhyUs />
      <Amenities />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact villas={villas} toast={fire} />
      <Footer villas={villas} />

      <div className="floats">
        <a href="https://wa.me/917700995554" target="_blank" rel="noreferrer" className="fw" title="WhatsApp">💬</a>
        <a href="tel:+917700995554" className="fp" title="Call">📞</a>
      </div>
      <div className={`toast${on ? " on" : ""}`}>{msg}</div>

      {showLogin && (
        <AuthModal onClose={() => setShowLogin(false)} onLogin={u => {
          setUser(u);
          fire(u.role === "admin" ? "Welcome Admin! 🎉" : `Welcome, ${u.name}! 🎉`);
          if (u.role === "admin") setTimeout(() => setShowAdmin(true), 700);
        }} />
      )}
      {selVilla && <VillaModal villa={selVilla} onClose={() => setSelVilla(null)} />}
      {showAdmin && user?.role === "admin" && (
        <Admin villas={villas} setVillas={setVillas} onClose={() => setShowAdmin(false)} toast={fire} />
      )}
    </>
  );
}