import {useState,useEffect} from 'react'
import {Ctx,useApp,useL} from './lang.js'
import {UI,A,B,C} from './data.js'
import Cards from './components/Cards.jsx'
import BigO from './components/BigO.jsx'
import Sim from './components/Sim.jsx'
import Classes from './components/Classes.jsx'
import Video from './components/Video.jsx'
import Quiz from './components/Quiz.jsx'
const KEYS=['a','b','c','d','video','quiz']
const Mark=({k})=>{const {done,mark}=useApp(),l=useL(),d=done.includes(k)
  return <button className={'btn mark'+(d?' ghost':'')} onClick={()=>mark(k,!d)}>{d?l(UI.isLearned):l(UI.learned)}</button>}
const Sec=({id,title,intro,alt,children,m})=><section id={id} className={'band'+(alt?' alt':'')}><div className="sec"><h2>{title}</h2>{intro&&<p className="intro">{intro}</p>}{children}{m&&<Mark k={id}/>}</div></section>
function Page({setLang,reset}){
  const {lang,done}=useApp(),l=useL(),pct=Math.round(done.length/KEYS.length*100)
  const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  return <>
    <header className="nav"><b className="logo">🌸 Complexity</b>
      <nav>{Object.keys(UI.nav).map(k=><a key={k} href={'#'+k}>{l(UI.nav[k])}</a>)}</nav>
      <span className="pill" title={l(UI.prog)}>{pct}%</span>
      <div className="lang" role="group" aria-label="Language">{['id','en'].map(x=><button key={x} className={lang===x?'on':''} onClick={()=>setLang(x)}>{x.toUpperCase()}</button>)}</div></header>
    <section className="hero"><span className="blob b1"/><span className="blob b2"/>
      <div className="hero-in"><div><p className="tag">Formal Language and Automata</p><h1>Understanding Computational Complexity</h1><p className="intro">{l(UI.heroSub)}</p>
        <div className="btns"><button className="btn" onClick={()=>go('a')}>{l(UI.start)}</button><button className="btn ghost" onClick={()=>go('video')}>▶ {l(UI.watch)}</button></div></div>
        <svg viewBox="0 0 320 230" className="hero-art" aria-hidden="true"><path d="M10 215H310M10 215V10" stroke="#a7bda0" strokeWidth="3" fill="none"/>
          {[['M10 200C80 190 170 140 300 110','#6f9a8d'],['M10 200L300 120','#e7a3b9'],['M10 200Q190 195 300 45','#b04a74'],['M10 200Q230 196 265 12','#6e2c4d']].map(([d,c],i)=><path key={i} className="draw" style={{animationDelay:i*.35+'s'}} d={d} stroke={c} strokeWidth="5" strokeLinecap="round" fill="none"/>)}</svg></div></section>
    <section className="band"><div className="sec"><h2>{l(UI.prog)}</h2><div className="bar"><i style={{width:pct+'%'}}/></div>
      <div className="chips">{KEYS.map(k=><button key={k} className={'chip'+(done.includes(k)?' act':'')} style={{'--c':'#a7bda0'}} onClick={()=>go(k)}>{done.includes(k)?'✓ ':'○ '}{l(UI.items[k])}</button>)}</div>
      <button className="btn ghost" onClick={reset}>{l(UI.reset)}</button></div></section>
    <Sec id="a" m title={l(['A. Apa itu Computational Complexity?','A. What is Computational Complexity?'])}><p className="hint">{l(UI.tap)}</p><Cards items={A}/></Sec>
    <Sec id="b" m alt title={l(['B. Bagaimana cara mengukurnya?','B. How to measure it?'])}><p className="hint">{l(UI.tap)}</p><Cards items={B}/><h3 className="sub-h">{l(['Bandingkan pertumbuhannya','Compare the growth'])}</h3><BigO/>
      <h3 className="sub-h">{l(['Simulasi: mencari vs memverifikasi','Simulation: finding vs verifying'])}</h3><Sim/></Sec>
    <Sec id="c" m title={l(['C. Hubungannya dengan Formal Language & Automata','C. Link to Formal Language & Automata'])}><p className="hint">{l(UI.tap)}</p><Cards items={C}/></Sec>
    <Sec id="d" m alt title={l(['D. Memahami kelas masalah','D. Understanding problem classes'])}><Classes/></Sec>
    <Sec id="video" m title={l(['Video animasi pembelajaran (±5 menit)','Animated lesson (~5 min)'])}><Video/></Sec>
    <Sec id="quiz" alt title={l(['Kuis: uji pemahamanmu','Quiz: test yourself'])}><Quiz/></Sec>
    <footer id="about" className="band foot"><div className="sec"><h2>{l(['Tentang pembuat','About the author'])}</h2>
      <dl className="about"><dt>{l(['Nama','Name'])}</dt><dd>Afifah Shafira Putri Meima</dd><dt>NIM</dt><dd>D121251063</dd><dt>{l(['Kelas','Class'])}</dt><dd>Teknik Informatika C</dd><dt>{l(['Mata Kuliah','Course'])}</dt><dd>Formal Language and Automata</dd></dl></div></footer></>
}
export default function App(){
  const [lang,setLang]=useState(()=>localStorage.getItem('lang')||'id')
  const [done,setDone]=useState(()=>{try{return JSON.parse(localStorage.getItem('done'))||[]}catch{return[]}})
  useEffect(()=>{localStorage.setItem('lang',lang);document.documentElement.lang=lang},[lang])
  useEffect(()=>{localStorage.setItem('done',JSON.stringify(done))},[done])
  const mark=(k,v=true)=>setDone(d=>v?[...new Set([...d,k])]:d.filter(x=>x!==k))
  return <Ctx.Provider value={{lang,done,mark}}><Page setLang={setLang} reset={()=>setDone([])}/></Ctx.Provider>
}
