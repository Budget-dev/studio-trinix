"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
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
    { name: "SERVICES", href: "#" },
    { name: "COURSES", href: "/courses" },
    { name: "ABOUT US", href: "#" },
    { name: "CONTACT", href: "#" },
  ]

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50 overflow-hidden">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="bg-[#00CCFF] w-10 h-10 rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-2xl">T</span>
          </div>
          <div className="flex items-center gap-1.5 leading-none">
            <span className="font-headline text-xl font-bold text-[#1A1A1A]">TRINIX</span>
            <span className="font-headline text-xl font-bold text-[#00CCFF]">GLOBAL</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-[13px] font-bold tracking-[0.1em] text-[#1A1A1A] hover:text-[#00CCFF] transition-colors whitespace-nowrap"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {navItems.map((item) => (
                <DropdownMenuItem key={item.name} asChild>
                  <Link href={item.href} className="font-bold text-xs">{item.name}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
