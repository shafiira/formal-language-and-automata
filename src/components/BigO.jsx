import {useState} from 'react'
import {useL} from '../lang.js'
import {BIGO} from '../data.js'
const fmt=v=>v<1e7?Math.round(v).toLocaleString('en-US'):v.toExponential(1)
export default function BigO(){
  const l=useL(),[N,setN]=useState(10),[hide,setHide]=useState([])
  const W=620,H=320,p=36,ym=Math.max(N*N,N*Math.log2(N),N)*1.1
  const X=x=>p+(x-1)/(N-1)*(W-p-12),Y=v=>H-p-Math.min(v/ym,1.5)*(H-p-12)
  const path=f=>Array.from({length:61},(_,i)=>{const x=1+i*(N-1)/60;return(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}).join(' ')
  const tgl=k=>setHide(h=>h.includes(k)?h.filter(x=>x!==k):[...h,k])
  return <div className="panel">
    <label className="slider">{l(['Ukuran input n =','Input size n ='])} <b>{N}</b>
      <input type="range" min="2" max="30" value={N} onChange={e=>setN(+e.target.value)}/></label>
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Big-O chart">
      <defs><clipPath id="cl"><rect x={p} y="0" width={W-p} height={H-p}/></clipPath></defs>
      <path d={`M${p} 8V${H-p}H${W-8}`} stroke="#a7bda0" fill="none" strokeWidth="2"/>
      <text x={W-8} y={H-10} textAnchor="end" className="ax">n</text><text x={p+6} y="16" className="ax">{l(['langkah','steps'])}</text>
      <g clipPath="url(#cl)">{BIGO.filter(b=>!hide.includes(b.k)).map(b=><path key={b.k} d={path(b.f)} fill="none" stroke={b.c} strokeWidth="3.5" strokeLinecap="round"/>)}</g>
    </svg>
    <div className="table">{BIGO.map(b=><div key={b.k} className={'row'+(hide.includes(b.k)?' off':'')}>
      <button className="chip" style={{'--c':b.c}} onClick={()=>tgl(b.k)} aria-pressed={!hide.includes(b.k)}>{b.k}</button>
      <div><b>{l(b.n)}</b><small>{l(b.e)}</small></div><code>{fmt(b.f(N))} {l(['langkah','steps'])}</code></div>)}</div>
    <p className="hint">{l(['Geser slider untuk melihat O(2ⁿ) melonjak keluar grafik. Ketuk label untuk menampilkan/menyembunyikan garis.','Drag the slider and watch O(2ⁿ) shoot off the chart. Tap a label to show/hide its line.'])}</p>
  </div>
}
