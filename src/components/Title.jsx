import React from 'react';
const C=['#4285F4','#EA4335','#FBBC04','#34A853'];
export default function Title({text,label}){
  const words=text.split(' '),last=words.pop();let k=0;
  return <>{label&&<p className="label">{label}</p>}<h2 className="title" aria-label={text}>{words.length?words.join(' ')+' ':''}{[...last].map((c,i)=><span key={i} aria-hidden="true" style={{color:/\w/.test(c)?C[k++%4]:undefined}}>{c}</span>)}</h2></>;
}
