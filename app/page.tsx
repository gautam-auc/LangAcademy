"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import DashboardPage from "@/components/pages/dashboard-page"
import CourseTypesPage from "@/components/pages/course-types-page"
import CoursesPage from "@/components/pages/courses-page"
import OfferingsPage from "@/components/pages/offerings-page"
import RegistrationsPage from "@/components/pages/registrations-page"

type Page = "dashboard" | "types" | "courses" | "offerings" | "registrations"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard")

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="container mx-auto p-4 md:p-8 max-w-7xl">
        {currentPage === "dashboard" && <DashboardPage />}
        {currentPage === "types" && <CourseTypesPage />}
        {currentPage === "courses" && <CoursesPage />}
        {currentPage === "offerings" && <OfferingsPage />}
        {currentPage === "registrations" && <RegistrationsPage />}
      </main>
    </div>
  )
}
