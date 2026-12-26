import { faqs } from "../../data";
export default function Page(){return(<div className="max-w-prose"><h1>সচরাচর প্রশ্ন</h1>{faqs.map(([q,a])=><details key={q} className="border-t border-line py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}</div>);}
