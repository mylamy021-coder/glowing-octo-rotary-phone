"use client";
import { useState } from "react";
import { courses } from "../../data";
const steps=[[["name","শিক্ষার্থীর নাম"],["school","স্কুলের নাম"]],[["guardian","অভিভাবকের নাম"],["phone","ফোন (১১ সংখ্যা, ইংরেজিতে)"]]];
export default function Page(){
  const [step,setStep]=useState(0),[d,setD]=useState({course:courses[0].name}),[id,setId]=useState("");
  const next=e=>{e.preventDefault();if(step<2)setStep(step+1);else setId("TS-"+String(Date.now()).slice(-6));};
  const set=k=>e=>setD({...d,[k]:e.target.value});
  if(id)return(<div className="max-w-md border-2 border-green p-6"><h1>আবেদন slip</h1><p><b>ID:</b> {id}</p>{[...steps.flat(),["course","কোর্স"]].map(([k,t])=><p key={k}><b>{t.split(" (")[0]}:</b> {d[k]}</p>)}<button type="button" className="btn mt-4 print:hidden" onClick={()=>window.print()}>Print / PDF</button></div>);
  return(<form onSubmit={next} className="max-w-md space-y-4"><h1>ভর্তির আবেদন</h1><p>ধাপ {step+1} / 3</p>
    {step<2?steps[step].map(([k,t])=><label key={k} className="block">{t}<input required className="field" value={d[k]||""} onChange={set(k)} pattern={k==="phone"?"01[3-9][0-9]{8}":".*\\S.*"}/></label>)
    :<label className="block">কোর্স<select className="field" value={d.course} onChange={set("course")}>{courses.map(c=><option key={c.name}>{c.name}</option>)}</select></label>}
    <div className="flex gap-3">{step>0&&<button type="button" className="btn btn-alt" onClick={()=>setStep(step-1)}>পেছনে</button>}<button className="btn">{step<2?"পরের ধাপ":"আবেদন জমা দিন"}</button></div>
  </form>);
}
