"use client";
import { useState } from "react";
import { students } from "../../data";
const subs=[["বাংলা",3],["ইংরেজি",-2],["গণিত",0],["বিজ্ঞান",1],["বাংলাদেশ ও বিশ্বপরিচয়",-2]];
export default function Page(){
  const [roll,setRoll]=useState(""),[exam,setExam]=useState(0),[cls,setCls]=useState(5);
  const score=x=>x.marks-exam*4;
  const s=students.find(x=>x.roll===roll.trim());
  return(<div className="max-w-xl"><h1>রেজাল্ট</h1>
    <select className="field mb-3" aria-label="পরীক্ষা" value={exam} onChange={e=>setExam(+e.target.value)}><option value="0">অক্টোবর মূল্যায়ন</option><option value="1">নভেম্বর মূল্যায়ন</option></select>
    <input className="field" aria-label="রোল" placeholder="রোল (যেমন 501)" value={roll} onChange={e=>setRoll(e.target.value)}/>
    {s&&<div className="mt-6"><h2>{s.name}, Class {s.cls}</h2><table className="w-full"><tbody>{subs.map(([n,d])=><tr key={n} className="border-b border-line"><td className="py-2">{n}</td><td>{score(s)+d} / 100</td></tr>)}<tr><th className="py-2 text-left">গড়</th><th className="text-left">{score(s)}</th></tr></tbody></table><button type="button" className="btn mt-3 print:hidden" onClick={()=>window.print()}>Marksheet print</button></div>}
    {!s&&roll&&<p className="mt-3">এই রোলে রেজাল্ট নেই।</p>}
    <div className="print:hidden"><h2 className="mt-12">মেধা তালিকা</h2><div className="mb-3 flex gap-3">{[5,8].map(c=><button type="button" key={c} className={`btn ${cls===c?"":"btn-alt"}`} onClick={()=>setCls(c)}>Class {c}</button>)}</div>
    <ol className="list-decimal pl-6">{students.filter(x=>x.cls===cls).sort((a,b)=>b.marks-a.marks).slice(0,10).map(x=><li key={x.roll} className="py-1">{x.name} (রোল {x.roll}): {score(x)}</li>)}</ol></div>
  </div>);
}
