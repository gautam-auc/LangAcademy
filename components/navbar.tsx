"use client"

import { LayoutDashboard, Layers, BookOpen, ListChecks, Users, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface NavbarProps {
  currentPage: "dashboard" | "types" | "courses" | "offerings" | "registrations"
  onPageChange: (page: "dashboard" | "types" | "courses" | "offerings" | "registrations") => void
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isDark, setIsDark] = useState(false)

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "types", label: "Course Types", icon: Layers },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "offerings", label: "Offerings", icon: ListChecks },
    { id: "registrations", label: "Registrations", icon: Users },
  ] as const

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground hidden sm:block">LangAcademy</h1>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 flex items-center justify-center gap-1 md:gap-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={currentPage === id ? "default" : "ghost"}
                size="sm"
                onClick={() => onPageChange(id)}
                className="gap-2 text-xs sm:text-sm"
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="hidden md:inline">{label}</span>
              </Button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="w-9 h-9 p-0">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </nav>
  )
}
