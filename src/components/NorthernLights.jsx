import React,{useEffect,useRef} from 'react';
const RIBBONS=[[.18,'47,125,255',1],[.42,'53,200,255',-1.4],[.68,'107,77,255',.8]];
export default function NorthernLights(){
  const ref=useRef(null);
  useEffect(()=>{
    const a=ref.current,A=a.getContext('2d');let w,h,id;
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size=()=>{w=innerWidth;h=innerHeight;a.width=Math.ceil(w/6);a.height=Math.ceil(h/6)};
    size();addEventListener('resize',size);
    const loop=ms=>{const t=still?3:ms/1000;A.clearRect(0,0,a.width,a.height);A.globalCompositeOperation='lighter';
      RIBBONS.forEach(([b,c,s],k)=>{
        const p=((t+k*.5)%7)/7,env=p<.82?Math.sin(Math.PI*p/.82)**.6:0;
        for(let x=0;x<a.width;x+=2){const X=x*6,y=h*b+Math.sin(X*.006+t*s)*70+Math.sin(X*.013-t*1.7+k)*35;
          const len=130+90*Math.sin(X*.02+t*2+k*2),al=Math.max(.16+.14*Math.sin(X*.035-t*3+k),.03)*env;
          const g=A.createLinearGradient(0,(y-len)/6,0,(y+40)/6);
          g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.8,`rgba(${c},${al})`);g.addColorStop(1,`rgba(${c},0)`);
          A.fillStyle=g;A.fillRect(x,(y-len)/6,2,(len+40)/6)}});
      if(!still)id=requestAnimationFrame(loop)};
    id=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',size)};
  },[]);
  return <canvas ref={ref} className="nl" aria-hidden="true" />;
}
