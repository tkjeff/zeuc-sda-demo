"use client";import {usePathname} from "next/navigation";
const links=[["Home","/"],["About Us","/churches"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Contact","/contact"]];
export default function Nav(){const path=usePathname();
return <nav className="flex flex-wrap items-center gap-1 text-[15px] font-bold">
{links.map(l=>{const active=l[1]==="/"?path==="/":path.startsWith(l[1]);
return <a key={l[0]} href={l[1]} className={`relative rounded-full px-4 py-2.5 transition-all duration-300 ${active?"bg-[#0b4f7c] text-white shadow-md shadow-sky-900/20":"text-[#06263f] hover:bg-sky-50 hover:text-[#0b6fae]"}`}>{l[0]}
<span className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded bg-[#38bdf8] transition-transform duration-300 ${active?"scale-x-100":"scale-x-0"}`}/></a>})}
<a href="/login" className="ml-1 rounded-full border border-sky-200 px-4 py-2.5 text-[#0b4f7c] transition hover:border-[#0b6fae] hover:bg-sky-50">Admin Login</a>
<a href="/churches" className="ml-2 rounded-full bg-[#0b6fae] px-6 py-3 font-black text-white shadow-md shadow-sky-900/20 transition hover:bg-[#0b4f7c]">I am New Here</a>
</nav>}
