import {useState} from 'react'
import {useL} from '../lang.js'
export default function Cards({items}){
  const l=useL(),[open,setOpen]=useState(null)
  return <div className="grid">{items.map((c,i)=>
    <button key={i} className={'card'+(open===i?' open':'')} aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
      <span className="ico">{c[0]}</span><h3>{l(c[1])}</h3><p>{l(c[2])}</p>
      <span className="more"><span><em>{l(c[3])}</em></span></span>
      <span className="chev">{open===i?'−':'+'}</span>
    </button>)}</div>
}
