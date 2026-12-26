"use client";
import Link from "next/link";
import { useState } from "react";
import { slides } from "../data";
export default function Slider(){
  const [i,setI]=useState(0);const [img,title,text]=slides[i];
  const go=d=>setI((i+d+slides.length)%slides.length);
  return(<section className="grid items-center gap-8 lg:grid-cols-2">
    <div><h1>{title}</h1><p className="mb-6 text-lg">{text}</p>
      <div className="flex flex-wrap gap-3"><Link href="/admission" className="btn">ভর্তির আবেদন করুন</Link><Link href="/courses" className="btn btn-alt">কোর্স দেখুন</Link></div>
      <div className="mt-8 flex items-center gap-4"><button type="button" className="btn btn-alt" aria-label="আগের slide" onClick={()=>go(-1)}>‹</button><span>{i+1} / {slides.length}</span><button type="button" className="btn btn-alt" aria-label="পরের slide" onClick={()=>go(1)}>›</button></div></div>
    <img src={`/photos/${img}.svg`} alt={title} className="w-full"/>
  </section>);
}
