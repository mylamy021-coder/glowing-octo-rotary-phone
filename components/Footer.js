import Link from "next/link";
export default function Footer(){return(<footer className="bg-ink text-white"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
<div><p className="mb-2 font-head text-xl">The Scholars</p><p>Class 5 ও 8 বৃত্তি প্রস্তুতি কোচিং।</p></div>
<div className="flex flex-col gap-2">{[["কোর্স","/courses"],["রেজাল্ট","/results"],["ভর্তি","/admission"],["প্রশ্নোত্তর","/faq"]].map(([t,h])=><Link key={h} href={h} className="hover:underline">{t}</Link>)}</div>
<div><p>কলেজ রোড, রংপুর</p><p>01700-000000</p><p>শনি থেকে বৃহস্পতি, সকাল ৯টা থেকে সন্ধ্যা ৬টা</p></div>
<iframe title="মানচিত্র" loading="lazy" className="h-40 w-full" src="https://www.google.com/maps?q=College+Road+Rangpur&output=embed"/></div></footer>);}
