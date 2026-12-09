import {useState} from 'react'
import {SITE} from './config'
import {MENU,PRICES,PHOTOS,DISH_PHOTOS,CHEF_PHOTOS,COL,GALLERY} from './data'
import {tel,Svg,Ph,Art,Reveal,Loader,Header,Lightbox} from './components'
const mapsDir=`https://www.google.com/maps/dir/?api=1&destination=${SITE.mapQuery}`
const mapsOpen=`https://maps.google.com/?q=${SITE.mapQuery}`
const Link=({v,l})=>v?<a href={v} target="_blank" rel="noopener">{l}</a>:<Ph l={l}/>
function Menu(){
  const keys=Object.keys(MENU);const [k,setK]=useState(keys[0]);const [dish,setDish]=useState(null)
  const activePhoto=(k==="Chef's Specials"&&dish&&CHEF_PHOTOS[dish])||(dish&&DISH_PHOTOS[dish])||PHOTOS[k]
  const activeLabel=dish||k
  return <section className="sec" id="menu"><div className="wrap">
    <h2 className="t">Our Menu</h2><p className="sub">Freshly prepared daily. Call us to order takeaway.</p>
    <div className="tabs" role="tablist">{keys.map(x=><button key={x} role="tab" aria-selected={x===k} onClick={()=>{setK(x);setDish(null)}}>{x}</button>)}</div>
    <div className="menu" key={k}>
      <div className="pic"><Art color={COL[k]} label={activeLabel} photo={activePhoto}/></div>
      <ul className="items">{MENU[k].map(n=>{
        const photo=(k==="Chef's Specials"&&CHEF_PHOTOS[n])||DISH_PHOTOS[n]||PHOTOS[k]
        return <li key={n} className={dish===n?'active':''} onMouseEnter={()=>setDish(n)} onClick={()=>setDish(n)}>
          <div className="dish-info">{photo&&<img className="dish-thumb" src={photo} alt={n} loading="lazy"/>}<span>{n}</span></div>
          <i>{PRICES[n]||'Price: to be added'}</i>
        </li>
      })}</ul>
    </div></div></section>
}
function Gallery(){
  const [sel,setSel]=useState(null)
  return <section className="sec" id="gallery"><div className="wrap">
    <h2 className="t">Food Gallery</h2><p className="sub">Click any image to enlarge.</p>
    <div className="gal">{GALLERY.map(g=><button key={g.label} aria-label={'View '+g.label} onClick={()=>setSel(g)}><Art color={g.color} label={g.label} photo={g.photo}/><span>{g.label}</span></button>)}</div>
    <Lightbox item={sel} onClose={()=>setSel(null)}/></div></section>
}
export default function App(){
  const d=SITE.designer,s=SITE.social
  return <>
  <Loader/><Header/>
  <main>
   <section className="hero" id="home"><div className="wrap">
     <div><h1>MANE OOTA</h1><h2>Taste the Tradition of Tulunadu</h2>
      <p>Authentic Mangalorean home-style cuisine. Fresh, traditional, homemade.</p>
      <div className="cta"><a className="btn gold" href="#menu">Explore menu</a><a className="btn line" href={tel}>Call to order</a></div></div>
     <img className="plate hero-photo" src="/images/hero-spread.jpg" alt="Authentic Mangalorean food spread on a banana leaf with neer dosa, boiled rice, chicken curry, and coastal sides"/></div><Svg i={2}/></section>
   <section className="sec about" id="about"><div className="wrap"><Reveal>
     <h2>About Mane Oota</h2>
     <p>Mane Oota means a meal at home. We cook Mangalorean food the way it is cooked in Tulunadu kitchens: fresh ingredients, traditional recipes and a warm welcome at the table.</p>
     <ul><li>Traditional flavours</li><li>Fresh ingredients</li><li>Homemade cooking inspiration</li><li>Warm hospitality</li></ul>
     <a className="btn gold" href="#menu">See what we serve</a></Reveal><Svg i={3}/></div></section>
   <Menu/>
   <section className="chef"><div className="wrap"><h2>Chef's Specials</h2>
     <ul>{MENU["Chef's Specials"].map(x=><li key={x}><div className="chef-pic"><img src={CHEF_PHOTOS[x]||DISH_PHOTOS[x]} alt={x} loading="lazy"/></div><span>{x}</span></li>)}</ul>
     <p className="add">Optional add-ons: {MENU["Optional Add-ons"].join(', ')}</p></div></section>
   <Gallery/>
   <section className="sec heritage" id="heritage" style={{background:'#ecdcc0'}}><div className="wrap"><Reveal>
     <h2>Our Tulunadu heritage</h2>
     <p>Mane Oota draws on the food and culture of coastal Karnataka, the land of Tulunadu. Yakshagana, the night-long dance-drama of the coast, and Bhoota Kola, the ritual worship of guardian spirits, are living traditions of the region.</p>
     <p>The white line drawings on this site are inspired by folk wall-painting. They borrow its style, which is a separate tradition from the art of Tulunadu.</p></Reveal><Svg i={4}/></div></section>
   <section className="sec take" id="takeaway"><div className="wrap">
     <h2 className="t" style={{color:'var(--ink)'}}>Takeaway: call to order</h2>
     <p>We do not take online orders. Pick your dishes from the menu and call us.</p>
     <ol className="steps"><li>Browse the menu and choose your dishes.</li><li>Tap Call to order.</li><li>Tell us your order. We confirm it and your pickup time.</li><li>We prepare and pack it. You collect it.</li></ol>
     <a className="btn dark" href={tel}>Call to order</a>
     <p className="note">Phone: <Ph v={SITE.phoneDisplay} l="PHONE NUMBER, to be added"/></p></div></section>
   <section className="sec loc" id="location"><div className="wrap"><div>
     <h2 className="t">Find us</h2><p>MANE OOTA<br/>Lakshmi Complex, Old Gate,<br/>Sullia, Karnataka 574239, India.</p>
     <p className="cta"><a className="btn dark" target="_blank" rel="noopener" href={mapsDir}>Get directions</a>
     <a className="btn dark" style={{background:'transparent',color:'var(--green)'}} target="_blank" rel="noopener" href={mapsOpen}>Open in Google Maps</a></p></div>
     <iframe className="map" title="Mane Oota on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${SITE.mapQuery}&output=embed`}/></div></section>
   <section className="sec contact" id="contact"><div className="wrap">
     <h2 style={{fontSize:'clamp(2.2rem,5vw,3rem)'}}>Contact</h2>
     <dl><dt>Phone</dt><dd><Ph v={SITE.phoneDisplay} l="PHONE NUMBER"/></dd><dt>Address</dt><dd>Lakshmi Complex, Old Gate, Sullia, Karnataka 574239</dd>
     <dt>Opening hours</dt><dd><Ph v={SITE.hours} l="OPENING HOURS"/></dd>
     <dt>Social</dt><dd><Link v={s.instagram} l="Instagram"/> · <Link v={s.facebook} l="Facebook"/> · <Link v={s.youtube} l="YouTube"/></dd></dl>
     <a className="btn gold" href={tel}>Call to order</a></div></section>
  </main>
  <footer><div className="wrap">
    <div><h3>MANE OOTA</h3><p>Authentic Mangalorean Home-Style Cuisine<br/>Fresh • Traditional • Homemade</p><p>Lakshmi Complex, Old Gate, Sullia, Karnataka 574239</p></div>
    <div><h3>Explore</h3><ul><li><a href="#menu">Our Menu</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#location">Location</a></li><li><a href="#contact">Contact</a></li></ul></div>
    <div><h3>Designed &amp; Developed By</h3><ul><li><Ph v={d.name} l="Designer name"/> · <Ph v={d.role} l="Role"/></li>
     <li>Portfolio: <Link v={d.portfolio} l="Portfolio"/> · Email: <Link v={d.email&&'mailto:'+d.email} l="Email"/></li>
     <li>LinkedIn: <Link v={d.linkedin} l="LinkedIn"/> · Instagram: <Link v={d.instagram} l="Instagram"/></li></ul></div>
    <div className="cred">© Mane Oota. All rights reserved.</div></div></footer>
  <a className="btn gold sticky" href={tel}>Call to order</a>
  </>
}
