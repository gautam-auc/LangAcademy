"use client"

import type React from "react"

import { BarChart3, BookOpen, Layers, Users, TrendingUp, Award } from "lucide-react"
import { Card } from "@/components/ui/card"

interface KPICardProps {
  icon: React.ComponentType<{ className: string }>
  label: string
  value: number | string
  description: string
  variant?: "primary" | "accent" | "secondary"
}

function KPICard({ icon: Icon, label, value, description, variant = "primary" }: KPICardProps) {
  const getColors = (variant: string) => {
    switch (variant) {
      case "accent":
        return {
          bg: "bg-accent/10",
          icon: "text-accent",
          border: "border-accent/20",
        }
      case "secondary":
        return {
          bg: "bg-secondary",
          icon: "text-primary",
          border: "border-primary/20",
        }
      default:
        return {
          bg: "bg-primary/10",
          icon: "text-primary",
          border: "border-primary/20",
        }
    }
  }

  const colors = getColors(variant)

  return (
    <Card
      className={`p-6 flex items-start gap-4 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border ${colors.border}`}
    >
      <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-6 h-6 ${colors.icon}`} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="flex items-baseline gap-2 mt-1">
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{description}</p>
      </div>
    </Card>
  )
}

interface StatItem {
  label: string
  value: string | number
  color: string
}

function StatList({ items, title }: { items: StatItem[]; title: string }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </div>
            <p className="font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default function DashboardPage() {
  // Mock data representing current system state
  const courseTypes = 3
  const courses = 3
  const offerings = 2
  const totalRegistrations = 3
  const enrollmentRate = offerings > 0 ? Math.round((totalRegistrations / (offerings * 5)) * 100) : 0

  const stats = [
    {
      icon: Layers,
      label: "Course Types",
      value: courseTypes,
      description: "Active course categories configured",
      variant: "primary" as const,
    },
    {
      icon: BookOpen,
      label: "Courses",
      value: courses,
      description: "Total language courses available",
      variant: "accent" as const,
    },
    {
      icon: BarChart3,
      label: "Active Offerings",
      value: offerings,
      description: "Course offerings running now",
      variant: "secondary" as const,
    },
    {
      icon: Users,
      label: "Total Registrations",
      value: totalRegistrations,
      description: "Students enrolled across all offerings",
      variant: "primary" as const,
    },
  ]

  const courseTypeDistribution: StatItem[] = [
    { label: "Individual", value: 1, color: "bg-primary" },
    { label: "Group", value: 1, color: "bg-accent" },
    { label: "Workshop", value: 0, color: "bg-muted" },
  ]

  const courseEnrollment: StatItem[] = [
    { label: "Hindi Fundamentals", value: 1, color: "bg-primary" },
    { label: "English Proficiency", value: 2, color: "bg-accent" },
    { label: "Urdu Essentials", value: 0, color: "bg-muted" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground mt-2">Overview of your language school management system</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <KPICard
            key={i}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            description={stat.description}
            variant={stat.variant}
          />
        ))}
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Enrollment Rate</h3>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">{enrollmentRate}%</p>
            <p className="text-sm text-muted-foreground">Current capacity utilization across all offerings</p>
            <div className="mt-4 w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary rounded-full h-2 transition-all duration-300"
                style={{ width: `${enrollmentRate}%` }}
              ></div>
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-accent/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Quick Stats</h3>
            <Award className="w-5 h-5 text-accent" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Avg. Class Size</span>
              <span className="font-semibold text-foreground">
                {offerings > 0 ? (totalRegistrations / offerings).toFixed(1) : 0}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Course Types</span>
              <span className="font-semibold text-foreground">{courseTypes}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Students</span>
              <span className="font-semibold text-foreground">{totalRegistrations}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Distribution Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StatList title="Course Type Distribution" items={courseTypeDistribution} />
        <StatList title="Course Enrollment" items={courseEnrollment} />
      </div>

      {/* System Health */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
        <h3 className="text-lg font-semibold text-foreground mb-4">System Health</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Data Completeness</p>
            <p className="text-2xl font-bold text-primary mt-1">100%</p>
            <p className="text-xs text-muted-foreground mt-1">All records are valid</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Active Sessions</p>
            <p className="text-2xl font-bold text-accent mt-1">{offerings}</p>
            <p className="text-xs text-muted-foreground mt-1">Running offerings</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">System Status</p>
            <p className="text-2xl font-bold text-green-600 mt-1">Operational</p>
            <p className="text-xs text-muted-foreground mt-1">All systems running</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
