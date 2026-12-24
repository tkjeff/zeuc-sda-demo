import "./globals.css";
const church="Seventh"+"-day Adventist Church";
export const metadata={title:"Zimbabwe East Union Conference | "+church,description:"Preparing hearts for Jesus soon return."};
const links=[["Home","/"],["Beliefs","/beliefs"],["Churches","/churches"],["Departments","/departments"],["Events","/events"],["Resources","/resources"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<div className="bg-[#06263f] px-5 py-2 text-center text-sm font-bold tracking-wide text-sky-100">Preparing hearts for Jesus soon return <span className="mx-2 text-sky-400">|</span> Happy Sabbath</div>
<header className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 text-[#06263f] backdrop-blur"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
<a href="/" className="flex items-center gap-3"><img src="/logo.webp" alt="SDA logo" className="h-14 w-14 object-contain"/><span><b className="block text-xl leading-tight">Zimbabwe East Union Conference</b><small className="font-bold tracking-widest text-[#0b6fae]">{church.toUpperCase()}</small></span></a>
<nav className="flex flex-wrap items-center gap-5 font-bold">{links.map(l=><a key={l[1]} href={l[1]} className="hover:text-[#0b6fae]">{l[0]}</a>)}
<a href="/prayer" className="rounded-full bg-[#0b6fae] px-5 py-2.5 font-black text-white">Prayer Request</a></nav></div></header>
{children}
<footer className="bg-[#041c30] text-sky-100"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
<div><img src="/logo.webp" alt="SDA logo" className="h-16 w-16 object-contain"/><b className="mt-4 block text-xl text-white">Zimbabwe East Union Conference</b><p className="mt-3 leading-relaxed">{church}. Preparing hearts for Jesus soon return.</p></div>
<div><b className="text-white">Believe</b>{[["28 Fundamental Beliefs","/beliefs"],["Bible Study","/beliefs"],["Prayer Request","/prayer"],["Sabbath","/beliefs"]].map(l=><a key={l[0]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>
<div><b className="text-white">Connect</b>{[["Find a Church","/churches"],["Departments","/departments"],["Events","/events"],["Resources","/resources"]].map(l=><a key={l[0]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>
<div><b className="text-white">Contact</b><p className="mt-3 leading-relaxed">Harare, Zimbabwe<br/>Office hours Mon-Thu<br/>Closed Sabbath</p><a href="/contact" className="mt-4 inline-block rounded-full bg-white px-5 py-2.5 font-black text-[#06263f]">Contact Us</a></div>
</div><div className="border-t border-white/10 px-5 py-5 text-center text-sm">Zimbabwe East Union Conference. Demo website.</div></footer>
</body></html>}
