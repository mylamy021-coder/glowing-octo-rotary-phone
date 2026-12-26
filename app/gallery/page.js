"use client";
import { useEffect, useRef, useState } from "react";
import { gallery,galleryPhotos } from "../../data";
const cats=["ক্লাস","পরীক্ষা","আয়োজন","আয়োজন","ক্লাস","আয়োজন"];
export default function Page(){
  const [cat,setCat]=useState(""),[i,setI]=useState(null),ref=useRef(null);
  useEffect(()=>{if(i!==null&&!ref.current.open)ref.current.showModal();},[i]);
  return(<><h1>গ্যালারি</h1>
    <div className="mb-6 flex flex-wrap gap-3">{["","ক্লাস","পরীক্ষা","আয়োজন"].map(c=><button type="button" key={c} aria-pressed={cat===c} className={`btn ${cat===c?"":"btn-alt"}`} onClick={()=>setCat(c)}>{c||"সব"}</button>)}</div>
    <div className="grid gap-6 sm:grid-cols-3">{gallery.map((g,n)=>(!cat||cats[n]===cat)&&<button type="button" key={g} onClick={()=>setI(n)} className="text-left"><img src={`/photos/${galleryPhotos[n]}.svg`} alt={g} className="w-full"/><span>{g}</span></button>)}</div>
    <dialog ref={ref} onClose={()=>setI(null)} className="w-[min(92vw,900px)] p-4 backdrop:bg-black/70">{i!==null&&<><img src={`/photos/${galleryPhotos[i]}.svg`} alt={gallery[i]} className="w-full"/><div className="mt-3 flex items-center justify-between"><p>{gallery[i]}</p><button type="button" className="btn" onClick={()=>ref.current.close()}>বন্ধ</button></div></>}</dialog>
  </>);
}
