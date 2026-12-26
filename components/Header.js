"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
const menu=[["হোম","/"],["পরিচিতি",[["আমাদের কথা","/about"],["শিক্ষক","/teachers"],["গ্যালারি","/gallery"],["প্রশ্নোত্তর","/faq"]]],["কোর্স","/courses"],["শিক্ষার্থী",[["তালিকা","/students"],["রেজাল্ট","/results"],["উপকরণ","/resources"]]],["নোটিশ","/notices"],["যোগাযোগ","/contact"]];
export default function Header(){
  const [open,setOpen]=useState(false),[sub,setSub]=useState("");
  const path=usePathname();
  const close=()=>{setOpen(false);setSub("");};
  const item=(t,h)=><Link key={h} href={h} onClick={close} className={`block py-2 hover:text-red ${path===h?"font-semibold text-green":""}`}>{t}</Link>;
  return(<>
    <div className="bg-green px-5 py-2 text-center text-sm text-white">নতুন ব্যাচে ভর্তি চলছে। ফোন: <a href="tel:01700000000" className="underline">01700-000000</a></div>
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <Link href="/" onClick={close} className="flex items-center gap-3 font-head text-xl font-bold text-green"><img src="/logo.svg" alt="" width="40" height="40"/>The Scholars</Link>
        <button type="button" className="rounded border border-line px-3 py-1 lg:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"বন্ধ":"মেনু"}</button>
        <nav className={`${open?"block":"hidden"} w-full lg:flex lg:w-auto lg:items-center lg:gap-6`}>
          {menu.map(([t,h])=>typeof h==="string"?item(t,h):<div key={t} className="relative"><button type="button" className="py-2" aria-expanded={sub===t} onClick={()=>setSub(sub===t?"":t)}>{t} ▾</button>
            {sub===t&&<div className="pl-4 lg:absolute lg:w-44 lg:border lg:border-line lg:bg-white lg:px-4">{h.map(([a,b])=>item(a,b))}</div>}</div>)}
          <Link href="/admission" onClick={close} className="btn">ভর্তি</Link>
        </nav>
      </div>
    </header>
  </>);
}
