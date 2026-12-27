import React,{useEffect,useMemo,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import photos from './photos.json'
import './style.css'

const ROLES=['Professional Event & Corporate Photographer','DIU CPC Core Committee member 2026 (Photographer)','Skill Jobs Media Team Photographer','100+ Programmes Covered','Photo Editor & Color Grader','Portrait & Couple Photographer','Wedding Photographer']
const CATS=['All','Portrait','Event/Seminar','Wedding','Campus Life','Street/Life']

function useTypewriter(words){
  const [t,setT]=useState('')
  useEffect(()=>{let w=0,i=0,del=false,timer
    const tick=()=>{const word=words[w]
      if(!del){i++;setT(word.slice(0,i));if(i===word.length){del=true;timer=setTimeout(tick,1600);return}}
      else{i--;setT(word.slice(0,i));if(i===0){del=false;w=(w+1)%words.length}}
      timer=setTimeout(tick,del?28:55)}
    tick();return()=>clearTimeout(timer)},[])
  return t
}
function Counter({to,suffix}){const [n,setN]=useState(0);const ref=useRef()
  useEffect(()=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){let s=0;const iv=setInterval(()=>{s+=Math.ceil(to/40);if(s>=to){setN(to);clearInterval(iv)}else setN(s)},30);o.disconnect()}},{threshold:.4});o.observe(ref.current);return()=>o.disconnect()},[to])
  return <span ref={ref}>{n}{suffix}</span>}

function App(){
  const role=useTypewriter(ROLES)
  const [cat,setCat]=useState('All');const [lb,setLb]=useState(null);const [split,setSplit]=useState(55)
  const [form,setForm]=useState({name:'',phone:'',eventType:'Event/Seminar',date:'',location:'',details:''})
  const [sent,setSent]=useState(false)
  const list=useMemo(()=>cat==='All'?photos:photos.filter(p=>p.cat===cat),[cat])
  const [cols,setCols]=useState(()=>typeof window==='undefined'?3:window.innerWidth<700?2:window.innerWidth<1150?3:4)
  useEffect(()=>{const f=()=>setCols(window.innerWidth<700?2:window.innerWidth<1150?3:4);window.addEventListener('resize',f);f();return()=>window.removeEventListener('resize',f)},[])
  const columns=useMemo(()=>{const c=Array.from({length:cols},()=>[]);list.forEach((p,i)=>c[i%cols].push({p,i}));return c},[list,cols])
  useEffect(()=>{const k=e=>{if(lb===null)return;if(e.key==='Escape')setLb(null);if(e.key==='ArrowRight')setLb((lb+1)%list.length);if(e.key==='ArrowLeft')setLb((lb-1+list.length)%list.length)};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[lb,list])
  const book=async e=>{e.preventDefault()
    fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}).catch(()=>{})
    const msg=`Hello Muzahid! I want to book a shoot.\nName: ${form.name}\nPhone/WhatsApp: ${form.phone}\nShoot type: ${form.eventType}\nDate: ${form.date||'-'}\nLocation: ${form.location||'-'}\nDetails: ${form.details||'-'}`
    window.open(`https://wa.me/8801788069388?text=${encodeURIComponent(msg)}`,'_blank');setSent(true)}
  const F=(k,v)=>setForm({...form,[k]:v})
  return <div>
    <header><a className="logo" href="#top"><span className="codebox">&lt;/&gt;</span><span>MUZAHID<b>.</b><small>PHOTOGRAPHY.CS</small></span></a>
      <nav><a href="#work">01. Work</a><a href="#editing">02. Editing</a><a href="#about">03. About</a><a href="#contact">04. Contact</a></nav>
      <a className="btn" href="#book">{'{ Book Me }'}</a></header>

    <section className="hero" id="top">
      <div className="heroText">
        <p className="mono cyan">// HELLO WORLD, I FRAME MOMENTS</p>
        <h1>MUZAHID</h1>
        <p className="role">{role}<span className="cursor">▌</span></p>
        <p className="intro">Professional event &amp; corporate photography first — seminars, workshops and programmes covered with a photographer's eye and an editor's finish. Portraits, couples and weddings too. Based in <b>DIU, Savar, Dhaka</b>.</p>
        <div className="terminal"><div className="tbar"><i/><i/><i/><span>muzahid@portfolio: ~</span></div>
          <pre>{`$ who_am_i
> MUZAHID // photographer.cs
> role: "Event & Corporate Photographer"
> team: ["DIU CPC Core Committee 2026","Skill Jobs Media Team"]
> location: "DIU, Savar, Dhaka"
> status: open_for_shoots+edits
$ ./book_me --now`}</pre></div>
        <div className="stats"><div><strong><Counter to={100} suffix="+"/></strong><span className="statLabel">Programmes Covered</span></div>
        <div><strong><Counter to={2} suffix="+"/></strong><span className="statLabel">Years Experience</span></div>
        <div><strong>{photos.length}</strong><span className="statLabel">Frames Shown</span></div></div>
        <div className="cta"><a className="btn big" href="#book">Book a Shoot</a><a className="btn ghost" href="#work">See My Work ↓</a></div>
      </div>
      <figure className="heroPhoto"><img src="/photos/hero.jpg" alt="Muzahid holding his camera, code reflection in the lens"/>
        <figcaption><span className="mono">// status: ready_to_capture</span><span className="script">Muzahid is</span><strong>READY TO <em>CAPTURE.</em></strong><span className="mono small">BOOKINGS OPEN · DIU, SAVAR, DHAKA</span></figcaption>
      </figure>
    </section>

    <div className="marquee"><div>{'EVENT & CORPORATE ✦ SEMINARS ✦ PORTRAITS ✦ COUPLES ✦ WEDDINGS ✦ COLOR GRADING ✦ CAMPUS LIFE ✦ '.repeat(3)}</div></div>

    <section id="work"><p className="mono cyan">01. // SELECTED_WORK</p><h2>Selected Work</h2>
      <div className="filters">{CATS.map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}>{c} <b>{c==='All'?photos.length:photos.filter(p=>p.cat===c).length}</b></button>)}</div>
      <div className="grid">{columns.map((col,ci)=><div className="gridCol" key={ci}>{col.map(({p,i})=>{const wide=p.w/p.h>=1.15;return <figure key={p.src} className={wide?'wide':''} onClick={()=>setLb(i)}>
        <img loading="lazy" src={p.src} alt={p.title} width={p.w} height={p.h}/><figcaption><span>{p.cat.toUpperCase()}</span><strong>{p.title}</strong></figcaption></figure>})}</div>)}</div>
    </section>

    <section id="editing"><p className="mono cyan">02. // EDITING_&_COLOR_GRADING</p><h2>I Don't Just Shoot. I Edit Too.</h2>
      <p className="lead">Every frame I deliver is finished by me — color graded, cleaned and polished. Photographer + editor in one person, so the look you see here is the look you get.</p>
      <div className="editGrid">
        <div className="compare"><img src="/photos/edit.jpg" alt="Color graded frame"/>
          <div className="flat" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}><img src="/photos/edit.jpg" alt=""/></div>
          <span className="tag left">FLAT FRAME</span><span className="tag right">COLOR GRADED</span>
          <input type="range" min="0" max="100" value={split} onChange={e=>setSplit(e.target.value)} aria-label="Compare flat and graded"/>
          <small className="mono">drag — live grade preview on my own frame</small></div>
        <div>
          <div className="card"><span className="mono cyan">color_grading.cs</span><h3>Color Grading</h3><p>Cinematic, clean or vibrant — a consistent signature grade across your whole set, skin tones protected.</p><div className="chips"><span>Signature look</span><span>Skin tones</span><span>Consistent set</span></div></div>
          <div className="card"><span className="mono cyan">full_edit.cs</span><h3>Full Editing &amp; Retouching</h3><p>Light, crop, color, contrast and natural retouching — blemishes softened, distractions removed, details sharpened. You, on your best day.</p><div className="chips"><span>Natural skin</span><span>Cleanup</span><span>Ready to post</span></div></div>
          <div className="tools"><span className="mono cyan">EDITING_TOOLS</span><div className="toolrow">
            <span className="tool"><i className="lr">Lr</i>Adobe Lightroom</span>
            <span className="tool"><i className="ps">Ps</i>Adobe Photoshop</span>
            <span className="tool"><i className="sn">🍃</i>Snapseed</span>
            <span className="tool dim">+ more as needed</span></div></div>
          <p className="note">Want editing included with your shoot? <b>Just mention it in your booking details.</b></p>
          <div className="cta"><a className="btn" href="#book">Book Me →</a><a className="btn ghost" href="https://wa.me/8801788069388" target="_blank" rel="noreferrer">Ask on WhatsApp</a></div>
        </div>
      </div>
    </section>

    <section id="about"><p className="mono cyan">03. // ABOUT</p><h2>Behind the Lens</h2>
      <div className="aboutGrid">
        <figure className="aboutPhoto"><img src="/photos/about.jpg" alt="Muzahid on duty with a Ronin gimbal"/>
          <figcaption><span className="mono">// mode: event_coverage</span><span className="script">On Duty</span><span className="mono small">RONIN · DIU, SAVAR, DHAKA</span></figcaption></figure>
        <div>
          <p className="lead">I'm Muzahid — a CSE student at <b>Daffodil International University</b> (Batch 69, CSE 69_M, class representative) who shoots professionally. Event and corporate coverage is my home ground: <b>100+ programmes</b> covered in <b>2+ years</b>, from seminars and workshops to convocation and campus life.</p>
          <div className="exp">
            <div className="card row"><img className="orglogo" src="/photos/cpc.png" alt="DIU CPC logo"/><div><h3>DIU CPC Core Committee member 2026 (Photographer)</h3><p>Computer &amp; Programming Club — covering club programmes, workshops and seminars.</p></div></div>
            <div className="card row"><img className="orglogo" src="/photos/skilljobs.png" alt="Skill Jobs logo"/><div><h3>Skill Jobs Media Team</h3><p>Media team photographer for Skill Jobs programmes and corporate sessions.</p></div></div>
          </div>
          <h3 className="gearH">Inside the Camera Bag</h3>
          <div className="gear">{[['Canon EOS 250D','Main body'],['50mm Prime','Portrait lens'],['18–135mm USM','Event zoom'],['External Flash','Low-light events']].map(g=><div className="card" key={g[0]}><strong>{g[0]}</strong><span>{g[1]}</span></div>)}</div>
        </div>
      </div>
    </section>

    <section id="book"><p className="mono cyan">04. // BOOK_ME</p><h2>Book a Shoot</h2>
      <p className="lead">Fill this in and it opens WhatsApp with your booking ready to send. Want editing included? Mention it in the details.</p>
      <form onSubmit={book}>
        <label>Your name<input required value={form.name} onChange={e=>F('name',e.target.value)} placeholder="Your name"/></label>
        <label>Phone / WhatsApp<input required value={form.phone} onChange={e=>F('phone',e.target.value)} placeholder="01XXXXXXXXX"/></label>
        <label>Shoot type<select value={form.eventType} onChange={e=>F('eventType',e.target.value)}>
          {['Event/Seminar','Portrait/Couple','Wedding/Holud','Campus/Convocation','Birthday/Family','Other'].map(t=><option key={t}>{t}</option>)}</select></label>
        <label>Date<input type="date" value={form.date} onChange={e=>F('date',e.target.value)}/></label>
        <label>Location<input value={form.location} onChange={e=>F('location',e.target.value)} placeholder="DIU, Savar, Dhaka"/></label>
        <label className="full">Details<textarea rows="3" value={form.details} onChange={e=>F('details',e.target.value)} placeholder="Tell me about your programme… (mention editing if you want it included)"/></label>
        <button className="btn big full" type="submit">Send Booking on WhatsApp →</button>
        {sent&&<p className="ok">WhatsApp opened with your booking — just press send there. ✓</p>}
      </form>
    </section>

    <section id="contact"><p className="mono cyan">05. // CONTACT</p><h2>Let's Talk</h2>
      <div className="socials">
        <a href="https://www.facebook.com/muzahid905" target="_blank" rel="noreferrer"><i className="fb">f</i><span>Facebook<small>facebook.com/muzahid905</small></span></a>
        <a href="https://t.me/muzahid905" target="_blank" rel="noreferrer"><i className="tg">✈</i><span>Telegram<small>@muzahid905</small></span></a>
        <a href="https://www.linkedin.com/in/muzahid905" target="_blank" rel="noreferrer"><i className="in">in</i><span>LinkedIn<small>muzahid905</small></span></a>
        <a href="https://wa.me/8801788069388" target="_blank" rel="noreferrer"><i className="wa">✆</i><span>WhatsApp<small>01788069388</small></span></a>
        <a href="mailto:abusalehmuzahid75@gmail.com"><i className="em">@</i><span>Email<small>abusalehmuzahid75@gmail.com</small></span></a>
      </div>
    </section>
    <footer><span className="mono">// shot &amp; color graded by Muzahid · Canon EOS 250D · DIU, Savar, Dhaka</span><span>© {new Date().getFullYear()} Muzahid</span></footer>
    <a className="floatWa" href="https://wa.me/8801788069388" target="_blank" rel="noreferrer" aria-label="WhatsApp">✆</a>

    {lb!==null&&<div className="lightbox" onClick={()=>setLb(null)}
      onTouchStart={e=>{window._tx=e.touches[0].clientX}}
      onTouchEnd={e=>{const d=e.changedTouches[0].clientX-(window._tx||0);if(Math.abs(d)>45)setLb(d<0?(lb+1)%list.length:(lb-1+list.length)%list.length)}}>
      <button className="x">✕</button><span className="count">{lb+1} / {list.length} · <b>{list[lb].cat.toUpperCase()}</b></span>
      <img src={list[lb].src} alt={list[lb].title} onClick={e=>e.stopPropagation()}/>
      <button className="nav prev" onClick={e=>{e.stopPropagation();setLb((lb-1+list.length)%list.length)}}>‹</button>
      <button className="nav next" onClick={e=>{e.stopPropagation();setLb((lb+1)%list.length)}}>›</button>
      <div className="cap"><strong>{list[lb].title}</strong><span className="mono">// by Muzahid · Canon EOS 250D · swipe or use ‹ ›</span></div>
    </div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
