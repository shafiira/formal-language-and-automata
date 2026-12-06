import {useState} from 'react'
import {useL,useApp} from '../lang.js'
import {QUIZ} from '../data.js'
export default function Quiz(){
  const l=useL(),{mark}=useApp(),[i,setI]=useState(0),[ans,setAns]=useState([]),[picked,setPicked]=useState(null),[end,setEnd]=useState(false)
  const q=QUIZ[i],score=ans.filter((a,k)=>a===QUIZ[k].a).length
  const pick=n=>{if(picked!==null)return;setPicked(n);setAns(a=>[...a,n])}
  const next=()=>{if(i+1>=QUIZ.length){setEnd(true);mark('quiz')}else{setI(i+1);setPicked(null)}}
  const redo=()=>{setI(0);setAns([]);setPicked(null);setEnd(false)}
  if(end)return <div className="panel center"><div className="score">{score}<small>/{QUIZ.length}</small></div>
    <p className="big">{score>=8?l(['Luar biasa! 🌸','Wonderful! 🌸']):score>=5?l(['Bagus, sedikit lagi! 🌿','Nice, almost there! 🌿']):l(['Ayo pelajari lagi materinya 💪','Review the lessons and try again 💪'])}</p>
    <div className="review">{QUIZ.map((x,k)=><details key={k}><summary className={ans[k]===x.a?'ok':'bad'}>{ans[k]===x.a?'✓':'✗'} {k+1}. {l(x.q)}</summary>
      <p>{l(['Jawaban benar','Correct answer'])}: <b>{l(x.o[x.a])}</b></p><p>{l(x.e)}</p></details>)}</div>
    <button className="btn" onClick={redo}>↻ {l(['Ulangi kuis','Retake quiz'])}</button></div>
  return <div className="panel"><div className="qbar"><i style={{width:(i+(picked!==null))/QUIZ.length*100+'%'}}/></div>
    <small>{l(['Pertanyaan','Question'])} {i+1}/{QUIZ.length} · {l(['Skor','Score'])} {score}</small><h3>{l(q.q)}</h3>
    <div className="opts">{q.o.map((o,n)=><button key={n} onClick={()=>pick(n)} className={'opt'+(picked===null?'':n===q.a?' right':n===picked?' wrong':' dim')}>{String.fromCharCode(65+n)}. {l(o)}</button>)}</div>
    {picked!==null&&<div className="note pop"><b>{picked===q.a?l(['Benar! ✓','Correct! ✓']):l(['Belum tepat ✗','Not quite ✗'])}</b> {l(q.e)}</div>}
    {picked!==null&&<button className="btn" onClick={next}>{i+1>=QUIZ.length?l(['Lihat hasil','See results']):l(['Lanjut','Next'])}</button>}</div>
}
