import Link from "next/link";
export default function NotFound(){return(<div><h1>Page পাওয়া যায়নি</h1><p className="mb-6">ঠিকানাটা ভুল অথবা page সরানো হয়েছে।</p><Link href="/" className="btn">হোমে যান</Link></div>);}
