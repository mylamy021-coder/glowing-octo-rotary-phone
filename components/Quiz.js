"use client";
import { useEffect, useState } from "react";
import { quiz } from "../data";
export default function Quiz(){
  const [ans,setAns]=useState({}),[done,setDone]=useState(false),[on,setOn]=useState(false),[left,setLeft]=useState(300);
  useEffect(()=>{if(!on||done)return;if(!left){setDone(true);return;}const t=setTimeout(()=>setLeft(left-1),1000);return()=>clearTimeout(t);},[on,done,left]);
  const score=quiz.filter((q,i)=>ans[i]===q[2]).length;
  if(!on)return <button type="button" className="btn" onClick={()=>setOn(true)}>Quiz শুরু করো (৫ মিনিট)</button>;
  return(<div className="max-w-prose"><p className="mb-4 font-semibold" role="timer">বাকি সময়: {Math.floor(left/60)}:{String(left%60).padStart(2,"0")}</p>
    {quiz.map(([q,opts,right],i)=><fieldset key={q} className="mb-5"><legend className="font-semibold">{q}</legend>
      {opts.map((o,j)=><label key={o} className="mr-5 inline-block py-1"><input type="radio" name={"q"+i} className="mr-2" disabled={done} checked={ans[i]===j} onChange={()=>setAns({...ans,[i]:j})}/>{o}</label>)}
      {done&&ans[i]!==right&&<p className="text-red">সঠিক উত্তর: {opts[right]}</p>}</fieldset>)}
    <button type="button" className="btn" onClick={()=>{if(done){setAns({});setLeft(300);}setDone(!done);}}>{done?"আবার দাও":"উত্তর জমা দাও"}</button>
    {done&&<p className="mt-3 font-head text-2xl">স্কোর: {score} / {quiz.length}</p>}
  </div>);
}
