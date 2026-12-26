"use client";
import { useState } from "react";
import Link from "next/link";
import { sheets } from "../../data";
import Quiz from "../../components/Quiz";
export default function Page(){
  const [cls,setCls]=useState(""),[sub,setSub]=useState("");
  return(<><h1>পড়াশোনার উপকরণ</h1><div className="mb-4 flex flex-wrap gap-3">
    <select className="field !w-40" aria-label="ক্লাস" value={cls} onChange={e=>setCls(e.target.value)}><option value="">সব ক্লাস</option><option>5</option><option>8</option></select>
    <select className="field !w-40" aria-label="বিষয়" value={sub} onChange={e=>setSub(e.target.value)}><option value="">সব বিষয়</option>{[...new Set(sheets.map(s=>s.sub))].map(s=><option key={s}>{s}</option>)}</select></div>
    {sheets.map((s,i)=>(!cls||String(s.cls)===cls)&&(!sub||s.sub===sub)&&<p key={i} className="border-t border-line py-3"><Link href={`/resources/${i}`} className="underline">Class {s.cls} {s.sub} sheet</Link></p>)}
    <h2 className="mt-12">Quiz</h2><Quiz/></>);
}
