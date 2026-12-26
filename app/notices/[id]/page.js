import { notFound } from "next/navigation";
import { noticeList } from "../../../data";
export default async function Page({params}){const n=noticeList[(await params).id];if(!n)notFound();return(<article className="max-w-prose"><h1>{n.title}</h1><p className="mb-4">{n.date}</p><p>{n.body}</p></article>);}

import { noticeList as all } from "../../../data";
export const dynamicParams = false;
export const generateStaticParams = () => all.map((_, i) => ({ id: String(i) }));
