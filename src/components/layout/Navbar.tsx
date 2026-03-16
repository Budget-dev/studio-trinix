"use client"

import Link from "next/link"
import { Menu, ChevronDown, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const navItems = [
    { name: "HOME", href: "/" },
    { 
      name: "SERVICES", 
      href: "/services",
      subItems: [
        { name: "Virtual private servers (VPS)", href: "/services#vps" },
        { name: "SOC as a service", href: "/services#soc" },
        { name: "LAB as a service", href: "/services#lab" },
      ]
    },
    { 
      name: "TRAININGS", 
      href: "/courses",
      subGroups: [
        {
          title: "SOC Training",
          items: [
            { name: "SOC Analyst", href: "/trainings/soc-analyst" },
            { name: "SOC Admin", href: "/trainings/soc-admin" },
          ]
        },
        {
          title: "SIEM Training",
          items: [
            { name: "IBM QRadar", href: "/trainings/qradar" },
            { name: "Splunk", href: "/trainings/splunk" },
            { name: "Sentinel", href: "/trainings/sentinel" },
            { name: "Wazuh", href: "/trainings/wazuh" },
          ]
        },
        {
          title: "EDR Training",
          items: [
            { name: "Microsoft Defender", href: "/trainings/defender" },
          ]
        },
        {
          title: "PAM Training",
          items: [
            { name: "CyberArk PAM", href: "/trainings/cyberark-pam" },
            { name: "BeyondTrust PAM", href: "/trainings/beyondtrust-pam" },
          ]
        },
        {
          title: "EPM Training",
          items: [
            { name: "CyberArk EPM", href: "/trainings/cyberark-epm" },
            { name: "BeyondTrust EPM", href: "/trainings/beyondtrust-epm" },
          ]
        },
      ]
    },
    { name: "ABOUT US", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ]

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="bg-[#00CCFF] w-8 h-8 rounded-lg flex items-center justify-center shadow-lg shadow-[#00CCFF]/20 group-hover:scale-110 transition-transform">
            <Shield className="text-white w-5 h-5 fill-white/20" />
          </div>
          <div className="flex items-center gap-1 leading-none">
            <span className="font-headline text-sm font-bold text-[#1A1A1A]">TRINIX</span>
            <span className="font-headline text-sm font-bold text-[#00CCFF]">GLOBAL</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            item.subGroups ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-[9px] font-bold tracking-[0.05em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors outline-none uppercase">
                  {item.name} <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 mt-2">
                  {item.subGroups.map((group) => (
                    <DropdownMenuSub key={group.title}>
                      <DropdownMenuSubTrigger className="text-[10px] font-bold uppercase tracking-wider py-2.5">
                        {group.title}
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent className="w-48">
                          {group.items.map((subItem) => (
                            <DropdownMenuItem key={subItem.name} asChild>
                              <Link href={subItem.href} className="text-[9px] font-semibold py-2 cursor-pointer uppercase tracking-wider">
                                {subItem.name}
                              </Link>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  ))}
                  <DropdownMenuItem asChild className="border-t mt-1">
                    <Link href={item.href} className="text-[10px] font-bold py-2.5 cursor-pointer uppercase tracking-wider text-[#00CCFF]">
                      View All Trainings
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : item.subItems ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-[9px] font-bold tracking-[0.05em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors outline-none uppercase">
                  {item.name} <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 mt-2">
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild>
                      <Link href={subItem.href} className="text-[10px] font-bold py-2.5 cursor-pointer uppercase tracking-wider">{subItem.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link 
                key={item.name} 
                href={item.href} 
                className="text-[9px] font-bold tracking-[0.05em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors whitespace-nowrap uppercase"
              >
                {item.name}
              </Link>
            )
          ))}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Menu className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                item.subGroups ? (
                  <div key={item.name} className="px-2 py-1.5 border-b">
                    <div className="text-[10px] font-bold text-muted-foreground mb-1 px-2 uppercase tracking-widest">{item.name}</div>
                    {item.subGroups.map((group) => (
                      <div key={group.title} className="pl-2 mb-2">
                        <div className="text-[9px] font-bold text-[#00CCFF] uppercase px-2 mb-1">{group.title}</div>
                        {group.items.map((subItem) => (
                          <DropdownMenuItem key={subItem.name} asChild>
                            <Link href={subItem.href} className="pl-4 font-bold text-[9px] uppercase">{subItem.name}</Link>
                          </DropdownMenuItem>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : item.subItems ? (
                  <div key={item.name} className="px-2 py-1.5 border-b">
                    <div className="text-[10px] font-bold text-muted-foreground mb-1 px-2 uppercase tracking-widest">{item.name}</div>
                    {item.subItems.map((subItem) => (
                      <DropdownMenuItem key={subItem.name} asChild>
                        <Link href={subItem.href} className="pl-4 font-bold text-[10px] uppercase">{subItem.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                ) : (
                  <DropdownMenuItem key={item.name} asChild className="border-b last:border-none">
                    <Link href={item.href} className="font-bold text-[10px] uppercase tracking-widest">{item.name}</Link>
                  </DropdownMenuItem>
                )
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
