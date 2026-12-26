import { teachers } from "../../data";
export default function Page(){return(<><h1>আমাদের শিক্ষক</h1><ul className="grid gap-x-10 sm:grid-cols-2">
{teachers.map(([n,s,q],i)=><li key={n} className="border-t border-line py-5"><img src={`/photos/t${i}.svg`} alt={n} className="mb-3 w-40"/><h2 className="!mb-1"><a href={`/teachers/${i}`} className="underline">{n}</a></h2><p className="font-semibold text-red">{s}</p><p>{q}</p></li>)}</ul></>);}
