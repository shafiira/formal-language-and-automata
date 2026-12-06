import {useState,useEffect} from 'react'
import {useL} from '../lang.js'
const NUMS=[3,9,8,4,5,7],T=33,sum=m=>NUMS.reduce((s,x,i)=>s+((m>>i)&1?x:0),0)
const Chips=({mask,onClick})=><div className="chips">{NUMS.map((x,i)=><button key={i} disabled={!onClick} onClick={()=>onClick&&onClick(i)} className={'num'+((mask>>i)&1?' on':'')}>{x}</button>)}</div>
export default function Sim(){
  const l=useL(),[sel,setSel]=useState(0),[cur,setCur]=useState(0),[run,setRun]=useState(false)
  useEffect(()=>{if(!run)return;const id=setTimeout(()=>{const n=cur+1;setCur(n);if(sum(n)===T||n>=63)setRun(false)},70);return()=>clearTimeout(id)},[run,cur])
  const found=sum(cur)===T&&cur>0,ok=sum(sel)===T
  return <div className="two">
    <div className="panel"><h3>🔎 {l(['Mencari solusi','Finding a solution'])}</h3>
      <p>{l([`Pilih angka-angka yang jumlahnya tepat ${T}. Komputer mencoba semua kombinasi satu per satu.`,`Pick numbers that add up to exactly ${T}. The computer tries every combination one by one.`])}</p>
      <Chips mask={cur}/><p className="big">{l(['Percobaan','Tries'])}: <b>{cur}</b> / 63 · {l(['jumlah','sum'])} = {sum(cur)}</p>
      <div className="btns"><button className="btn" onClick={()=>{if(found||cur>=63)setCur(0);setRun(r=>!r)}}>{run?l(['Jeda','Pause']):l(['Mulai mencari','Start searching'])}</button>
      <button className="btn ghost" onClick={()=>{setRun(false);setCur(0)}}>{l(['Ulangi','Restart'])}</button></div>
      {found&&<p className="ok">✓ {l([`Ketemu setelah ${cur} percobaan!`,`Found after ${cur} tries!`])}</p>}</div>
    <div className="panel"><h3>✅ {l(['Memverifikasi solusi','Verifying a solution'])}</h3>
      <p>{l(['Ketuk angka untuk membuat tebakanmu. Memeriksanya hanya butuh satu kali penjumlahan.','Tap numbers to make your guess. Checking it takes just one addition.'])}</p>
      <Chips mask={sel} onClick={i=>setSel(s=>s^(1<<i))}/>
      <p className={'big '+(ok?'ok':'')}>{l(['Jumlah','Sum'])} = <b>{sum(sel)}</b> {sel>0&&(ok?'✓ '+l(['Benar!','Correct!']):'✗ '+l(['Belum tepat','Not yet']))}</p>
      <div className="btns"><button className="btn ghost" onClick={()=>setSel(62)}>{l(['Tampilkan satu solusi','Show a solution'])}</button>
      <button className="btn ghost" onClick={()=>setSel(0)}>{l(['Kosongkan','Clear'])}</button></div></div>
    <p className="hint wide">{l(['Menemukan: sampai 2⁶ = 64 kombinasi (dan melipat dua tiap tambah satu angka). Memverifikasi: 1 penjumlahan. Inilah gambaran perbedaan "sulit dicari, mudah dicek" pada kelas NP.','Finding: up to 2⁶ = 64 combinations (doubling with every extra number). Verifying: one addition. This is the "hard to find, easy to check" idea behind NP.'])}</p>
  </div>
}
