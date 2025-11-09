"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2, AlertCircle, CheckCircle, Layers } from "lucide-react"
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

interface CourseType {
  id: string
  name: string
  description?: string
}

export default function CourseTypesPage() {
  const { toast } = useToast()
  const [courseTypes, setCourseTypes] = useState<CourseType[]>([
    { id: "1", name: "Individual", description: "One-on-one personalized lessons" },
    { id: "2", name: "Group", description: "Small group classes with peers" },
    { id: "3", name: "Workshop", description: "Intensive specialized workshops" },
  ])

  const [newTypeName, setNewTypeName] = useState("")
  const [newTypeDescription, setNewTypeDescription] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [error, setError] = useState("")

  const validateName = (name: string): boolean => {
    if (!name.trim()) {
      setError("Course type name is required")
      return false
    }
    if (courseTypes.some((t) => t.name.toLowerCase() === name.toLowerCase())) {
      setError("This course type already exists")
      return false
    }
    setError("")
    return true
  }

  const handleAdd = () => {
    if (!validateName(newTypeName)) return
    setCourseTypes([
      ...courseTypes,
      {
        id: Date.now().toString(),
        name: newTypeName,
        description: newTypeDescription,
      },
    ])
    setNewTypeName("")
    setNewTypeDescription("")
    setOpenDialog(false)
    toast({
      title: "Success",
      description: `"${newTypeName}" has been created.`,
    })
  }

  const handleEdit = (id: string) => {
    const type = courseTypes.find((t) => t.id === id)
    if (type) {
      setEditingId(id)
      setEditName(type.name)
      setEditDescription(type.description || "")
    }
  }

  const handleSaveEdit = (id: string) => {
    if (!validateName(editName)) return
    const oldName = courseTypes.find((t) => t.id === id)?.name
    setCourseTypes(courseTypes.map((t) => (t.id === id ? { ...t, name: editName, description: editDescription } : t)))
    setEditingId(null)
    setEditName("")
    setEditDescription("")
    toast({
      title: "Success",
      description: `"${oldName}" has been updated to "${editName}".`,
    })
  }

  const handleDelete = (id: string) => {
    const deletedType = courseTypes.find((t) => t.id === id)?.name
    setCourseTypes(courseTypes.filter((t) => t.id !== id))
    setDeleteId(null)
    toast({
      title: "Deleted",
      description: `"${deletedType}" has been removed.`,
      variant: "destructive",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Course Types</h2>
          <p className="text-muted-foreground mt-2">Manage course categories like Individual, Group, and Workshop</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Type</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Course Type</DialogTitle>
              <DialogDescription>Define a new course category</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Type Name</label>
                <Input
                  placeholder="e.g., Individual, Group, Workshop"
                  value={newTypeName}
                  onChange={(e) => {
                    setNewTypeName(e.target.value)
                    setError("")
                  }}
                  className="mt-1.5"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Description (Optional)</label>
                <Input
                  placeholder="Brief description of this course type"
                  value={newTypeDescription}
                  onChange={(e) => setNewTypeDescription(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-md">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}
              <Button onClick={handleAdd} className="w-full bg-primary hover:bg-primary/90">
                Create Course Type
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Content */}
      {courseTypes.length === 0 ? (
        <Card className="p-12 text-center border-2 border-dashed border-border">
          <Layers className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No course types yet</h3>
          <p className="text-muted-foreground mt-2">Create your first course type to get started</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {courseTypes.map((type) => (
            <Card
              key={type.id}
              className="p-4 flex items-start justify-between gap-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex-1">
                {editingId === type.id ? (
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
                  </div>
                ) : (
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">{type.name}</h3>
                    {type.description && <p className="text-sm text-muted-foreground mt-1">{type.description}</p>}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {editingId === type.id ? (
                  <>
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleSaveEdit(type.id)}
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
                      onClick={() => handleEdit(type.id)}
                      className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setDeleteId(type.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      {deleteId === type.id && (
                        <AlertDialogContent>
                          <AlertDialogTitle>Delete Course Type?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{type.name}"? This cannot be undone.
                          </AlertDialogDescription>
                          <div className="flex gap-2 justify-end">
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(type.id)}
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
