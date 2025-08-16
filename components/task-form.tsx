"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Save, X } from "lucide-react"
import { motion } from "framer-motion"

interface Task {
  id: string
  title: string
  description: string | null
  status: "pending" | "in-progress" | "completed"
  sessions_completed: number
  created_at: string
  updated_at: string
}

interface TaskFormProps {
  task?: Task | null
  onTaskCreated: () => void
  onTaskUpdated: () => void
  onCancel: () => void
  isOpen: boolean
}

export default function TaskForm({ task, onTaskCreated, onTaskUpdated, onCancel, isOpen }: TaskFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEditing = !!task

  // Reset form when task changes or form opens/closes
  useEffect(() => {
    if (isOpen) {
      if (task) {
        setTitle(task.title)
        setDescription(task.description || "")
      } else {
        setTitle("")
        setDescription("")
      }
      setError(null)
    }
  }, [task, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      setError("Task title is required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const url = isEditing ? `/api/tasks/${task.id}` : "/api/tasks"
      const method = isEditing ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || null,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to save task")
      }

      // Reset form
      setTitle("")
      setDescription("")

      // Call appropriate callback
      if (isEditing) {
        onTaskUpdated()
      } else {
        onTaskCreated()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save task")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setTitle("")
    setDescription("")
    setError(null)
    onCancel()
  }

  if (!isOpen) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Save className="h-5 w-5" />
                Edit Task
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                Create New Task
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="title">Task Title *</Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
                className="w-full"
                maxLength={255}
              />
              <p className="text-sm text-muted-foreground">{title.length}/255 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter task description (optional)..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading}
                className="w-full min-h-[100px] resize-none"
                maxLength={1000}
              />
              <p className="text-sm text-muted-foreground">{description.length}/1000 characters</p>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <Button type="submit" disabled={loading || !title.trim()} className="flex items-center gap-2">
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : isEditing ? (
                  <Save className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {loading ? "Saving..." : isEditing ? "Update Task" : "Create Task"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={loading}
                className="flex items-center gap-2 bg-transparent"
              >
                <X className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
