import "./globals.css";
export const metadata={title:"Zimbabwe East Union Conference | ?entity-Seventh-day Adventist Church?canonical_name=Seventh-day Adventist Church?",description:"Preparing hearts for Jesus soon return."};
const links=[["Home","/"],["Beliefs","/beliefs"],["Churches","/churches"],["Departments","/departments"],["Events","/events"],["Resources","/resources"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<header className="sticky top-0 z-50 bg-white text-[#06263f] shadow-sm"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
<a href="/" className="flex items-center gap-3"><img src="/logo.webp" alt="SDA logo" className="h-12 w-12 rounded-full object-contain"/><span><b className="block text-lg leading-tight">Zimbabwe East Union Conference</b><small className="font-bold text-[#0b6fae]">?entity-Seventh-day Adventist Church?canonical_name=Seventh-day Adventist Church?</small></span></a>
<nav className="flex flex-wrap items-center gap-4 font-bold">{links.map(l=><a key={l[1]} href={l[1]} className="hover:text-[#0b6fae]">{l[0]}</a>)}
<a href="/prayer" className="rounded-full bg-[#0b6fae] px-5 py-2.5 font-black text-white">Prayer Request</a></nav></div></header>
{children}
<footer className="bg-[#06263f] px-5 py-12 text-center text-sky-100"><b className="text-xl text-white">Zimbabwe East Union Conference</b><p className="mt-3">Preparing hearts for Jesus soon return.</p></footer>
</body></html>}
