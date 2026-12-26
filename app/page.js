import Link from "next/link";
import Slider from "../components/Slider";
import { courses,teachers,students,reasons,reviews,notices,faqs,galleryPhotos } from "../data";
const Section=({title,href,children})=><section className="mt-20"><div className="mb-6 flex items-baseline justify-between gap-4"><h2 className="!mb-0">{title}</h2>{href&&<Link href={href} className="underline">সব দেখুন</Link>}</div>{children}</section>;
export default function Home(){
  const top=[...students].sort((a,b)=>b.marks-a.marks).slice(0,4);
  return(<>
    <Slider/>
    <dl className="mt-16 grid grid-cols-2 gap-6 border-y border-line py-8 text-center md:grid-cols-4">{[["৪৫০+","শিক্ষার্থী"],["১২০+","বৃত্তি"],["৫","শিক্ষক"],["২০১৮","থেকে পথচলা"]].map(([n,t])=><div key={t}><dd className="font-head text-4xl text-red">{n}</dd><dt>{t}</dt></div>)}</dl>
    <Section title="আমাদের কোর্স" href="/courses"><div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{courses.map(c=><div key={c.name} className="border-t-4 border-green pt-4"><h3 className="text-xl"><Link href={`/courses/${courses.indexOf(c)}`} className="underline">{c.name}</Link></h3><p>{c.time}</p><p className="mt-2 font-semibold">{c.fee}</p></div>)}</div></Section>
    <Section title="কেন The Scholars"><div className="grid gap-8 sm:grid-cols-2">{reasons.map(([t,d])=><div key={t}><h3 className="text-xl">{t}</h3><p>{d}</p></div>)}</div></Section>
    <Section title="শিক্ষকবৃন্দ" href="/teachers"><div className="grid grid-cols-2 gap-6 md:grid-cols-5">{teachers.map(([n,s],i)=><figure key={n}><img src={`/photos/t${i}.svg`} alt={n} className="w-full"/><figcaption className="mt-2"><b>{n}</b><br/>{s}</figcaption></figure>)}</div></Section>
    <Section title="কৃতী শিক্ষার্থী" href="/results"><ul className="grid gap-x-10 sm:grid-cols-2">{top.map(s=><li key={s.roll} className="flex justify-between border-b border-line py-3"><span>{s.name}, Class {s.cls}</span><b>{s.marks}/100</b></li>)}</ul></Section>
    <Section title="অভিভাবকদের কথা"><div className="grid gap-8 md:grid-cols-3">{reviews.map(([n,t])=><blockquote key={n} className="border-t border-line pt-4"><p className="font-head text-lg">“{t}”</p><footer className="mt-3">{n}</footer></blockquote>)}</div></Section>
    <Section title="গ্যালারি" href="/gallery"><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{galleryPhotos.map(g=><img key={g} src={`/photos/${g}.svg`} alt="" className="w-full"/>)}</div></Section>
    <Section title="নোটিশ ও পরামর্শ" href="/notices"><ul>{notices.map(n=><li key={n} className="border-t border-line py-3">{n}</li>)}</ul></Section>
    <Section title="সচরাচর প্রশ্ন" href="/faq">{faqs.slice(0,3).map(([q,a])=><details key={q} className="border-t border-line py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}</Section>
    <section className="mt-20 bg-green px-6 py-12 text-center text-white"><h2 className="!text-white">নতুন ব্যাচে আসন সীমিত</h2><Link href="/admission" className="btn !border-white !bg-white !text-green">ভর্তির আবেদন করুন</Link></section>
  </>);
}
