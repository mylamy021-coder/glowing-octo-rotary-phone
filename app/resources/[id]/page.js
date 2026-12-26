import { notFound } from "next/navigation";
import { sheets } from "../../../data";
import Print from "../../../components/Print";
export default async function Page({params}){const s=sheets[(await params).id];if(!s)notFound();return(<div className="max-w-prose"><h1>Class {s.cls} {s.sub}</h1><ol className="mb-8 list-decimal space-y-6 pl-6">{s.qs.map(q=><li key={q}>{q}</li>)}</ol><Print/></div>);}

import { sheets as all } from "../../../data";
export const dynamicParams = false;
export const generateStaticParams = () => all.map((_, i) => ({ id: String(i) }));
