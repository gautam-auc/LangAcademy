"use client"

import { useState } from "react"
import { Plus, Trash2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Registration {
  id: string
  studentName: string
  studentEmail: string
  offeringId: string
  offeringName: string
}

const MOCK_OFFERINGS = [
  { id: "1", name: "Individual - Hindi" },
  { id: "2", name: "Group - English" },
  { id: "3", name: "Special - Urdu" },
]

export default function RegistrationsPage() {
  const { toast } = useToast()
  const [registrations, setRegistrations] = useState<Registration[]>([
    {
      id: "1",
      studentName: "Arjun Singh",
      studentEmail: "arjun@example.com",
      offeringId: "1",
      offeringName: "Individual - Hindi",
    },
    {
      id: "2",
      studentName: "Priya Sharma",
      studentEmail: "priya@example.com",
      offeringId: "2",
      offeringName: "Group - English",
    },
  ])

  const [filterType, setFilterType] = useState("all")
  const [studentName, setStudentName] = useState("")
  const [studentEmail, setStudentEmail] = useState("")
  const [selectedOffering, setSelectedOffering] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [error, setError] = useState("")

  const validateRegistration = (): boolean => {
    if (!studentName.trim()) {
      setError("Student name is required")
      return false
    }
    if (!studentEmail.trim() || !studentEmail.includes("@")) {
      setError("Valid email is required")
      return false
    }
    if (!selectedOffering) {
      setError("Course offering is required")
      return false
    }
    setError("")
    return true
  }

  const handleRegister = () => {
    if (!validateRegistration()) return
    const offering = MOCK_OFFERINGS.find((o) => o.id === selectedOffering)
    if (offering) {
      setRegistrations([
        ...registrations,
        {
          id: Date.now().toString(),
          studentName,
          studentEmail,
          offeringId: selectedOffering,
          offeringName: offering.name,
        },
      ])
      setStudentName("")
      setStudentEmail("")
      setSelectedOffering("")
      setOpenDialog(false)
      toast({
        title: "Student registered",
        description: `${studentName} has been enrolled successfully.`,
      })
    }
  }

  const handleDelete = (id: string) => {
    const deletedRegistration = registrations.find((r) => r.id === id)
    setRegistrations(registrations.filter((r) => r.id !== id))
    setDeleteId(null)
    toast({
      title: "Registration removed",
      description: `${deletedRegistration?.studentName} has been unenrolled.`,
      variant: "destructive",
    })
  }

  const filteredRegistrations =
    filterType === "all" ? registrations : registrations.filter((r) => r.offeringId === filterType)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Student Registrations</h2>
          <p className="text-muted-foreground mt-1">Manage student course enrollments</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Register Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Register New Student</DialogTitle>
              <DialogDescription>Enroll a student in a course offering</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Student Name</label>
                <Input
                  placeholder="Full name"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value)
                    setError("")
                  }}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <Input
                  type="email"
                  placeholder="student@example.com"
                  value={studentEmail}
                  onChange={(e) => {
                    setStudentEmail(e.target.value)
                    setError("")
                  }}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Course Offering</label>
                <Select value={selectedOffering} onValueChange={setSelectedOffering}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an offering" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOCK_OFFERINGS.map((offering) => (
                      <SelectItem key={offering.id} value={offering.id}>
                        {offering.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
              <Button onClick={handleRegister} className="w-full">
                Register Student
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="p-4">
        <label className="text-sm font-medium text-foreground mb-2 block">Filter by Course Type</label>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Offerings</SelectItem>
            {MOCK_OFFERINGS.map((offering) => (
              <SelectItem key={offering.id} value={offering.id}>
                {offering.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      <div className="grid gap-4">
        {filteredRegistrations.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No registrations yet. Register a student to get started!</p>
          </Card>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Student Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Offering</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((registration) => (
                  <tr key={registration.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-foreground font-medium">{registration.studentName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-muted-foreground text-sm">{registration.studentEmail}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-foreground font-medium">{registration.offeringName}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <AlertDialog>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDeleteId(registration.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        {deleteId === registration.id && (
                          <AlertDialogContent>
                            <AlertDialogTitle>Delete Registration</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to unregister {registration.studentName} from{" "}
                              {registration.offeringName}? This action cannot be undone.
                            </AlertDialogDescription>
                            <div className="flex gap-2 justify-end">
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(registration.id)}
                                className="bg-destructive text-destructive-foreground"
                              >
                                Delete
                              </AlertDialogAction>
                            </div>
                          </AlertDialogContent>
                        )}
                      </AlertDialog>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
