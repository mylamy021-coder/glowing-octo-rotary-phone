"use client";
import { useState } from "react";
import Link from "next/link";
import { courses } from "../../data";
import PayButton from "../../components/PayButton";
export default function Page(){
  const [f,setF]=useState("");
  return(<><h1>কোর্স ও ফি</h1>
  <div className="mb-6 flex gap-3">{[["","সব"],["5","Class 5"],["8","Class 8"]].map(([v,t])=><button type="button" key={t} aria-pressed={f===v} className={`btn ${f===v?"":"btn-alt"}`} onClick={()=>setF(v)}>{t}</button>)}</div>
  {courses.map((c,i)=>(!f||(c.name+c.subjects).includes(f))&&<section key={c.name} className="grid gap-4 border-t border-line py-6 sm:grid-cols-[1fr_2fr_auto]">
    <h2><Link href={`/courses/${i}`} className="underline">{c.name}</Link></h2><p>{c.time}<br/>{c.subjects}</p><div><p className="mb-2 font-semibold">{c.fee}</p><PayButton/></div></section>)}</>);
}
