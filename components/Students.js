"use client";
import { useState } from "react";
import { students } from "../data";
export default function Students(){
  const [q,setQ]=useState(""),[cls,setCls]=useState(""),[batch,setBatch]=useState(""),[page,setPage]=useState(0);
  const list=students.filter(s=>(!cls||String(s.cls)===cls)&&(!batch||s.batch===batch)&&(s.name+s.roll).includes(q.trim()));
  const pages=Math.max(1,Math.ceil(list.length/10)),cur=Math.min(page,pages-1);
  return(<>
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <input className="field" aria-label="খুঁজুন" placeholder="নাম বা রোল (ইংরেজি সংখ্যা)" value={q} onChange={e=>setQ(e.target.value)}/>
      <select className="field sm:w-48" aria-label="ক্লাস" value={cls} onChange={e=>setCls(e.target.value)}><option value="">সব ক্লাস</option><option value="5">Class 5</option><option value="8">Class 8</option></select>
      <select className="field sm:w-48" aria-label="ব্যাচ" value={batch} onChange={e=>setBatch(e.target.value)}><option value="">সব ব্যাচ</option><option>সকাল</option><option>বিকাল</option></select>
    </div>
    <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b-2 border-ink">{["রোল","নাম","ক্লাস","ব্যাচ"].map(h=><th key={h} className="py-2 pr-4">{h}</th>)}</tr></thead>
    <tbody>{list.slice(cur*10,cur*10+10).map(s=><tr key={s.roll} className="border-b border-line"><td className="py-3 pr-4">{s.roll}</td><td className="pr-4">{s.name}</td><td>{s.cls}</td><td>{s.batch}</td></tr>)}</tbody></table></div>
    <div className="mt-4 flex items-center gap-4"><button type="button" className="btn btn-alt" disabled={!cur} onClick={()=>setPage(cur-1)}>আগের</button><span>{cur+1} / {pages}</span><button type="button" className="btn btn-alt" disabled={cur===pages-1} onClick={()=>setPage(cur+1)}>পরের</button></div>
    {!list.length&&<p className="py-4">কিছু পাওয়া যায়নি। অন্য নাম বা রোল দিয়ে খুঁজুন।</p>}
  </>);
}
