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
        { name: "SOC as a Service", href: "/services#soc", desc: "24/7 Managed surveillance", icon: ShieldAlert },
        { name: "LAB as a Service", href: "/services#lab", desc: "Sandbox research environments", icon: Activity },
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
            { name: "SOC Analyst", href: "/trainings/soc-analyst" },
            { name: "SOC Admin", href: "/trainings/soc-admin" },
          ]
        },
        {
          title: "SIEM Systems",
          icon: Cpu,
          items: [
            { name: "IBM QRadar", href: "/trainings/qradar" },
            { name: "Splunk Elite", href: "/trainings/splunk" },
            { name: "MS Sentinel", href: "/trainings/sentinel" },
            { name: "Wazuh XDR", href: "/trainings/wazuh" },
          ]
        },
        {
          title: "Identity & Endpoint",
          icon: Key,
          items: [
            { name: "CyberArk PAM", href: "/trainings/cyberark-pam" },
            { name: "BeyondTrust", href: "/trainings/beyondtrust-pam" },
            { name: "MS Defender", href: "/trainings/defender" },
          ]
        },
      ]
    },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ]

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="bg-[#00CCFF] w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-[#00CCFF]/20 group-hover:rotate-[10deg] transition-all duration-300">
            <Shield className="text-white w-5 h-5 fill-white/20" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-[13px] font-black text-[#1A1A1A] tracking-tighter">TRINIX</span>
            <span className="font-headline text-[13px] font-black text-[#00CCFF] tracking-tighter">GLOBAL</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            item.megaMenu ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-[11px] font-bold tracking-widest text-[#1A1A1A] hover:text-[#00CCFF] transition-all outline-none uppercase group">
                  {item.name} <ChevronDown className="w-3.5 h-3.5 group-data-[state=open]:rotate-180 transition-transform" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-[600px] p-6 mt-4 grid grid-cols-3 gap-8 shadow-2xl border-[#00CCFF]/10 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
                  {item.subGroups?.map((group) => (
                    <div key={group.title} className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                        <group.icon className="w-4 h-4 text-[#00CCFF]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{group.title}</span>
                      </div>
                      <div className="flex flex-col gap-3">
                        {group.items.map((subItem) => (
                          <Link 
                            key={subItem.name} 
                            href={subItem.href} 
                            className="text-[11px] font-bold text-slate-600 hover:text-[#00CCFF] hover:translate-x-1 transition-all flex items-center gap-2 group/item"
                          >
                            <div className="w-1 h-1 rounded-full bg-slate-200 group-hover/item:bg-[#00CCFF] transition-colors" />
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="col-span-3 pt-4 mt-2 border-t border-slate-100">
                    <Link href={item.href} className="flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-[#00CCFF]/5 rounded-xl transition-colors group/all">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Explore Complete Syllabus</span>
                      <ArrowRight className="w-4 h-4 text-[#00CCFF] group-hover/all:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : item.subItems ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-[11px] font-bold tracking-widest text-[#1A1A1A] hover:text-[#00CCFF] transition-all outline-none uppercase group">
                  {item.name} <ChevronDown className="w-3.5 h-3.5 group-data-[state=open]:rotate-180 transition-transform" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2 mt-4 shadow-2xl border-[#00CCFF]/10">
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild className="p-0">
                      <Link href={subItem.href} className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#00CCFF]/5 transition-all group/item cursor-pointer">
                        <div className="bg-slate-50 p-2 rounded-lg group-hover/item:bg-[#00CCFF]/10 group-hover/item:text-[#00CCFF] transition-colors">
                          <subItem.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-800 group-hover/item:text-[#00CCFF] uppercase tracking-wider mb-0.5">{subItem.name}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{subItem.desc}</div>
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
                className="text-[11px] font-bold tracking-widest text-[#1A1A1A] hover:text-[#00CCFF] transition-all whitespace-nowrap uppercase"
              >
                {item.name}
              </Link>
            )
          ))}
          <Button size="sm" className="bg-[#0F172A] hover:bg-[#1E293B] text-[10px] tracking-[0.2em] px-6 h-10 rounded-xl" asChild>
            <Link href="/auth/login">LOGIN</Link>
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[calc(100vw-32px)] mt-4 p-4 max-h-[80vh] overflow-y-auto shadow-2xl border-[#00CCFF]/10 rounded-2xl">
              {navItems.map((item) => (
                <div key={item.name} className="mb-4 last:mb-0">
                  {item.subGroups || item.subItems ? (
                    <div className="space-y-3">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">{item.name}</div>
                      <div className="grid grid-cols-1 gap-2">
                        {(item.subGroups || item.subItems)?.map((sub: any) => (
                          sub.items ? (
                            <div key={sub.title} className="bg-slate-50 rounded-xl p-3">
                              <div className="text-[9px] font-black text-[#00CCFF] uppercase tracking-widest mb-2 flex items-center gap-2">
                                <sub.icon className="w-3 h-3" /> {sub.title}
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {sub.items.map((i: any) => (
                                  <Link key={i.name} href={i.href} className="text-[10px] font-bold text-slate-600 py-1">{i.name}</Link>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <Link key={sub.name} href={sub.href} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                              <sub.icon className="w-4 h-4 text-[#00CCFF]" />
                              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">{sub.name}</span>
                            </Link>
                          )
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link href={item.href} className="block px-2 py-2 text-[11px] font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50">{item.name}</Link>
                  )}
                </div>
              ))}
              <DropdownMenuSeparator className="my-4" />
              <Button className="w-full bg-[#00CCFF] hover:bg-[#00B8E6] h-12 rounded-xl text-[11px] font-bold tracking-widest" asChild>
                <Link href="/auth/register">ENROLL NOW</Link>
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
