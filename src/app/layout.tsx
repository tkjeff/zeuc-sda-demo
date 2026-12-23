import "./globals.css";
export const metadata={title:"Zimbabwe East Union Conference | Seventh-day Adventist Church",description:"Identity, beliefs, departments, events, resources and prayer requests."};
const links=[["Home","/"],["Beliefs","/beliefs"],["Departments","/departments"],["Events","/events"],["Resources","/resources"],["Churches","/churches"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){
return(<html lang="en"><body>
<header className="sticky top-0 z-50 bg-[#0b2a4a] text-white shadow-lg"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
<a href="/" className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-2xl font-black text-[#0b2a4a]">SDA</span><span><b className="block text-lg leading-tight">Zimbabwe East Union Conference</b><small className="text-amber-200">Seventh-day Adventist Church</small></span></a>
<nav className="flex flex-wrap items-center gap-4 font-bold">{links.map(l=><a key={l[1]} href={l[1]} className="hover:text-amber-300">{l[0]}</a>)}
<a href="/prayer" className="gold-flicker rounded-full bg-amber-400 px-5 py-2.5 font-black text-[#0b2a4a]">Prayer Request</a></nav></div></header>
{children}
<footer className="bg-[#0b2a4a] px-5 py-12 text-center text-slate-200"><b className="text-xl text-white">Zimbabwe East Union Conference</b><p className="mt-3">Preparing hearts for Jesus soon return. Demo prepared by SamuEl Holdings.Ai</p></footer>
</body></html>)}

