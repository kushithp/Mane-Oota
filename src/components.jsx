import {useEffect,useRef,useState} from 'react'
import ART from './art.json'
import {SITE} from './config'
export const tel=`tel:${SITE.phone}`
export const Svg=({i})=><span style={{display:'contents'}} dangerouslySetInnerHTML={{__html:ART[i]}}/>
export const Ph=({v,l})=>v?<>{v}</>:<span className="ph" style={{color:'#2b1a14'}}>[{l}]</span>
export function Art({color,label,photo}){
  if(photo) return <img src={photo} alt={label} loading="lazy"/>
  return <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label+' (placeholder)'}><rect width="400" height="300" fill="#963F32"/><path d="M-10 190C90 110 300 100 410 170 330 270 100 300-10 190Z" fill="#3b6b2f"/><ellipse cx="200" cy="170" rx="85" ry="55" fill={color}/><ellipse cx="200" cy="162" rx="55" ry="32" fill="#fff" opacity=".25"/><text x="200" y="40" textAnchor="middle" fill="#F4E9D5" fontFamily="Cormorant Garamond,serif" fontSize="26">{label}</text></svg>
}
export function Reveal({children,className=''}){
  const r=useRef();const [on,set]=useState(false)
  useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);io.disconnect()}},{threshold:.15});io.observe(r.current);return()=>io.disconnect()},[])
  return <div ref={r} className={`rv ${on?'in':''} ${className}`}>{children}</div>
}
export function Loader(){
  const [d,s]=useState(false)
  useEffect(()=>{const t=setTimeout(()=>s(true),600);return()=>clearTimeout(t)},[])
  return <div id="load" className={d?'done':''} aria-hidden="true"><h2>MANE OOTA</h2></div>
}
export function Header(){
  const [o,s]=useState(false)
  const L=[['home','Home'],['about','About Us'],['menu','Our Menu'],['gallery','Gallery'],['heritage','Our Heritage'],['location','Location'],['contact','Contact']]
  return <header><div className="wrap">
    <a className="logo" href="#home" aria-label="Mane Oota home"><Svg i={0}/><b>MANE OOTA</b></a>
    <nav className={o?'open':''} aria-label="Main"><ul>{L.map(([id,t])=><li key={id}><a href={'#'+id} onClick={()=>s(false)}>{t}</a></li>)}</ul></nav>
    <a className="btn gold hdr-call" href={tel}>Call to order</a>
    <button className="burger" aria-label="Toggle menu" aria-expanded={o} onClick={()=>s(!o)}>{o?'×':'☰'}</button>
  </div></header>
}
export function Lightbox({item,onClose}){
  useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[onClose])
  if(!item) return null
  return <div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={e=>e.target===e.currentTarget&&onClose()}>
    <button aria-label="Close" onClick={onClose}>×</button><div><Art color={item.color} label={item.label} photo={item.photo}/></div></div>
}
