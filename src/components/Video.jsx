import {useState,useEffect,useRef} from 'react'
import {useL,useApp} from '../lang.js'
import {SCENES} from '../data.js'
const D=30,TOTAL=SCENES.length*D,mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`
export default function Video(){
  const l=useL(),{lang,mark}=useApp(),[t,setT]=useState(0),[play,setPlay]=useState(false),[cc,setCc]=useState('site'),[voice,setVoice]=useState(false)
  const sc=Math.min(SCENES.length-1,Math.floor(t/D)),ln=(t%D)<D/2?0:1,S=SCENES[sc],ccl=cc==='site'?lang:cc
  const canSpeak=typeof window!=='undefined'&&'speechSynthesis' in window
  useEffect(()=>{if(!play)return;const id=setInterval(()=>setT(x=>Math.min(TOTAL,x+0.1)),100);return()=>clearInterval(id)},[play])
  useEffect(()=>{if(t>=TOTAL&&play){setPlay(false);mark('video')}},[t,play])
  const last=useRef('')
  useEffect(()=>{if(!canSpeak)return
    if(!play||!voice||ccl==='off'){speechSynthesis.cancel();last.current='';return}
    const key=sc+'-'+ln+lang;if(last.current===key)return;last.current=key
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(S.s[ln][lang==='id'?0:1]);u.lang=lang==='id'?'id-ID':'en-US';u.rate=.95;speechSynthesis.speak(u)},[sc,ln,play,voice,lang,ccl])
  useEffect(()=>()=>{canSpeak&&speechSynthesis.cancel()},[])
  const sub=ccl==='off'?'':S.s[ln][ccl==='id'?0:1]
  return <div className="player">
    <div className="stage" style={{'--h':sc*36}} key={sc}>
      <div className="emo">{S.e.map((e,i)=><span key={i} style={{animationDelay:i*.35+'s'}}>{e}</span>)}</div>
      <h3>{l(S.t)}</h3><div className="dots">{SCENES.map((_,i)=><i key={i} className={i<=sc?'on':''}/>)}</div>
      {!play&&<button className="bigplay" aria-label="Play" onClick={()=>{if(t>=TOTAL)setT(0);setPlay(true)}}>▶</button>}
      {sub&&<div className="sub">{sub}</div>}
    </div>
    <div className="ctrl">
      <button className="btn" onClick={()=>{if(t>=TOTAL)setT(0);setPlay(p=>!p)}}>{play?'❚❚':'▶'}</button>
      <input type="range" min="0" max={TOTAL} step="1" value={t} aria-label="Seek" onChange={e=>{last.current='';setT(+e.target.value)}}/>
      <span className="time">{mmss(t)} / {mmss(TOTAL)}</span></div>
    <div className="ctrl vopts">
      <label>CC <select value={cc} onChange={e=>setCc(e.target.value)}><option value="site">{l(['Ikuti bahasa situs','Follow site language'])}</option><option value="id">Indonesia</option><option value="en">English</option><option value="off">{l(['Mati','Off'])}</option></select></label>
      {canSpeak&&<label><input type="checkbox" checked={voice} onChange={e=>setVoice(e.target.checked)}/> 🔊 {l(['Narasi suara','Voice narration'])}</label>}</div>
    <div className="chapters">{SCENES.map((s,i)=><button key={i} className={'chip'+(i===sc?' act':'')} style={{'--c':'#a7bda0'}} onClick={()=>{last.current='';setT(i*D)}}>{i+1}. {l(s.t)}</button>)}</div>
  </div>
}
