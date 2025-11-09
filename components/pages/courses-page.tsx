"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2, AlertCircle, CheckCircle, BookOpen } from "lucide-react"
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

interface Course {
  id: string
  name: string
  description?: string
  level?: "Beginner" | "Intermediate" | "Advanced"
}

export default function CoursesPage() {
  const { toast } = useToast()
  const [courses, setCourses] = useState<Course[]>([
    {
      id: "1",
      name: "Hindi Fundamentals",
      description: "Learn basics of Hindi language",
      level: "Beginner",
    },
    {
      id: "2",
      name: "English Proficiency",
      description: "Advanced English communication",
      level: "Advanced",
    },
    {
      id: "3",
      name: "Urdu Essentials",
      description: "Introduction to Urdu language",
      level: "Beginner",
    },
  ])

  const [newCourseName, setNewCourseName] = useState("")
  const [newCourseDescription, setNewCourseDescription] = useState("")
  const [newCourseLevel, setNewCourseLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editLevel, setEditLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [error, setError] = useState("")

  const validateName = (name: string): boolean => {
    if (!name.trim()) {
      setError("Course name is required")
      return false
    }
    if (courses.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      setError("This course already exists")
      return false
    }
    setError("")
    return true
  }

  const getLevelColor = (level?: string) => {
    switch (level) {
      case "Beginner":
        return "bg-accent/10 text-accent"
      case "Intermediate":
        return "bg-primary/10 text-primary"
      case "Advanced":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleAdd = () => {
    if (!validateName(newCourseName)) return
    setCourses([
      ...courses,
      {
        id: Date.now().toString(),
        name: newCourseName,
        description: newCourseDescription,
        level: newCourseLevel,
      },
    ])
    setNewCourseName("")
    setNewCourseDescription("")
    setNewCourseLevel("Beginner")
    setOpenDialog(false)
    toast({
      title: "Success",
      description: `"${newCourseName}" has been created.`,
    })
  }

  const handleEdit = (id: string) => {
    const course = courses.find((c) => c.id === id)
    if (course) {
      setEditingId(id)
      setEditName(course.name)
      setEditDescription(course.description || "")
      setEditLevel(course.level || "Beginner")
    }
  }

  const handleSaveEdit = (id: string) => {
    if (!validateName(editName)) return
    const oldName = courses.find((c) => c.id === id)?.name
    setCourses(
      courses.map((c) =>
        c.id === id
          ? {
              ...c,
              name: editName,
              description: editDescription,
              level: editLevel,
            }
          : c,
      ),
    )
    setEditingId(null)
    setEditName("")
    setEditDescription("")
    toast({
      title: "Success",
      description: `"${oldName}" has been updated.`,
    })
  }

  const handleDelete = (id: string) => {
    const deletedCourse = courses.find((c) => c.id === id)?.name
    setCourses(courses.filter((c) => c.id !== id))
    setDeleteId(null)
    toast({
      title: "Deleted",
      description: `"${deletedCourse}" has been removed.`,
      variant: "destructive",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Courses</h2>
          <p className="text-muted-foreground mt-2">Manage all available language courses</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Course</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Course</DialogTitle>
              <DialogDescription>Add a new language course to your catalog</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Course Name</label>
                <Input
                  placeholder="e.g., Hindi Fundamentals"
                  value={newCourseName}
                  onChange={(e) => {
                    setNewCourseName(e.target.value)
                    setError("")
                  }}
                  className="mt-1.5"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Description</label>
                <Input
                  placeholder="Brief description of the course"
                  value={newCourseDescription}
                  onChange={(e) => setNewCourseDescription(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Level</label>
                <select
                  value={newCourseLevel}
                  onChange={(e) => setNewCourseLevel(e.target.value as "Beginner" | "Intermediate" | "Advanced")}
                  className="w-full mt-1.5 px-3 py-2 rounded-md border border-border bg-card text-foreground"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-md">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}
              <Button onClick={handleAdd} className="w-full bg-primary hover:bg-primary/90">
                Create Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Content */}
      {courses.length === 0 ? (
        <Card className="p-12 text-center border-2 border-dashed border-border">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No courses yet</h3>
          <p className="text-muted-foreground mt-2">Create your first course to get started</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="p-4 flex items-start justify-between gap-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex-1">
                {editingId === course.id ? (
                  <div className="space-y-2">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      autoFocus
                      className="font-semibold"
                    />
                    <Input
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      placeholder="Description"
                      className="text-sm"
                    />
                    <select
                      value={editLevel}
                      onChange={(e) => setEditLevel(e.target.value as "Beginner" | "Intermediate" | "Advanced")}
                      className="w-full px-3 py-2 rounded-md border border-border bg-card text-foreground text-sm"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-semibold text-foreground text-lg">{course.name}</h3>
                      {course.level && (
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getLevelColor(course.level)}`}>
                          {course.level}
                        </span>
                      )}
                    </div>
                    {course.description && <p className="text-sm text-muted-foreground mt-2">{course.description}</p>}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {editingId === course.id ? (
                  <>
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleSaveEdit(course.id)}
                      className="h-8 px-3 gap-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(null)
                        setError("")
                      }}
                      className="h-8"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEdit(course.id)}
                      className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setDeleteId(course.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      {deleteId === course.id && (
                        <AlertDialogContent>
                          <AlertDialogTitle>Delete Course?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{course.name}"? This cannot be undone.
                          </AlertDialogDescription>
                          <div className="flex gap-2 justify-end">
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(course.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </div>
                        </AlertDialogContent>
                      )}
                    </AlertDialog>
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
