"use client"

import { useState } from "react"
import { Plus, Trash2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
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

interface Offering {
  id: string
  courseId: string
  typeId: string
  courseName: string
  typeName: string
}

const MOCK_COURSES = [
  { id: "1", name: "Hindi" },
  { id: "2", name: "English" },
  { id: "3", name: "Urdu" },
]

const MOCK_TYPES = [
  { id: "1", name: "Individual" },
  { id: "2", name: "Group" },
  { id: "3", name: "Special" },
]

export default function OfferingsPage() {
  const { toast } = useToast()
  const [offerings, setOfferings] = useState<Offering[]>([
    { id: "1", courseId: "1", typeId: "1", courseName: "Hindi", typeName: "Individual" },
    { id: "2", courseId: "2", typeId: "2", courseName: "English", typeName: "Group" },
  ])

  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [error, setError] = useState("")

  const validateOffering = (): boolean => {
    if (!selectedCourse || !selectedType) {
      setError("Both course and type are required")
      return false
    }
    if (offerings.some((o) => o.courseId === selectedCourse && o.typeId === selectedType)) {
      setError("This course offering already exists")
      return false
    }
    setError("")
    return true
  }

  const handleAdd = () => {
    if (!validateOffering()) return
    const course = MOCK_COURSES.find((c) => c.id === selectedCourse)
    const type = MOCK_TYPES.find((t) => t.id === selectedType)
    if (course && type) {
      setOfferings([
        ...offerings,
        {
          id: Date.now().toString(),
          courseId: selectedCourse,
          typeId: selectedType,
          courseName: course.name,
          typeName: type.name,
        },
      ])
      setSelectedCourse("")
      setSelectedType("")
      setOpenDialog(false)
      toast({
        title: "Offering created",
        description: `"${course.name} - ${type.name}" has been added successfully.`,
      })
    }
  }

  const handleDelete = (id: string) => {
    const deletedOffering = offerings.find((o) => o.id === id)
    setOfferings(offerings.filter((o) => o.id !== id))
    setDeleteId(null)
    toast({
      title: "Offering deleted",
      description: `"${deletedOffering?.courseName} - ${deletedOffering?.typeName}" has been removed.`,
      variant: "destructive",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Course Offerings</h2>
          <p className="text-muted-foreground mt-1">Associate courses with types</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Offering
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Offering</DialogTitle>
              <DialogDescription>Associate a course with a course type</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Course</label>
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOCK_COURSES.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Course Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course type" />
                  </SelectTrigger>
                  <SelectContent>
                    {MOCK_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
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
              <Button onClick={handleAdd} className="w-full">
                Create Offering
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {offerings.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No offerings yet. Create one to get started!</p>
          </Card>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Course</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {offerings.map((offering) => (
                  <tr key={offering.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-foreground font-medium">{offering.courseName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-foreground font-medium">{offering.typeName}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <AlertDialog>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDeleteId(offering.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        {deleteId === offering.id && (
                          <AlertDialogContent>
                            <AlertDialogTitle>Delete Offering</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete "{offering.courseName} - {offering.typeName}"? This action
                              cannot be undone.
                            </AlertDialogDescription>
                            <div className="flex gap-2 justify-end">
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(offering.id)}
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
