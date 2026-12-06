import {useState} from 'react'
import {useL} from '../lang.js'
import {CLASSES,OPEN} from '../data.js'
export default function Classes(){
  const l=useL(),[k,setK]=useState('P'),[eq,setEq]=useState(false)
  const cl=CLASSES.find(c=>c.k===k),o=id=>k===id?.8:.22,sw=id=>k===id?3:1.5
  return <div>
    <div className="tabs" role="tablist">{CLASSES.map(c=><button key={c.k} role="tab" aria-selected={k===c.k} className={'tab'+(k===c.k?' on':'')} style={{'--c':c.c}} onClick={()=>setK(c.k)}>{c.k==='NPH'?'NP-Hard':c.k==='NPC'?'NP-Complete':c.k}</button>)}</div>
    <div className="two">
      <div className="panel center">
        <svg viewBox="0 0 520 290" className="chart" role="img" aria-label="P NP NP-Hard NP-Complete diagram">
          <defs><clipPath id="npc"><ellipse cx="190" cy="145" rx="150" ry="110"/></clipPath></defs>
          <ellipse cx="340" cy="145" rx="150" ry="110" fill="#b04a74" fillOpacity={o('NPH')} stroke="#b04a74" strokeWidth={sw('NPH')}/>
          <ellipse cx="190" cy="145" rx="150" ry="110" fill="#e7a3b9" fillOpacity={o('NP')} stroke="#d47a9b" strokeWidth={sw('NP')}/>
          <ellipse cx="340" cy="145" rx="150" ry="110" clipPath="url(#npc)" fill="#6e2c4d" fillOpacity={o('NPC')} stroke="#6e2c4d" strokeWidth={sw('NPC')}/>
          {eq?<ellipse cx="190" cy="145" rx="140" ry="100" fill="#9db596" fillOpacity={o('P')} stroke="#6f9a8d" strokeWidth={sw('P')}/>
             :<circle cx="105" cy="150" r="62" fill="#9db596" fillOpacity={o('P')} stroke="#6f9a8d" strokeWidth={sw('P')}/>}
          <g className="lbl"><text x={eq?150:105} y="155">{eq?'P = NP':'P'}</text>{!eq&&<text x="175" y="50">NP</text>}
          <text x={eq?265:268} y="150" fill="#fff">{eq?'NP-C ⊂ P':'NP-Complete'}</text><text x="410" y="150">NP-Hard</text></g>
        </svg>
        <button className="btn ghost" onClick={()=>setEq(e=>!e)}>{eq?l(['Tampilkan kemungkinan P ≠ NP','Show P ≠ NP view']):l(['Bagaimana jika P = NP?','What if P = NP?'])}</button>
        <p className="hint">{eq?l(['Jika P = NP, seluruh NP runtuh menjadi P dan masalah NP-Complete bisa dipecahkan cepat.','If P = NP, all of NP collapses into P and NP-Complete problems become quickly solvable.']):l(['Pandangan yang paling umum diyakini: P ≠ NP, ada masalah NP yang tidak ada di P.','The commonly believed view: P ≠ NP, some NP problems lie outside P.'])}</p>
      </div>
      <div className="panel" style={{'--c':cl.c}} key={k+l(['a','b'])}>
        <h3 className="pop">{l(cl.name)}</h3>
        <dl><dt>{l(['Definisi','Definition'])}</dt><dd>{l(cl.def)}</dd><dt>{l(['Karakteristik','Traits'])}</dt><dd>{l(cl.tr)}</dd>
        <dt>{l(['Contoh','Examples'])}</dt><dd>{l(cl.ex)}</dd><dt>{l(['Analogi','Analogy'])}</dt><dd>💡 {l(cl.an)}</dd></dl>
      </div>
    </div>
    <div className="note">🏆 {l(OPEN)}</div></div>
}
