import React from 'react';
import {CONTACTS} from '../data/eventData';
export default function Footer(){return <footer><div className="ft"><h3>EVENT LEADS</h3><div className="leads">
  {CONTACTS.map(c=><div className="lead" key={c.name}>
    <div className="ph">{c.photo?<img src={c.photo} alt={c.name} className="h-full w-full rounded-full object-cover p-1"/>:c.name[0]}</div>
    <b>{c.name}</b><a href={`tel:${c.phone.replace(/ /g,'')}`}>{c.phone}</a></div>)}
  </div><img className="big" src="/assets/logo.png" alt="LUMORA 2.0"/><p className="tg">DESIGN THE UNSEEN</p>
  <p className="fm">13–14 February 2027 · Indoor Stadium, MACE<br/>MACE and GDG</p>
  <button className="up" onClick={()=>scrollTo({top:0,behavior:'smooth'})}>Back to top ↑</button></div></footer>}
