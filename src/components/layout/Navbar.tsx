
"use client"

import Link from "next/link"
import { Menu, ChevronDown, Shield, Server, ShieldAlert, Cpu, Key, Activity, Monitor, GraduationCap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export function Navbar() {
  const navItems = [
    { name: "HOME", href: "/" },
    { 
      name: "SERVICES", 
      href: "/services",
      icon: Server,
      subItems: [
        { name: "Virtual Private Servers", href: "/services/vps", desc: "Elite cloud infrastructure", icon: Server },
        { name: "SOC as a Service", href: "/services/soc", desc: "24/7 Managed surveillance", icon: ShieldAlert },
        { name: "LAB as a Service", href: "/services/lab", desc: "Sandbox research environments", icon: Activity },
      ]
    },
    { 
      name: "TRAININGS", 
      href: "/courses",
      icon: GraduationCap,
      megaMenu: true,
      subGroups: [
        {
          title: "Operations",
          icon: Monitor,
          items: [
            { name: "SOC Analyst Training", href: "/trainings/soc-analyst" },
            { name: "SOC Administration", href: "/trainings/soc-admin" },
          ]
        },
        {
          title: "SIEM Systems",
          icon: Cpu,
          items: [
            { name: "IBM QRadar SIEM", href: "/trainings/qradar" },
            { name: "Splunk Elite", href: "/trainings/splunk" },
            { name: "Microsoft Sentinel", href: "/trainings/sentinel" },
            { name: "Wazuh Open Source", href: "/trainings/wazuh" },
          ]
        },
        {
          title: "Identity & Endpoint",
          icon: Key,
          items: [
            { name: "CyberArk PAM", href: "/trainings/cyberark-pam" },
            { name: "CyberArk EPM", href: "/trainings/cyberark-epm" },
            { name: "BeyondTrust PAM", href: "/trainings/beyondtrust-pam" },
            { name: "Microsoft Defender", href: "/trainings/defender" },
          ]
        },
      ]
    },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ]

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="bg-[#00CCFF] w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-[#00CCFF]/20 group-hover:rotate-[10deg] transition-all duration-300">
            <Shield className="text-white w-6 h-6 fill-white/20" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-[15px] font-black text-[#1A1A1A] tracking-tighter">TRINIX</span>
            <span className="font-headline text-[15px] font-black text-[#00CCFF] tracking-tighter">GLOBAL</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            item.megaMenu ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1.5 text-[12px] font-black tracking-[0.1em] text-[#1A1A1A] hover:text-[#00CCFF] transition-all outline-none uppercase group">
                  {item.name} <ChevronDown className="w-4 h-4 group-data-[state=open]:rotate-180 transition-transform text-[#00CCFF]" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-[800px] p-8 mt-4 grid grid-cols-3 gap-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border-[#00CCFF]/10 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 rounded-[2rem]">
                  {item.subGroups?.map((group) => (
                    <div key={group.title} className="space-y-6">
                      <div className="flex items-center gap-3 pb-3 border-b-2 border-slate-50">
                        <div className="bg-[#E6F7FF] p-2 rounded-lg">
                          <group.icon className="w-4 h-4 text-[#00CCFF]" />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800">{group.title}</span>
                      </div>
                      <div className="flex flex-col gap-4">
                        {group.items.map((subItem) => (
                          <Link 
                            key={subItem.name} 
                            href={subItem.href} 
                            className="text-[13px] font-bold text-slate-600 hover:text-[#00CCFF] hover:translate-x-2 transition-all flex items-center gap-3 group/item"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/item:bg-[#00CCFF] group-hover/item:scale-150 transition-all" />
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="col-span-3 pt-6 mt-4 border-t border-slate-100">
                    <Link href={item.href} className="flex items-center justify-between px-6 py-4 bg-slate-50 hover:bg-[#00CCFF] rounded-2xl transition-all group/all">
                      <span className="text-xs font-black uppercase tracking-widest text-slate-600 group-hover/all:text-white">Explore Detailed Training Catalog</span>
                      <div className="bg-white/20 p-1.5 rounded-full group-hover/all:translate-x-2 transition-transform">
                        <ArrowRight className="w-5 h-5 text-[#00CCFF] group-hover/all:text-white" />
                      </div>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : item.subItems ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1.5 text-[12px] font-black tracking-[0.1em] text-[#1A1A1A] hover:text-[#00CCFF] transition-all outline-none uppercase group">
                  {item.name} <ChevronDown className="w-4 h-4 group-data-[state=open]:rotate-180 transition-transform text-[#00CCFF]" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-80 p-3 mt-4 shadow-2xl border-[#00CCFF]/10 rounded-2xl">
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild className="p-0 mb-1 last:mb-0">
                      <Link href={subItem.href} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all group/item cursor-pointer">
                        <div className="bg-[#E6F7FF] p-2.5 rounded-xl group-hover/item:bg-[#00CCFF] transition-colors">
                          <subItem.icon className="w-5 h-5 text-[#00CCFF] group-hover/item:text-white" />
                        </div>
                        <div>
                          <div className="text-[12px] font-black text-slate-800 group-hover/item:text-[#00CCFF] uppercase tracking-wider mb-1">{subItem.name}</div>
                          <div className="text-[11px] text-slate-400 font-bold leading-tight">{subItem.desc}</div>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link 
                key={item.name} 
                href={item.href} 
                className="text-[12px] font-black tracking-[0.1em] text-[#1A1A1A] hover:text-[#00CCFF] transition-all whitespace-nowrap uppercase relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#00CCFF] hover:after:w-full after:transition-all"
              >
                {item.name}
              </Link>
            )
          ))}
          <Button size="sm" className="bg-[#0F172A] hover:bg-[#00CCFF] text-[11px] font-black tracking-[0.2em] px-8 h-12 rounded-xl transition-all shadow-xl shadow-blue-900/10" asChild>
            <Link href="/auth/login">LOGIN</Link>
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-12 w-12 hover:bg-slate-50 rounded-xl">
                <Menu className="h-6 w-6 text-[#0F172A]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[calc(100vw-32px)] mt-4 p-6 max-h-[85vh] overflow-y-auto shadow-2xl border-[#00CCFF]/10 rounded-[2.5rem]">
              {navItems.map((item) => (
                <div key={item.name} className="mb-6 last:mb-0">
                  {item.subGroups || item.subItems ? (
                    <div className="space-y-4">
                      <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] px-2 flex items-center gap-2">
                        <div className="w-4 h-px bg-slate-200" />
                        {item.name}
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {(item.subGroups || item.subItems)?.map((sub: any) => (
                          sub.items ? (
                            <div key={sub.title} className="bg-slate-50 rounded-2xl p-5">
                              <div className="text-[10px] font-black text-[#00CCFF] uppercase tracking-widest mb-4 flex items-center gap-3">
                                <div className="bg-[#00CCFF]/10 p-1.5 rounded-lg">
                                  <sub.icon className="w-4 h-4" />
                                </div>
                                {sub.title}
                              </div>
                              <div className="grid grid-cols-1 gap-3 pl-2 border-l-2 border-slate-100">
                                {sub.items.map((i: any) => (
                                  <Link key={i.name} href={i.href} className="text-[12px] font-bold text-slate-700 py-1 hover:text-[#00CCFF] transition-colors">{i.name}</Link>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <Link key={sub.name} href={sub.href} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group active:bg-[#00CCFF]">
                              <div className="bg-white p-2 rounded-xl group-active:bg-white/20">
                                <sub.icon className="w-5 h-5 text-[#00CCFF] group-active:text-white" />
                              </div>
                              <span className="text-[12px] font-black text-slate-700 uppercase tracking-widest group-active:text-white">{sub.name}</span>
                            </Link>
                          )
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link href={item.href} className="block px-2 py-3 text-[13px] font-black text-slate-800 uppercase tracking-[0.1em] border-b border-slate-50 hover:text-[#00CCFF]">{item.name}</Link>
                  )}
                </div>
              ))}
              <DropdownMenuSeparator className="my-6" />
              <Button className="w-full bg-[#00CCFF] hover:bg-[#00B8E6] h-14 rounded-2xl text-[12px] font-black tracking-widest shadow-2xl shadow-[#00CCFF]/20" asChild>
                <Link href="/auth/register">ENROLL NOW</Link>
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
