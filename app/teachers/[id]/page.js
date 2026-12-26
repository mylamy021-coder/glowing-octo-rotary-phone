import { notFound } from "next/navigation";
import { teachers } from "../../../data";
export default async function Page({params}){
  const {id}=await params,t=teachers[id]; if(!t) notFound();
  const [n,s,q]=t;
  return(<div className="grid gap-8 md:grid-cols-[16rem_1fr]"><img src={`/photos/t${id}.svg`} alt={n} className="w-full"/><div><h1>{n}</h1><p className="text-red">{s}</p><p>{q}</p><h2 className="mt-6">পড়ানোর ধরন</h2><p className="max-w-prose">{n} {s} পড়ান উদাহরণ দিয়ে। প্রতি অধ্যায় শেষে ছোট পরীক্ষা নেন, তারপর ভুলগুলো নিয়ে আলাদা আলোচনা করেন।</p></div></div>);
}

import { teachers as all } from "../../../data";
export const dynamicParams = false;
export const generateStaticParams = () => all.map((_, i) => ({ id: String(i) }));
