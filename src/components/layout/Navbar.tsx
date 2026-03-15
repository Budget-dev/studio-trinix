"use client"

import Link from "next/link"
import { Menu, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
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
    { name: "TRAININGS", href: "/courses" },
    { name: "ABOUT US", href: "/about" },
    { name: "CONTACT", href: "/contact" },
  ]

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-[#00CCFF] w-6 h-6 rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-base">T</span>
          </div>
          <div className="flex items-center gap-1 leading-none">
            <span className="font-headline text-sm font-bold text-[#1A1A1A]">TRINIX</span>
            <span className="font-headline text-sm font-bold text-[#00CCFF]">GLOBAL</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            item.subItems ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger className="flex items-center gap-1 text-[9px] font-bold tracking-[0.05em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors outline-none">
                  {item.name} <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 mt-2">
                  {item.subItems.map((subItem) => (
                    <DropdownMenuItem key={subItem.name} asChild>
                      <Link href={subItem.href} className="text-[10px] font-bold py-2 cursor-pointer uppercase tracking-wider">{subItem.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link 
                key={item.name} 
                href={item.href} 
                className="text-[9px] font-bold tracking-[0.05em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors whitespace-nowrap"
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
            <DropdownMenuContent align="end" className="w-64">
              {navItems.map((item) => (
                item.subItems ? (
                  <div key={item.name} className="px-2 py-1.5 border-b last:border-none">
                    <div className="text-[10px] font-bold text-muted-foreground mb-1 px-2 uppercase tracking-widest">{item.name}</div>
                    {item.subItems.map((subItem) => (
                      <DropdownMenuItem key={subItem.name} asChild>
                        <Link href={subItem.href} className="pl-4 font-bold text-[10px]">{subItem.name}</Link>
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
