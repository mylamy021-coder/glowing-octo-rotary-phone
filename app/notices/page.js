import Link from "next/link";
import { noticeList,calendar } from "../../data";
export default function Page(){return(<div className="grid gap-12 md:grid-cols-2"><section><h1>নোটিশ ও পরামর্শ</h1>{noticeList.map((n,i)=><p key={n.title} className="border-t border-line py-3"><Link href={`/notices/${i}`} className="underline">{n.title}</Link><br/>{n.date}</p>)}</section>
<section><h1>পরীক্ষার ক্যালেন্ডার</h1>{calendar.map(([d,e])=><p key={e} className="border-t border-line py-3">{d}: {e}</p>)}</section></div>);}
