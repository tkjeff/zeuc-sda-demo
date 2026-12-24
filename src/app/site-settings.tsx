"use client";
import {useEffect,useState} from "react";
export function useSettings(){const [s,setS]=useState<any>({});
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setS(j.content?.find((x:any)=>x.key==="settings")?.value||{})).catch(()=>{})},[]);return s}
const cleanName=(v:any)=>{const t=String(v||"").replace(/\?entity-.*?\?canonical_name=.*?\?/g,"Seventh-day Adventist Church").replace(/[?]/g,"").trim();return t||"Seventh-day Adventist Church"};
export function HeaderBrand(){const s=useSettings();return <a href="/" className="flex items-center gap-3">
<img src={s.logo||"/logo.webp"} alt="Church logo" className="h-14 w-14 object-contain"/>
<span className="leading-tight"><b className="block text-lg text-[#0b4f7c]">{cleanName(s.churchName)}</b>
<small className="font-bold text-slate-500">{s.tagline||"Zimbabwe East Union Conference"}</small></span></a>}
export function FooterInfo(){const s=useSettings();return <>
<div><div className="flex items-center gap-3"><img src={s.logo||"/logo.webp"} alt="" className="h-14 w-14 object-contain"/>
<b className="text-xl text-white">{cleanName(s.churchName)}</b></div>
<p className="mt-4 leading-relaxed">{s.footerText||"A global church, a local family, sharing the everlasting gospel."}</p></div>
<div><b className="text-white">Worship Service Times</b><p className="mt-3 whitespace-pre-line leading-loose">{s.serviceTimes||"Sabbath School: 9:00 AM\nDivine Worship: 11:00 AM\nPrayer Meeting: Wed 6:00 PM"}</p></div>
<div><b className="text-white">Our Address</b><p className="mt-3 whitespace-pre-line leading-loose">{[s.address||"ZEUC, Harare, Zimbabwe",s.phone,s.email||"zeucsda@example.com"].filter(Boolean).join("\n")}</p>
{s.whatsapp&&<a target="_blank" href={"https://wa.me/"+String(s.whatsapp).replace(/\D/g,"")} className="mt-4 inline-block rounded-full bg-[#38bdf8] px-6 py-3 font-black text-[#041c30]">WhatsApp Church</a>}</div></>}
