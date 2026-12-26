"use client";
import { useState } from "react";
export default function PayButton(){const [m,setM]=useState(false);return(<><button type="button" className="btn" onClick={()=>setM(true)}>Pay now</button>{m&&<p role="status" className="mt-2 text-sm">ফি অফিসে জমা দিন।</p>}</>);}
