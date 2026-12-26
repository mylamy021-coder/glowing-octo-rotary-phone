import Link from "next/link";
import { notFound } from "next/navigation";
import { courses,syllabus,routine,teachers,faqs } from "../../../data";
export default async function Page({params}){
  const c=courses[(await params).id]; if(!c) notFound();
  const cls=c.name.startsWith("Class")?c.name.slice(0,7):"";
  return(<div className="max-w-3xl space-y-8"><div><h1>{c.name}</h1><p>{c.time}। {c.subjects}</p><p className="my-3 font-semibold">{c.fee}</p><Link href="/admission" className="btn">ভর্তির আবেদন করুন</Link></div>
  <section><h2>সিলেবাস</h2>{syllabus.map(([s,t])=><p key={s} className="border-t border-line py-2"><b>{s}:</b> {t}</p>)}</section>
  <section><h2>রুটিন</h2>{routine.filter(r=>!cls||r[2]===cls||r[2]==="মডেল টেস্ট").map(r=><p key={r[0]}>{r.join(", ")}</p>)}</section>
  <section><h2>শিক্ষক</h2>{teachers.map(([n,s],i)=><p key={n}><Link href={`/teachers/${i}`} className="underline">{n}</Link>, {s}</p>)}</section>
  <section><h2>প্রশ্নোত্তর</h2>{faqs.map(([q,a])=><details key={q} className="py-2"><summary>{q}</summary><p>{a}</p></details>)}</section></div>);
}

import { courses as all } from "../../../data";
export const dynamicParams = false;
export const generateStaticParams = () => all.map((_, i) => ({ id: String(i) }));
